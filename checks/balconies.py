"""Check individual apartment picking and 4K export on a live or local site."""
import os
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright
from immersive import BASE, settled


def swipe(page, dx, dy):
    cdp = page.context.new_cdp_session(page)
    for i in range(5):
        cdp.send("Input.dispatchTouchEvent", {
            "type": "touchStart" if not i else "touchMove",
            "touchPoints": [{"x": 160 + dx * i / 4, "y": 347 + dy * i / 4}],
        })
    cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    cdp.detach()


def run(browser):
    page = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True,
                            has_touch=True, reduced_motion="no-preference")
    page.set_default_timeout(75000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text[:800]) if m.type == "error" else None)
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)

    def outside(code, floor):
        page.locator(f'#scene[data-settled="close"][data-floor="{floor}"][data-wing="{code}"]').wait_for()
        assert code in page.locator("#hud .flatEnter").inner_text()
        assert page.locator("#hud .neighbour:visible").count() == 2
        assert not page.is_visible("#residence")
        assert page.locator("#frontage").is_visible()

    def capture(name):
        if os.getenv("PICKER_SHOTS"):
            page.screenshot(path=Path(os.environ["PICKER_SHOTS"]) / ("tour-" + name + ".jpg"), quality=93)

    try:
        page.goto(BASE + "#tower=view&level=42&wing=A1")
        outside("A1", 42)
        capture("A1")
        page.locator('#hud [data-action="focus:A2"]').tap()
        outside("A2", 42)
        capture("A2")
        swipe(page, -74, 0)
        outside("B1", 42)
        page.touchscreen.tap(36, 312)
        outside("A2", 42)
        swipe(page, 0, 17)
        page.wait_for_timeout(220)
        assert not page.is_visible("#residence")
        swipe(page, 0, -39)
        outside("A2", 43)
        assert parse_qs(urlsplit(page.url).fragment)["wing"] == ["A2"]
        page.reload()
        outside("A2", 43)
        print("PASS label, horizontal swipe, adjacent balcony, short swipe, vertical swipe and reload")
        page.goto(BASE + "#tower=crest&level=19&wing=E1")
        outside("E1", 19)
        assert "4 BHK" in page.locator(".flatEnter").inner_text()
        page.keyboard.press("ArrowDown")
        outside("E1", 18)
        assert "3 BHK" in page.locator(".flatEnter").inner_text()
        print("PASS World Crest follows E1 between floor plans")
        page.locator('#hud [data-action="tower:view"]').tap()
        page.locator('#scene[data-tower=view][data-settled=close]').wait_for()
        page.keyboard.press("ArrowLeft")
        outside("A1", 43)
        page.touchscreen.tap(162, 346)
        settled(page, "living")
        page.wait_for_selector('#walkScene[data-furniture="ready"]')
        assert parse_qs(urlsplit(page.url).fragment)["wing"] == ["A1"]
        page.wait_for_selector('#walkScene[data-view=plan]')
        capture("furnished-plan")
        page.locator('[data-walk=inside]').tap()
        page.wait_for_selector('#walkScene[data-view=inside]')
        settled(page, "living")
        capture("interior")
        print("PASS tower change, turning back to A1 and arrival into the selected flat")
        if os.getenv("CHECK_UHD"):
            from PIL import Image, ImageStat
            page.set_viewport_size(dict(width=960, height=540))
            if not page.locator('.qualityToggle.enabled').count():
                page.locator('.qualityToggle').tap()
            page.locator('#walkScene[data-resolution="3840×2160"][data-furniture="ready"]').wait_for()
            page.wait_for_load_state("networkidle")
            page.locator('[data-walk="options"]').tap()
            with page.expect_download(timeout=120000) as saved:
                page.locator('[data-walk="save"]').tap()
            still = saved.value
            target = Path(os.environ.get("PICKER_SHOTS", ".")) / "BuildSight-A1-4K.jpg"
            still.save_as(target)
            with Image.open(target) as photo:
                assert photo.size == (3840, 2160)
                assert min(ImageStat.Stat(photo).stddev) > 12
            print("PASS live 4K drawing buffer and decoded 3840 x 2160 JPEG")
        assert not errors, errors
    finally:
        if errors:
            print(errors)
        page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(args=["--enable-unsafe-swiftshader"])
        run(chromium)
        chromium.close()
