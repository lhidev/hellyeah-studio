import re, math, json
exec(open('logos.py').read().split('# 1 SLASH')[0].replace("open(f'../logo/{name}.svg','w').write(s); ",''))
INK='#0B0B0B'; OUT='../logo/round3/'
gs=cond.getGlyphSet(); cm=cond.getBestCmap()
CAP=688
def gpath(ch,sc,x,y):
    pen=SVGPathPen(gs); gs[cm[ord(ch)]].draw(TransformPen(pen,(sc,0,0,-sc,x,y))); return pen.getCommands()
def adv(ch): return gs[cm[ord(ch)]].width
def poly_d(pts,sc,x,y): return 'M'+' L'.join(f'{x+px*sc:.2f} {y-py*sc:.2f}' for px,py in pts)+' Z'
def inset(poly,ds):
    # convex polygon (CCW in font coords y-up), per-edge inward offsets
    n=len(poly); L=[]
    for i in range(n):
        (x1,y1),(x2,y2)=poly[i],poly[(i+1)%n]; dx,dy=x2-x1,y2-y1; l=math.hypot(dx,dy); nx,ny=-dy/l,dx/l  # left normal = inward for CCW
        d=ds[i]; L.append(((x1+nx*d,y1+ny*d),(dx,dy)))
    out=[]
    for i in range(n):
        (p,r),(q,s)=L[i-1],L[i]
        den=r[0]*s[1]-r[1]*s[0]; t=((q[0]-p[0])*s[1]-(q[1]-p[1])*s[0])/den
        out.append((p[0]+t*r[0],p[1]+t*r[1]))
    return out
def delta(kind,B=548,os=24):
    """returns (list of subpaths in font units, advance, lsb, rsb). kind: solid|notch|counter|full"""
    H=CAP+os; b=B/2
    outer=[(0,0),(B,0),(b,H)]                       # CCW
    if kind=='solid': subs=[outer]
    if kind in('notch','full'):
        leg=B*(.355 if kind=='notch' else .30); nh=210 if kind=='notch' else 150
        subs=[[(0,0),(leg,0),(b,nh),(B-leg,0),(B,0),(b,H)]]
    if kind=='counter':
        subs=[outer, inset(outer,[118,128,128])[::-1]]
    if kind=='full':
        # counter above a crossbar: inner triangle between legs, bottom at crossbar top
        inner=inset(outer,[262,122,122])
        subs.append(inner[::-1])
    return subs,B
def word(spec,S=200,track=-10,space=132,fill=None,tri='solid',kern=None,B=548,os=24,x0=0,y0=None):
    """spec string; '^' = delta A. returns body,width,capH,y"""
    sc=S/1000; y=y0 if y0 is not None else 14+(CAP+os)*sc
    kern=kern or {}
    x=x0; parts=[]; red=[]
    prev=None
    for i,ch in enumerate(spec):
        pair=(prev or '')+ch
        x+=kern.get(pair,0)*sc
        if ch==' ': x+=space*sc; prev=ch; continue
        if ch=='^':
            subs,adv_=delta(tri,B,os)
            red.append(' '.join(poly_d(p,sc,x,y) for p in subs))
            x+=(adv_+track)*sc
        else:
            parts.append(gpath(ch,sc,x,y)); x+=(adv(ch)+track)*sc
        prev=ch
    w=x-track*sc
    body=f'<path fill="{fill}" d="{" ".join(parts)}"/>'+''.join(f'<path fill="{RED}" fill-rule="evenodd" d="{d}"/>' for d in red)
    return body,w,y
# kerning in font units (pair -> adjustment before 2nd glyph). Gaps measured from outlines:
# E ends at 440 (adv 462, rsb 22); H/L/E lsb 40; delta lsb/rsb 0 -> base corners need a small positive gap only
BASEK={'E^':14,'^H':-18,'LL':-6,'YE':-12,' Y':0}
def mk(fg,tri,**kw):
    k=dict(BASEK); k.update(kw.pop('kern',{}))
    return word('HELL YE^H',fill=fg,tri=tri,kern=k,**kw)
def wrap(w,h,body):
    s=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}">{body}</svg>'
    return re.sub(r'(\d+\.\d\d)\d+',r'\1',s)
def r2(fg):  # original 2, exactly as round 1
    S=200; capH=CAP*S/1000; y=40+capH-26
    b1,x=text(cond,'HELL',S,0,y,track=-2,fill=fg); t,x=text(cond,'YE',S,x+44,y,track=-2,fill=fg); b1+=t
    aw=adv('A')*S/1000; tw=aw*.9; tx=x+aw*.05
    b1+=f'<path fill="{RED}" d="M{tx+tw/2:.1f} {y-capH:.1f} L{tx+tw:.1f} {y:.1f} L{tx:.1f} {y:.1f} Z"/>'
    t,x=text(cond,'H',S,x+aw+8,y,fill=fg); b1+=t
    return b1,x,y+14
