"""Capture the desktop and phone layouts using a real WebGL canvas."""
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

from verify import action, open_tour, ready


OUT = Path(tempfile.gettempdir()) / 'BuildSight-look'


def shot(page, name, stop=None):
    if stop:
        ready(page, stop)
        page.wait_for_function("document.querySelector('#scene').dataset.moving === 'no'")
    page.wait_for_function('Array.from(document.images).every(img => img.complete)')
    page.screenshot(path=OUT / (name + '.png'), animations='disabled')
    print(name, page.url, flush=True)


def review(browser):
    errors = []
    page = open_tour(browser, errors, viewport={'width': 1440, 'height': 900})
    page.locator('video.ready').wait_for()
    shot(page, 'welcome')
    action(page, 'intro').click()
    shot(page, 'settled')
    action(page, 'explore').click()
    shot(page, 'explore')
    action(page, 'enter:501').click()
    shot(page, 'living', 'living')
    action(page, 'room:main', '.stops').click()
    shot(page, 'bedroom', 'main')
    page.close()

    phone = open_tour(
        browser, errors, viewport={'width': 390, 'height': 844},
        is_mobile=True, has_touch=True, reduced_motion='reduce',
    )
    shot(phone, 'phone-home')
    action(phone, 'explore').tap()
    shot(phone, 'phone-floor')
    action(phone, 'enter:501').tap()
    shot(phone, 'phone-living', 'living')
    action(phone, 'drawer:info', '.hudTop').tap()
    shot(phone, 'phone-plan')
    action(phone, 'nav:amenities').tap()
    shot(phone, 'phone-amenities', 'lobby')
    action(phone, 'nav:neighborhood').tap()
    shot(phone, 'phone-neighborhood', 'promenade')
    action(phone, 'drawer:info', '.hudTop').tap()
    shot(phone, 'phone-map')
    phone.close()
    assert not errors, errors
    print('Screenshots saved in', OUT)


if __name__ == '__main__':
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(args=['--enable-unsafe-swiftshader'])
        review(browser)
        browser.close()
