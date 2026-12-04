"""Verify displayed routes follow consecutive points of published public-walkway geometries."""
import json, math
from pathlib import Path
from xml.etree import ElementTree
root=Path(__file__).resolve().parent
def read(n):return json.loads((root/n).read_text())
points={p['properties']['id']:p for p in read('places.geojson')['features']}
geo=read('base.geojson')['features']
edges=set()
for f in geo:
    if f['properties']['class']!='walk':continue
    c=f['geometry']['coordinates']
    for a,b in zip(c,c[1:]):edges.add(tuple(sorted((tuple(a),tuple(b)))))
routes=read('routes.geojson')['features'];edge_count=0
for f in routes:
    p=f['properties']; line=f['geometry']['coordinates']
    assert len(line)>=2 and len(p['nodes'])==len(line)
    assert p['from'] in points and p['to'] in points
    for a,b in zip(line,line[1:]):
        edge_count+=1
        assert tuple(sorted((tuple(a),tuple(b)))) in edges, (p['route'],a,b)
for r in read('routes.json'):
    assert len(r['legs'])==len(r['stops'])-1 and all(k in points for k in r['stops'])
days={r['id']:r for r in read('routes.json') if r['id'] in ('day-one','day-two')}
for route in days.values():
    assert route['stops'][0] == route['stops'][-1] == 'park-gate'
    assert all(leg['meters'] > 0 for leg in route['legs'])
assert 'dining/hong-kong-disneyland-park/wayfinders-table' in days['day-one']['stops']
assert 'attractions/fantasy-gardens' in days['day-two']['stops']
stamps=[points['stamp-'+str(i)] for i in range(1,17)]
assert len({p['properties']['officialPoiId'] for p in stamps})==16
assert points['stamp-11']['geometry'] != points['stamp-12']['geometry']
from collections import Counter
from classify_lands import assign_lands
properties = {key: p['properties'].copy() for key,p in points.items()}
assign_lands(properties)
assert all(p.get('land') == points[key]['properties'].get('land') for key,p in properties.items())
assert {p['id'] for p in properties.values() if p['category']=='stamp'} == {f'stamp-{i}' for i in range(1,17)}
assert Counter(p['properties']['land'] for p in stamps) == {
    'main-street':3, 'adventureland':2, 'grizzly-gulch':2, 'mystic-point':1,
    'toy-story':2, 'fantasyland':3, 'frozen':1, 'tomorrowland':2,
}
assert not any(properties[k].get('land') for k in ('hollywood','mtr','park-gate','osm-n6176043788'))
assert properties['poi85129']['land'] == 'grizzly-gulch'
assert properties['baby-care']['land'] == 'main-street'
assert properties['first-aid']['land'] == 'main-street'
assert len({p['land'] for p in properties.values() if p['category']=='land'}) == 8

assert all(p['properties']['method']=='공식 개별 지도 지점' for p in stamps)
assert all(len(p['geometry']['coordinates'])==2 for p in points.values())
for p in root.glob('*.svg'):ElementTree.parse(p)
print('Verified',len(points),'map points,',len(routes),'walking legs,',edge_count,'walkway segments, 16 distinct stamp locations and SVG XML.')
