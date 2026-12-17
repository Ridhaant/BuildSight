"""Visit every room from the controls and from its URL. Save review frames in TEMP."""
import argparse
import json
from pathlib import Path
from tempfile import gettempdir
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright


def check_pose(page, flat, room):
    page.wait_for_function("""([id, rect]) => {
        const scene = document.querySelector('#scene')
        const canvas = scene.querySelector('canvas.viewport')
        if (!canvas?.width || scene.dataset.moving !== 'no' || scene.dataset.location !== id) return false
        const camera = scene.dataset.camera?.split(',').map(Number)
        if (!camera || camera.length !== 4 || !camera.every(Number.isFinite)) return false
        const [x, z] = camera, [left, top, w, h] = rect
        return x >= left && x <= left + w && z >= top && z <= top + h
    }""", arg=[room['id'], room['rect']])
    state = parse_qs(urlsplit(page.url).fragment)
    assert state['flat'] == [flat] and state['room'] == [room['id']], page.url
    assert page.locator('.hudBottom h1').inner_text() == room['name']
    return page.locator('#scene').get_attribute('data-camera')


def review(browser, base, unit, mobile):
    flat = unit['id']
    rooms = unit['rooms']
    errors = []
    page = browser.new_page(
        viewport={'width': 390, 'height': 844} if mobile else {'width': 1080, 'height': 700},
        is_mobile=mobile, has_touch=mobile, reduced_motion='reduce',
    )
    page.set_default_timeout(25000)
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.on('response', lambda res: errors.append(res.url) if res.status >= 400 else None)
    output = Path(gettempdir()) / ('BuildSight-rooms-mobile' if mobile else 'BuildSight-rooms')
    output.mkdir(exist_ok=True)
    page.goto(f"{base}#mode=unit&flat={flat}&room={rooms[0]['id']}", wait_until='networkidle')
    check_pose(page, flat, rooms[0])
    page.evaluate("window.initialCanvas = document.querySelector('#scene canvas.viewport')")
    links = []
    for room in rooms:
        key = room['id']
        button = page.locator(f'.stops [data-do="room:{key}"]')
        button.tap() if mobile else button.click()
        pose = check_pose(page, flat, room)
        assert page.evaluate("window.initialCanvas === document.querySelector('#scene canvas.viewport')")
        assert not errors, errors
        links.append((page.url, room, pose))
        page.screenshot(path=str(output / f'{flat}-{key}.jpg'), quality=90)
        print(flat, key, pose, flush=True)
    # Reload one saved URL from scratch, then revisit every other room by hash.
    page.reload(wait_until='networkidle')
    for url, room, pose in reversed(links):
        page.goto(url)
        assert check_pose(page, flat, room) == pose, (flat, room['id'])
    assert not errors, errors
    page.close()
    print(f'PASS {flat}, {len(rooms)} room controls and restored URLs. Frames in {output}', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('url', nargs='?', default='http://127.0.0.1:8789/')
    parser.add_argument('--flats', nargs='+', default=['601', '602'])
    parser.add_argument('--mobile', action='store_true')
    args = parser.parse_args()
    base = args.url.partition('#')[0]
    data = Path(__file__).resolve().parents[1] / 'data' / 'aravalli.json'
    prop = json.loads(data.read_text(encoding='utf-8-sig'))
    inventory = {u['id']: u for floor in prop['floors'] for u in floor['units']}
    with sync_playwright() as pl:
        browser = pl.chromium.launch(args=['--enable-unsafe-swiftshader'])
        for flat in args.flats:
            review(browser, base, inventory[flat], args.mobile)
        browser.close()
