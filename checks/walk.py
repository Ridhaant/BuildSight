"""Observe intermediate poses and the same WebGL canvas through guided walks."""
from pathlib import Path
from sys import argv
from tempfile import gettempdir
from playwright.sync_api import sync_playwright

ROOT = argv[1] if len(argv) > 1 else 'http://127.0.0.1:8789/'
errors = []


def capture(name):
    page.wait_for_timeout(550)
    page.screenshot(path=str(Path(gettempdir()) / f'bs-{name}.jpg'), quality=88)
    print(name, page.url, page.locator('#scene').get_attribute('data-camera'), flush=True)
    assert not errors, errors


def act(key):
    page.locator(f'[data-do="{key}"]:visible').last.click()


def settled(location):
    page.wait_for_function("""location => {
      const s = document.querySelector('#scene')
      return s.dataset.location === location && s.dataset.moving === 'no' && s.querySelector('canvas.viewport')
    }""", arg=location, timeout=32000)


def travel(key):
    page.evaluate("""() => {
       const stage = document.querySelector('#scene')
       window.canvas = stage.querySelector('canvas')
       window.poses = new Set()
       window.observer = new MutationObserver(() => {
         if(stage.dataset.moving === 'yes') window.poses.add(stage.dataset.camera.split(',').slice(0,2).join(','))
       })
       window.observer.observe(stage, {attributes:true, attributeFilter:['data-camera']})
    }""")
    act(key)
    settled(key.split(':')[1])
    samples = page.evaluate("""() => {
      window.observer.disconnect()
      return window.canvas === document.querySelector('#scene canvas') ? window.poses.size : 0
    }""")
    assert samples >= 3, (key, samples)
    print('PASS', key, samples, 'distinct positions in motion', flush=True)


with sync_playwright() as pl:
    browser = pl.chromium.launch(args=['--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width': 1180, 'height': 768}, reduced_motion='no-preference')
    page.set_default_timeout(22000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text[:400]) if m.type == 'error' else None)
    page.on('response', lambda res: errors.append(res.url) if res.status >= 400 else None)
    page.goto(ROOT)
    page.wait_for_selector('.intro')
    page.mouse.move(725, 450)
    page.mouse.wheel(0, -120)
    page.locator('.rail .on[data-do="floor:5"]').wait_for()
    page.wait_for_timeout(750)
    page.mouse.wheel(0, -120)
    page.locator('.rail .on[data-do="floor:6"]').wait_for()
    page.wait_for_timeout(750)
    capture('tower6')
    act('hit:west:6')
    settled('living')
    page.wait_for_timeout(1000)
    capture('living')
    travel('room:main')
    capture('main')
    travel('room:balcony')
    capture('deck')
    act('nav:amenities')
    settled('lobby')
    capture('lobby')
    travel('spot:garden')
    capture('garden')
    act('spot:roof')
    settled('roof')
    capture('roof')
    act('nav:neighborhood')
    settled('promenade')
    capture('prom')
    act('spot:market')
    settled('market')
    capture('market')
    assert not page.locator('.map').count()
    act('drawer:info')
    page.locator('aside .map').wait_for()
    assert not errors, errors
    browser.close()
