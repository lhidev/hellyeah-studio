import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(viewport={'width':1440,'height':900})
        await pg.goto('http://localhost:8787/index.html',wait_until='networkidle')
        await pg.evaluate("scrollTo(0,document.querySelector('#test').offsetTop-140)"); await pg.wait_for_timeout(1500)
        await pg.screenshot(path='shots/desktop-test.png')
        await pg.evaluate("document.querySelector('#cards').scrollIntoView()"); await pg.wait_for_timeout(2500)
        await pg.evaluate("document.querySelector('#deck').classList.remove('ripped')"); await pg.wait_for_timeout(1500)
        await pg.evaluate("scrollBy(0,250)"); await pg.wait_for_timeout(300)
        await pg.screenshot(path='shots/desktop-card-backs.png')
        await b.close()
asyncio.run(main())
