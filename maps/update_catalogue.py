"""Import verified location snapshots from the project's official facility catalogue."""
import json,sys
from pathlib import Path
src=Path(sys.argv[1]);out=Path(sys.argv[2]) if len(sys.argv)>2 else Path(__file__).resolve().parent
p=json.loads((out/'official-points.json').read_text())
full=json.loads((src/'facilities.json').read_text()); d={x['url'].rstrip('/').split('hongkongdisneyland.com/')[-1]:x for x in full}
by={r['id']:r for r in p}
for k,v in d.items():
    if k in by:
        x=by[k];x.update(ko=v.get('nameKo')or x['ko'],catalogId=v['id'],area=v.get('areaKo')or'')
        if v.get('lat') and v.get('lon') and v.get('coordinateType')in ('공식 시설 대표 위치','공식 개별 지도 지점'):
            x['coordinate']=[v['lon'],v['lat']];x['method']=v['coordinateType']
    elif v.get('lat') and v.get('lon') and (v.get('category')!='guest-services' or len(v.get('locations',[]))<=1):
        if not (114.031<v['lon']<114.052 and 22.301<v['lat']<22.324):continue
        by[k]=dict(id=k,name=v['name'],ko=v.get('nameKo')or'',catalogId=v['id'],area=v.get('areaKo')or'',category=v['category'],coordinate=[v['lon'],v['lat']],source=v['url'],method=v.get('coordinateType')or'공식 시설 대표 위치',suspended=bool(v.get('status')=='임시 중단'))
(out/'official-points.json').write_text(json.dumps(list(by.values()),ensure_ascii=False,separators=(',',':')))
locations=json.loads((src/'amenities.json').read_text())
if not all(p.get('lat') and p.get('lon') for p in locations):raise ValueError('Incomplete official map point coordinates')
(out/'official-amenities.json').write_text(json.dumps(locations,ensure_ascii=False,separators=(',',':')))
