import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for name,vp,m in (('desktop',{'width':1440,'height':900},False),('mobile',{'width':390,'height':844},True)):
            c=await b.new_context(viewport=vp,device_scale_factor=2 if m else 1,is_mobile=m,has_touch=m); pg=await c.new_page()
            await pg.goto('http://localhost:8787/index.html',wait_until='networkidle'); await pg.wait_for_timeout(2500)
            await pg.screenshot(path=f'shots/{name}-hero.png'); await c.close()
        await b.close()
asyncio.run(main())
