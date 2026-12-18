"""Exercise the Mumbai tower explorer with desktop input and emulated touch.

Run with the local preview or pass the GitHub Pages URL as the first argument.
"""
import sys
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright


BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8789/").split("#")[0]
COUNTS = {"one": 78, "view": 79, "crest": 60}


def act(page, action, container="", touch=False):
    control = page.locator(f'{container} [data-action="{action}"]:visible')
    control.tap() if touch else control.click()


def check_level(page, tower, level):
    scene = f'#scene[data-tower="{tower}"][data-floor="{level}"]'
    page.locator(scene).wait_for()
    assert page.locator("#hud .chosen").text_content() == f"{level:02}", page.url
    assert page.locator("#hud .levelBox h1").inner_text() == f"Level {level:02}", page.url
    args = parse_qs(urlsplit(page.url).fragment)
    assert args["tower"] == [tower] and args["level"] == [str(level)], page.url


def swipe_once(client, direction):
    # One finger travels a little over the 30 CSS pixel floor threshold.
    for i in range(6):
        client.send("Input.dispatchTouchEvent", {
            "type": "touchStart" if i == 0 else "touchMove",
            "touchPoints": [{"x": 164, "y": 378 - direction * i * 8}],
        })
    client.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})


def check_motion(page, mobile):
    if mobile:
        client = page.context.new_cdp_session(page)
        act(page, "tower:one", "#markers", touch=True)
    else:
        page.mouse.move(140, 360)
        page.mouse.wheel(0, -120)
    check_level(page, "one", 51)

    # Measure in the browser to avoid counting Playwright round trips or
    # blocking the timing check on slow layout / screenshot operations.
    page.evaluate("""() => {
      const scene = document.querySelector('#scene')
      window.timing = []
      window.timingObserver = new MutationObserver(() => {
        timing.push([scene.dataset.phase, performance.now()])
      })
      timingObserver.observe(scene, {attributes:true, attributeFilter:['data-phase']})
    }""")
    for direction, expected in [(1, 52), (-1, 51)]:
        if mobile:
            swipe_once(client, direction)
        else:
            page.mouse.wheel(0, -120 * direction)
        check_level(page, "one", expected)
        if direction == 1:
            page.wait_for_timeout(330)
    page.locator('#scene[data-settled="browse"]').wait_for()
    before = page.locator("#sky").bounding_box()["width"]
    page.locator('#scene[data-settled="close"]').wait_for()
    after = page.locator("#sky").bounding_box()["width"]
    phases = page.evaluate("() => { timingObserver.disconnect(); return timing }")
    assert [phase for phase, _ in phases] == ["browse", "browse", "close"], phases
    delay = phases[-1][1] - phases[-2][1]
    assert 960 <= delay <= 1800, phases
    assert after > before > page.evaluate("originalWidth"), (before, after)
    assert page.evaluate("originalSky === document.querySelector('#sky')")
    check_level(page, "one", 51)
    print(f"PASS {'touch' if mobile else 'wheel'} step, reversal, zoom after {delay:.0f} ms", flush=True)

    # The ribbon now enters 3D, covered by immersive.py. The info control
    # preserves the documents, drawings and reference media.
    assert page.locator("#detail").evaluate("c => c.width >= c.clientWidth")
    assert page.locator("#camera").evaluate("el => getComputedStyle(el).visibility === 'hidden'")
    act(page, "info", "#hud", mobile)
    page.locator('#panel[open][data-section="floor"]').wait_for()
    assert "51" in page.locator("#panel-title").inner_text()
    assert "House of Contours" in page.locator("#panel").inner_text()
    assert "section=floor" in page.url
    saved = page.url
    page.reload()
    page.locator('#panel[open][data-section="floor"]').wait_for()
    check_level(page, "one", 51)
    assert page.url == saved
    assert "House of Contours" in page.locator("#panel").inner_text()
    act(page, "close", "#panel", mobile)
    print("PASS highlighted floor, detail panel, URL restoration", flush=True)


