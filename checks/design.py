"""Check edits and compare at a fixed eye position, then restore a design from its link."""
from io import BytesIO
import os
from pathlib import Path
from PIL import Image, ImageChops, ImageStat
from playwright.sync_api import sync_playwright
from immersive import BASE, settled


def run(browser):
    p = browser.new_page(viewport=dict(width=390, height=844), has_touch=True, is_mobile=True)
    p.set_default_timeout(100000)
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.on("console", lambda m: errors.append(m.text[:400]) if m.type == "error" or "INVALID_" in m.text else None)
    p.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    host = p.locator("#walkScene")

    def choose(cmd):
        p.locator(f'[data-style="{cmd}"]').tap()

    def tap(cmd):
        p.locator(f'[data-walk="{cmd}"]:visible').first.tap()

    def assert_style(values):
        p.wait_for_selector(f'#walkScene[data-decor="{values}"]')

    def pixels(name):
        p.wait_for_timeout(930)
        data = p.screenshot()
        if os.getenv("PICKER_SHOTS"):
            (Path(os.environ["PICKER_SHOTS"]) / ("BuildSight-" + name + ".png")).write_bytes(data)
        return Image.open(BytesIO(data)).convert("RGB").crop((65, 160, 386, 592))

    try:
        p.goto(BASE + "#tower=view&level=42&wing=A1&section=walk&room=living&hour=17")
        settled(p, "living")
        p.wait_for_selector('#walkScene[data-furniture=ready]')
        p.wait_for_load_state("networkidle")
        assert_style("0.0.0.0.0")
        initial = host.get_attribute("data-camera")
        p.evaluate("window.viewportBefore=document.querySelector('canvas.viewport')")
        tap("design")
        before = pixels("Original")
        choose("pick:1")
        assert_style("2.1.1.1.3")
        after = pixels("Seaside")
        delta = sum(ImageStat.Stat(ImageChops.difference(before, after)).mean)/3
        assert delta > 4, delta
        choose("compare")
        assert_style("0.0.0.0.0")
        assert "decor=2.1.1.1.3" in p.url
        choose("compare")
        for i, option in [(1, 3), (2, 2), (3, 2), (4, 2), (5, 1)]:
            choose(f"tab:{i}")
            choose(f"pick:{option}")
        assert_style("3.2.2.2.1")
        pixels("Lagoon")
        choose("tab:1")
        p.locator('#designStudio input[type=color]').fill("#607683")
        assert_style("#607683.2.2.2.1")
        assert "decor=x607683.2.2.2.1" in p.url, p.url
        choose("undo")
        assert_style("3.2.2.2.1")
        choose("clear")
        assert_style("0.0.0.0.0")
        choose("undo")
        choose("tab:6")
        p.locator("#designStudio input[type=range]").press("Home")
        p.wait_for_selector('#walkScene[data-hour="6"]')
        choose("lamps")
        choose("done")
        assert host.get_attribute("data-camera") == initial
        assert p.evaluate("window.viewportBefore===document.querySelector('canvas.viewport')")
        assert "lights=0" in p.url
        print("PASS mobile palette, compare, custom paint, furniture, fabric, floors, wood and undo", round(delta, 2), flush=True)
        p.reload()
        settled(p, "living")
        assert_style("3.2.2.2.1")
        p.wait_for_selector('#walkScene[data-hour="6"][data-lamps="off"]')
        tap("light")
        tap("cycle")
        p.wait_for_function("Number(document.querySelector('#walkScene').dataset.hour) >= 6.5")
        tap("cycle")
        tap("hour:17.75")
        tap("lamps")
        tap("light")
        tap("rooms")
        assert p.locator(".roomBlueprint .bpRoom").count() == 11
        pixels("Blueprint")
        tap("dismiss")
        p.mouse.move(165, 455)
        p.mouse.wheel(0, 105)
        settled(p, "dining")
        assert_style("3.2.2.2.1")
        print("PASS shared design after reload, daylight playback, blueprint and wheel walk", flush=True)
        assert not errors, errors
    finally:
        if errors:
            print(errors)
        p.close()


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--use-angle=d3d11", "--ignore-gpu-blocklist"] if os.name == "nt"
                                     else ["--enable-unsafe-swiftshader"])
        run(browser)
        browser.close()
