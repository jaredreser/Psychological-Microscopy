"""Desktop regression suite against a running loopback server.

Uses Playwright for Python, Chromium and ffmpeg. No real camera or user media.
The test blocks all external requests and all requests with bodies.
"""
import json
import os
import shutil
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright, expect

APP = os.getenv("APP", "http://127.0.0.1:4174/").rstrip("/") + "/"
assert urlparse(APP).hostname in {"127.0.0.1", "localhost"}
VOICE = Path(__file__).resolve().parents[1] / "public" / "example.wav"
BROWSER = os.getenv("CHROMIUM") or shutil.which("chromium")
forbidden, errors = [], []


def local_only(route):
    req = route.request
    if req.method not in ("GET", "HEAD") or not req.url.startswith((APP, "data:", "blob:")):
        forbidden.append((req.method, req.url))
        route.abort()
    else:
        route.continue_()


def check_sizes(page):
    for width in [320, 390, 710, 711, 768, 850, 980, 1024, 1440]:
        page.set_viewport_size({"width": width, "height": 950})
        excess = page.evaluate("document.documentElement.scrollWidth - innerWidth")
        if excess > 1:
            print("Overflow", width, excess, page.evaluate("""Array.from(document.querySelectorAll('body *'))
                .filter(e=>e.getBoundingClientRect().right>innerWidth+1)
                .map(e=>e.nodeName+'.'+e.className).slice(0,8)"""))
        assert excess <= 1, (width, excess)


def media_ready(locator, expression):
    for _ in range(100):
        if locator.evaluate(expression):
            return
        locator.page.wait_for_timeout(80)
    raise AssertionError(expression)


