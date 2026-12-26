"""Check the floor-to-flat interaction locally or at a supplied GitHub Pages URL.

Run python checks/immersive.py [URL] after installing Playwright and Chromium.
"""
import sys
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright


BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8789/").split("#")[0]
VIDEO_HOSTS = ("youtube.com", "youtube-nocookie.com", "youtu.be", "ytimg.com", "googlevideo.com")


def activate(page, selector, touch):
    control = page.locator(selector + ":visible").last
    control.tap() if touch else control.click()


def check_link(page, tower, level, room=None):
    state = parse_qs(urlsplit(page.url).fragment)
    assert state.get("tower") == [tower] and state.get("level") == [str(level)], page.url
    if room:
        assert state.get("section") == ["walk"] and state.get("room") == [room], page.url
    else:
        assert state.get("section") != ["walk"], page.url


def settled(page, room=None):
    page.wait_for_function("""room => {
        const scene = document.querySelector('#walkScene')
        const canvas = scene?.querySelector('canvas.viewport')
        return canvas && canvas.clientWidth && canvas.clientHeight && scene.dataset.camera &&
            scene.dataset.moving === 'no' && (room ? scene.dataset.location === room :
            ['living', 'entry'].includes(scene.dataset.location))
    }""", arg=room)
    assert page.locator("#residence:not([hidden])").is_visible()
    assert not page.locator("#residence iframe, #residence video").count()
    assert page.locator("#walkScene canvas.viewport").evaluate("""canvas => {
        const gl = canvas.getContext('webgl2')
        return gl && !gl.isContextLost() && gl.drawingBufferWidth > 0 && gl.drawingBufferHeight > 0
    }""")


def look_around(page, touch):
    # A destination marker can cover the centre. Start a real drag on a clear pixel.
    x, y = page.locator("#walkScene canvas.viewport").evaluate("""canvas => {
        const b = canvas.getBoundingClientRect()
        for (const dy of [.46, .38, .6, .7]) for (const dx of [.35, .25, .5]) {
            const x = b.left + b.width * dx, y = b.top + b.height * dy
            if (document.elementFromPoint(x, y) === canvas) return [x, y]
        }
        throw Error('No unobstructed drag target in the viewport')
    }""")
    stage = page.locator("#walkScene")
    yaw = float(stage.get_attribute("data-camera").split(",")[2])
    if touch:
        client = page.context.new_cdp_session(page)
        for i in range(7):
            client.send("Input.dispatchTouchEvent", {
                "type": "touchMove" if i else "touchStart",
                "touchPoints": [{"x": x + i * 14, "y": y}],
            })
        client.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
        client.detach()
    else:
        page.mouse.move(x, y)
        page.mouse.down()
        page.mouse.move(x + 84, y, steps=5)
        page.mouse.up()
    page.wait_for_function("""yaw => Math.abs(
        Number(document.querySelector('#walkScene').dataset.camera.split(',')[2]) - yaw
    ) > .15""", arg=yaw)
    if not touch:
        before = stage.get_attribute("data-camera").split(",")[:2]
        page.keyboard.down("w")
        try:
            page.wait_for_function("""before => {
                const [x,z] = document.querySelector('#walkScene').dataset.camera.split(',')
                return Math.hypot(x - before[0], z - before[1]) > .05
            }""", arg=before, timeout=12000)
        finally:
            page.keyboard.up("w")


def travel(page, room, touch):
    activate(page, '#residence [data-walk="rooms"]', touch)
    page.evaluate("""() => {
        const scene = document.querySelector('#walkScene')
        window.firstViewport = scene.querySelector('canvas.viewport')
        window.positions = new Set()
        window.poseObserver = new MutationObserver(() => {
            if (scene.dataset.moving === 'yes')
                positions.add(scene.dataset.camera.split(',').slice(0, 2).join(','))
        })
        poseObserver.observe(scene, {attributes:true, attributeFilter:['data-camera']})
    }""")
    activate(page, f'#residence [data-walk="room:{room}"]', touch)
    settled(page, room)
    samples = page.evaluate("""() => {
        poseObserver.disconnect()
        return firstViewport === document.querySelector('#walkScene canvas.viewport') ? positions.size : 0
    }""")
    assert samples >= 3, (room, samples)
    print(f"PASS {room} reached on the same canvas with {samples} intermediate positions", flush=True)


def run(browser, touch):
    tower, level = ("view", 42) if touch else ("one", 51)
    page = browser.new_page(
        viewport={"width": 390, "height": 844} if touch else {"width": 1440, "height": 900},
        is_mobile=touch, has_touch=touch, reduced_motion="no-preference",
    )
    page.set_default_timeout(45000)
    errors, videos = [], []
    page.on("pageerror", lambda exc: errors.append(str(exc)))

    def record_request(request):
        name = urlsplit(request.url).hostname or ""
        if any(name == host or name.endswith("." + host) for host in VIDEO_HOSTS):
            videos.append(request.url)

    page.on("request", record_request)
    try:
        page.goto(BASE)
        page.locator('#scene[data-settled="wide"]').wait_for()
        activate(page, f'#markers [data-action="tower:{tower}"]', touch)
        outside = f'#scene[data-tower="{tower}"][data-floor="{level}"][data-settled="close"]'
        page.locator(outside).wait_for()
        check_link(page, tower, level)
        # Hit the ribbon on the elevation. Exercise the explicit button on re-entry.
        if touch:
            page.touchscreen.tap(180, 342)
        else:
            page.mouse.click(850, 428)
        settled(page)
        assert not videos, videos
        page.wait_for_selector('#walkScene[data-view=plan]')
        activate(page, '[data-walk=inside]', touch)
        page.wait_for_selector('#walkScene[data-view=inside]')
        settled(page)
        look_around(page, touch)
        print(f"PASS {tower} {level} floor entry and {'touch drag' if touch else 'mouse and keyboard'}", flush=True)
        travel(page, "kitchen", touch)
        check_link(page, tower, level, "kitchen")
        page.reload()
        settled(page, "kitchen")
        check_link(page, tower, level, "kitchen")
        travel(page, "main", touch)
        check_link(page, tower, level, "main")
        activate(page, '#residence [data-walk="exit"]', touch)
        page.locator("#residence").wait_for(state="hidden")
        page.locator(outside).wait_for()
        check_link(page, tower, level)
        activate(page, '#hud [data-action="floor"]', touch)
        settled(page)
        assert not videos, videos
        assert not errors, errors
        print("PASS room reload, floor return, re-entry and zero YouTube requests", flush=True)
    finally:
        page.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(args=["--enable-unsafe-swiftshader"])
        for mobile in (False, True):
            run(chromium, mobile)
        chromium.close()
