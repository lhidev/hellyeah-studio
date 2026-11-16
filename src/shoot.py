import asyncio,sys
from playwright.async_api import async_playwright
URL='http://localhost:8787/index.html'
async def run(b,name,vp,mobile):
    ctx=await b.new_context(viewport=vp,device_scale_factor=2 if mobile else 1,is_mobile=mobile,has_touch=mobile)
    pg=await ctx.new_page(); errs=[]
    pg.on('console',lambda m: m.type=='error' and errs.append(m.text)); pg.on('pageerror',lambda e: errs.append(str(e)))
    await pg.goto(URL,wait_until='networkidle'); await pg.wait_for_timeout(2500)
    await pg.screenshot(path=f'shots/{name}-hero.png')
    h=await pg.evaluate('document.body.scrollHeight')
    for y in range(0,h,300):
        await pg.evaluate(f'scrollTo(0,{y})'); await pg.wait_for_timeout(60)
    await pg.wait_for_timeout(2500)
    await pg.evaluate('scrollTo(0,0)'); await pg.wait_for_timeout(800)
    await pg.screenshot(path=f'shots/{name}-full.png',full_page=True)
    # cards close-up
    await pg.locator('#cards').scroll_into_view_if_needed(); await pg.wait_for_timeout(1500)
    await pg.screenshot(path=f'shots/{name}-cards.png')
    await pg.evaluate('scrollTo(0,document.body.scrollHeight)'); await pg.wait_for_timeout(1200)
    await pg.screenshot(path=f'shots/{name}-footer.png')
    await pg.locator('#test').scroll_into_view_if_needed(); await pg.wait_for_timeout(1200)
    await pg.screenshot(path=f'shots/{name}-test.png')
    print(name,h,errs)
    await ctx.close()
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--autoplay-policy=no-user-gesture-required'])
        await run(b,'desktop',{'width':1440,'height':900},False)
        await run(b,'mobile',{'width':390,'height':844},True)
        await b.close()
asyncio.run(main())
