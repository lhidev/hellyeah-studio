import asyncio,re
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        for src,out,s in [('../favicon.svg','../favicon-32.png',32),('../favicon.svg','../favicon-16.png',16),('../brand/apple-touch.svg','../apple-touch-icon.png',180),('../brand/stamp-i4a.svg','../brand/stamp-i4a.png',600),('../brand/wordmark-v2.svg','../brand/wordmark-v2.png',None)]:
            pg=await b.new_page(device_scale_factor=1)
            svg=re.sub(r' width="[\d.]+" height="[\d.]+"','',open(src).read(),count=1)
            if s is None:
                await pg.set_viewport_size({'width':1000,'height':260}); await pg.set_content(f'<body style="margin:0;background:#0B0B0B;padding:30px"><div style="width:900px">{svg.replace("<svg ","<svg style=\"width:100%;height:auto\" ",1)}</div></body>')
                await pg.locator('div').screenshot(path=out)
            else:
                await pg.set_viewport_size({'width':s,'height':s})
                await pg.set_content(f'<body style="margin:0;background:transparent">{svg.replace("<svg ",f"<svg width=\"{s}\" height=\"{s}\" ",1)}</body>')
                await pg.screenshot(path=out,omit_background=True)
            await pg.close()
        await b.close()
asyncio.run(main())
