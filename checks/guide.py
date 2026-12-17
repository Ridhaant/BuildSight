"""End-to-end guide including touch, interruption and genuine automatic arrivals."""
import sys
from pathlib import Path
from tempfile import gettempdir
from playwright.sync_api import sync_playwright

url = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:8789/'
errors = []
with sync_playwright() as pl:
    browser = pl.chromium.launch(args=['--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width':390, 'height':844}, has_touch=True, is_mobile=True)
    page.set_default_timeout(45000)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text[:300]) if m.type=='error' else None)
    page.goto(url+'#mode=floor&side=east&floor=6')
    page.locator('.flatChoices [data-do="enter:602"]').tap()
    page.wait_for_selector('#scene[data-location=living][data-moving=no] canvas')
    page.locator('[data-do="guide:pause"]').tap()
    assert page.locator('[data-do="guide:pause"]').inner_text().startswith('Resume')
    page.evaluate('window.originalCanvas = document.querySelector("#scene canvas")')
    def controls():
        return page.locator('.stops button').evaluate_all("""items=>items.filter(item=>{
            const b=item.getBoundingClientRect()
            return !item.contains(document.elementFromPoint(b.left+b.width/2,b.top+b.height/2))
        }).map(item=>item.title)""")
    assert page.locator('.stops button').count()==10
    assert not controls(), controls()
    page.wait_for_timeout(900)
    page.screenshot(path=str(Path(gettempdir())/'bs-rooms-mobile.jpg'),quality=90)
    page.locator('[data-do="guide:pause"]').tap()
    for room in ('living','dining','kitchen','entry','shower','bath','third','second','main','balcony'):
        page.wait_for_selector(f'#scene[data-location="{room}"][data-moving=no]')
        assert page.evaluate('window.originalCanvas===document.querySelector("#scene canvas")')
        assert page.locator('.stops .active').get_attribute('data-do')=='room:'+room
        assert not controls(), controls()
        assert not errors, errors
        print('Arrived',room,page.locator('#scene').get_attribute('data-camera'),flush=True)
    page.wait_for_selector('[data-do="guide:start"]')
    page.locator('[data-do="guide:start"]').tap()
    pad=page.locator('.walkPad').bounding_box()
    x=pad['x']+pad['width']/2
    y=pad['y']+pad['height']/2
    start=page.locator('#scene').get_attribute('data-camera')
    page.mouse.move(x,y)
    page.mouse.down()
    page.mouse.move(x+27,y)
    page.wait_for_timeout(1300)
    page.mouse.up()
    page.locator('[data-do="guide:start"]').wait_for()
    assert start!=page.locator('#scene').get_attribute('data-camera')
    print('PASS ten guided rooms, pause, resume, manual joystick and no browser errors',flush=True)
    browser.close()
