"""Exercise desktop, touch and imported-property flows against a running tour."""
import json
import sys
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import sync_playwright


APP = Path(__file__).resolve().parents[1]
ROOT = (sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8789/').rstrip('/') + '/'


def action(page, name, parent=''):
    return page.locator(f'{parent} [data-do="{name}"]:visible')


def state(page, **expected):
    actual = parse_qs(urlsplit(page.url).fragment)
    for key, value in expected.items():
        assert actual.get(key) == [value], (page.url, key, value)


def ready(page, stop):
    page.locator(f'#scene[data-location="{stop}"] canvas.viewport').wait_for()


def open_tour(browser, errors, path='', **options):
    page = browser.new_page(**options)
    page.set_default_timeout(15000)
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    page.goto(ROOT + path)
    page.locator('nav button').first.wait_for()
    return page


def test_desktop(browser, errors):
    page = open_tour(browser, errors, viewport={'width': 1366, 'height': 768})
    page.locator('video.ready').wait_for()
    assert page.locator('#intro').text_content() == 'Skip intro'
    action(page, 'intro').click()
    assert page.locator('#intro').text_content() == 'Replay intro'
    action(page, 'intro').click()
    action(page, 'explore').click()
    assert not page.locator('video').count()
    page.mouse.move(840, 380)
    page.mouse.wheel(0, -100)
    page.wait_for_url('**floor=6&**')
    action(page, 'floor:9').click()
    page.mouse.wheel(0, 100)
    page.wait_for_url('**floor=8&**')
    page.keyboard.press('ArrowDown')
    assert page.locator('.rail .on').text_content() == '07'
    assert page.locator('.floorHud h1').inner_text() == 'Floor 07'
    assert action(page, 'hit:west:7', '.targets').first.is_visible()

    action(page, 'drawer:floor').click()
    action(page, 'side:north', 'aside').click()
    assert page.locator('.row').count() == 2
    action(page, 'unit:701', '.plate').click()
    ready(page, 'entry')
    action(page, 'room:living', '.stops').click()
    action(page, 'view', '.walkActions').click()
    ready(page, 'living-view')
    assert page.locator('.hudBottom h1').inner_text() == 'West view'
    link = page.url
    page.go_back()
    state(page, mode='unit', room='living')
    page.go_forward()
    assert page.url == link
    page.reload()
    ready(page, 'living-view')
    action(page, 'drawer:info', '.hudTop').click()
    assert page.locator('.roomPlan .selected').inner_text() == 'Living'
    action(page, 'drawer:info', 'aside').click()
    action(page, 'return').click()
    action(page, 'room:balcony', '.stops').click()
    action(page, 'view', '.walkActions').click()
    ready(page, 'balcony-view')
    action(page, 'back', '.hudTop').click()
    state(page, mode='floor', side='north', floor='7')
    print('PASS intro, tower steps, corner plan, openings, history and reload', flush=True)

    action(page, 'nav:amenities').click()
    ready(page, 'lobby')
    action(page, 'spot:roof', '.stops').click()
    ready(page, 'roof')
    action(page, 'drawer:info', '.hudTop').click()
    assert 'Roof terrace' in page.locator('.place').inner_text()
    action(page, 'nav:neighborhood').click()
    ready(page, 'promenade')
    assert page.locator('.map').count() == 0
    action(page, 'spot:park', '.stops').click()
    ready(page, 'park')
    action(page, 'drawer:info', '.hudTop').click()
    assert '303 m' in page.locator('.place').inner_text()
    action(page, 'spot:market', '.map').click()
    ready(page, 'market')
    assert page.locator('.map').count() == 0
    print('PASS shared spaces, street views and optional map', flush=True)

    action(page, 'nav:flats').click()
    for key, value in [('level', '7'), ('orient', 'east'), ('beds', '3')]:
        page.locator(f'[data-key="{key}"]').select_option(value)
    assert page.locator('.row').count() == 1
    action(page, 'unit:702').click()
    action(page, 'room:third', '.stops').click()
    action(page, 'view', '.walkActions').click()
    ready(page, 'third-view')
    assert page.locator('.hudBottom h1').inner_text() == 'North view'
    action(page, 'back', '.hudTop').click()
    assert page.locator('.row').count() == 1
    action(page, 'list').click()
    data = json.loads((APP / 'data/aravalli.json').read_text(encoding='utf-8-sig'))
    wanted = [unit['id'] for floor in data['floors'] for unit in floor['units']]
    assert page.locator('.row').count() == len(wanted)
    # Dispatch the list links synchronously. Geometry and camera paths are covered
    # separately, so this does not need to allocate 36 graphics contexts.
    visited = page.evaluate("""ids => ids.map(id => {
        document.querySelector('.row[data-do="unit:' + id + '"]').click()
        const status = document.querySelector('#status').textContent
        document.querySelector('.hudTop [data-do=back]').click()
        return status
    })""", wanted)
    assert visited == ['Flat ' + key + ', Entry hall unit' for key in wanted], visited
    page.close()
    print('PASS filters and all', len(visited), 'flat links', flush=True)


def test_mobile(browser, errors):
    page = open_tour(
        browser, errors, viewport={'width': 390, 'height': 844},
        is_mobile=True, has_touch=True, reduced_motion='reduce',
    )
    assert not page.locator('#intro').is_visible()
    action(page, 'explore').tap()
    blocked = page.locator('.rail button').evaluate_all("""items => items.filter(button => {
        const b = button.getBoundingClientRect()
        return !button.contains(document.elementFromPoint(b.left+b.width/2,b.top+b.height/2))
    }).map(button => button.dataset.do)""")
    assert not blocked, blocked
    action(page, 'floor:3', '.rail').tap()
    action(page, 'compass').tap()
    action(page, 'side:south', '#popover').tap()
    action(page, 'drawer:floor').tap()
    action(page, 'unit:304', '.plate').tap()
    ready(page, 'entry')
    action(page, 'room:balcony', '.stops').tap()
    action(page, 'view', '.walkActions').tap()
    ready(page, 'balcony-view')
    assert page.locator('.hudBottom h1').inner_text() == 'East view'
    action(page, 'nav:building').tap()
    action(page, 'nav:amenities').tap()
    ready(page, 'lobby')
    action(page, 'drawer:features', '.hudTop').tap()
    assert page.locator('.fittingRow').count() == 8
    assert 'oven' in action(page,'room:kitchen','aside').inner_text()
    action(page,'room:kitchen','aside').tap()
    ready(page, 'kitchen')
    assert '304' in page.locator('.hudBottom .kicker').inner_text()
    action(page,'drawer:info','.hudTop').tap()
    action(page,'drawer:features','aside').tap()
    action(page,'room:bath','aside').tap()
    ready(page,'bath')
    print('PASS in-home amenities from the building and room panels',flush=True)
    page.goto(ROOT + '?property=nandi#mode=unit&flat=N204&room=second')
    ready(page, 'second')
    assert 'N204' in page.locator('.hudBottom .kicker').inner_text()
    page.close()
    print('PASS touch targets, reduced motion, balcony and second property', flush=True)


def test_missing_photo(browser, errors):
    # A generic imported property without the bundled apartment geometry
    # supports photo-only rooms. Losing a photo must leave navigation intact.
    page = browser.new_page()
    page.set_default_timeout(18000)
    page.on('pageerror', lambda exc: errors.append(str(exc)))
    data = json.loads((APP / 'data/aravalli.json').read_text(encoding='utf-8-sig'))
    data.pop('walkModel', None)
    page.route('**/data/aravalli.json*', lambda route: route.fulfill(json=data))
    page.route('**/media/living.webp*', lambda route: route.abort())
    cdp = page.context.new_cdp_session(page)
    cdp.send('Network.enable')
    cdp.send('Network.emulateNetworkConditions', {
        'offline': False, 'latency': 180, 'downloadThroughput': 140000,
        'uploadThroughput': 50000, 'connectionType': 'cellular3g',
    })
    page.goto(ROOT + '#mode=unit&flat=202&room=living')
    page.locator('.missing').wait_for()
    assert page.locator('h2').inner_text() == 'Flat 202'
    action(page, 'room:kitchen').click()
    page.wait_for_function("document.querySelector('.mainPhoto')?.naturalWidth>0")
    page.close()
    print('PASS imported property, missing photo and constrained network', flush=True)


def test_preview(browser, errors):
    page = open_tour(
        browser, errors, '#mode=unit&flat=201&room=living', reduced_motion='reduce',
    )

    def loaded(name):
        page.wait_for_function("""name => {
            const img = document.querySelector('.stillView img')
            return img?.src.endsWith('/' + name + '.webp') && img.complete && img.naturalWidth > 0
        }""", arg=name)

    loaded('living')
    action(page, 'view', '.walkActions').click()
    loaded('west')
    action(page, 'nav:amenities').click()
    loaded('lobby')
    action(page, 'spot:garden', '.stops').click()
    loaded('garden')
    action(page, 'nav:neighborhood').click()
    loaded('promenade')
    assert page.locator('.map').count() == 0
    photo = page.locator('.stillView img')
    initial = photo.evaluate('img => img.style.transform')
    page.mouse.move(520, 300)
    page.mouse.down()
    page.mouse.move(710, 300, steps=3)
    page.mouse.up()
    assert photo.evaluate('img => img.style.transform') != initial
    action(page, 'spot:park', '.stops').click()
    loaded('park')
    page.close()
    print('PASS no-WebGL room, outlook, amenities, street and drag controls', flush=True)


if __name__ == '__main__':
    errors = []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(args=['--enable-unsafe-swiftshader'])
        test_desktop(browser, errors)
        test_mobile(browser, errors)
        browser.close()
        fallback = playwright.chromium.launch(args=['--disable-webgl'])
        test_preview(fallback, errors)
        test_missing_photo(fallback, errors)
        fallback.close()
    assert not errors, errors
    print('PASS no uncaught browser exceptions')
