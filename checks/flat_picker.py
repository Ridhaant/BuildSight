"""Exercise flat selection, shared links and switching flats on a touch viewport."""
import os
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright
from immersive import BASE, activate, settled


def capture(page, name):
    if os.getenv("PICKER_SHOTS"):
        page.screenshot(path=Path(os.environ["PICKER_SHOTS"]) / ("picker-" + name + ".jpg"), quality=93)


def run(browser):
    page = browser.new_page(viewport={"width": 390, "height": 844},
                            is_mobile=True, has_touch=True, reduced_motion="reduce")
    page.set_default_timeout(45000)
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("console", lambda m: errors.append(m.text[:400]) if m.type == "error" else None)

    def pick(value):
        page.locator(f'#flatPicker [data-pick="{value}"]').tap()

    def state(**expected):
        current = parse_qs(urlsplit(page.url).fragment)
        for k, v in expected.items():
            assert current.get(k) == [v], (k, v, current)

    try:
        page.goto(BASE)
        page.locator("#intro [data-action=choose]").tap()
        pick("tower:view")
        page.select_option("#pickLevel", "42")
        pick("beds:3")
        assert page.locator(".flatCard").count() == 3
        page.select_option("#pickRoom", "kitchen")
        state(tower="view", level="42", beds="3", room="kitchen", section="flats")
        page.reload()
        page.locator("#flatPicker[open]").wait_for()
        assert page.locator(".flatCard").count() == 3
        assert page.input_value("#pickRoom") == "kitchen" and page.input_value("#pickLevel") == "42"
        print("PASS choose tower, floor, 3 BHK, starting room and reload")
        pick("visit:A2")
        settled(page, "kitchen")
        state(wing="A2", room="kitchen", section="walk")
        page.evaluate('window.originalCanvas=document.querySelector("#walkScene canvas.viewport")')
        capture(page, "kitchen")
        page.locator("[data-walk=choose]").tap()
        pick("tower:crest")
        page.select_option("#pickLevel", "30")
        pick("beds:4")
        page.select_option("#pickRoom", "living")
        pick("visit:E1")
        settled(page, "living")
        state(tower="crest", level="30", wing="E1", room="living", section="walk")
        assert page.evaluate('originalCanvas===document.querySelector("#walkScene canvas.viewport")')
        assert "4 BHK" in page.locator("[data-walk=choose]").inner_text()
        capture(page, "living")
        print("PASS World View A2 to World Crest E1 in one viewport")
        page.locator("[data-walk=choose]").tap()
        pick("tower:one")
        pick("close")
        state(tower="crest", level="30", wing="E1", section="walk")
        activate(page, '[data-walk="exit"]', True)
        page.locator('#scene[data-tower=crest][data-floor="30"][data-settled=close]').wait_for()
        page.locator('#hud [data-action="direct:E2"]').tap()
        settled(page)
        state(tower="crest", level="30", wing="E2", section="walk")
        assert not errors, errors
        print("PASS cancel, exit to same floor and enter another flat in one tap")
    finally:
        if errors:
            print(errors)
        page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(args=["--enable-unsafe-swiftshader"])
        run(chromium)
        chromium.close()
