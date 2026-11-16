import re
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
import functools
BONE='#F2EDE4'; RED='#FF3B1F'
@functools.lru_cache(None)
def inst(path,wdth=None,wght=None):
    f=TTFont(path)
    if 'fvar' in f:
        loc={}
        if wdth: loc['wdth']=wdth
        if wght: loc['wght']=wght
        f=instantiateVariableFont(f,loc)
    return f
def text(f,s,size,x,y,track=0,fill=BONE,kern=None):
    gs=f.getGlyphSet(); cmap=f.getBestCmap(); upm=f['head'].unitsPerEm; sc=size/upm
    out=[]; cx=x; kern=kern or {}
    for i,ch in enumerate(s):
        g=cmap[ord(ch)]
        pen=SVGPathPen(gs)
        gs[g].draw(TransformPen(pen,(sc,0,0,-sc,cx,y)))
        d=pen.getCommands()
        if d: out.append(d)
        cx+=gs[g].width*sc+track+kern.get(i,0)
    return f'<path fill="{fill}" d="{" ".join(out)}"/>', cx-track
def bbox_h(f,ch,size):
    gs=f.getGlyphSet(); g=f.getBestCmap()[ord(ch)]; bp=BoundsPen(gs); gs[g].draw(bp); return bp.bounds[3]*size/f['head'].unitsPerEm
A='Archivo.ttf'; IS='InstrumentSerif-Italic.ttf'; JB='JetBrainsMono.ttf'
cond=inst(A,62,900); exp=inst(A,125,900); mono=inst(JB,None,600); ital=inst(IS)
def svg(w,h,body,name):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}">{body}</svg>'
    s=re.sub(r'(\d+\.\d)\d+',r'\1',s)
    open(f'../logo/{name}.svg','w').write(s); return s
# 1 SLASH: HELL/YEAH condensed, red slash, mono STUDIO tag
S=200; capH=bbox_h(cond,'H',S); y=40+capH
p1,x=text(cond,'HELL',S,20,y,track=-2)
# slash as parallelogram
sw=30; lean=capH*0.30; gap=10; x0=x+gap
slash=f'<path fill="{RED}" d="M{x0+lean:.1f} {y-capH-14:.1f} L{x0+lean+sw:.1f} {y-capH-14:.1f} L{x0+sw:.1f} {y+14:.1f} L{x0:.1f} {y+14:.1f} Z"/>'
p2,x2=text(cond,'YEAH',S,x0+lean+sw+4,y,track=-2)
p3,x3=text(mono,'STUDIO',26,x2-0,y+50,track=6,fill=RED)
# right-align studio tag
import re
w3=x3-x2; 
p3,_=text(mono,'STUDIO',26,x2-w3,y+52,track=6,fill=RED)
svg(x2+20,y+70,p1+slash+p2+p3,'option-1-slash')
# 2 DELTA: HELL YE▲H, A replaced by red solid triangle (no crossbar)
S=200; capH=bbox_h(cond,'H',S); y=40+capH
p1,x=text(cond,'HELL',S,20,y,track=-2)
p1b,x=text(cond,'YE',S,x+44,y,track=-2); p1+=p1b
gs=cond.getGlyphSet(); aw=gs[cond.getBestCmap()[ord('A')]].width*S/1000*1.0
tw=aw*0.9; tx=x+aw*0.05
tri=f'<path fill="{RED}" d="M{tx+tw/2:.1f} {y-capH:.1f} L{tx+tw:.1f} {y:.1f} L{tx:.1f} {y:.1f} Z"/>'
p2,x2=text(cond,'H',S,x+aw+8,y)
svg(x2+20,y+40,p1+tri+p2,'option-2-delta')
# 3 STACK: HELL expanded black, "yeah." serif italic red overlapping, STUDIO mono
S=170; capH=bbox_h(exp,'H',S); y=30+capH
p1,x=text(exp,'HELL',S,20,y,track=-4)
S2=230; p2,x2=text(ital,'yeah.',S2,0,0)
w2=x2
p2,x2=text(ital,'yeah.',S2,x-w2+30,y+175,fill=RED)
p3,_=text(mono,'STUDIO',24,24,y+150,track=7)
W=max(x,x2)+30
svg(W,y+225,p1+p2+p3,'option-3-stack')
# favicon / monogram: HY! condensed in red square
S=150; capH=bbox_h(cond,'H',S)
pH,xh=text(cond,'H',S,0,0); 
body=f'<rect width="200" height="200" rx="28" fill="{RED}"/>'
pm,xm=text(cond,'HY',S,0,0,track=-2); wm=xm
pm,_=text(cond,'HY',S,(200-wm)/2,100+capH/2,track=-2,fill='#0B0B0B')
svg(200,200,body+pm,'mark-hy')
# inline nav version (no tag), currentColor letters, accent slash via var
S=200; capH=bbox_h(cond,'H',S); y=14+capH
p1,x=text(cond,'HELL',S,0,y,track=-2,fill='currentColor')
sw=30; lean=capH*0.30; x0=x+10
slash=f'<path class="sl" fill="var(--red,#FF3B1F)" d="M{x0+lean:.1f} {y-capH-14:.1f} L{x0+lean+sw:.1f} {y-capH-14:.1f} L{x0+sw:.1f} {y+14:.1f} L{x0:.1f} {y+14:.1f} Z"/>'
p2,x2=text(cond,'YEAH',S,x0+lean+sw+4,y,track=-2,fill='currentColor')
svg(x2,y+14,p1+slash+p2,'inline-wordmark')
