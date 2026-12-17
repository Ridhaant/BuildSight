"""Verify enlargement, a single zoom tap, history, desktop wheel and phone swipes."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import os,sys
root=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8789/'
errors=[]
with sync_playwright() as pl:
 b=pl.chromium.launch()
 for mobile in (True,False):
  name='phone' if mobile else 'desktop'
  p=b.new_page(viewport=dict(width=390,height=844) if mobile else dict(width=1366,height=768),is_mobile=mobile,has_touch=mobile)
  p.set_default_timeout(9000)
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('response',lambda r: print('HTTP',r.status,r.url) if r.status>=400 else None)
  p.goto(root,wait_until='domcontentloaded')
  p.locator('[data-do=explore]').wait_for()
  cdp=p.context.new_cdp_session(p)
  def swipe():
   cdp.send('Input.dispatchTouchEvent',dict(type='touchStart',touchPoints=[dict(x=135,y=302)]))
   cdp.send('Input.dispatchTouchEvent',dict(type='touchMove',touchPoints=[dict(x=135,y=205)]))
   cdp.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
  def step():
   if mobile:swipe()
   else:
    p.mouse.move(790,400)
    p.mouse.wheel(0,-100)
   p.wait_for_timeout(750)
  def snap(part):
   p.screenshot(path=str(Path(os.environ['TEMP'])/(name+part+'.jpg')),quality=86)
  def activate(selector):
   el=p.locator(selector)
   if mobile:el.tap()
   else:el.click()
   p.wait_for_timeout(660)
  step()
  p.locator('.slab.chosen').wait_for()
  p.wait_for_function("document.querySelector('.chosen canvas').width>600")
  assert p.locator('.slab.chosen').inner_text()=='05',p.url
  step()
  assert p.locator('.slab.chosen').inner_text()=='06',p.url
  current=p.locator('.slab.chosen').bounding_box()
  old=p.locator('.slab[data-do="floor:5"]').bounding_box()
  print(name,'idle',old,'preview',current,flush=True)
  snap('floor')
  assert current['width']>1.4*old['width']
  activate('.slab.chosen')

  snap('zoom')
  focus=p.locator('.slab.chosen').bounding_box()
  print(name,'zoom',focus,flush=True)
  assert focus['height']>current['height']*1.6 and 'detail=1' in p.url
  assert p.locator('.door').count()==2
  activate('.door[data-do="unit:601"]')
  assert p.locator('h2').inner_text()=='Flat 601'
  p.go_back()
  p.locator('.inspecting').wait_for()
  activate('.floor-action button')
  assert not p.locator('.inspecting').count()
  p.close()
 print('PASS floor zoom and return on',root,errors,flush=True)
 assert not errors
 b.close()

