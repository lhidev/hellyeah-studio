import asyncio
from pathlib import Path
from playwright.async_api import async_playwright
ROOT = Path(__file__).resolve().parent.parent
def uri(rel):
    return ROOT.joinpath(rel).as_uri()
H='''<html><head><style>
@font-face{font-family:A;src:url(FONT_A);font-stretch:62% 125%;font-weight:100 900}
@font-face{font-family:I;src:url(FONT_I)}
@font-face{font-family:M;src:url(FONT_M)}
body{margin:0;width:1200px;height:630px;background:#0B0B0B;color:#F2EDE4;font-family:A;position:relative;overflow:hidden}
.bg{position:absolute;right:-40px;top:0;width:520px;height:630px;background:url(POSTER) center/cover;opacity:.5;-webkit-mask:linear-gradient(90deg,transparent,#000 45%)}
.wm{position:absolute;left:64px;top:56px;width:250px}
h1{position:absolute;left:60px;bottom:96px;margin:0;font-stretch:62%;font-weight:900;text-transform:uppercase;font-size:118px;line-height:.86}
h1 i{font-family:I;font-weight:400;text-transform:none;color:#FF3B1F;font-size:112px}
p{position:absolute;left:64px;bottom:44px;margin:0;font:600 16px M;letter-spacing:.14em;text-transform:uppercase;opacity:.7}
.bar{position:absolute;left:0;right:0;bottom:0;height:10px;background:#FF3B1F}
</style></head><body><div class="bg"></div><div class="wm">WM</div>
<h1>AI product video<br>that gets a<br><i>hell yeah.</i></h1><p>hellyeah.studio · free brand read</p><div class="bar"></div></body></html>'''
async def main():
    wm=open('../brand/wordmark-v2.svg').read()
    import re; wm=re.sub(r' width="[\d.]+" height="[\d.]+"',' style="width:100%;height:auto"',wm,count=1)
    html = H.replace('WM', wm).replace('FONT_A', uri('fonts/Archivo-var.woff2')).replace('FONT_I', uri('fonts/InstrumentSerif-Italic.woff2')).replace('FONT_M', uri('fonts/JetBrainsMono-var.woff2')).replace('POSTER', uri('media/hero-temp-poster.jpg'))
    open('/tmp/og.html','w').write(html)
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1200,'height':630})
        await pg.goto('file:///tmp/og.html'); await pg.wait_for_timeout(600)
        await pg.screenshot(path=str(ROOT / 'og-image.png')); await b.close()
asyncio.run(main())
