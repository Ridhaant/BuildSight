"""Exercise the shipping 4K renderer and both downloads in Chromium."""

import os
import struct
import tempfile
from pathlib import Path

from PIL import Image
from playwright.sync_api import sync_playwright

from immersive import BASE, settled


def verify_hdr(path):
    with path.open("rb") as file:
        assert file.read(8) == b"\x89PNG\r\n\x1a\n"
        tags = {}
        while True:
            length, tag = struct.unpack(">I4s", file.read(8))
            if tag == b"IDAT":
                break
            tags[tag] = file.read(length)
            file.read(4)
    assert struct.unpack(">IIBB", tags[b"IHDR"][:10]) == (3840, 2160, 16, 2)
    assert tags[b"cICP"] == bytes([9, 16, 0, 1])
    assert struct.unpack(">II", tags[b"mDCV"][-8:]) == (10000000, 0)
    peak, mean = struct.unpack(">II", tags[b"cLLI"])
    assert 0 < mean < peak and 2030000 < peak <= 10000000
    print(f"Rec.2020 PQ, peak {peak / 10000:.2f} and average {mean / 10000:.2f} cd/m2")
    with Image.open(path) as image:
        image.verify()


def verify_sdr(path):
    with Image.open(path) as image:
        assert image.format == "JPEG" and image.size == (3840, 2160)
        low, high = image.convert("L").getextrema()
        assert high - low > 128


def check():
    out = Path(os.getenv("PICKER_SHOTS") or tempfile.mkdtemp(prefix="buildsight-"))
    out.mkdir(exist_ok=True, parents=True)
    target = BASE + ("&" if "?" in BASE else "?") + "uhd=1#tower=view&level=42&wing=A1&section=walk&room=living"
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(args=["--enable-unsafe-swiftshader"])
        page = browser.new_page(viewport={"width": 960, "height": 540}, reduced_motion="reduce")
        page.set_default_timeout(150000)
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda msg: errors.append(msg.text) if msg.type == "error" else None)
        page.goto(target)
        settled(page, "living")
        page.locator('#walkScene[data-furniture="ready"][data-resolution="3840×2160"]').wait_for()
        page.wait_for_load_state("networkidle")
        print("4K still", target)
        page.locator('[data-walk="options"]').click()
        for key, filename, verify in [
            ("hdr", "BuildSight-A1-HDR.png", verify_hdr),
            ("save", "BuildSight-A1-4K.jpg", verify_sdr),
        ]:
            with page.expect_download() as download:
                page.locator(f'[data-walk="{key}"]').click()
            path = out / filename
            download.value.save_as(path)
            verify(path)
            print("Verified", filename, path.stat().st_size, "bytes")
        settled(page, "living")
        assert not errors, errors
        browser.close()


if __name__ == "__main__":
    check()
