"""Optional airport-area basemap refresh. Takes an OSM extract and OSRM's GeoJSON route response.
python build_airport.py hong-kong.osm.pbf route.json
Requires osmium and shapely. The runtime uses the generated local SVG and GeoJSON.
"""
from pathlib import Path
from xml.sax.saxutils import escape
import json,sys,math
import osmium
from shapely.geometry import box,LineString,Point
from shapely.ops import polygonize,unary_union
out=Path(__file__).resolve().parent
bounds=(113.914,22.282,114.063,22.349)
region=box(*bounds)
def xy(p):return (p[0]-114.033)*103030,(22.323-p[1])*110745
def line(points):return 'M'+'L'.join('%.1f,%.1f'%xy(pt)for pt in points)
coast=[];roads=[];raillines=[]
class Network(osmium.SimpleHandler):
    def way(self,w):
        mode='coast' if w.tags.get('natural')=='coastline' else 'road' if w.tags.get('highway')in ('motorway','trunk','primary','secondary') else 'rail' if w.tags.get('railway') in ('rail','light_rail')else None
        if not mode:return
        raw=[(n.lon,n.lat)for n in w.nodes if n.location.valid()]
        if len(raw)<2:return
        shape=LineString(raw)
        if not shape.intersects(region):return
        clipped=shape.intersection(region)
        for g in getattr(clipped,'geoms',[clipped]):
            if g.geom_type=='LineString':{'road':roads,'coast':coast,'rail':raillines}[mode].append(g.simplify(.000025))
Network().apply_file(sys.argv[1],locations=True)
x,y=xy((bounds[0],bounds[3]));xx,yy=xy((bounds[2],bounds[1]));width=xx-x;height=yy-y
shapes=list(polygonize(unary_union(coast+[region.boundary])))
# OSM coastlines run with land to their left. Probe actual sea boundaries;
# a bridge crossing the sea cannot identify the side occupied by land.
land=[]
for poly in shapes:
    vote=0
    for strand in coast:
        if not poly.boundary.intersects(strand):continue
        coords=list(strand.coords)
        for a,b in zip(coords,coords[1:]):
            dx=b[0]-a[0];dy=b[1]-a[1];length=math.hypot(dx,dy)
            if length<.0001:continue
            mx=(a[0]+b[0])/2;my=(a[1]+b[1])/2
            if poly.boundary.distance(Point(mx,my))>1e-8:continue
            step=.000004/length
            if poly.covers(Point(mx-dy*step,my+dx*step)):vote+=length
            elif poly.covers(Point(mx+dy*step,my-dx*step)):vote-=length
    if vote>0:land.append(poly)
svg=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {width} {height}" width="{width}" height="{height}"><rect x="{x}" y="{y}" width="{width}" height="{height}" fill="#cce5e7"/>']
for g in land:
    path=line(g.exterior.coords)+'Z'+''.join(line(r.coords)+'Z' for r in g.interiors)
    svg.append(f'<path d="{path}" fill="#f3f0e1" fill-rule="evenodd"/>')
for gs,color,thick in [(coast,'#9fc1be',12),(roads,'#b9bcaf',13),(raillines,'#969ea0',5)]:
    for g in gs:svg.append(f'<path d="{line(g.coords)}" fill="none" stroke="{color}" stroke-width="{thick}"/>')
svg.append('</svg>');(out/'airport-base.svg').write_text(''.join(svg))
r=json.load(open(sys.argv[2]));route=r['routes'][0]
p={'id':'airport-taxi','name':'홍콩공항 T1 → 할리우드 호텔 택시 승하차장','meters':route['distance'],'routing':'OSRM driving profile','startOffsetMeters':round(r['waypoints'][0]['distance']),'endOffsetMeters':round(r['waypoints'][1]['distance']),'source':'https://router.project-osrm.org/route/v1/driving/113.9360635,22.3175826;114.037146,22.309324?overview=full&geometries=geojson&steps=false','official':'https://www.hongkongdisneyland.com/guest-services/from-airport/','checked':'2026-12-04'}
desc={'type':'FeatureCollection','features':[{'type':'Feature','geometry':route['geometry'],'properties':p}]}
(out/'airport.geojson').write_text(json.dumps(desc,ensure_ascii=False,separators=(',',':')))
print(len(coast),len(roads),len(raillines),len(land),p['meters'])
