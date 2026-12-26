"""Exercise continuous paths through sliding doors on an emulated touch device."""

import sys

from playwright.sync_api import sync_playwright

from immersive import BASE, check_link, settled, travel


def check():
    with sync_playwright() as pw:
        args = ["--use-angle=d3d11", "--ignore-gpu-blocklist"] if sys.platform == "win32" else [
            "--enable-unsafe-swiftshader"
        ]
        browser = pw.chromium.launch(args=args)
        page = browser.new_page(viewport={"width": 390, "height": 844}, has_touch=True,
                                is_mobile=True, reduced_motion="no-preference")
        page.set_default_timeout(120000)
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.on("console", lambda m: errors.append(m.text[:400]) if m.type == "error" else None)
        page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
        try:
            page.goto(BASE + "#tower=view&level=42&wing=A1&section=walk&room=dining")
            settled(page, "dining")
            page.locator('#walkScene[data-furniture="ready"]').wait_for()
            page.wait_for_function("""() => {
                const home = document.querySelector('#residence')
                return home.classList.contains('insideHome') &&
                    !home.getAnimations({subtree:true}).some(a => a.animationName === 'enterRoom')
            }""")
            stage = page.locator("#walkScene")
            def doors_at(room, expected):
                count = stage.get_attribute("data-open-doors")
                assert count == expected, (room, count, stage.get_attribute("data-camera"))
            doors_at("dining", "0")
            for room, expected in [("bath", "1"), ("living", "0"), ("main", "1"), ("kitchen", "0")]:
                travel(page, room, True)
                check_link(page, "view", 42, room)
                doors_at(room, expected)
            assert not errors, errors
            print("PASS bathroom and bedroom door approach, passage and retreat")
        finally:
            browser.close()


if __name__ == "__main__":
    check()