def check_inventory(page, mobile):
    total = 0
    for tower, count in COUNTS.items():
        act(page, "tower:" + tower, "#hud", mobile)
        act(page, "levels", "#hud", mobile)
        buttons = page.locator("#panel .numbers button")
        actions = buttons.evaluate_all("items => items.map(b => b.dataset.action)")
        assert sorted(actions) == sorted(f"level:{v}" for v in range(1, count + 1)), (tower, actions)
        total += len(actions)
        act(page, f"level:{count}", "#panel .numbers", mobile)
        check_level(page, tower, count)
        act(page, "levels", "#hud", mobile)
        act(page, "level:1", "#panel .numbers", mobile)
        check_level(page, tower, 1)
        if not mobile:
            page.keyboard.press("End")
            check_level(page, tower, count)
            page.keyboard.press("Home")
            check_level(page, tower, 1)
    print(f"PASS three tower selectors, all {total} grid actions, first and last levels", flush=True)


def check_media(page, mobile):
    act(page, "home", "#foot", mobile)
    page.locator('#scene[data-settled="wide"]').wait_for()
    act(page, "gallery", ".utilities", mobile)
    assert page.locator("#panel .thumbs button").count() >= 7
    for step in (None, "nextPhoto", "prevPhoto"):
        if step:
            act(page, step, "#panel", mobile)
        page.wait_for_function("document.querySelector('#panel .full')?.naturalWidth > 0")
        assert page.locator("#panel .caption .attribution").count() >= 2
    act(page, "zoomPhoto", "#panel", mobile)
    assert page.locator(".zoomArea.enlarged").evaluate("a => a.scrollTop > 0 && a.scrollLeft > 0")
    act(page, "zoomPhoto", "#panel", mobile)
    if mobile:
        client = page.context.new_cdp_session(page)
        area = page.locator(".zoomArea").bounding_box()
        for i in range(9):
            client.send("Input.dispatchTouchEvent", {
                "type": "touchStart" if i == 0 else "touchMove",
                "touchPoints": [{"x": area["x"] + area["width"] * .7 - 18 * i,
                                 "y": area["y"] + area["height"] * .35}],
            })
        client.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
        page.wait_for_function("document.querySelector('.caption').innerText.includes('Curved')")
    act(page, "close", "#panel", mobile)
    act(page, "amenities", "nav", mobile)
    assert page.locator("#panel details").count() >= 10
    page.locator("#panel details summary").nth(1).click()
    assert "pool" in page.locator("#panel details").nth(1).inner_text().lower()
    act(page, "close", "#panel", mobile)
    act(page, "nearby", "nav", mobile)
    assert page.locator("#panel article").count() >= 8
    act(page, "close", "#panel", mobile)
    print("PASS photos, attribution, amenity groups and neighbourhood", flush=True)


def run(browser, mobile):
    page = browser.new_page(
        viewport={"width": 390, "height": 844} if mobile else {"width": 1440, "height": 900},
        has_touch=mobile, is_mobile=mobile, reduced_motion="no-preference",
    )
    errors = []
    page.set_default_timeout(15000)
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("response", lambda r: errors.append((r.url, r.status)) if r.status >= 400 else None)
    try:
        page.goto(BASE)
        page.wait_for_function("document.querySelector('#sky')?.naturalWidth > 0")
        page.locator('#scene[data-settled="wide"]').wait_for()
        page.evaluate("""() => {
            window.originalSky = document.querySelector('#sky')
            window.originalWidth = originalSky.getBoundingClientRect().width
        }""")
        check_motion(page, mobile)
        check_inventory(page, mobile)
        check_media(page, mobile)
        assert not errors, errors
    finally:
        page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        chromium = pw.chromium.launch()
        for emulate_touch in (False, True):
            run(chromium, emulate_touch)
        chromium.close()
