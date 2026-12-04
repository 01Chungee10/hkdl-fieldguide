"""Extract public single-location map markers and the named locations in official service directories.
Usage: python read_official_maps.py /path/to/downloaded/detail-html /path/to/maps-output
Requires lxml. Hotel and multipoint entries are kept separate.
"""
import json, math, re, sys
from pathlib import Path
from lxml import html

def title(doc):
    return ' '.join(doc.xpath('string(//h1)').split())
def point_center(doc):
    layers = doc.xpath("//*[contains(@class,'leaflet-tile-container') and contains(@style,'scale(1)')]")
    canvas = doc.xpath("//*[contains(@class,'leaflet-overlay-pane')]/canvas")
    if not layers or not canvas: return
    tile = layers[-1].xpath('.//img[@src]')
    if not tile: return
    match = re.search(r'/(\d+)/(\d+)/(\d+)\.(?:png|jpg)', tile[0].get('src'))
    if not match: return
    zoom, col, row = map(int, match.groups())
    if zoom < 18: return
    def offset(element):
        return [float(n) for n in re.search(r'translate3d\(([-\d.]+)px, ([-\d.]+)px,',element.get('style')).groups()]
    tx,ty=offset(tile[0]); lx,ly=offset(layers[-1]); c=canvas[0]
    # Leaflet's default padded renderer is 120% of the visible map.
    x=(col*256+float(c.get('width'))/2.4-tx-lx)/(256*2**zoom)
    y=(row*256+float(c.get('height'))/2.4-ty-ly)/(256*2**zoom)
    return [round(x*360-180,6),round(math.degrees(math.atan(math.sinh(math.pi*(1-2*y)))),6)]

def main(cache,out):
    pts=[];locations={}; diffs=[]
    for p in sorted(cache.glob('*.html')):
        if p.name.startswith('ko-') or '-' not in p.stem:continue
        doc=html.parse(str(p),html.HTMLParser(encoding='utf-8'))
        name=title(doc)
        if not name:continue
        canonical=doc.xpath('//link[@rel="canonical"]/@href')
        if not canonical:continue
        url=canonical[0].split('?')[0].replace('http://','https://')
        if 'hongkongdisneyland.com/' not in url:continue
        path=url.split('hongkongdisneyland.com/')[-1].strip('/')
        group=path.split('/')[0]
        if group not in ('attractions','entertainment','shops','dining','guest-services','recreation','hotels','destinations','events'): continue
        if not path.count('/'): continue
        source_code=doc.xpath('//script[@id="structured-data"]/text()')
        geo=(json.loads(source_code[0]).get('geo') if source_code else None)
        services=doc.xpath('//*[@role="button" and contains(concat(" ",@class," ")," location ")]')
        locs=[{'id':e.get('id','').split('.poi')[-1].split(';')[0],'name':' '.join(''.join(e.xpath('span/text()')).split())}for e in services]
        if locs:locations[path]={'name':name,'url':url,'locations':locs}
        if len(locs)>1 or group=='guest-services' and not len(locs)==1:continue
        center=point_center(doc)
        if isinstance(geo,dict) and geo.get('longitude')and geo.get('latitude'):
            pt=list(map(float,(geo['longitude'],geo['latitude'])))
            method='공식 시설 대표점'
            if center:diffs.append(math.hypot((center[0]-pt[0])*103020,(center[1]-pt[1])*110735))
        elif center:
            pt=center;method='공식 단일 시설 지도 중심 · 근사'
        else:continue
        if not 114.031<pt[0]<114.052 or not 22.302<pt[1]<22.324:continue
        k=cache/('ko-'+p.name)
        ko=title(html.parse(str(k),html.HTMLParser(encoding='utf-8'))) if k.exists() else ''
        tmpl=' '.join(doc.xpath('string(//main)').split())[:1200]
        suspended=bool(re.search(r'(temporar(?:y|ily) (?:service suspension|closed)|closed for refurbishment)',tmpl,re.I))
        pts.append(dict(id=path,name=name,ko=ko,category=group,coordinate=[round(v,7)for v in pt],source=url,method=method,suspended=suspended))
    out.mkdir(exist_ok=True,parents=True)
    for file,data in [('official-points.json',pts),('official-services.json',locations)]:
        (out/file).write_text(json.dumps(data,ensure_ascii=False,indent=1))
    print(len(pts),'single-location points;',len(locations),'services;',len(diffs),'coordinate comparison pairs;',
          sum(d<=1 for d in diffs),'within 1 m')
if __name__=='__main__':main(Path(sys.argv[1]),Path(sys.argv[2]))
