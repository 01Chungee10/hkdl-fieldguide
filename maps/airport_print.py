"""Add the measured airport driving route and its endpoints to the offline OSM basemap."""
import json
from pathlib import Path
from xml.etree import ElementTree as ET
root=Path(__file__).resolve().parent
ns='http://www.w3.org/2000/svg'
ET.register_namespace('',ns)
doc=ET.parse(root/'airport-base.svg');sheet=doc.getroot()
coords=json.loads((root/'airport.geojson').read_text())['features'][0]['geometry']['coordinates']
points=[((lon-114.033)*103030,(22.323-lat)*110745) for lon,lat in coords]
def tag(kind,attrs,text=None):
    e=ET.SubElement(sheet,'{'+ns+'}'+kind,attrs);e.text=text;return e
path='M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in points)
for color,width in [('white','95'),('#174a40','55')]:
    tag('path',{'d':path,'fill':'none','stroke':color,'stroke-width':width})
for (x,y),label,align in [(points[0],'홍콩공항 T1 · 도착','start'),(points[-1],'할리우드 호텔','end')]:
    tag('circle',{'cx':str(x),'cy':str(y),'r':'75','fill':'#174a40','stroke':'white','stroke-width':'20'})
    tag('text',{'x':str(x),'y':str(y+305),'font-size':'220','text-anchor':align,'font-family':'sans-serif','font-weight':'bold','stroke':'white','stroke-width':'38','paint-order':'stroke'},label)
tag('text',{'x':'-11800','y':'4150','font-size':'170','font-family':'sans-serif'},'© OpenStreetMap contributors · ODbL   |   OSRM · 차량 경로 15.3 km   |   귀국 시 항공사 출발 터미널 확인')
sheet.set('width','1400');sheet.set('height','677')
doc.write(root/'airport-route.svg',encoding='utf-8')
