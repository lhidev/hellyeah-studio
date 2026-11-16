import re
p=open('page.html').read()
def frag(f,aria=None,cls=None):
    s=open('../brand/'+f).read()
    s=re.sub(r' width="[\d.]+" height="[\d.]+"','',s,count=1)
    attrs=(f' role="img" aria-label="{aria}"' if aria else ' aria-hidden="true" focusable="false"')+(f' class="{cls}"' if cls else '')
    return s.replace('<svg ','<svg'+attrs+' ',1)
p=(p.replace('{{LOGO}}',frag('_nav.svgfrag','Hell Yeah Studio'))
    .replace('{{FOOT}}',frag('_foot.svgfrag'))
    .replace('{{I2B}}',frag('_i2b.svgfrag'))
    .replace('{{STAMP}}',frag('_stamp.svgfrag',cls='badge'))
    .replace('{{STAMPSM}}',frag('_stampsm.svgfrag')))
import json,html
faq=json.load(open('faq.json'))
p=p.replace('{{FAQ}}','\n'.join(f'      <details><summary><h3 class="q">{html.escape(q)}</h3><span class="pm" aria-hidden="true">+</span></summary><div class="ans"><p>{html.escape(a)}</p></div></details>' for q,a in faq))
org={"@context":"https://schema.org","@type":"ProfessionalService","@id":"https://hellyeah.studio/#studio","name":"Hell Yeah Studio","url":"https://hellyeah.studio/",
 "logo":"https://hellyeah.studio/apple-touch-icon.png","image":"https://hellyeah.studio/og-image.png","email":"hello@hellyeah.studio",
 "description":"AI product video and video ads for DTC brands: larger-than-life hero films and cutdowns for organic social, Meta and TikTok, made in Higgsfield.",
 "areaServed":"Worldwide","knowsAbout":["AI product video","AI video ads","AI commercial production","Product video for DTC brands"],
 "hasOfferCatalog":{"@type":"OfferCatalog","name":"Hell Yeah Studio offers","itemListElement":[
  {"@type":"Offer","name":"The Drop","description":"One 15–30 second AI hero product film plus cutdowns","price":"1800","priceCurrency":"USD"},
  {"@type":"Offer","name":"The Run","description":"Three AI hero product films per month plus cutdowns, planned as a content calendar","priceSpecification":{"@type":"UnitPriceSpecification","price":"5000","priceCurrency":"USD","unitText":"MONTH"}},
  {"@type":"Offer","name":"The Season","description":"A 3-month AI video campaign around one concept: launch film, rollout and cutdowns","price":"15000","priceCurrency":"USD"}]}}
fq={"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in faq]}
ld=''.join(f'<script type="application/ld+json">{json.dumps(o,ensure_ascii=False)}</script>\n' for o in (org,fq))
p=p.replace('{{JSONLD}}',ld)
assert '{{' not in p, re.findall(r'\{\{\w+\}\}',p)
open('../index.html','w').write(p);print(len(p))