def main():
    with tempfile.TemporaryDirectory() as folder, sync_playwright() as pw:
        # The camera ends 1.6 s before the audio. A recording under load
        # can have a valid final answer after the last decoded video frame.
        file = Path(folder) / "synthetic.webm"
        subprocess.run([
            "ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i", "color=0x494770:s=320x180:r=12:d=12.2",
            "-i", str(VOICE), "-t", "13.8", "-c:v", "libvpx", "-c:a", "libopus", str(file)
        ], check=True)
        browser = pw.chromium.launch(executable_path=BROWSER, args=[
            "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream",
            "--use-file-for-fake-audio-capture=" + str(VOICE), "--enable-unsafe-swiftshader",
        ])
        context = browser.new_context(service_workers="block")
        context.route("**/*", local_only)
        page = context.new_page()
        page.add_init_script("""
            window.captureTracks = []
            window.previewAtStart=[]
            const startRecorder=MediaRecorder.prototype.start
            MediaRecorder.prototype.start = function(...args){
              if(this.stream.getVideoTracks().length)
                window.previewAtStart.push(document.querySelector('.capture-video video').readyState)
              return startRecorder.apply(this,args)
            }
            const media = navigator.mediaDevices
            if (media) {
              const get = media.getUserMedia.bind(media)
              media.getUserMedia = async options => {
                const stream = await get(options)
                window.captureTracks.push(...stream.getTracks())
                return stream
              }
            }
        """)
        page.set_default_timeout(15000)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("response", lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)
        page.goto(APP, wait_until="networkidle")
        btn = lambda name: page.get_by_role("button", name=name, exact=True)
        text = lambda value: page.get_by_text(value, exact=True)
        read = lambda: page.evaluate("({...localStorage})")
        check_sizes(page)
        btn("Check-in").click()
        check_sizes(page)
        for index, score in enumerate([1, 2, 3, 1]):
            page.locator("fieldset").nth(index).locator("input").nth(score).check()
        expect(text("PHQ-2 · 3 of 6")).to_be_visible()
        expect(text("GAD-2 · 4 of 6")).to_be_visible()
        btn("Memory and aging").click()
        page.locator(".check-in input[type=checkbox]").first.check()
        expect(text("A question to bring to your next visit")).to_be_visible()
        btn("Head injury").click()
        expect(text("Seek emergency medical care now for danger signs.")).to_be_visible()
        btn("Workspace").click()
        btn("Check-in").click()
        expect(page.locator("input:checked")).to_have_count(0)
        assert not read()
        print("Check-in, reset and local privacy passed.")
        btn("Workspace").click()
        btn("Explore sample session").click()
        expect(text("Morning walk")).to_be_visible()
        check_sizes(page)
        page.get_by_label("Playback speed").select_option("0.5")
        btn("All tracks").click()
        expect(page.locator(".frame-readings")).to_contain_text("RMS")
        page.locator(".markers button").first.click()
        expect(page.locator(".event.selected")).to_contain_text("Blink candidate")
        page.get_by_label("Filter events").select_option("Possible restart")
        expect(page.locator(".event-head")).to_have_count(2)
        page.locator(".event-head").first.click()
        btn("Replay").click()
        media_ready(page.locator("audio"), "v=>v.currentTime > 2.8")
        btn("Pause").click()
        assert page.locator("audio").evaluate("a=>a.playbackRate") == .5
        page.get_by_label("What do you remember?").select_option("Emphasizing a point")
        page.get_by_label("Annotation").fill("Private note")
        btn("Save note").click()
        btn("Dismiss").click()
        expect(page.locator(".event-head")).to_have_count(1)
        page.get_by_label("Filter events").select_option("Dismissed")
        page.locator(".event-head").first.click()
        btn("Restore").click()
        expect(page.locator(".event-head")).to_have_count(0)
        btn("Zoom in").click()
        expect(page.get_by_label("Pan timeline")).to_be_visible()
        btn("Zoom out").click()
        btn("Honest mirror").click()
        expect(text("Private note")).to_be_visible()
        check_sizes(page)
        page.locator(".reflections button").first.click()
        expect(page.get_by_label("Annotation")).to_have_value("Private note")
        btn("Transcript").click()
        page.locator(".wordflow button").filter(has_text="the,").first.click()
        page.get_by_label("Correct word").fill("my")
        btn("Apply correction").click()
        btn("Measurements").click()
        check_sizes(page)
        expect(page.locator("table").last).to_contain_text("Private note")
        assert not read()
        btn("New session").click()
        print("Synthetic replay, note preservation, correction and responsive layouts passed.")
        text("Upload video").click()
        page.locator("input[type=file]").set_input_files(
            {"name":"broken.mp4","mimeType":"video/mp4","buffer":b"invalid video"})
        page.locator(".consent input").check()
        btn("Analyze video").click()
        expect(page.locator("dialog [role=alert]")).to_contain_text("This file could not be read")
        btn("Back").click()
        assert not read()
        text("Upload video").click()
        page.locator("input[type=file]").set_input_files(file)
        expect(btn("Analyze video")).to_be_disabled()
        page.locator(".consent input").check()
        btn("Analyze video").click()
        page.locator(".workspace").wait_for(timeout=120000)
        btn("Transcript").click()
        page.locator(".wordflow").wait_for(timeout=120000)
        assert page.locator(".wordflow button").count() >= 20
        btn("Export").click()
        for label, suffix in [("Report,", ".json"), ("Frame measurements", ".csv"), ("Timed transcript", ".txt")]:
            with page.expect_download() as download:
                page.locator("dialog button").filter(has_text=label).click()
            obj = download.value
            assert obj.suggested_filename.endswith(suffix)
            data = obj.path().read_text()
            if suffix == ".json":
                result = json.loads(data)
                assert len(result["words"]) >= 20
                assert result["duration"] > 13.6
                assert any("audio continues" in x for x in result["warnings"])
                assert result["measures"]["Face coverage (%)"] == 0
                assert result["measures"]["Wrist turns / min"] is None
                assert "context" not in result
            elif suffix == ".csv":
                assert len(data.splitlines()) >= 130
            else:
                assert "walk" in data.lower()
        btn("Close").click()
        assert not read()
        btn("Save summary").click()
        btn("Save on this device").click()
        state = json.loads(read()["pm-local-v1"])
        assert len(state) == 1 and set(state[0]) == {"id","kind","name","date","measures","duration"}
        btn("Sessions").click()
        btn("Delete Uploaded video").click()
        btn("Delete summary").click()
        assert json.loads(read()["pm-local-v1"]) == []
        btn("Workspace").click()
        btn("New session").click()
        btn("Close session").click()
        print("Local analysis, bundled transcription, downloads and history privacy passed.")
        # A sample history is isolated to this fresh, nonpersistent profile.
        saved = state[0]
        records = [
            {**saved, "date": f"2025-02-0{i}T19:00:00.000Z", "id": str(i),
             "name": f"Take {i}", "measures": {**saved["measures"], "Quiet time (%)": i*5}}
            for i in [4, 3, 2, 1]
        ]
        page.evaluate("v=>localStorage.setItem('pm-local-v1', JSON.stringify(v))", records)
        page.reload()
        btn("Sessions").click()
        text("Take 4").click()
        expect(page.locator(".bars button")).to_have_count(4)
        expect(page.locator(".chart-value b")).to_have_text("20")
        page.locator(".bars button").first.click()
        expect(page.locator(".chart-value b")).to_have_text("5")
        page.get_by_label("Chart measure").select_option("Words / min")
        expect(page.locator(".chart-value b")).to_have_text(str(saved["measures"]["Words / min"]))
        btn("Close").click()
        btn("Workspace").click()
        print("Matching session history chart and metric selection passed.")
        text("Record yourself").click()
        page.locator(".consent input").check()
        btn("Preview camera").click()
        btn("Start recording").click()
        assert page.evaluate("captureTracks.length===2 && captureTracks.every(t=>t.readyState==='live')")
        btn("Close").click()
        btn("Discard").click()
        assert page.evaluate("captureTracks.every(t=>t.readyState==='ended')")
        text("Guided interview").click()
        page.locator(".consent input").check()
        btn("Preview camera").click()
        btn("Start recording").click()
        btn("Next prompt").click()
        # Feed a full synthetic utterance to the second prompt via fake audio.
        page.wait_for_timeout(9500)
        btn("Next prompt").click()
        btn("Next prompt").click()
        btn("AI follow-up").click(timeout=60000)
        expect(page.locator(".prompt")).to_contain_text("second answer")
        page.keyboard.press("Escape")
        page.keyboard.press("Escape")
        expect(btn("Keep recording")).to_be_visible()
        assert page.evaluate("captureTracks.filter(t=>t.readyState==='live').length===2")
        btn("Keep recording").click()
        btn("Finish & analyze").click()
        page.locator(".workspace").wait_for(timeout=150000)
        assert page.evaluate("captureTracks.length===4 && captureTracks.every(t=>t.readyState==='ended')")
        assert page.evaluate("previewAtStart.length===2 && previewAtStart.every(n=>n>=2)")
        assert page.locator(".chapters button").count() == 5
        page.locator(".chapters button").last.click()
        expect(page.locator(".review-cue")).to_contain_text("second answer")
        page.locator(".chapters button").first.click()
        media_ready(page.locator("video"), "v=>v.seekable.length > 0")
        btn("Next frame").click()
        assert page.locator("video").evaluate("v=>v.currentTime") > 0
        btn("New session").click()
        btn("Close session").click()
        expect(btn("Explore sample session")).to_be_visible()
        assert not forbidden, forbidden
        assert not errors, errors
        browser.close()
        print("Guided recording, adaptive follow-up and frame stepping passed.")
        print("PASS. No external requests, submitted data or unhandled page errors.")


if __name__ == "__main__":
    main()
