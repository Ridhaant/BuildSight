"""Render real 4K geometry and verify the saved JPEG dimensions."""
from pathlib import Path
from tempfile import gettempdir
from sys import argv
from playwright.sync_api import sync_playwright

url = argv[1] if len(argv)>1 else 'http://127.0.0.1:8789/'
errors=[]
with sync_playwright() as pl:
    browser=pl.chromium.launch(args=['--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':1280,'height':720},reduced_motion='reduce')
    page.set_default_timeout(65000)
    page.on('pageerror',lambda err: errors.append(str(err)))
    page.on('console', lambda m: errors.append(m.text[:220]) if m.type=='error' else None)
    page.on('response',lambda res:errors.append(res.url) if res.status>=400 else None)
    page.goto(url+'#mode=unit&flat=602&room=kitchen',wait_until='networkidle')
    page.wait_for_selector('#scene[data-location=kitchen][data-moving=no] canvas')
    page.locator('[data-do=settings]').first.click()
    page.locator('#ultra').check()
    page.wait_for_function("""() => {
      const c=document.querySelector('canvas.viewport')
      return c && c.width===3840 && c.height===2160 && document.querySelector('#scene').dataset.resolution==='3840×2160'
    }""")
    page.wait_for_load_state('networkidle')
    page.wait_for_function("""() => ['planks','veneer','plaster'].every(id=>
      performance.getEntriesByType('resource').some(req=>req.name.includes(id+'-4096.webp')&&req.responseEnd>0))""")
    page.wait_for_timeout(1800)
    page.locator('[data-do=settings]').first.click()
    with page.expect_download() as event:
        page.locator('[data-do=snapshot]').click()
    out=Path(gettempdir())/event.value.suggested_filename
    event.value.save_as(out)
    with page.expect_file_chooser() as chooser:
        page.evaluate("""() => { const i=document.createElement('input'); i.type='file'; document.body.append(i);i.click() }""")
    chooser.value.set_files(out)
    size=page.evaluate("""async () => {
      const i=await createImageBitmap(document.querySelector('input[type=file]').files[0])
      return [i.width,i.height]
    }""")
    assert size==[3840,2160],size
    assert not errors,errors
    print('PASS native drawing buffer, 4096px textures and exported frame',size,out,flush=True)
    browser.close()
