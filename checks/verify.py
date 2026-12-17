"""Run from the project root while serve.py is running. No external sites or accounts."""
from pathlib import Path
import json, os, sys
from playwright.sync_api import sync_playwright
sys.path.insert(0,str(Path(__file__).resolve().parents[2]/'.agents/scripts'))
try:
    from check_touch_targets import assert_touch_centers
except ImportError:
    def assert_touch_centers(page, selector):
        for btn in page.locator(selector).all():
            btn.click(trial=True)
root='http://127.0.0.1:8789/'
errors=[]
def open_tour(page,path=''):
    page.set_default_timeout(6000)
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(root+path)
    page.locator('nav button').first.wait_for()
def click(action):
    p.locator('[data-do="'+action+'"]').last.click()
def shot(name):
    p.wait_for_timeout(250)
    p.screenshot(path=os.path.join(os.environ.get('TEMP','.'),name+'.png'))
with sync_playwright() as pw:
    browser=pw.chromium.launch(args=['--disable-webgl'])
    p=browser.new_page(viewport={'width':1366,'height':768})
    open_tour(p)
    p.wait_for_selector('video.ready')
    assert p.locator('#intro').text_content()=='Skip intro'
    click('intro')
    assert p.locator('#intro').text_content()=='Replay intro'
    click('intro')
    click('hit:west:4')
    assert 'floor=4' in p.url
    p.mouse.move(840,380)
    p.mouse.wheel(0,-100)
    p.wait_for_url('**floor=5&**')
    p.wait_for_timeout(210)
    p.mouse.wheel(0,-100)
    p.wait_for_url('**floor=6&**')
    click('floor:9')
    p.mouse.wheel(0,100)
    p.wait_for_url('**floor=8&**')
    p.keyboard.press('ArrowDown')
    assert p.locator('.rail .on').text_content()=='07'
    assert p.locator('.model .chosen').inner_text()=='07'
    assert '701' in p.locator('.row').first.inner_text()
    click('side:north')
    assert len(p.locator('.row').all())==2 and '701' in p.locator('.row').first.inner_text()
    click('unit:701')
    click('room:living')
    click('view')
    assert 'west.webp' in p.locator('.mainPhoto').get_attribute('src')
    link=p.url
    p.go_back()
    assert 'mode=unit' in p.url
    p.go_forward()
    assert p.url==link
    p.reload()
    p.locator('[data-do=return]').wait_for()
    assert p.locator('.roomPlan .selected').inner_text()=='Living'
    click('return')
    click('room:balcony')
    click('view')
    click('back')
    assert 'mode=floor' in p.url and 'side=north' in p.url
    click('nav:amenities')
    p.locator('.hot[data-do="spot:roof"]').click()
    assert 'Roof terrace' in p.locator('.place').inner_text()
    shot('amenities')
    click('nav:neighborhood')
    p.locator('.hot[data-do="spot:park"]').click()
    assert '303 m' in p.locator('.place').inner_text()
    shot('district')
    print('PASS intro, hit areas, steps, reversal, corner, room, opening, history, places',flush=True)
    click('nav:flats')
    for key,val in [('level','7'),('orient','east'),('beds','3')]:
        p.locator('[data-key='+key+']').select_option(val)
    assert p.locator('.row').count()==1
    click('unit:702')
    click('room:third')
    click('view')
    assert 'north.webp' in p.locator('.mainPhoto').get_attribute('src')
    click('back')
    assert p.locator('.row').count()==1
    click('list')
    data=json.loads(Path('data/aravalli.json').read_text(encoding='utf-8-sig'))
    wanted=[u['id'] for f in data['floors'] for u in f['units']]
    assert p.locator('.row').count()==len(wanted)
    visited=p.evaluate("""keys=>keys.map(key=>{
        document.querySelector('.row[data-do="unit:'+key+'"]').click()
        const heading=document.querySelector('h2').textContent
        document.querySelector('[data-do=back]').click()
        return heading
    })""",wanted)
    assert visited==['Flat '+k for k in wanted], visited
    print('PASS filters, reachable units',len(wanted),flush=True)
    open_tour(p,'?property=nandi#mode=unit&flat=N204&room=second')
    assert 'N204' in p.locator('h2').inner_text()
    p.close()
    p=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,reduced_motion='reduce')
    open_tour(p)
    assert not p.locator('#intro').is_visible()
    p.locator('[data-do=explore]').tap()
    assert_touch_centers(p,'.rail button')
    p.locator('.rail [data-do="floor:3"]').tap()
    p.locator('[data-do="side:south"]').tap()
    shot('touchfloor')
    p.locator('.plate [data-do="unit:304"]').tap()
    p.locator('[data-do="room:balcony"]').tap()
    p.locator('[data-do=view]').tap()
    assert 'east.webp' in p.locator('.mainPhoto').get_attribute('src')
    p.locator('[data-do="nav:building"]').tap()
    p.locator('[data-do="nav:amenities"]').tap()
    shot('touchamenity')
    p.close()
    print('PASS second property, reduced motion and mobile touch',flush=True)
    p=browser.new_page()
    p.route('**/media/living.webp',lambda route:route.abort())
    cdp=p.context.new_cdp_session(p)
    cdp.send('Network.enable')
    cdp.send('Network.emulateNetworkConditions',{'offline':False,'latency':180,'downloadThroughput':140000,'uploadThroughput':50000,'connectionType':'cellular3g'})
    open_tour(p,'#mode=unit&flat=202&room=living')
    p.locator('.missing').wait_for()
    assert p.locator('h2').inner_text()=='Flat 202'
    click('room:kitchen')
    p.wait_for_function("document.querySelector('.mainPhoto')?.naturalWidth>0")
    assert not errors,errors
    print('PASS missing photo, constrained network, no WebGL or JS exceptions',flush=True)
    browser.close()

