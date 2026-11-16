import re, math
exec(open('logos.py').read().split('# 1 SLASH')[0].replace("open(f'../logo/{name}.svg','w').write(s); ",''))
INK='#0B0B0B'
OUT='../logo/round2/'
S=200; U=S/1000; CAP=688*U; FOOT=158*U; STEM0=40*U; STEM1=223*U
def cw(ch,f=cond,size=S): gs=f.getGlyphSet(); return gs[f.getBestCmap()[ord(ch)]].width*size/f['head'].unitsPerEm
def P(pts,fill): return f'<path fill="{fill}" d="M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in pts)+' Z"/>'
def slash(x0,ytop,ybot,lean,sw,fill=RED,cls=''):
    return P([(x0+lean,ytop),(x0+lean+sw,ytop),(x0+sw,ybot),(x0,ybot)],fill)
def wrap(w,h,body,pad=0):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-pad:.0f} {-pad:.0f} {w+2*pad:.0f} {h+2*pad:.0f}" width="{w+2*pad:.0f}" height="{h+2*pad:.0f}">{body}</svg>'
    return re.sub(r'(\d+\.\d)\d+',r'\1',s)
O={}
# ---------- WORDMARKS ----------
def w1(fg):  # slash + delta hybrid
    y=14+CAP; b,x=text(cond,'HELL',S,0,y,track=-2,fill=fg)
    lean=CAP*.30; sw=30; x0=x+10; b+=slash(x0,y-CAP-14,y+14,lean,sw)
    x=x0+lean+sw+4; t,x=text(cond,'YE',S,x,y,track=-2,fill=fg); b+=t
    aw=cw('A'); tw=aw*.92; tx=x+aw*.04; b+=P([(tx+tw/2,y-CAP),(tx+tw,y),(tx,y)],RED)
    t,x=text(cond,'H',S,x+aw+4,y,fill=fg); b+=t
    return b,x,y+14
def w2(fg,uid='w2'):  # slash punched through the letterforms (knock-out)
    y=14+CAP; t1,x1=text(cond,'HELL',S,0,y,track=-2,fill=fg)
    t2,x2=text(cond,'YEAH',S,x1+12,y,track=-2,fill=fg)
    lean=CAP*.42; sw=26; x0=x1-4; k=10
    sl=[(x0+lean,y-CAP-20),(x0+lean+sw,y-CAP-20),(x0+sw,y+20),(x0,y+20)]
    ko='M'+' L'.join(f'{a-k if i in(0,3) else a+k:.1f} {b:.1f}' for i,(a,b) in enumerate(sl))+' Z'
    b=(f'<defs><mask id="{uid}m" maskUnits="userSpaceOnUse" x="-50" y="-50" width="{x2+100:.0f}" height="{y+100:.0f}"><rect x="-50" y="-50" width="{x2+100:.0f}" height="{y+100:.0f}" fill="#fff"/><path d="{ko}" fill="#000"/></mask></defs>'
       f'<g mask="url(#{uid}m)">{t1}{t2}</g>'+P(sl,RED))
    return b,x2,y+20
def w3(fg):  # nested ligature: second L cradles YEAH on a red foot
    y=14+CAP; b,x=text(cond,'HEL',S,0,y,track=-2,fill=fg)
    lx=x-2  # second L, drawn by hand: bone stem + red foot running under YEAH
    b+=f'<rect x="{lx+STEM0:.1f}" y="{y-CAP:.1f}" width="{STEM1-STEM0:.1f}" height="{CAP-FOOT:.1f}" fill="{fg}"/>'
    s2=S*(CAP-FOOT-12)/CAP
    t,x2=text(cond,'YEAH',s2,lx+STEM1+10,y-FOOT-12,track=-1,fill=fg); b+=t
    LW=(422-40)*U
    b+=f'<rect x="{lx+STEM0:.1f}" y="{y-FOOT:.1f}" width="{LW:.1f}" height="{FOOT:.1f}" fill="{fg}"/>'
    b+=f'<rect x="{lx+STEM0+LW+5:.1f}" y="{y-FOOT:.1f}" width="{x2-(lx+STEM0+LW+5):.1f}" height="{FOOT:.1f}" fill="{RED}"/>'
    return b,x2,y+14
