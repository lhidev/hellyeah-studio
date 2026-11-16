import asyncio,json,re,os
from playwright.async_api import async_playwright
D='/workspace/hellyeah/logo/round2/'; meta=json.load(open(D+'meta.json'))
BG={'dark':'#0B0B0B','bone':'#F2EDE4'}
FONT="@font-face{font-family:M;src:url(/workspace/hellyeah/fonts/JetBrainsMono-var.woff2)}"
def wm_rows():
    r=''
    for m in meta:
        if m['kind']!='wm':continue
        n=m['name']; ref=' ref' if n.startswith('round1') else ''
        r+=f'''<div class="row{ref}"><div class="lab">{m['label']}</div>
<div class="c dark"><img src="{n}-on-dark.svg" style="height:110px"></div><div class="c bone"><img src="{n}-on-bone.svg" style="height:110px"></div>
<div class="c dark sm"><img src="{n}-on-dark.svg" style="height:26px"><img src="{n}-on-dark.svg" style="height:16px"></div>
<div class="c bone sm"><img src="{n}-on-bone.svg" style="height:26px"><img src="{n}-on-bone.svg" style="height:16px"></div></div>'''
    return r
def ic_rows():
    r=''
    for m in meta:
        if m['kind']!='ic':continue
        n=m['name']; ref=' ref' if n.startswith('round1') else ''
        cells=''.join(f'<div class="c {t} ic"><img src="{n}-on-{t}.svg" style="height:150px">'+''.join(f'<img src="{n}-on-{t}.svg" style="height:{s}px">' for s in (64,32,16))+'</div>' for t in ('dark','bone'))
        r+=f'<div class="row{ref}"><div class="lab">{m["label"]}</div>{cells}</div>'
    return r
CSS=FONT+"""body{margin:0;background:#1a1a1a;color:#F2EDE4;font:13px/1.3 M,monospace;padding:28px}
h1{font-size:15px;letter-spacing:.12em;text-transform:uppercase;margin:0 0 6px}p.h{opacity:.6;margin:0 0 20px}
.row{display:grid;grid-template-columns:190px 470px 470px 240px 240px;gap:8px;margin-bottom:8px}
.ic .row,.icons .row{grid-template-columns:190px 1fr 1fr}
.row.ref .lab{color:#FF3B1F}
.lab{display:flex;align-items:center;padding-right:10px;text-transform:uppercase;letter-spacing:.06em;font-size:12px}
.c{display:flex;align-items:center;justify-content:center;padding:26px;min-height:150px;gap:22px}
.c.sm{flex-direction:column;gap:14px;align-items:flex-start;padding:20px 24px}
.c.ic{justify-content:flex-start;gap:26px}
.dark{background:#0B0B0B}.bone{background:#F2EDE4}
.hdr{display:grid;grid-template-columns:190px 470px 470px 240px 240px;gap:8px;opacity:.55;margin-bottom:8px;font-size:11px;text-transform:uppercase;letter-spacing:.1em}
.icons .hdr{grid-template-columns:190px 1fr 1fr}
img{max-width:100%;object-fit:contain}.c:not(.sm) img{max-width:100%}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--allow-file-access-from-files'])
        pg=await b.new_page(device_scale_factor=1,viewport={'width':1700,'height':900})
        html=f'<html><head><style>{CSS}</style></head><body><h1>Hell Yeah Studio · Logo round 2 · wordmarks</h1><p class="h">Red labels = round-1 references. Columns: on black · on bone · nav size 26px + 16px tall (true pixels, 1x)</p><div class="hdr"><span></span><span>On black</span><span>On bone</span><span>Nav · black</span><span>Nav · bone</span></div>{wm_rows()}</body></html>'
        open(D+'sheet.html','w').write(html)
        await pg.goto('file://'+D+'sheet.html'); await pg.wait_for_timeout(800); await pg.screenshot(path=D+'sheet.png',full_page=True)
        html=f'<html><head><style>{CSS}</style></head><body class="icons"><h1>Hell Yeah Studio · Logo round 2 · HY icons</h1><p class="h">Red label = round-1 reference. Each cell: 150 · 64 · 32 · 16 px (true pixels, 1x; 16 = favicon)</p><div class="hdr"><span></span><span>On black</span><span>On bone</span></div>{ic_rows()}</body></html>'
        open(D+'icons-sheet.html','w').write(html)
        await pg.set_viewport_size({'width':1300,'height':900})
        await pg.goto('file://'+D+'icons-sheet.html'); await pg.wait_for_timeout(800); await pg.screenshot(path=D+'icons-sheet.png',full_page=True)
        # individual PNGs @2x on their background
        pg2=await b.new_page(device_scale_factor=2)
        for m in meta:
            for t in ('dark','bone'):
                f=f"{D}{m['name']}-on-{t}.svg"; s=open(f).read()
                w,h=map(float,re.search(r'width="([\d.]+)" height="([\d.]+)"',s).groups()); pad=40
                await pg2.set_viewport_size({'width':int(w+2*pad),'height':int(h+2*pad)})
                await pg2.set_content(f'<body style="margin:0;background:{BG[t]};padding:{pad}px">{s}</body>')
                await pg2.screenshot(path=f[:-4]+'.png')
        await b.close()
asyncio.run(main())
