from playwright.sync_api import sync_playwright
import os
with sync_playwright() as pl:
 b=pl.chromium.launch(args=['--disable-webgl'])
 p=b.new_page(viewport={'width':1440,'height':900},reduced_motion='no-preference')
 p.on('pageerror',lambda e: print(e))
 p.on('console',lambda m:print(m.text[:100]) if m.type=='error' else None)
 p.goto('http://127.0.0.1:8789')
 def pic(name):
  p.wait_for_timeout(440)
  p.screenshot(path=os.path.join(os.environ['TEMP'],name+'.png'))
 pic('welcome')
 p.locator('#intro').click();p.wait_for_timeout(300);pic('settled');p.locator('[data-do=explore]').click(timeout=2000)
 pic('explore')
 p.locator('.row').first.click()
 pic('bedroom')
 p.set_viewport_size({'width':390,'height':844})
 pic('mobileunit')
 p.locator('.brand').click()
 pic('mobile')
 p.locator('[data-do=explore]').click();pic('mfloor');p.locator('[data-do=\'nav:amenities\']').click();pic('ma');p.locator('[data-do=\'nav:neighborhood\']').click();pic('mn');b.close()

