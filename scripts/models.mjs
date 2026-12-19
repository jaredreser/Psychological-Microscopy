import { mkdir, readFile, writeFile, cp, copyFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { dirname } from 'node:path'
await cp('node_modules/@mediapipe/tasks-vision/wasm', 'public/wasm', { recursive: true })
await copyFile(
  'node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.jsep.wasm',
  'public/wasm/ort-wasm-simd-threaded.jsep.wasm',
)
await copyFile(
  'node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.jsep.mjs',
  'public/wasm/ort-wasm-simd-threaded.jsep.mjs',
)
const vision = 'https://storage.googleapis.com/mediapipe-models/'
const speech = 'https://huggingface.co/onnx-community/whisper-tiny.en_timestamped/resolve/main/'
const files = [
  [
    vision + 'face_landmarker/face_landmarker/float16/1/face_landmarker.task',
    'face_landmarker.task',
    '64184e229b263107bc2b804c6625db1341ff2bb731874b0bcc2fe6544e0bc9ff',
  ],
  [
    vision + 'pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task',
    'pose_landmarker_lite.task',
    '59929e1d1ee95287735ddd833b19cf4ac46d29bc7afddbbf6753c459690d574a',
  ],
  ...Object.entries({
    'generation_config.json': '7b2e8451ed5f118e75fdd991409d72119d21d2fef1eba9723f68fb9c57fe5dc9',
    'config.json': '251ea843b5901a99efa58c0b99b8052c6019aa3e7d2baf46693a1128ff606233',
    'tokenizer_config.json': '93879c3dccdd4b976f709acd85b44778873f30c275e67026f30ca1e4c975230c',
    'preprocessor_config.json': 'a6a76d28c93edb273669eb9e0b0636a2bddbb1272c3261e47b7ca6dfdbac1b8d',
    'tokenizer.json': '5eb60cec1e77aeeb6869a2bb5a8e01a84c3fe5d072d75369343021fe6f5310d0',
    'onnx/encoder_model_quantized.onnx':
      '697eaa5668bb13343965f423d6002273479b8508f592bd26970735516ed5039e',
    'onnx/decoder_model_merged_quantized.onnx':
      'f2df67fbe1cf39c9b050d05029b55e217a9467f3453ae5110e2bcc0f5ba73652',
  }).map(([name, hash]) => [speech + name, 'whisper/' + name, hash]),
]
for (const [url, name, hash] of files) {
  const dest = 'public/models/' + name
  const valid = (data) => createHash('sha256').update(data).digest('hex') === hash
  await mkdir(dirname(dest), { recursive: true })
  // Keep each static object below the 25 MiB host limit.
  const split = name.endsWith('decoder_model_merged_quantized.onnx')
  const parts = split ? [dest + '.0', dest + '.1'] : [dest]
  const existing = await Promise.all(parts.map((p) => readFile(p).catch(() => Buffer.alloc(0))))
  if (valid(Buffer.concat(existing))) continue
  console.log('Getting', name)
  const data = execFileSync('curl', ['-fsSL', '--retry', '2', url], { maxBuffer: 40e6 })
  if (!valid(data)) throw Error('Unexpected model file ' + name)
  const step = Math.ceil(data.length / parts.length)
  for (const [i, path] of parts.entries()) await writeFile(path, data.subarray(i * step, (i + 1) * step))
}
const notices = [
  ['@fontsource-variable/manrope', 'Manrope'],
  ['@fontsource/ibm-plex-mono', 'IBM Plex Mono'],
  ['mediabunny', 'Mediabunny'],
  ['react', 'React'],
  ['react-dom', 'React DOM'],
  ['scheduler', 'Scheduler'],
  ['@huggingface/transformers', 'Transformers.js'],
  ['lucide-react', 'Lucide'],
]
const notice = await Promise.all(
  notices.map(
    async ([path, title]) =>
      title + '\n' + (await readFile('node_modules/' + path + '/LICENSE', 'utf8')),
  ),
)
await writeFile('public/dependencies.txt', notice.join('\n\n'))
