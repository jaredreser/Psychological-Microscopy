import { env, pipeline } from '@huggingface/transformers'
env.allowRemoteModels = false
env.allowLocalModels = true
env.useBrowserCache = false
env.backends.onnx.wasm!.numThreads = 1
self.onmessage = async ({ data: { samples, base } }) => {
  try {
    env.localModelPath = base + 'models/'
    env.backends.onnx.wasm!.wasmPaths = base + 'wasm/'
    const transcribe = await pipeline('automatic-speech-recognition', 'whisper', {
      dtype: 'q8',
      device: 'wasm',
      progress_callback: (p: any) => {
        if (p.status === 'progress')
          self.postMessage({ progress: 'Loading speech model · ' + Math.floor(p.progress) + '%' })
      },
    })
    self.postMessage({ progress: 'Transcribing on this device…' })
    const result: any = await transcribe(samples, {
      chunk_length_s: 30,
      stride_length_s: 5,
      return_timestamps: 'word',
    })
    self.postMessage({
      words: result.chunks.map((w: any) => ({
        text: w.text.trim(),
        t: w.timestamp[0] ?? 0,
        end: w.timestamp[1] ?? w.timestamp[0] ?? 0,
      })),
    })
  } catch (e) {
    self.postMessage({ error: String(e) })
  }
}
