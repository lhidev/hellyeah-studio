# exports the round-3 V2 system into page-ready pieces in ../brand/
import io,contextlib
with contextlib.redirect_stdout(io.StringIO()): exec(open('logos3.py').read())
B='../brand/'
def strip(body,w,h,cls=''):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}"{cls}>{body}</svg>'
def cc(body): return body.replace(f'fill="{BONE}"','fill="currentColor"').replace(f'fill="{RED}"','fill="var(--red,#FF3B1F)" class="dl"')
# nav wordmark: V2, tight viewBox (top at 0)
b,w,y=word('HELL YE^H',fill=BONE,tri='notch',kern=BASEK,y0=(CAP+24)*.2)
open(B+'wordmark-v2.svg','w').write(wrap(w,y,b))
open(B+'_nav.svgfrag','w').write(cc(wrap(w,y,b)))
# footer: V2 + STUDIO tag A
b,w,h=studio_a(BONE); open(B+'wordmark-v2-studio.svg','w').write(wrap(w,h,b)); open(B+'_foot.svgfrag','w').write(cc(wrap(w,h,b)))
# favicon (I2 solid), apple touch (full-bleed square)
b,_,_=i2fav(BONE); open('../favicon.svg','w').write(wrap(200,200,b))
open(B+'apple-touch.svg','w').write(wrap(200,200,b.replace('rx="34"','rx="0"')))
# I2b outline (card backs) -- bone delta, red outline
b,_,_=i2b(BONE); open(B+'icon-i2b.svg','w').write(wrap(200,200,b)); open(B+'_i2b.svgfrag','w').write(wrap(200,200,b))
# I4a stamp: split ring (spins) and centre (static)
b,_,_=i4a(BONE); open(B+'stamp-i4a.svg','w').write(wrap(200,200,b))
ring=ring_text('HELL YE^H STUDIO * SHOTS THAT SHOULDN\'T EXIST * ',74,24,BONE,track=1)
centre=f'<circle cx="100" cy="100" r="99" fill="{INK}" stroke="{RED}" stroke-width="2"/><circle cx="100" cy="100" r="57" fill="none" stroke="{RED}" stroke-width="3"/>'
import re
open(B+'_stamp.svgfrag','w').write(re.sub(r'(\d+\.\d\d)\d+',r'\1',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">{centre}<g class="ring">{ring}</g>{dpath("notch",100,126,60,os=8)}</svg>'))
b,_,_=i4s(BONE); open(B+'stamp-i4-small.svg','w').write(wrap(200,200,b)); open(B+'_stampsm.svgfrag','w').write(wrap(200,200,b))
print('ok')
