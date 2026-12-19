# Psychological Microscopy

A browser-based, local-first tool for reviewing your own speech, facial movement, gestures, and timing. Inspired by Jared Edward Reser’s [Psychological Microscopy](https://iteratedinsights.com/2026/01/05/psychological-super-resolution-what-ai-could-infer-from-minutes-of-interaction/) essay.

**Research prototype for personal reflection.** This app does not determine a person’s age, brain health, cognitive ability, unconscious intent, or psychiatric status from video. It is unsuitable for screening, diagnosis, hiring, education, insurance or other consequential decisions.

## Try it

Use **Explore sample session** to open a 14-second synthetic example. Select a possible restart, choose 0.5× speed, and press **Replay**. Switch to **Honest mirror** for observations, follow-up exercises, and links to the relevant moments. Select **Measurements** for the signal summaries and event log.

For a real session, choose one of these modes.

- **Upload video** accepts short single-person MP4, WebM or compatible MOV files up to three minutes and 512 MB. Codec support depends on the browser.
- **Record yourself** opens a webcam and microphone preview before recording.
- **Guided interview** collects a sequence of read-aloud, word finding, narrative and movement samples. An optional follow-up prompt adapts to audio gaps. This branch uses a simple rule.

Use desktop Chrome or Edge with WebCodecs and WebGL. HTTPS or a loopback address is required. Start with 20–30 seconds, steady lighting, a quiet room, and both wrists visible. Full frame analysis may take longer than playback. Optional English speech recognition loads an additional ~64 MB of browser assets.

## Run locally

Install [Node.js](https://nodejs.org/) 22.18 or later (24 recommended), Git and curl. Then run

```sh
git clone https://github.com/jaredreser/Psychological-Microscopy.git
cd Psychological-Microscopy
npm ci
npm run build
npm start
```

Open [127.0.0.1:4174](http://127.0.0.1:4174/). The server binds only to loopback. After the first build the app, including English speech recognition, runs with the internet disconnected. The build fetches pinned model data from Google and Hugging Face, verifies hashes, and bundles local fonts and runtimes. Do not open index.html as a file.

For development, run `npm run dev`. Run `npm test` for the signal, transcript, comparison and privacy checks. The Vite build emits a relative-path static site in `dist/`. Serve the contents at an HTTPS origin or subdirectory, with standard JavaScript, module and WebAssembly MIME types. Only the optional coaching endpoint requires the Node server.

## How to use the results

1. **Inspect.** Play at 0.25× to 2×, step by decoded timestamp, zoom the timeline and toggle landmarks, body paths and short motion trails. The timeline shows relative shapes, with each trace independently scaled. Arrow keys step through frames and Space toggles playback when no control has focus.
2. **Check the evidence.** Replay events with context. Dismiss false positives, add notes, and select a transcript word to fix an error. Typing two words in place of one splits its estimated time span and reruns repeat detection.
3. **Compare.** Save a summary locally. After three earlier summaries of the same session type and interview protocol, measures can be compared with your median from up to ten prior sessions. Keep one participant per browser profile. Similar tasks and recording conditions are essential.
4. **Take your data with you.** Export per-frame CSV, timed transcript, or detailed JSON. The report can also be printed. Saved summaries have no video and cannot reconstruct a session. Export before closing to retain detailed results.

## What is measured

| Signal | Estimate and limits |
| --- | --- |
| Audio | RMS energy in 10 ms windows, interior quiet gaps of at least 320 ms, short sounds, and approximate pitch from 40 ms periodic audio windows. Noise and gain matter. |
| Speech | English Whisper Tiny with word timing, candidate fillers and adjacent repetitions of up to four words. Independent acoustic checks can flag breaks inside a word interval. Whisper sometimes skips repetitions or invents words. |
| Face | 468 landmarks, relative eyelid and mouth opening, and nose speed. Blink candidates use a threshold based on the recording’s own eye opening. Camera position and lighting can change all of these. |
| Movement | Visible pose landmarks, horizontal wrist turns, possible pauses, average projected wrist speed and its first and second differences. Local pixel change helps reject tracking jitter. Derivatives are noisy. |
| Coordination | Speech and movement events within 450 ms are grouped for playback. This is an exploratory way to examine continuity and repair. Temporal proximity alone establishes no cause. |
| Interview | Per-prompt pace, first sound, quiet time, repeats and read-aloud alignment. Comparative rates become unstable on very short answers. |

These are unvalidated heuristics and model estimates. Counts may change with recording conditions, language, accent, disability or individual style. Missing signals should remain missing. A quiet interval cannot by itself identify a lapse in attention. A change from baseline has many possible explanations.

## Privacy

Only analyze yourself or a single consenting participant. The application processes media in browser memory. Public hosting involves normal requests for static files. No analytics or external media uploads are required. Closing the session releases its media URL. Camera and microphone tracks stop when a recording ends or is discarded.

**Save summary** stores only title, task, date, duration, ID and aggregate measures in localStorage on the current origin. This is unencrypted browser storage. Anyone with access to the browser profile can read it. Clear individual summaries under **Sessions**. Optional context stays out of saved summaries and file downloads. Exports can contain sensitive notes and transcripts. Keep all recordings and exports out of Git.

**Optional exercise selection** is disabled by default. The local Node server can read `OPENAI_API_KEY` from the server process environment. Keep it out of source files, Vite variables and browser code. The report then offers a per-request confirmation showing the seven numerical fields sent to OpenAI. No media, free text, context, names, or transcripts are sent. The provider may charge for this request. The app accepts only one of five predefined exercise identifiers and uses `store: false`. The static site has no key or cloud endpoint. All core features work without an API account.

## License

See [LICENSE](LICENSE) for project code and [third-party notices](THIRD_PARTY.md) for dependencies and assets.
