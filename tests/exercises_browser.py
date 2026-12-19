"""End-to-end exercise checks against a built, local copy. Uses only simulated devices."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
from browser_smoke import APP, BROWSER, VOICE, local_only, forbidden, errors, check_sizes, media_ready

def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=BROWSER, args=[
            "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream",
            "--use-file-for-fake-audio-capture=" + str(VOICE), "--enable-unsafe-swiftshader"
        ])
        ctx = browser.new_context(service_workers="block", viewport={"width":1370,"height":930})
        ctx.route("**/*", local_only)
        page = ctx.new_page()
        page.set_default_timeout(12000)
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("response", lambda r: errors.append((r.status,r.url)) if r.status>=400 else None)
        page.add_init_script("""
          const media=navigator.mediaDevices;
          const get=media.getUserMedia.bind(media);
          window.tracks=[];
          media.getUserMedia=async opts=>{
            const stream=await get(opts);
            tracks.push(...stream.getTracks());
            return stream;
          }
        """)
        page.goto(APP,wait_until="networkidle")
        btn=lambda n:page.get_by_role("button",name=n,exact=True)
        text=lambda n:page.get_by_text(n,exact=True)
        read=lambda:page.evaluate("({...localStorage})")
        def snap(name):
            if os.getenv("CAPTURE"):
                page.wait_for_timeout(180)
                page.screenshot(path=str(Path(os.environ["CAPTURE"])/(name+".png")),full_page=True)
        def sizes():
            check_sizes(page)
            page.set_viewport_size({"width":1370,"height":930})
        def choose(name):
            btn("Try an exercise").click()
            text(name).click()
            expect(page.get_by_label("Interview type")).to_have_value(name)
        def record(audio=True):
            if audio:
                page.get_by_text("Transcribe in English").click()
                page.get_by_text("Track upper body and wrists").click()
            page.locator(".consent input").check()
            btn("Preview camera").click()
            btn("Start recording").click()
            assert page.evaluate("tracks.filter(x=>x.readyState==='live').length")== (2 if audio else 1)
            if not audio:
                assert page.evaluate("tracks.filter(x=>x.readyState==='live')[0].kind")== "video"
        def analyzed():
            page.locator(".study-summary").wait_for(timeout=180000)
            assert page.evaluate("tracks.every(x=>x.readyState==='ended')")
            sizes()
        def close():
            btn("New session").click()
            btn("Close session").click()
            expect(btn("Try an exercise")).to_be_visible()
        def export():
            btn("Export").click()
            with page.expect_download() as dl:
                page.locator("dialog button").filter(has_text="Report,").click()
            content=dl.value.path().read_text()
            btn("Close").click()
            return json.loads(content)
        try:
            if os.getenv("ONLY") in (None,"sample"):
                btn("Method").click()
                for toggle in page.locator(".method-sources summary").all():
                    toggle.click()
                expect(page.locator(".method-sources a")).to_have_count(9)
                sizes()
                btn("Workspace").click()
                btn("Explore sample session").click()
                btn("All tracks").click()
                expect(page.locator(".frame-readings")).to_contain_text("Brow to lid")
                expect(page.locator(".frame-readings")).to_contain_text("Mouth width")
                btn("Patterns").click()
                expect(page.locator(".pause-row")).to_have_count(4)
                snap("pauses")
                sizes()
                page.locator(".pause-bars button").first.click()
                btn("Show all gaps").click()
                btn("Face & voice").click()
                expect(page.locator(".shift-comparison")).to_contain_text("58%")
                snap("timing")
                sizes()
                btn("Repairs").click()
                expect(page.locator(".repair-row")).to_have_count(2)
                btn("Review repair").first.click()
                btn("Compare 1× → 0.5× → 1×").click()
                media_ready(page.locator("audio"),"a=>a.playbackRate===0.5")
                media_ready(page.locator("audio"),"a=>a.playbackRate===1 && a.paused")
                page.get_by_text("Review a possible repair").click()
                page.get_by_label("What happened?").select_option("Restart")
                page.get_by_label("How did it continue?").select_option("Same thought")
                page.get_by_role("button",name="Mark return at").click()
                btn("Patterns").click()
                btn("Repairs").click()
                expect(page.locator(".repair-row").first).to_contain_text("Your return")
                snap("repairs")
                btn("Social mirror").click()
                page.locator(".social textarea").fill("A private target\nThe path by the river")
                page.locator(".social select").first.select_option("1")
                for f in page.locator(".social fieldset").all():
                    f.locator("input").nth(2).check()
                expect(btn("Open listener screen")).to_be_disabled()
                page.locator(".social input[type=checkbox]").check()
                snap("speaker")
                sizes()
                btn("Open listener screen").click()
                assert "A private target" not in page.locator("dialog").inner_text()
                btn("I agree to take part").click()
                btn("Play clip at 1×").click()
                btn("Hard to follow here").click()
                assert page.locator("dialog audio").evaluate("a=>a.playbackRate")==1
                page.locator("dialog textarea").wait_for(timeout=25000)
                page.locator("dialog textarea").fill("Listener private memory")
                for f in page.locator("dialog fieldset").all():
                    f.locator("input").nth(3).check()
                btn("Finish feedback").click()
                btn("Speaker · Reveal comparison").click()
                page.get_by_label("Listener recall for point 1").select_option("Not mentioned")
                page.get_by_label("Listener recall for point 2").select_option("Recalled")
                expect(page.locator(".social")).to_contain_text("1 of 2 fully recalled")
                snap("listener")
                sizes()
                data=export()
                assert data["analysis"]["repairs"][0]["returnMs"]>0
                assert "A private target" not in json.dumps(data)
                assert "Listener private memory" not in json.dumps(data)
                assert not read()
                btn("Clear feedback").click()
                btn("Clear both").click()
                expect(page.locator(".social textarea")).to_have_value("")
                btn("New session").click()
                print("Replay speeds, marked repairs, pause and chance controls, blind listener and privacy passed.")
            if os.getenv("ONLY") in (None,"write"):
                choose("Write & retell")
                expect(btn("Preview camera")).to_be_disabled()
                page.locator("dialog textarea").fill("Private thought A\nPrivate thought B\nPrivate thought C")
                text("Session context · optional").click()
                page.get_by_label("Last night’s sleep").select_option("Less than usual")
                page.get_by_label("Age range").select_option("40–49")
                record()
                btn("Hide draft").click()
                expect(page.locator("dialog")).not_to_contain_text("Private thought")
                btn("Shorten it").click()
                page.wait_for_timeout(1400)
                btn("Optional follow-up").click()
                btn("Finish & analyze").click()
                analyzed()
                page.get_by_label("Review point 1").select_option("Revised")
                page.get_by_label("Review point 2").select_option("Omitted")
                page.get_by_label("Review point 3").select_option("Included")
                expect(page.locator(".study-summary")).to_contain_text("2 of 3")
                snap("writing")
                data=export()
                assert "Private thought" not in json.dumps(data) and "Less than usual" not in json.dumps(data)
                # Real video (fake input), with a non-zero start. The first frame
                # of a different prompt must not appear while the clip seeks.
                btn("Social mirror").click()
                page.locator(".social select").nth(0).select_option("retell")
                page.locator(".social textarea").fill("Secret point")
                page.locator(".social select").nth(1).select_option("1")
                for field in page.locator(".social fieldset").all():
                    field.locator("input").nth(3).check()
                page.locator(".social input[type=checkbox]").check()
                btn("Open listener screen").click()
                btn("I agree to take part").click()
                expect(btn("Play clip at 1×")).to_be_enabled()
                video=page.locator("dialog video")
                expect(video).to_be_visible()
                assert abs(video.evaluate('e=>e.currentTime')-data["chapters"][1]["t"])<.06
                btn("Play clip at 1×").click()
                page.locator("dialog textarea").wait_for(timeout=6500)
                btn("Close").click()
                btn("Patterns").click()
                btn("Save summary").click()
                expect(page.locator("dialog input[type=checkbox]")).not_to_be_checked()
                btn("Save on this device").click()
                saved=json.loads(read()["pm-local-v1"])[0]
                assert len(saved["tasks"])==3 and "tags" not in saved
                btn("Saved").click()
                page.locator("dialog input[type=checkbox]").check()
                btn("Save on this device").click()
                saved=json.loads(read()["pm-local-v1"])[0]
                assert saved["tags"]=={"sleep":"Less than usual"}
                assert "Private thought" not in json.dumps(saved) and "40–49" not in json.dumps(saved)
                btn("Sessions").click()
                page.locator(".history-row").first.click()
                text("Compare the same prompt").click()
                expect(page.locator("dialog")).to_contain_text("From memory")
                # A failed storage update must not falsely indicate removal.
                page.evaluate('''() => {
                    window.originalWrite=Storage.prototype.setItem;
                    Storage.prototype.setItem=()=>{ throw new Error('Full') };
                }''')
                btn("Remove saved context only").click()
                expect(text("Could not update browser storage.")).to_be_visible()
                page.evaluate("() => { Storage.prototype.setItem=window.originalWrite }")
                page.locator("dialog").last.get_by_role("button",name="Close",exact=True).click()
                expect(btn("Remove saved context only")).to_be_visible()
                btn("Remove saved context only").click()
                assert "tags" not in json.loads(read()["pm-local-v1"])[0]
                expect(btn("Remove saved context only")).to_have_count(0)
                btn("Close").click()
                btn("Workspace").click()
                close()
                print("Writing, retelling, compression, manual paraphrase, opt-in history and draft exclusion passed.")
            if os.getenv("ONLY") in (None,"adaptive"):
                # Fake speech is about a walk. This unrelated first point
                # deliberately has no word overlap with that response.
                choose("Write & retell")
                page.locator("dialog textarea").fill("Zebras gallop.\nRiver path.\nWalking home.")
                page.get_by_text("Track upper body and wrists").click()
                page.locator(".consent input").check()
                btn("Preview camera").click()
                btn("Start recording").click()
                btn("Hide draft").click()
                page.wait_for_timeout(9500)
                btn("Shorten it").click()
                btn("AI follow-up").click(timeout=60000)
                expect(page.locator(".study-cue")).to_contain_text("Try point 1 again")
                btn("Finish & analyze").click()
                analyzed()
                expect(page.locator(".pattern-panel")).to_contain_text("Try point 1 again")
                btn("Review follow-up").click()
                expect(page.locator(".review-cue")).to_contain_text("Try point 1 again")
                assert "Zebras" not in json.dumps(export())
                close()
                print("On-device follow-up targeted an unmatched idea and stayed attached to the replay.")
            if os.getenv("ONLY") in (None,"recall"):
                choose("Recall & confidence")
                record()
                expect(page.locator(".scene>div")).to_have_count(4)
                snap("scene")
                btn("Hide tiles").click()
                expect(page.locator(".scene")).to_have_count(0)
                btn("Answer questions").click()
                q=[]
                for i,conf in enumerate(["75","25","100","50"]):
                    q.append(page.locator(".answer-card strong").inner_text())
                    page.locator(".answer-card button").nth(1 if i==3 else 0).click()
                    page.get_by_label("Confidence in your choice").select_option(conf)
                    if i<3:btn("Save answer").click()
                assert q[3]==q[1]
                btn("Finish & analyze").click()
                analyzed()
                expect(page.locator(".fact-result")).to_have_count(3)
                assert len(page.locator(".fact-result .row button").all())==4
                snap("recall")
                answers=export()["analysis"]["exercise"]
                assert answers[1]["changed"] and answers[1]["final"]["confidence"]==50
                close()
                print("Known-answer task and adaptive revision passed.")
            if os.getenv("ONLY") in (None,"return"):
                choose("Return to a thought")
                record()
                for index in range(3):
                    if index:btn("Start routine").click()
                    btn("Finished step 2").click()
                    if index:
                        expect(page.locator(".star-task")).to_be_visible()
                        snap("stars")
                    expect(page.locator(".study-cue")).to_contain_text("Continue ·",timeout=7000)
                    if index<2:btn("Next routine").click()
                page.wait_for_timeout(1350)
                btn("Finish & analyze").click()
                analyzed()
                snap("return")
                btn("Find step 3").first.click()
                btn("Next frame").click()
                btn("Mark step 3 here").click()
                btn("Patterns").click()
                expect(btn("Review return")).to_have_count(1)
                trials=export()["analysis"]["exercise"]["returns"]
                assert trials[0]["marked"]>=0
                assert len(trials)==3 and all(2900<=x["duration"]<=3450 for x in trials[1:])
                close()
                print("Control, both timed interruptions and confirmed step-three return passed.")
            if os.getenv("ONLY") in (None,"discard"):
                # Simulate an unplugged camera with a discard decision open.
                choose("Visual tracking")
                record(False)
                page.wait_for_timeout(1300)
                page.keyboard.press("Escape")
                expect(btn("Keep recording")).to_be_visible()
                page.evaluate("tracks.forEach(track=>track.stop())")
                expect(btn("Analyze recording")).to_be_visible()
                expect(page.locator(".study-summary")).to_have_count(0)
                btn("Discard").click()
                expect(btn("Try an exercise")).to_be_visible()
                print("An ended camera waits for confirmation before analyzing.")
            if os.getenv("ONLY") in (None,"tracking"):
                choose("Visual tracking")
                record(False)
                expect(page.locator(".target-stage")).to_be_visible()
                snap("targets")
                page.locator(".target-stage").get_by_text("Look at the empty ring opposite the dot").wait_for(timeout=38000)
                snap("opposite")
                analyzed()
                expect(text("Direction results withheld. You can still replay the recording and compare it with each target.")).to_be_visible()
                snap("tracking")
                data=export()
                assert not data["analysis"]["exercise"]["valid"] and data["analysis"]["exercise"]["rows"]==[]
                assert len(data["chapters"])==18 and data["chapters"][-1]["key"]=="sweep"
                btn("Honest mirror").click()
                expect(page.locator(".stat-grid")).to_contain_text("Direction estimates")
                expect(page.locator(".stat-grid")).not_to_contain_text("Words / min")
                expect(btn("Social mirror")).to_have_count(0)
                close()
                print("Camera-only tracking, timing and withholding on missing face passed.")
            assert not errors,errors
            assert not forbidden,forbidden
            print("PASS. No submitted data, external requests or page errors.")
        except Exception:
            print(page.locator("body").inner_text()[-900:])
            print("Page errors",errors,"Forbidden requests",forbidden)
            snap("failed")
            raise
        finally:
            browser.close()
if __name__=="__main__":
    main()