def v(tri,**kw):
    def f(fg):
        b,w,y=mk(fg,tri,**kw); return b,w,y+14
    return f
def v5(fg):  # tracked film-credit spacing, notch
    b,w,y=word('HELL YE^H',fill=fg,tri='notch',track=34,space=170,kern={'E^':0,'^H':-30,'YE':-8}); return b,w,y+14
def studio_a(fg):  # STUDIO right-aligned under, mono, red
    b,w,y=mk(fg,'notch'); t,xx=text(mono,'STUDIO',27,0,0,track=8); t,_=text(mono,'STUDIO',27,w-xx,y+46,track=8,fill=RED)
    return b+t,w,y+56
def studio_b(fg):  # STUDIO centered between hairline rules, full width
    b,w,y=mk(fg,'notch'); sz=27; _,xx=text(mono,'STUDIO',sz,0,0,track=14); cx=(w-xx)/2
    t,_=text(mono,'STUDIO',sz,cx,y+50,track=14,fill=fg)
    r=f'<rect x="0" y="{y+39:.1f}" width="{cx-18:.1f}" height="3" fill="{RED}"/><rect x="{cx+xx+18:.1f}" y="{y+39:.1f}" width="{w-(cx+xx+18):.1f}" height="3" fill="{RED}"/>'
    return b+t+r,w,y+58
def studio_c(fg):  # STUDIO as a small red tab hanging under the delta
    b,w,y=mk(fg,'notch')
    # find delta x: rebuild positions
    sc=.2; x=0
    for ch,pair in zip('HELL YE',[None,'HE','EL','LL','L ','  ','YE']):
        pass
    t0,xx=text(mono,'STUDIO',20,0,0,track=5)
    # approximate delta centre from layout
    xa=0; prev=None
    for ch in 'HELL YE':
        xa+=BASEK.get((prev or '')+ch,0)*sc
        xa+= 132*sc if ch==' ' else (adv(ch)-10)*sc; prev=ch
    xa+=BASEK['E^']*sc; cxd=xa+548*sc/2
    tw=xx+22; tx=cxd-tw/2
    tab=f'<rect x="{tx:.1f}" y="{y+16:.1f}" width="{tw:.1f}" height="32" fill="{RED}"/>'
    t,_=text(mono,'STUDIO',20,tx+11,y+39,track=5,fill=INK)
    return b+tab+t,w,y+50
WM=[('ref-original-2',r2,'Original 2 (reference)'),
    ('v1-solid-tuned',v('solid'),'V1 · Solid delta, tuned'),
    ('v2-notch',v('notch'),'V2 · Notched delta (A legs)'),
    ('v3-counter',v('counter'),'V3 · Delta with counter (Δ)'),
    ('v4-full-a',v('full'),'V4 · Full sharp A (notch + counter)'),
    ('v5-tracked',v5,'V5 · V2, film-credit tracking'),
    ('s1-studio-right',studio_a,'Studio tag A · right-aligned red mono'),
    ('s2-studio-rules',studio_b,'Studio tag B · centered between red rules'),
    ('s3-studio-tab',studio_c,'Studio tag C · red tab under the delta')]
# ---------------- ICONS (200 box) ----------------
def hy(fill,s=130,cy=100,cx=100):
    c=CAP*s/1000; _,w=text(cond,'HY',s,0,0,track=-2); t,_=text(cond,'HY',s,cx-w/2,cy+c/2,track=-2,fill=fill); return t
def dpath(kind,cx,base_y,B,os=24,fill=RED):
    subs,_=delta(kind,B*1000/ (B), os) if False else delta(kind,548,os)
    sc=B/548; x=cx-B/2
    return f'<path fill="{fill}" fill-rule="evenodd" d="{" ".join(poly_d(p,sc,x,base_y) for p in subs)}"/>'
def ref_i2(fg): return f'<rect x="7" y="7" width="186" height="186" rx="24" fill="none" stroke="{RED}" stroke-width="14"/>'+hy(fg),200,200
def i2a(fg):  # outline square (thicker), top edge broken by a red delta, HY
    sw=18; r=24; a=sw/2; z=200-sw/2
    d=(f'M124 {a} L{z-r} {a} Q{z} {a} {z} {a+r} L{z} {z-r} Q{z} {z} {z-r} {z} L{a+r} {z} Q{a} {z} {a} {z-r} L{a} {a+r} Q{a} {a} {a+r} {a} L76 {a}')
    body=f'<path d="{d}" fill="none" stroke="{fg}" stroke-width="{sw}" stroke-linecap="butt"/>'
    body+=dpath('solid',100,34,42,os=8)
    body+=hy(fg,s=116,cy=114)
    return body,200,200
