# Dependencies, data and model notices

Project code is MIT licensed. Dependencies, models and assets retain their respective authors’ terms.

* [MediaPipe](https://github.com/google-ai-edge/mediapipe) provides the canonical mesh (unchanged OBJ in src/canonical.obj), the Tasks Vision runtime and the [face](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker) and [pose](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker) landmark bundles. See the included [license](public/mediapipe-LICENSE.txt) and model cards linked by the task documentation. The artwork and sample use transformations of the canonical mesh.
* [Whisper Tiny English](https://github.com/openai/whisper) by OpenAI, [license](public/whisper-LICENSE.txt). [ONNX Community timestamped quantization](https://huggingface.co/onnx-community/whisper-tiny.en_timestamped) runs with [Transformers.js](https://github.com/huggingface/transformers.js) and [ONNX Runtime](https://github.com/microsoft/onnxruntime), [license](public/ort-LICENSE.txt). Models are retrieved by scripts/models.mjs with SHA-256 integrity checks.
* [Mediabunny](https://github.com/Vanilagy/mediabunny/tree/v1.66.8) is used unmodified, under MPL 2.0. [Exact package source](https://registry.npmjs.org/mediabunny/-/mediabunny-1.66.8.tgz).
* React, React DOM, Scheduler, Manrope, IBM Plex Mono, Lucide and library licenses are included in dependencies.txt at build time. The dependency tree and versions are recorded in package-lock.json.
* public/example.wav was synthesized from an original script using the SLT voice of [CMU Flite](http://www.festvox.org/flite/) via FFmpeg. No human recording was made for the example. Sample timestamps are approximate.
* No personal recordings, transcripts or medical records are included.