def w4(fg):  # stacked block: HELL + slash on line one, YEAH tracked to match
    y1=14+CAP; lead=CAP+26; y2=y1+lead
    t1,xh=text(cond,'HELL',S,0,y1,track=-2,fill=fg)
    lean=CAP*.30; gap=12; sw=34; W=xh+gap+lean+sw
    _,xw=text(cond,'YEAH',S,0,0,track=-2); tr=-2+(W-xw)/3
    t2,_=text(cond,'YEAH',S,0,y2,track=tr,fill=fg)
    return t1+t2+slash(xh+gap,y1-CAP,y1,lean,sw),W,y2+14
def w5(fg,sq=None):  # lockup with HY square
    s=CAP*2+26; b=icon_solid(fg,size=s)[0]
    x=s+30; sz=S*.62; c=688*sz/1000; y=s*.5+c*.25
    t,xx=text(cond,'HELL',sz,x,y,track=-1,fill=fg); b+=t
    l=c*.30; sw=19; x0=xx+7; b+=slash(x0,y-c-9,y+9,l,sw)
    t,xx=text(cond,'YEAH',sz,x0+l+sw+3,y,track=-1,fill=fg); b+=t
    t,_=text(mono,'STUDIO',28,x+2,y+54,track=10,fill=fg); b+=t
    b+=f'<rect x="{x+2}" y="{y+16:.1f}" width="{xx-x-2:.1f}" height="2" fill="{RED}"/>'
    return b,xx,s
def w6(fg):  # italic drive, tight
    y=14+CAP; b,x=text(cond,'HELL',S,0,y,track=-6,fill=fg)
    lean=CAP*.42; sw=34; x0=x+4; b+=slash(x0,y-CAP-18,y+18,lean,sw)
    t,x=text(cond,'YEAH',S,x0+lean*0.62+sw,y,track=-6,fill=fg); b+=t
    k=math.tan(math.radians(12)); dx=k*(y+18)
    return f'<g transform="translate({dx:.1f} 0) skewX(-12)">{b}</g>',x+dx-14+20,y+18
# originals for reference
def r1(fg):
    y=14+CAP; b,x=text(cond,'HELL',S,0,y,track=-2,fill=fg)
    lean=CAP*.30; sw=30; x0=x+10; b+=slash(x0,y-CAP-14,y+14,lean,sw)
    t,x2=text(cond,'YEAH',S,x0+lean+sw+4,y,track=-2,fill=fg); b+=t
    t3,x3=text(mono,'STUDIO',26,0,0,track=6); w3_=x3
    t3,_=text(mono,'STUDIO',26,x2-w3_,y+52,track=6,fill=RED); b+=t3
    return b,x2,y+64
def r2(fg):
    y=14+CAP; b,x=text(cond,'HELL',S,0,y,track=-2,fill=fg); t,x=text(cond,'YE',S,x+44,y,track=-2,fill=fg); b+=t
    aw=cw('A'); tw=aw*.9; tx=x+aw*.05; b+=P([(tx+tw/2,y-CAP),(tx+tw,y),(tx,y)],RED)
    t,x=text(cond,'H',S,x+aw+8,y,fill=fg); b+=t
    return b,x,y+14
# ---------- ICONS (200x200) ----------
def hy(size,fill,track=-2,s=150):
    c=688*s/1000; _,w=text(cond,'HY',s,0,0,track=track)
    t,_=text(cond,'HY',s,(size-w)/2,size/2+c/2,track=track,fill=fill); return t
def icon_solid(fg,size=200):  # original HY square, scaled
    k=size/200
    return f'<g transform="scale({k:.4f})"><rect width="200" height="200" rx="28" fill="{RED}"/>{hy(200,INK)}</g>',size,size
