import { irisSample } from './tracking'
import { MP4, QTFF, WEBM, MATROSKA, BlobSource, Input, AudioBufferSink, CanvasSink } from 'mediabunny'
import { FilesetResolver, FaceLandmarker, PoseLandmarker } from '@mediapipe/tasks-vision'
import { grayscale, changed, inView } from './pixels'
import { pitchTrack } from './acoustics'
import { wristKinematics } from './kinematics'
import {
  pack,
  briefSounds,
  wristStops,
  features,
  levelsOf,
  movements,
  quiet,
  ordered,
  q,
  type Point,
  type Frame,
  type Result,
} from './signals'
export const limit = 180
export async function analyze(
  file: Blob,
  poseOn: boolean,
  signal: AbortSignal,
  progress: (label: string, p: number) => void,
  visual = false,
): Promise<Result> {
  const input = new Input({ source: new BlobSource(file), formats: [MP4, QTFF, WEBM, MATROSKA] })
  let face: FaceLandmarker | undefined, pose: PoseLandmarker | undefined
  try {
    if (!(await input.canRead()))
      throw Error('This file could not be read. Try a complete MP4, WebM or MOV video.')
    signal.throwIfAborted()
    const [video, audioTrack] = await Promise.all([
      input.getPrimaryVideoTrack(),
      input.getPrimaryAudioTrack(),
    ])
    if (!video || !(await video.canDecode()))
      throw Error('Unsupported video. Try a WebM or H.264 MP4 in current desktop Chrome.')
    const start = Math.max(0, await input.getFirstTimestamp())
    const [videoEnd, audioEnd] = await Promise.all([
      video.computeDuration(),
      audioTrack?.computeDuration().catch(() => undefined),
    ])
    // A busy camera may stop delivering video frames before the microphone
    // finishes. Keep the tail of the spoken answer and its prompt marker.
    const end = audioEnd != null && Number.isFinite(audioEnd) ? Math.max(videoEnd, audioEnd) : videoEnd
    const duration = end - start
    if (!(videoEnd > start && duration > 0 && duration <= limit + 2))
      throw Error('Choose a short recording up to three minutes long.')
    const warnings: string[] = [],
      frames: Frame[] = []
    if (end - videoEnd > 0.2)
      warnings.push(
        'The audio continues after the last video frame. Check the end of the recording by listening.',
      )
    let audio: Float32Array | undefined
    if (audioTrack)
      try {
        progress('Decoding audio', 0.02)
        const ctx = new OfflineAudioContext(1, Math.ceil(duration * 16000), 16000)
        let any = false
        for await (const { buffer, timestamp } of new AudioBufferSink(audioTrack).buffers(
          start,
          start + duration,
        )) {
          signal.throwIfAborted()
          const src = ctx.createBufferSource()
          src.buffer = buffer
          src.connect(ctx.destination)
          src.start(Math.max(0, timestamp - start))
          any = true
        }
        if (any) audio = (await ctx.startRendering()).getChannelData(0)
      } catch {
        warnings.push('Audio decoding failed. Try WebM with Opus audio.')
      }
    else if (!visual) warnings.push('No audio track. Only visible movement is available.')
    signal.throwIfAborted()
    const levels = audio ? levelsOf(audio) : []
    if (audio && q(levels, 0.95) < 0.002)
      warnings.push('Audio is very quiet. Gap estimates are unavailable.')
    const base = new URL('.', location.href).href
    progress('Loading local tracking models', 0.07)
    try {
      const vision = await FilesetResolver.forVisionTasks(base + 'wasm')
      face = await FaceLandmarker.createFromOptions(vision, {
        baseOptions: { modelAssetPath: base + 'models/face_landmarker.task' },
        runningMode: 'VIDEO',
        numFaces: 1,
      })
      signal.throwIfAborted()
      if (poseOn)
        pose = await PoseLandmarker.createFromOptions(vision, {
          baseOptions: { modelAssetPath: base + 'models/pose_landmarker_lite.task' },
          runningMode: 'VIDEO',
          numPoses: 1,
        })
    } catch {
      signal.throwIfAborted()
      if (!face && !audio)
        throw Error(
          'Tracking models unavailable and no audio could be decoded. Check WebGL and the local model files.',
        )
      warnings.push(
        face
          ? 'Body tracking unavailable.'
          : 'Vision unavailable. Check WebGL and local models. Only audio is analyzed.',
      )
    }
    const width = Math.min(
      visual ? 1024 : 640,
      video.displayWidth,
      Math.round((720 * video.displayWidth) / video.displayHeight),
    )
    const sink = new CanvasSink(video, { width, poolSize: 2 })
    const pt = (v: { x: number; y: number }): Point => [v.x, v.y]
    const preview = document.createElement('canvas')
    preview.width = 192
    preview.height = 192
    const pixels = preview.getContext('2d', { willReadFrequently: true })!
    let reference: Uint8Array | undefined
    let lastPaint = 0,
      dark = 0
    for await (const { canvas, timestamp } of sink.canvases()) {
      signal.throwIfAborted()
      const t = timestamp - start,
        ms = t * 1000
      if (frames.length && t <= frames.at(-1)!.t) continue
      if (frames.length >= 12000)
        throw Error('Too many frames. Trim the recording or reduce the frame rate.')
      const last = frames.at(-1),
        f: Frame = { t }
      pixels.drawImage(canvas, 0, 0, 192, 192)
      const luma = grayscale(pixels.getImageData(0, 0, 192, 192).data)
      if (luma.reduce((sum, x) => sum + x, 0) / luma.length < 38) dark++
      f.frozen = !!(reference && last && !changed(reference, luma, 192))
      if (visual && f.frozen && reference) f.frozen = luma.every((v, i) => v === reference![i])
      if (f.frozen && last && !visual) {
        // Reuse coordinates, never infer a new movement on a near-duplicate image.
        f.face = last.face
        f.body = last.body
      } else {
        const landmarks = face?.detectForVideo(canvas, ms).faceLandmarks[0]
        if (landmarks) {
          f.face = landmarks.slice(0, 468).map(pt)
          if (visual) f.iris = irisSample(landmarks.map(pt), canvas.width, canvas.height)
        }
        const body = pose?.detectForVideo(canvas, ms).landmarks[0]
        if (body) {
          f.body = []
          body.forEach((v, i) => {
            if (inView(v)) f.body![i] = pt(v)
          })
        }
      }
      if (reference && f.body) {
        const previous = reference
        f.wristMotion = [15, 16].map(
          (i) => !!(f.body![i] && !f.frozen && changed(previous, luma, 192, f.body![i])),
        )
      }
      if (!f.frozen) reference = luma
      features(f, last, canvas.width / canvas.height)
      pack(last)
      frames.push(f)
      if (performance.now() - lastPaint > 90) {
        progress('Tracking frame ' + frames.length, 0.1 + (0.89 * t) / duration)
        await new Promise((resolve) => setTimeout(resolve, 0))
        lastPaint = performance.now()
      }
    }
    if (!frames.length) throw Error('Could not read any frames from this clip.')
    pack(frames.at(-1))
    wristKinematics(frames, video.displayWidth / video.displayHeight)
    if (dark > frames.length * 0.6) warnings.push('Most frames are dark. Try brighter, even lighting.')
    if (frames.filter((f) => f.frozen).length > frames.length * 0.5)
      warnings.push('Most frames show almost no pixel change. Motion rates are withheld.')
    if (face && frames.filter((f) => f.mesh).length < 0.7 * frames.length)
      warnings.push(
        'Face tracking below 70%. Treat facial events as incomplete. Use brighter light and face the camera.',
      )
    if (pose && !frames.some((f) => f.speed != null))
      warnings.push(
        'No reliable moving wrist track. Keep your hands in view if you want to compare gestures.',
      )
    const useful = q(levels, 0.95) >= 0.002
    return {
      frames,
      duration,
      levels,
      audio,
      pitch: audio && useful ? pitchTrack(audio) : [],
      words: [],
      warnings,
      events: ordered([
        ...quiet(levels),
        ...briefSounds(levels),
        ...movements(frames, useful ? levels : []),
        ...wristStops(frames),
      ]),
    }
  } finally {
    face?.close()
    pose?.close()
    input.dispose()
  }
}

// Browser MediaRecorder may produce a WebM with no duration or seek table.
// Remux the encoded tracks without changing their content before playback.
export async function seekable(file: Blob) {
  if (!file.type.includes('webm')) return file
  const { Output, BufferTarget, WebMOutputFormat, Conversion } = await import('mediabunny')
  const input = new Input({ source: new BlobSource(file), formats: [WEBM] })
  try {
    const target = new BufferTarget(),
      output = new Output({ format: new WebMOutputFormat(), target })
    const job = await Conversion.init({ input, output })
    if (!job.isValid || job.discardedTracks.length) return file
    await job.execute()
    return new Blob([target.buffer!], { type: 'video/webm' })
  } catch {
    return file
  } finally {
    input.dispose()
  }
}
