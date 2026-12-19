# Psychological Microscopy

[Open the app](https://jaredreser.github.io/Psychological-Microscopy/) · [Download the local edition](https://jaredreser.github.io/Psychological-Microscopy/downloads/v0.2.0/Psychological-Microscopy-local.zip) · [Release notes](https://github.com/jaredreser/Psychological-Microscopy/releases)

A browser-based, local-first tool for reviewing your own speech, facial movement, gestures, and timing. Inspired by Jared Edward Reser’s [Psychological Microscopy](https://iteratedinsights.com/2026/01/05/psychological-super-resolution-what-ai-could-infer-from-minutes-of-interaction/) essay.

**Research prototype for personal reflection.** This app cannot establish honesty, age, brain health, cognitive ability, unconscious intent, autism or psychiatric status from video. It is unsuitable for screening, diagnosis, hiring, education, insurance or other consequential decisions.

## Try it

Use **Explore sample session** to open a 14-second synthetic example. Select **Possible restart** at **00:03.26**, expand the event and choose **Compare 1× → 0.5× → 1×**. Listen for “the, the path.” Try labeling the moment and adding a note. In **Patterns → Face & voice**, see how often the same blinks line up with speech after a time shift. Switch to **Honest mirror** for observations, follow-up exercises, and links to the relevant moments. Select **Measurements** for the signal summaries and event log.

For a real session, choose one of these modes.

- **Upload video** accepts short single-person MP4, WebM or compatible MOV files up to three minutes and 512 MB. Codec support depends on the browser.
- **Record yourself** opens a webcam and microphone preview before recording.
- **Guided interview** offers three four-prompt protocols plus the exercises below. With transcription enabled, the app listens to up to 20 seconds of the second answer in a temporary local audio buffer. Whisper estimates the words. Simple rules pick a detail for an optional follow-up or invite you to rephrase repeated wording. If the result is unavailable, the follow-up uses the last prompt’s sound gaps and the protocol. You can finish at any point.

Use desktop Chrome or Edge with WebCodecs and WebGL. HTTPS or a loopback address is required. Start with 20–30 seconds, steady lighting, a quiet room, and both wrists visible. Full frame analysis may take longer than playback. English speech recognition is enabled initially. It loads an additional ~64 MB of browser assets on first use. Turn it off in Settings or the session dialog.

## Four guided exercises

Select **Try an exercise** on the home screen. After recording, **Patterns → Exercise** opens the comparison. The exercise can end early. Missing trials, words or usable frames limit what can be compared.

| Exercise | How to try it | What to check |
| --- | --- | --- |
| Write & retell | Write three to five points or use the example. Read them aloud, retell from memory, then shorten the explanation. | Compare wording, time and pauses. Check each idea as included, revised or omitted. If the local transcript is ready, the follow-up can revisit a point with little word overlap. A missing word can be a paraphrase. |
| Return to a thought | Learn a five-step routine. Tap after step two and continue. Try two more routines with three seconds of star counting, once with reminders and once without. | Open each continuation, pause when you start step three and choose **Mark step 3 here**. Compare your mark with the first sound, sustained voicing, word and possible step cue. Roles of the routines and order of the interrupted tasks vary. Practice, content, reading and button timing all matter. |
| Recall & confidence | Study a randomized four-tile scene. Describe it, choose three details, rate your confidence and revisit the least certain choice before seeing the answers. | Check the initial and final answers against the scene. “Unsure” is separate from a mismatch. The comparison uses selected answers. It cannot determine intent, honesty or memory ability. |
| Visual tracking | On a wide screen, use even light, keep your head still and follow the targets for about 42 seconds. The camera is used without a microphone. Stop if uncomfortable. | Six targets set the scale and three new targets check it. Only after all three checks match can the app compare later eye positions with broad screen regions. It also displays a coarse moving-target trace. This does not measure rapid eye movements or assess an injury. |

**Social mirror** can be used after any speaking exercise, a recording, an upload or the sample. Enter up to three intended ideas, predict how many will be remembered and rate your own clarity and confidence. With permission, hand the device to one willing listener. They can hear the selected clip at normal speed, flag a difficult moment and give their own account before seeing yours. Review the intended ideas together, allowing for paraphrases. The listener screen hides the answers during playback. Anyone with the device can exit to the session, so only share with a trusted person.

## Local edition

[Download the ZIP](https://jaredreser.github.io/Psychological-Microscopy/downloads/v0.2.0/Psychological-Microscopy-local.zip) and extract the entire archive. Install [Node.js](https://nodejs.org/) 22.18 or newer. Open the extracted folder and run `node scripts/serve.mjs` in a terminal, or use the Windows or macOS launcher. Open [127.0.0.1:4174](http://127.0.0.1:4174/) and keep the server window open. All models, runtimes, fonts and app files are included in this download. There is no package installation step. Stop the server with Ctrl+C.

## Build from source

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

Run `npm run package` with Python 3 available to produce a local ZIP and SHA-256 checksum under `release/`. To run the optional desktop regression suite, start the built server and run both `python3 tests/browser_smoke.py` and `python3 tests/exercises_browser.py` with Playwright for Python, Chromium and FFmpeg installed. You can set `CHROMIUM` to a browser executable and `APP` to a loopback URL. The suites use fake devices and synthesized speech. They block external browser requests and all HTTP methods other than GET and HEAD.

## How to use the results

1. **Inspect.** Play at 0.25× to 2×, step by decoded timestamp, zoom the timeline and toggle landmarks, body paths and short motion trails. The timeline shows relative shapes, with each trace independently scaled. Arrow keys step through frames and Space toggles playback when no control has focus.
2. **Check the evidence.** Replay events with context. Dismiss false positives or restore them under Dismissed. Label what you remember and add a note. **Patterns → Pauses** groups the quiet intervals by likely location. **Patterns → Repairs** lets you distinguish emphasis from a correction and record whether you returned to the same thought. Mark the actual return in Review. The next transcript word may occur much sooner. Select a transcript word to correct it. Typing two words in place of one splits its estimated time span and reruns repeat detection. Notes on removed flags are preserved at the original time.
3. **Compare.** Save a summary locally. After three earlier summaries of the same type and interview protocol, the chart and table compare available measures with your median from up to ten prior sessions. Select a bar for its date and value. Expand **Compare the same prompt** for task-specific measures. You can optionally include sleep, stress and energy and compare groups with at least three usable earlier values per group. Keep one participant per browser profile. The app cannot tell whether two uploads show the same participant or task. Similar tasks and recording conditions are essential.
4. **Take your data with you.** Export per-frame CSV, timed transcript, or detailed JSON. The report can also be printed. Saved summaries have no video and cannot reconstruct a session. Export before closing to retain detailed results.

## What is measured

| Signal | Estimate and limits |
| --- | --- |
| Audio | RMS energy in 10 ms windows, interior quiet gaps of at least 320 ms, short sounds, and approximate pitch from 40 ms periodic audio windows. Noise and gain matter. |
| Speech | English Whisper Tiny with word timing, candidate fillers, repetitions of up to four words directly or across one filler, and rephrasing cues such as “or rather.” Independent acoustic checks can flag breaks inside a word interval. Whisper sometimes skips repetitions or invents words. |
| Pace | Compare non-overlapping sets of five words within a task. Show a passage when at least four sets have usable timings and the longest takes at least 1.5 times the median and 700 ms longer. These exploratory thresholds have no clinical interpretation. |
| Face | 468 face landmarks, eyelid and mouth opening, brow-to-lid distance, mouth width and nose speed. Iris centers are used only in Visual tracking. Blink candidates use a threshold based on the recording’s own eye opening. Camera position and lighting can change all of these. |
| Movement | A cubic curve fitted over a 400 ms window estimates each wrist’s two-dimensional speed, acceleration and jerk. The app averages the available magnitudes, using frame height as the distance unit. Missing points, long gaps and absence of local pixel change can suppress estimates. Camera motion and tracking jitter can produce spikes. |
| Coordination | Compare lip opening with nearby sound energy and 39 shifts. Group speech and movement events within 450 ms for playback. Shift all blink candidates together against fixed speech events to see how often other alignments yield at least as many groups. These alignments overlap. The percentage is descriptive and establishes no cause. |
| Interview | Per-prompt pace, first sustained sound, first periodic sound, first estimated word excluding common fillers, quiet time, repeats and read-aloud alignment. Comparative rates become unstable on very short answers. |

These are unvalidated heuristics and model estimates. Counts may change with recording conditions, language, accent, disability or individual style. Missing signals should remain missing. A quiet interval cannot by itself identify a lapse in attention. A change from baseline has many possible explanations.

See [Research and measurement notes](RESEARCH.md) for timing rules, evidence, confounders and validation limits.

## Optional check-in

**Check-in** is independent of the video. The adult [PHQ-2](https://www.hiv.uw.edu/page/mental-health-screening/phq-2) and [GAD-2](https://www.hiv.uw.edu/page/mental-health-screening/gad-2) use only the two answers you enter for each questionnaire. A score of 3 or more out of 6 can prompt further assessment. No score establishes or rules out a condition. Answers are cleared on leaving Check-in and excluded from reports, summaries and requests.

The [memory and aging](https://www.nia.nih.gov/health/memory-loss-and-forgetfulness/memory-problems-forgetfulness-and-aging) and [head injury](https://www.cdc.gov/traumatic-brain-injury/signs-symptoms/index.html) pages offer questions for a clinician and safety information. Seek immediate medical care for sudden trouble speaking, confusion, weakness or other emergency warning signs. Do not wait for an analysis.

## Privacy

Only analyze yourself or a single consenting participant. The application processes media in browser memory. Public hosting involves normal requests for static files. No analytics or external media uploads are required. Closing the session releases its media URL. Camera and microphone tracks stop when a recording ends or is discarded.

**Save summary** stores title, task, date, duration, ID and aggregate measures, including per-prompt timing and manually marked return intervals, in localStorage on the current origin. Sleep, stress and energy are optional and off by default. Remove them later with **Sessions → select a summary → Remove saved context only**. This is unencrypted browser storage. Anyone with access to the profile and other scripts served from the same origin can read it. The online and offline addresses have separate histories. Use one address consistently. Clear individual summaries under **Sessions**. Age and focus stay out of saved summaries. All session context stays out of downloaded files. Listener feedback and the unspoken draft stay in memory only. JSON includes exercise answers, checked points, timing, annotations and transcripts, which may include words you read aloud. The per-frame CSV excludes raw landmarks and iris coordinates. Printed reports can include context. Keep all recordings and exports out of Git.

**Optional exercise selection** is disabled by default. The local Node server can read `OPENAI_API_KEY` from the server process environment. Keep it out of source files, Vite variables and browser code. The report then offers a per-request confirmation showing the seven numerical fields sent to OpenAI. No media, free text, context, names, or transcripts are sent. The provider may charge for this request. The app accepts only one of five predefined exercise identifiers and uses `store: false`. The static site has no key or cloud endpoint. All core features work without an API account.

## License

See [LICENSE](LICENSE) for project code and [third-party notices](THIRD_PARTY.md) for dependencies and assets.
