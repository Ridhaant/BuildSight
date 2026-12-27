"""Exercise floor selection, the furnished plan and lighting on a phone viewport."""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

from immersive import BASE, check_link, settled


def verify(browser):
    page = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True,
                            reduced_motion="no-preference")
    page.set_default_timeout(110000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text[:500]) if m.type == "error"
            or "INVALID_OPERATION" in m.text else None)
    page.on("response", lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)

    def tap(action):
        page.locator(f'button[data-walk="{action}"]:visible').first.tap()

    def ready(view, room):
        page.wait_for_selector(f'#walkScene[data-view="{view}"][data-moving="no"][data-location="{room}"]')
        settled(page, room)
        check_link(page, "view", 42, room)
        assert page.evaluate("window.original === document.querySelector('canvas.viewport')")
        assert not page.locator("#residence iframe, #residence video").count()

    def screenshot(name):
        if os.getenv("PICKER_SHOTS"):
            page.screenshot(path=Path(os.environ["PICKER_SHOTS"]) / ("BuildSight-" + name + ".jpg"), quality=96)

    try:
        page.goto(BASE + "#tower=view&level=42&wing=A1")
        page.locator('#scene[data-settled=close][data-wing=A1]').wait_for()
        screenshot("tower")
        page.locator('#hud .flatEnter').tap()
        page.locator('#residence.insideHome #walkScene[data-furniture=ready][data-view=plan]').wait_for()
        page.wait_for_load_state("networkidle")
        page.wait_for_function("!document.getElementById('walkScene').getAnimations().length")
        page.evaluate("window.original=document.querySelector('canvas.viewport')")
        ready("plan", "living")
        assert "plan=1" in page.url and "hour=17" in page.url
        screenshot("furnished")
        scene = page.locator("#walkScene")
        scene.evaluate("""host=>{
           window.flight=new Set()
           window.sizes=new Set()
           new MutationObserver(()=>{
              if (host.dataset.view!=='flight')return
              flight.add(host.dataset.camera)
              sizes.add(host.dataset.resolution)
           }).observe(host,{attributes:true,attributeFilter:['data-camera']})
        }""")
        tap("hour:20")
        page.wait_for_selector('#walkScene[data-hour="20"]')
        tap("lamps")
        page.wait_for_selector('#walkScene[data-lamps=off]')
        assert "lights=0" in page.url
        tap("lamps")
        page.wait_for_selector('#walkScene[data-lamps=on]')
        assert "lights=0" not in page.url
        # A1 is mirrored. The main bed is in the lower right of this portrait view.
        page.touchscreen.tap(245, 553)
        ready("inside", "main")
        assert "plan=1" not in page.url and "hour=20" in page.url
        samples, sizes = page.evaluate("[flight.size,[...sizes]]")
        assert samples >= 4, samples
        if "uhd=1" in page.url:
            assert sizes == ["1774×3840"], sizes
        print("PASS main bedroom, intermediate poses", samples, "buffers", sizes, flush=True)
        screenshot("night-suite")
        tap("light")
        slider = page.locator("#sunHour")
        slider.press("Home")
        page.wait_for_selector('#walkScene[data-hour="6"]')
        assert "hour=6" in page.url
        tap("hour:14")
        page.wait_for_selector('#walkScene[data-hour="14"]')
        assert "hour=" not in page.url
        tap("hour:17.75")
        page.wait_for_selector('#walkScene[data-hour="17.75"]')
        tap("plan")
        ready("plan", "main")
        page.touchscreen.tap(115, 472)
        ready("inside", "living")
        assert "hour=17.75" in page.url
        screenshot("sunset")
        tap("plan")
        ready("plan", "living")
        camera = scene.get_attribute("data-camera")
        page.mouse.move(148, 391)
        page.mouse.down()
        page.mouse.move(216, 415, steps=6)
        page.mouse.up()
        page.wait_for_function("p=>document.getElementById('walkScene').dataset.camera!==p", arg=camera)
        ready("plan", "living")
        tap("inside")
        ready("inside", "living")
        assert not errors, errors
        print("PASS plan rotation, slider, lights, sunset, room selection and return on the same canvas")
    finally:
        page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--use-angle=d3d11", "--ignore-gpu-blocklist"]
                                     if os.name == "nt" else ["--enable-unsafe-swiftshader"])
        verify(browser)
        browser.close()