def i1(fg):  # H/Y with slash
    s=126; c=688*s/1000; y=100+c/2; hw=cw('H',size=s); yw=cw('Y',size=s); l=c*.28; sw=14; gap=3
    tot=hw+gap+l+sw+gap+yw; x=(200-tot)/2
    t1,_=text(cond,'H',s,x,y,fill=INK); t2,_=text(cond,'Y',s,x+hw+gap+l+sw+gap-6,y,fill=INK)
    return f'<rect width="200" height="200" rx="28" fill="{RED}"/>'+t1+slash(x+hw+gap-3,y-c-6,y+6,l,sw,fill=BONE)+t2,200,200
def i2(fg):  # outline square, solid HY in fg, red corner tick
    return f'<rect x="7" y="7" width="186" height="186" rx="24" fill="none" stroke="{RED}" stroke-width="14"/>'+hy(200,fg,s=130),200,200
def i3(fg,uid='i3'):  # sliced square (transparent cut)
    body=f'<rect width="200" height="200" rx="28" fill="{RED}"/>'+hy(200,INK)
    g=6
    return (f'<defs><clipPath id="{uid}u"><path d="M-10 -10 L210 -10 L210 {80-g} L-10 {124-g} Z"/></clipPath><clipPath id="{uid}l"><path d="M-10 {124+g} L210 {80+g} L210 210 L-10 210 Z"/></clipPath></defs>'
            f'<g clip-path="url(#{uid}u)"><g transform="translate(6 -3)">{body}</g></g><g clip-path="url(#{uid}l)">{body}</g>'),206,203
def i4(fg):  # stamp / badge
    cx=cy=100; r=73; out=f'<circle cx="100" cy="100" r="98" fill="{RED}"/><circle cx="100" cy="100" r="58" fill="none" stroke="{INK}" stroke-width="3"/>'
    txt='HELL YEAH STUDIO ✕ SHOTS THAT SHOULDN’T EXIST ✕ '
    txt=txt.replace('✕','*').replace('’',"'")
    sz=14.5; gsz=lambda ch: cw(ch,mono,sz)
    total=sum(gsz(ch)+2.2 for ch in txt); circ=2*math.pi*r; tr=2.2+(circ-total)/len(txt)
    a=-90.0
    for ch in txt:
        w=gsz(ch); mid=a+math.degrees((w/2)/r)
        t,_=text(mono,ch,sz,-w/2,0,fill=INK)
        out+=f'<g transform="translate(100 100) rotate({mid+90:.2f}) translate(0 {-r+5:.1f})">{t}</g>'
        a+=math.degrees((w+tr)/r)
    out+=hy(200,INK,s=86)
    return out,200,200
WM=[('round1-option-1-slash',r1,'Original 1 · Slash (reference)'),('round1-option-2-delta',r2,'Original 2 · Delta (reference)'),
    ('w1-slash-delta',w1,'W1 · Slash + Delta hybrid'),('w2-knockout',w2,'W2 · Knock-out: the slash becomes the Y’s left arm'),
    ('w3-cradle-L',w3,'W3 · Ligature: the second L cradles YEAH on a red foot'),('w4-stacked-block',w4,'W4 · Stacked block, slash fills line one'),
    ('w5-lockup-hy',w5,'W5 · Lockup: HY square + HELL/YEAH STUDIO'),('w6-italic-drive',w6,'W6 · Italic drive, tight, steeper slash')]
IC=[('round1-mark-hy',icon_solid,'Original HY square (reference)'),('i1-hy-slash',i1,'I1 · H/Y with bone slash'),('i2-outline',i2,'I2 · Outline square, solid HY'),
    ('i3-sliced',i3,'I3 · Sliced square'),('i4-stamp',i4,'I4 · Stamp / badge')]
import json
meta=[]
for kind,L in (('wm',WM),('ic',IC)):
    for name,fn,label in L:
        for tone,fg in (('dark',BONE),('bone',INK)):
            b,w,h=fn(fg)
            open(f'{OUT}{name}-on-{tone}.svg','w').write(wrap(w,h,b))
        meta.append(dict(name=name,label=label,kind=kind))
json.dump(meta,open(OUT+'meta.json','w'),indent=1)
print('ok',len(meta))
