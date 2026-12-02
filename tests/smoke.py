#!/usr/bin/env python3
"""Automatický test aplikace (běží na GitHubu při každé změně, jde spustit i ručně: python3 tests/smoke.py).
Projde hlavní obrazovky na Duu (složené i rozložené), iPhonu, Androidu a počítači ve Šalvěji i Lesní noci
s ukázkovými daty (window.PROTO=1, cloud vypnutý). Počasí a hledání míst jsou podvržené, nic se neodesílá.
Hlídá: chyby v JavaScriptu, přetékání do strany, smetení karty, detail, zápis, galerii a příběh roku."""
import asyncio, json, mimetypes, pathlib, sys
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
WX = {"current":{"temperature_2m":3.4,"weather_code":2},"daily":{"time":["2026-12-02","2026-12-03","2026-12-04"],"weather_code":[2,61,71],"temperature_2m_max":[4.2,6.1,0.3],"temperature_2m_min":[-1.8,1.2,-3.5],"precipitation_probability_max":[10,80,60]}}
NOM = [{"lat":"48.63932","lon":"14.22933","display_name":"Lipno nad Vltavou, okres Český Krumlov, Jihočeský kraj, Česko"}]
SIZES = [('duo',382,678,466,678),('duo-sirka',867,600,466,678),('duo-vyska',669,825,466,678),('iphone',393,852,393,852),('android',412,915,412,915),('pc',1440,900,1440,900)]
OVF = """()=>{const W=document.documentElement.clientWidth;const b=[];for(const el of document.querySelectorAll('#app *,#layer *')){const r=el.getBoundingClientRect();if(r.width&&r.right>W+1){let c=false;for(let a=el.parentElement;a;a=a.parentElement){const s=getComputedStyle(a);if(s.overflow!=='visible'){c=a.getBoundingClientRect().right<=W+1;break}}if(!c)b.push((el.className&&el.className.baseVal!==undefined?'svg':el.className)+':'+(el.textContent||'').slice(0,24))}}return b.slice(0,4)}"""

async def serve(route):
    u = route.request.url
    if u.startswith('http://app.test/'):
        f = ROOT/(u[16:].split('?')[0] or 'index.html')
        if f.is_file():
            return await route.fulfill(body=f.read_bytes(), content_type=mimetypes.guess_type(str(f))[0] or 'text/plain')
        return await route.fulfill(status=404, body='')
    if 'api.open-meteo.com' in u: return await route.fulfill(body=json.dumps(WX), content_type='application/json')
    if 'nominatim' in u: return await route.fulfill(body=json.dumps(NOM), content_type='application/json')
    if 'tile.openstreetmap' in u or 'supabase' in u: return await route.fulfill(status=204, body='')
    try: await route.continue_()
    except Exception: pass

async def touch_drag(cdp, pg, x0, y0, x1, y1, n=10):
    await cdp.send('Input.dispatchTouchEvent', {'type':'touchStart','touchPoints':[{'x':x0,'y':y0}]})
    for i in range(1, n+1):
        await cdp.send('Input.dispatchTouchEvent', {'type':'touchMove','touchPoints':[{'x':x0+(x1-x0)*i/n,'y':y0+(y1-y0)*i/n}]}); await pg.wait_for_timeout(16)
    await cdp.send('Input.dispatchTouchEvent', {'type':'touchEnd','touchPoints':[]}); await pg.wait_for_timeout(600)

async def close_layer(pg):
    await pg.evaluate("()=>{const x=document.querySelector('#layer .x,#layer [data-a=close]');if(x)x.click()}"); await pg.wait_for_timeout(350)

