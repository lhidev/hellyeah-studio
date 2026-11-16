import asyncio,glob,re
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(device_scale_factor=2)
        for f in sorted(glob.glob('../logo/*.svg')):
            s=open(f).read(); w,h=map(float,re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)"',s).groups())
            pad=40
            await pg.set_viewport_size({'width':int(w+2*pad),'height':int(h+2*pad)})
            await pg.set_content(f'<body style="margin:0;background:#0B0B0B;padding:{pad}px">{s}</body>')
            await pg.screenshot(path=f[:-4]+'.png')
        await b.close()
asyncio.run(main())
