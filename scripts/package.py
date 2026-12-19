"""Build one cross-platform local distribution. Run npm run build first."""
from hashlib import sha256
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / "release" / "Psychological-Microscopy-local.zip"
PREFIX = "Psychological-Microscopy/"
GUIDE = """Psychological Microscopy
Local edition 0.2.0 | Research prototype for self-reflection

1. Extract the entire ZIP into its own folder.
2. Install Node.js 22.18 or newer from https://nodejs.org/ if needed.
   All app code, fonts, speech and tracking models are included.
   You can disconnect from the internet after installing Node.js.
3. On Windows, double-click Start.cmd. On macOS, run Start.command.
   On Linux, or if your computer blocks a launcher, open a terminal
   in this folder and run the following command.

   node scripts/serve.mjs

4. Leave that window open. In a recent version of Chrome or Edge visit

   http://127.0.0.1:4174/

   This address only works on this computer. Do not open index.html directly.
   If port 4174 is busy, close any earlier copy of this local server.
5. Select Explore sample session to try it without a camera.
   Select a possible restart and compare normal and half speed.
   Open Patterns to explore pauses, repairs and face and voice timing.
   Try an exercise from the home screen for a guided comparison.
   Social mirror lets a consenting listener give feedback on this device.
6. Export any detailed results you want to keep before closing the tab.
   Press Ctrl+C in the server window when you are finished.

Only use recordings of yourself or a consenting participant. Audio and
video are processed on your device. Saving a summary is optional. The
online and offline editions have separate local histories. Keep using
the same address and browser profile for comparisons.

The app cannot determine honesty, intent or health from video. Persistent
or concerning changes deserve professional care. Seek immediate help
for sudden confusion, weakness or difficulty speaking.

See README.md and RESEARCH.md for method and privacy details. Licenses are in
LICENSE, THIRD_PARTY.md, dist/dependencies.txt and dist/*-LICENSE.txt.
"""
FILES = ["scripts/serve.mjs", "scripts/coach.mjs", "README.md", "RESEARCH.md", "THIRD_PARTY.md", "LICENSE"]
STARTERS = {
    "START-HERE.txt": GUIDE,
    "Start.cmd": '@echo off\r\ncd /d "%~dp0"\r\nnode scripts\\serve.mjs\r\nif errorlevel 1 pause\r\n',
    "Start.command": '#!/bin/sh\ncd "$(dirname "$0")" || exit 1\nexec node scripts/serve.mjs\n',
}


def add(z, name, data):
    info = ZipInfo(PREFIX + name, (2026, 1, 1, 0, 0, 0))
    info.create_system = 3
    info.external_attr = (0o100755 if name == "Start.command" else 0o100644) << 16
    z.writestr(info, data, compress_type=ZIP_DEFLATED, compresslevel=6)


def main():
    for name in ["index.html", "models/face_landmarker.task", "models/pose_landmarker_lite.task",
                 "models/whisper/onnx/decoder_model_merged_quantized.onnx.1",
                 "wasm/ort-wasm-simd-threaded.jsep.wasm", "example.wav"]:
        if not (ROOT / "dist" / name).is_file():
            raise SystemExit("Run npm run build first. Missing " + name)
    TARGET.parent.mkdir(exist_ok=True)
    with ZipFile(TARGET, "w") as package:
        for name, data in STARTERS.items():
            add(package, name, data)
        for name in FILES:
            data = (ROOT / name).read_text(encoding="utf-8")
            if name == "THIRD_PARTY.md":
                data = data.replace("public/", "dist/")
            if name == "RESEARCH.md":
                data = data.replace("](src/", "](https://github.com/jaredreser/Psychological-Microscopy/blob/v0.2.0/src/")
            add(package, name, data)
        for path in sorted((ROOT / "dist").rglob("*")):
            if path.is_file():
                name = path.relative_to(ROOT).as_posix()
                # Only ship build artifacts and the one synthetic audio track.
                allowed = (".js", ".mjs", ".css", ".woff", ".woff2", ".wasm", ".task",
                           ".onnx", ".onnx.0", ".onnx.1", ".json", ".txt", ".svg", ".html")
                if not name.endswith(allowed) and name != "dist/example.wav":
                    raise SystemExit("Unexpected build output: " + name)
                add(package, name, path.read_bytes())
    checksum = sha256(TARGET.read_bytes()).hexdigest() + "  " + TARGET.name
    TARGET.with_suffix(".zip.sha256").write_text(checksum + "\n", encoding="utf-8")
    print(checksum)


if __name__ == "__main__":
    main()