async def run(b, theme, name, w, h, sw, sh, problems):
    mobile = name != 'pc'
    ctx = await b.new_context(viewport={'width':w,'height':h}, screen={'width':sw,'height':sh}, has_touch=mobile, is_mobile=mobile, device_scale_factor=2, service_workers='block')
    await ctx.route('**/*', serve); pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    def bad(what):
        problems.append(f'{theme} {name}: {what}')
    async def ovf(screen):
        o = await pg.evaluate(OVF)
        if o: bad(f'přetéká do strany na obrazovce {screen}: {o}')
    await pg.add_init_script('window.PROTO=1'); await pg.goto('http://app.test/index.html'); await pg.wait_for_timeout(1200)
    await close_layer(pg)
    await pg.click('nav button:has-text("Nastavení")'); await pg.click(f'.themesw button[data-theme="{theme}"]'); await pg.wait_for_timeout(250); await ovf('Nastavení')
    await pg.click('nav button:has-text("Výpravy")'); await pg.wait_for_timeout(900); await ovf('domů')
    if not await pg.locator('#tipc .tipi').count(): bad('chybí tip na dnešek')
    await pg.click('.tile.t-p'); await pg.wait_for_timeout(600); await ovf('kategorie')
    names = lambda: pg.eval_on_selector_all('.card h4', 'e=>e.map(x=>x.textContent)')
    before = await names(); bb = await pg.locator('.card').first.bounding_box(); cx, cy = bb['x']+bb['width']/2, bb['y']+min(bb['height']/2, 110)
    if mobile:
        cdp = await ctx.new_cdp_session(pg); await touch_drag(cdp, pg, cx+90, cy, cx-150, cy+5)
    else:
        await pg.mouse.move(cx+90, cy); await pg.mouse.down(); await pg.mouse.move(cx-150, cy+5, steps=10); await pg.mouse.up(); await pg.wait_for_timeout(600)
    after = await names()
    if before[0] == after[0] or (len(before) > 1 and before[1] != after[1]): bad(f'smetení karty nefunguje ({before} → {after})')
    await pg.locator('.card').first.click(); await pg.wait_for_timeout(700); await ovf('detail')
    if not await pg.locator('#layer h2').count(): bad('detail nápadu se neotevřel')
    await close_layer(pg)
    await pg.click('nav button:has-text("Deník")'); await pg.wait_for_timeout(500); await ovf('deník')
    await pg.locator('[data-entry]').first.click(); await pg.wait_for_timeout(500)
    await pg.locator('#layer [data-editentry]').click(); await pg.wait_for_timeout(800); await ovf('zápis')
    await pg.fill('#pl', 'Lipno'); await pg.click('#plq'); await pg.wait_for_timeout(500)
    if not await pg.locator('.plhit').count(): bad('hledání místa nic nevrátilo')
    await close_layer(pg)
    await pg.click('[data-a="dview"][data-v="gal"]'); await pg.wait_for_timeout(500); await ovf('galerie')
    await pg.click('[data-a="dview"][data-v="cal"]'); await pg.wait_for_timeout(300)
    await pg.click('[data-a="rok"]'); await pg.wait_for_timeout(800)
    n = await pg.locator('.story .sl').count()
    if n < 3: bad(f'příběh roku má jen {n} karet')
    for i in range(n-1):
        if mobile: await pg.touchscreen.tap(w*0.8, h*0.5)
        else: await pg.mouse.click(w*0.8, h*0.5)
        await pg.wait_for_timeout(250)
    reached = await pg.evaluate("document.querySelectorAll('.story .sl.on').length&&[...document.querySelectorAll('.story .sl')].findIndex(s=>s.classList.contains('on'))")
    print('  příběh:', reached, 'z', n-1, flush=True)
    if not await pg.locator('.story.last').count(): bad('příběh roku nedojel na konec')
    await pg.click('.story [data-a="rokzav"]'); await pg.wait_for_timeout(400)
    for t in ['Mapa', 'Úspěchy']:
        await pg.click(f'nav button:has-text("{t}")'); await pg.wait_for_timeout(500); await ovf(t)
    for e in errs: bad('chyba JavaScriptu: ' + e)
    await ctx.close()

async def main():
    problems = []
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for theme in (['day'] if '--rychle' in sys.argv else ['day','night']):
            for s in (SIZES[3:4] if '--rychle' in sys.argv else SIZES):
                await run(b, theme, *s, problems)
                print('hotovo', theme, s[0], flush=True)
        await b.close()
    if problems:
        print('\nNALEZENÉ PROBLÉMY:'); [print(' -', x) for x in problems]; sys.exit(1)
    print('\nVše v pořádku.')

asyncio.run(main())