def i2b(fg):  # thick red outline, notched delta inside (no letters) — the brand glyph alone
    return f'<rect x="11" y="11" width="178" height="178" rx="26" fill="none" stroke="{RED}" stroke-width="22"/>'+dpath('notch',100,150,104,os=14,fill=fg),200,200
def i2c(fg):  # outline + HY where the Y is set beside a red delta: "H" + delta? -> HY with red delta replacing Y's stem cap? keep HY + delta under
    return (f'<rect x="10" y="10" width="180" height="180" rx="26" fill="none" stroke="{fg}" stroke-width="20"/>'
            +hy(fg,s=108,cy=82)+f'<rect x="56" y="136" width="88" height="0" fill="none"/>'+dpath('solid',100,160,34,os=6)),200,200
def i2fav(fg):  # favicon fallback: solid red square, ink notched delta
    return f'<rect width="200" height="200" rx="34" fill="{RED}"/>'+dpath('notch',100,158,118,os=14,fill=INK),200,200
def ring_text(txt,r,sz,fill,start=-90,font=cond,track=0):
    out=''; gsz=lambda ch: 548*sz/1000 if ch=='^' else (cw(ch,font,sz) if ch!=' ' else sz*.32)
    total=sum(gsz(c)+track for c in txt); circ=2*math.pi*r; tr=track+(circ-total)/len(txt)
    a=start
    for ch in txt:
        w=gsz(ch); mid=a+math.degrees((w/2)/r)
        if ch=='^': t=dpath('solid',0,0,w*0.92,os=12)
        elif ch==' ': t=''
        else: t,_=text(font,ch,sz,-w/2,0,fill=fill)
        if t: out+=f'<g transform="translate(100 100) rotate({mid+90:.2f}) translate(0 {-r+sz*.34:.1f})">{t}</g>'
        a+=math.degrees((w+tr)/r)
    return out
def cw(ch,f,size): g=f.getGlyphSet(); return g[f.getBestCmap()[ord(ch)]].width*size/f['head'].unitsPerEm
def i4a(fg):  # stamp: ink disc, bone condensed ring text with red deltas, red notched delta center
    out=f'<circle cx="100" cy="100" r="99" fill="{INK}" stroke="{RED}" stroke-width="2"/><circle cx="100" cy="100" r="57" fill="none" stroke="{RED}" stroke-width="3"/>'
    out+=ring_text('HELL YE^H STUDIO • SHOTS THAT SHOULDN’T EXIST • '.replace('’',"'").replace('•','*'),74,24,BONE,track=1)
    out+=dpath('notch',100,126,60,os=8)
    return out,200,200
def i4b(fg):  # stamp: red disc, ink ring text, ink HY center + small ink delta
    out=f'<circle cx="100" cy="100" r="99" fill="{RED}"/><circle cx="100" cy="100" r="57" fill="none" stroke="{INK}" stroke-width="3"/>'
    out+=ring_text('HELL YE^H STUDIO * MADE IN HIGGSFIELD * ',74,24,INK,track=1).replace(f'fill="{RED}"',f'fill="{INK}"')
    out+=hy(INK,s=74,cy=90)+dpath('solid',100,148,20,os=4,fill=INK)
    return out,200,200
def i4s(fg):  # simplified small stamp: red disc, inner ring, ink notched delta only
    return f'<circle cx="100" cy="100" r="99" fill="{RED}"/><circle cx="100" cy="100" r="80" fill="none" stroke="{INK}" stroke-width="9"/>'+dpath('notch',100,138,84,os=10,fill=INK),200,200
IC=[('ref-i2-outline',ref_i2,'Round-2 I2 outline (reference)'),
    ('i2a-outline-delta-top',i2a,'I2a · Outline (thicker) broken by a red delta, HY'),
    ('i2b-outline-delta',i2b,'I2b · Thick red outline + notched delta (no letters)'),
    ('i2c-outline-hy-delta',i2c,'I2c · Thick outline, HY over a small red delta'),
    ('i2-favicon',i2fav,'I2 favicon fallback · solid red square + ink delta'),
    ('i4a-stamp-ink',i4a,'I4a · Black stamp, condensed ring type, red delta'),
    ('i4b-stamp-red',i4b,'I4b · Red stamp, HY + delta, condensed ring type'),
    ('i4s-stamp-small',i4s,'I4 small · simplified stamp for ≤32px')]
meta=[]
for kind,L in (('wm',WM),('ic',IC)):
    for name,fn,label in L:
        for tone,fg in (('dark',BONE),('bone',INK)):
            b,w,h=fn(fg); open(f'{OUT}{name}-on-{tone}.svg','w').write(wrap(w,h,b))
        meta.append(dict(name=name,label=label,kind=kind))
json.dump(meta,open(OUT+'meta.json','w'),indent=1); print('ok',len(meta))
