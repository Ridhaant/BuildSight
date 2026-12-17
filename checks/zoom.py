"""Exercise touch and wheel gestures against a running BuildSight instance."""
from pathlib import Path
from tempfile import gettempdir
from sys import argv
from playwright.sync_api import sync_playwright

ROOT = argv[1] if len(argv) > 1 else 'http://127.0.0.1:8789/'
errors = []


def shot(name):
    page.screenshot(path=str(Path(gettempdir()) / f'bs-{name}.jpg'), quality=88)


def gesture(x, y, dx, dy):
    def send(event, positions):
        client.send('Input.dispatchTouchEvent', {'type': event, 'touchPoints': positions})
    send('touchStart', [{'x': x, 'y': y}])
    for i in range(1, 6):
        send('touchMove', [{'x': x + dx*i/5, 'y': y + dy*i/5}])
    send('touchEnd', [])


def level(number):
    page.locator(f'.rail .on[data-do="floor:{number}"]').wait_for()
    assert page.evaluate("""n => {
      const active = document.querySelectorAll('.targets > polygon.chosen')
      return active.length === 2 && Array.from(active).every(p => p.dataset.do.endsWith(':'+n))
         && document.querySelectorAll('.raised').length === 1
         && document.querySelector('.mainPhoto') === window.originalTower
    }""", number)
    assert not errors, errors


def zoom():
    return page.evaluate("new DOMMatrix(getComputedStyle(document.querySelector('#scene')).transform).a")


with sync_playwright() as pl:
    browser = pl.chromium.launch(args=['--enable-unsafe-swiftshader'])
    for mobile in [True, False]:
        page = browser.new_page(
            viewport={'width': 390, 'height': 844} if mobile else {'width': 1280, 'height': 800},
            has_touch=mobile, is_mobile=mobile, reduced_motion='no-preference',
        )
        page.set_default_timeout(24000)
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('response', lambda res: errors.append(res.url) if res.status >= 400 else None)
        page.goto(ROOT)
        page.locator('.intro').wait_for()
        page.wait_for_function("document.querySelector('.mainPhoto')?.naturalWidth>0")
        page.evaluate("window.originalTower = document.querySelector('.mainPhoto')")
        initial = zoom()
        if mobile:
            client = page.context.new_cdp_session(page)
            shot('touch-home')
            gesture(198, 410, 0, -132)
        else:
            page.mouse.move(820, 410)
            page.mouse.wheel(0, -120)
        level(5)
        page.wait_for_timeout(150)
        partial = zoom()
        page.wait_for_timeout(680)
        assert initial < partial < zoom(), (initial, partial, zoom())
        if mobile:
            gesture(203, 420, 0, -98)
            level(6)
            gesture(203, 345, 0, 125)
            level(5)
            gesture(190, 430, 2, -92)
            level(6)
            page.wait_for_timeout(850)
            shot('touch-zoom')
            point = page.evaluate("""() => {
               const b = document.querySelector('polygon[data-do="hit:west:6"]').getBoundingClientRect()
               const x = (Math.max(0,b.left)+Math.min(innerWidth,b.right))/2, y = b.top + b.height*.5
               return [x, y, document.elementFromPoint(x,y).dataset.do]
            }""")
            assert point[2] == 'hit:west:6', point
            page.touchscreen.tap(*point[:2])
            page.wait_for_selector('#scene[data-location=living][data-camera] canvas')
            assert 'flat=601' in page.url, page.url
            page.wait_for_timeout(1200)
            shot('touch-flat')
            start = page.locator('#scene').get_attribute('data-camera')
            gesture(175, 370, 113, 41)
            page.wait_for_function("s => document.querySelector('#scene').dataset.camera !== s", arg=start)
            page.locator('.stops [data-do="room:main"]').tap()
            page.wait_for_selector('#scene[data-location=main][data-moving=no]')
            assert 'room=main' in page.url
            page.locator('.hudTop [data-do="back"]').tap()
            page.locator('.rail .on[data-do="floor:6"]').wait_for()
            print('PASS touch zoom, floor reversal, tap into 601, look, bedroom walk, return', flush=True)
        else:
            page.mouse.wheel(0, -120)
            level(6)
            page.mouse.wheel(0, 120)
            level(5)
            for n in [9, 2, 8, 1]:
                page.locator(f'.rail [data-do="floor:{n}"]').click()
                level(n)
            page.keyboard.press('ArrowDown')
            page.locator('.intro').wait_for()
            assert page.evaluate("window.originalTower === document.querySelector('.mainPhoto')")
            assert not page.locator('.raised').count()
            print('PASS wheel, animated scale, same tower, direct jumps and exit at lower boundary', flush=True)
        page.close()
    browser.close()
assert not errors, errors
