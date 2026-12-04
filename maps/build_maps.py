"""Build local map geometry and measured routes. Python 3 standard library.
python build_maps.py /path/to/osm.xml [map-output-dir]
The saved public-coordinate snapshots and standard GeoJSON can be reused offline.
"""
from pathlib import Path
from collections import defaultdict, Counter
from xml.etree import ElementTree as ET
from math import hypot,ceil,inf
from heapq import heappush,heappop
import json,re,sys,unicodedata
here=Path(__file__).resolve().parent
out=Path(sys.argv[2]) if len(sys.argv)>2 else here
out.mkdir(exist_ok=True,parents=True)
def load(n):return json.loads((here/n).read_text())
def save(n,v):(out/n).write_text(json.dumps(v,ensure_ascii=False,separators=(',',':')))
def feat(kind,coords,props):return {'type':'Feature','properties':props,'geometry':{'type':kind,'coordinates':coords}}
def coll(feats):return {'type':'FeatureCollection','features':feats}
def norm(t):return re.sub('[^a-z0-9가-힣]','',unicodedata.normalize('NFKD',t.lower().replace('’',"'")))
def dist(a,b):return hypot((a[0]-b[0])*103030,(a[1]-b[1])*110745)
def boxcheck(p,box):return box[0]<=p[0]<=box[2] and box[1]<=p[1]<=box[3]
def rd(p):return [round(v,7)for v in p]
resort=[114.0325,22.3035,114.0502,22.3233]; park=[114.03745,22.3091,114.04505,22.3152]
root=ET.parse(sys.argv[1]).getroot()
def tags(e):return {v.get('k'):v.get('v') for v in e.findall('tag')}
def ids(e):return [int(v.get('ref'))for v in e.findall('nd')]
nodes={int(n.get('id')):(float(n.get('lon')),float(n.get('lat'))) for n in root.findall('node')}
ways={int(w.get('id')):w for w in root.findall('way')}
node_tags={int(n.get('id')):tags(n)for n in root.findall('node')if n.find('tag')is not None}
def centre(pts):return [sum(v[i]for v in pts)/len(pts)for i in (0,1)]
def element_center(typ,id):
    if typ=='n':return nodes[id]
    return centre([nodes[n]for n in ids(ways[id])])
geom=[];graph=defaultdict(dict);edgeway={}
walkset={'pedestrian','footway','path','steps','living_street','corridor'}
for wid,w in ways.items():
    t=tags(w);refs=ids(w);pts=[nodes[k]for k in refs]
    if not any(boxcheck(p,resort)for p in pts):continue
    closed=refs[0]==refs[-1];cat=None
    if t.get('natural')=='water' or t.get('water') or t.get('leisure')=='swimming_pool':cat='water'
    elif t.get('natural')=='coastline':cat='shore'
    elif t.get('landuse')in ('forest','grass','meadow')or t.get('natural')in ('wood','scrub')or t.get('leisure')in ('park','garden'):cat='green'
    elif t.get('building') and t.get('building')!='no':cat='building'
    elif t.get('area:highway') or t.get('highway') in walkset and t.get('area')=='yes':cat='plaza'
    elif t.get('highway')in walkset:cat='walk'
    elif t.get('highway')in ('secondary','primary','tertiary','unclassified','residential','service','motorway','motorway_link'):cat='road'
    elif t.get('railway')in ('rail','narrow_gauge','light_rail'):cat='rail'
    if cat is None:continue
    blocked=t.get('access') in ('private','no','employees') or t.get('foot') in ('private','no') or t.get('entrance')=='service'
    if cat=='walk' and blocked:continue
    if not closed and cat in ('building','green','plaza','water'):continue
    poly=closed and cat in ('building','green','plaza','water')
    geom.append(feat('Polygon' if poly else 'LineString',[pts] if poly else pts,{'class':cat,'way':wid}))
    if cat!='walk' or blocked or t.get('indoor')=='yes':continue
    for a,b in zip(refs,refs[1:]):
        if a==b:continue
        graph[a][b]=graph[b][a]=dist(nodes[a],nodes[b]);edgeway[a,b]=edgeway[b,a]=wid

# Multipolygon rings, including Inspiration Lake, can be split into several OSM ways.
for rel in root.findall('relation'):
    t=tags(rel)
    if t.get('natural')!='water'and not t.get('water'):continue
    pieces=[ids(ways[int(m.get('ref'))])for m in rel.findall('member')if m.get('role')in ('outer','')and m.get('type')=='way'and int(m.get('ref'))in ways]
    while pieces:
        chain=pieces.pop()
        while chain[0]!=chain[-1]:
            match=next(((i,part if part[0]==chain[-1] else part[::-1])for i,part in enumerate(pieces)if chain[-1]in(part[0],part[-1])),None)
            if not match:break
            i,new=match;pieces.pop(i);chain.extend(new[1:])
        if chain[0]==chain[-1]:
            pts=[nodes[n]for n in chain]
            if any(boxcheck(p,resort)for p in pts):geom.append(feat('Polygon',[pts],{'class':'water','relation':int(rel.get('id'))}))
save('base.geojson',coll(geom))
official={p['id']:p for p in load('official-points.json')}
points={}
def add(key,name,ko,category,coord,source,method,detail='',suspended=False,extra=None):
    if key in points:return
    data=dict(id=key,name=name,ko=ko or name,category=category,coordinate=rd(coord),source=source,method=method,note=detail,suspended=suspended)
    if extra:data.update(extra)
    points[key]=data
for key,p in official.items():
    kind={'attractions':'ride','entertainment':'show','shops':'shop','dining':'food','recreation':'hotel','hotels':'hotel','guest-services':'service','events':'show'}.get(p['category'],'service')
    if p['name'].lower().startswith(('meet ','meet and','greet ')) or 'character-meet' in key:kind='character'
    add(key,p['name'],p['ko'],kind,p['coordinate'],p['source'],p['method'],'입장·대기열 위치는 현장 안내를 따르세요.',p['suspended'],{'catalogId':p.get('catalogId',key.replace('/','-')),'area':p.get('area','')})
C='https://www.hongkongdisneyland.com/'
OS='https://www.openstreetmap.org/'
def osm(k,typ,num,n,ko,cat,detail='',official_link='',susp=False):
    add(k,n,ko,cat,element_center(typ,num),OS+('node/'if typ=='n'else'way/')+str(num),'OSM 지점'if typ=='n'else'OSM 건물·부지 대표점',detail,susp,
        {'detailUrl':official_link} if official_link else None)
osm('city-hall','w',111785053,'City Hall','시청 · 생일 배지 문의','birthday','직원에게 배지 재고와 기념일 다음 날 수령 가능 여부를 문의하세요.',C+'guest-services/city-hall/')
osm('guest-relations','w',111785048,'Guest Relations Building','정문 게스트 릴레이션','service')
osm('park-gate','n',13091994446,'Main Entrance','파크 정문 개찰구','gate','OSM에 등록된 정문 개찰구 중 한 지점. 당일 개방 통로를 따르세요.')
osm('mtr','n',14383306115,'Disneyland Resort Station','디즈니랜드 리조트역','transport','역 대표점. 셔틀 환승은 PTI 방향.',C+'guest-services/mtr-disneyland-resort-line/')
osm('pti','n',2031209785,'Public Transport Interchange','대중교통 환승장(PTI)','transport','버스 터미널 대표점. 호텔 셔틀 승강장은 현장 안내판을 확인하세요.',C+'guest-services/resort-shuttles-getting-around-hong-kong-disneyland/')
osm('hollywood','w',164315219,"Disney’s Hollywood Hotel",'디즈니 할리우드 호텔','hotel','호텔 로비에서 짐 보관과 당일 프로그램을 확인하세요.',C+'hotels/disneys-hollywood-hotel/')
osm('explorers','w',334029319,'Disney Explorers Lodge','디즈니 익스플로러스 로지','hotel','정원·식사·호텔 활동의 출발점.',C+'hotels/disney-explorers-lodge/')
osm('disneyhotel','w',112480418,'Hong Kong Disneyland Hotel','홍콩 디즈니랜드 호텔','hotel','리뉴얼 기간 방문 전 재개장 공지를 확인하세요.',C+'hotels/hong-kong-disneyland-hotel/',True)
osm('hollywood-shuttle','n',6276602100,"Disney’s Hollywood Hotel Shuttle",'할리우드 호텔 셔틀 정류장','transport','직원용 정류장은 이용할 수 없습니다.',C+'guest-services/resort-shuttles-getting-around-hong-kong-disneyland/')
osm('explorers-shuttle','n',5344481385,'Disney Explorers Lodge Shuttle','익스플로러스 로지 셔틀 정류장','transport','당일 PTI 왕복 운행판 확인.',C+'guest-services/resort-shuttles-getting-around-hong-kong-disneyland/')
osm('lake','n',3814130827,'Inspiration Lake Recreation Centre','인스피레이션 레이크 · 입구 인근 버스 정류장','hotel','OSM 버스 정류장을 기준으로 표시.',C+'recreation/inspiration-lake-recreation-centre/')
osm('first-aid','n',3596009079,'First Aid','응급지원 · 메인 스트리트','service','그리즐리 걸치에도 별도 지원소가 있으므로 가까운 직원을 찾으세요.',C+'guest-services/first-aid/')
osm('baby-care','n',3599495438,'Baby Care Center','베이비 케어 센터 · 메인 스트리트','service','공식 목록에 그리즐리 걸치 지점도 있습니다.',C+'guest-services/baby-care-center/')
osm('town-square','w',160185413,'Town Square','타운 스퀘어 · 지붕 있는 쉼터','rest')
osm('hub','w',160650648,'The Hub','성 앞 중앙 광장','show','공연 관람 지점은 펜스 및 통제에 따라 바뀝니다.')
osm('center-street','n',3595998837,'Center Street Boutique','센터 스트리트 부티크','shop','패스포트 공식 목록에 이 지점이 남아 있습니다. 당일 매장명을 확인하세요.')
for i,t in node_tags.items():
    if not boxcheck(nodes[i],resort) or t.get('access')in ('private','no'):continue
    cat={'toilets':'toilet','drinking_water':'water','bench':'rest'}.get(t.get('amenity'))
    if cat:osm('osm-n'+str(i),'n',i,(t.get('name:en')or {'toilet':'Restroom','water':'Drinking water','rest':'Bench'}[cat]),{'toilet':'화장실','water':'음수대','rest':'벤치'}[cat],cat,'OSM 등록 위치. 실제 운영과 접근 통로는 현장 확인.')
for i,w in ways.items():
    t=tags(w);p=element_center('w',i)
    if not boxcheck(p,resort)or t.get('access')in ('private','no'):continue
    cat={'toilets':'toilet','shelter':'rest'}.get(t.get('amenity'))
    if cat and i!=160185413:osm('osm-w'+str(i),'w',i,'Restroom' if cat=='toilet'else'Shelter','화장실' if cat=='toilet'else'지붕 있는 쉼터',cat,'OSM 등록 위치. 개방 시간과 이용 가능 여부는 현장 확인.')
# Official kiosk lists give the shop or landmark, not machine-level coordinates.
passport=C+'guest-services/magic-passport/';fan='https://we4-travel.com/hkdl-magic-passport/'
services=load('official-services.json')
def find_id(s):
    if s in points:return s
    if s in aliases:return aliases[s]
    return next((k for k in points if k.endswith('/'+s)),None)
aliases={'small':'attractions/its-a-small-world','story':'entertainment/mickey-and-the-wondrous-book','lion':'entertainment/festival-of-the-lion-king','frozen':'attractions/frozen-ever-after','park':'park-gate','crocus':'dining/hong-kong-disneyland-park/golden-crocus-inn','spring':'attractions/mystic-point-freight-depot','pavilion':'shops/disney-gamers-and-collectors-fair','castle':'attractions/castle-magical-dreams','royal':'dining/hong-kong-disneyland-park/royal-banquet-hall','pt':'shops/professor-porters-trading-post','toys':'shops/andys-toy-box','sleigh':'attractions/wandering-oakens-sliding-sleighs','clopin':'dining/hong-kong-disneyland-park/clopins-festival-of-foods','ls':'dining/hong-kong-disneyland-park/lucky-nugget-saloon','iron':'attractions/iron-man-experience','foodclub':'dining/hong-kong-disneyland-park/explorers-club-restaurant'}
for alias,official_key in [('hollywood','hotels/disneys-hollywood-hotel'),('explorers','hotels/disney-explorers-lodge'),('disneyhotel','hotels/hong-kong-disneyland-hotel')]:
    if official_key in points:
        marker=points.pop(official_key)
        points[alias].update(coordinate=marker['coordinate'],method=marker['method'],source=marker['source'],catalogId=marker['catalogId'])
# Anchor land labels to a familiar confirmed point inside each land, not a boundary or an entrance.
for i,(land,anchor)in enumerate([('메인 스트리트 U.S.A.','city-hall'),('어드벤처랜드','jungle-river-cruise'),
    ('그리즐리 걸치','big-grizzly-mountain-runaway-mine-cars'),('미스틱 포인트','mystic-manor'),('토이 스토리 랜드','toys'),
    ('판타지랜드','royal'),('월드 오브 프로즌','frozen'),('투모로우랜드','hyperspace-mountain')],1):
    k=find_id(anchor)
    if k in points:
        pp=points[k];add('land-'+str(i),land,land,'land',pp['coordinate'],pp['source'],'테마 구역 안 대표 시설 위치','길찾기 기준 시설 · '+pp['ko'],extra={'parentId':k})
# Public official individual markers include the two identically named Fantasyland carts.
stamp_order={('poi'+v['id']):i for i,v in enumerate(services['guest-services/magic-passport']['locations'],1)}
provisional=[]
primary={'poi86672':'city-hall','poi90148':'baby-care','poi84165':'first-aid','poi85338':'pti',
         'poi85036':'mtr','poi103926':'hollywood-shuttle','poi118311':'explorers-shuttle'}
poi_categories={'toilets':'toilet','bottle-filling-water-dispensers':'water','magic-passport':'stamp',
                'magical-coin-press':'mission','disney-medallion-machine':'mission','resort-shuttles-getting-around-hong-kong-disneyland':'transport',
                'taxi':'transport','bus':'transport','cross-border-bus':'transport','mtr-disneyland-resort-line':'transport','express-rail-link':'transport','city-hall':'birthday'}
for row in load('official-amenities.json'):
    pid=row['id'];slug=row['sourceUrl'].strip('/').split('/')[-1];category=poi_categories.get(slug,'service')
    k=primary.get(pid,('stamp-'+str(stamp_order[pid]) if pid in stamp_order else pid))
    if k in points:
        px=points.pop(k)
        name=px['name'];ko=px['ko']
    else:
        name=row['name'];ko=row.get('nameKo') or name
    if not row.get('lat') or not row.get('lon'):
        provisional.append([k,ko,'공식 위치명 확인 · 좌표 미확인',row['sourceUrl']]);continue
    note='공식 지도가 지정한 지점. 당일 사용 가능 여부와 입구는 현장에서 확인하세요.'
    if k=='city-hall':note='정문 통과 후 시청에서 배지 재고와 기념일 다음 날 수령 가능 여부를 문의하세요.'
    if k=='pti':note='호텔 셔틀의 파크 출발 위치. 현장 표지로 당일 승강장을 확인하세요.'
    if k.startswith('stamp-'):note='픽사판 안내 페이지에 등재된 기기. 야외 카트가 닫히면 가장 가까운 상품 매장에 문의하세요.'
    if k=='stamp-7':note='공식 지도상의 그리즐리 걸치 철교 키오스크. 다리 아래 안내판을 확인하세요.'
    add(k,name,ko,category,[row['lon'],row['lat']],row['sourceUrl'],'공식 개별 지도 지점',note,
        extra={'officialPoiId':pid,'catalogId':row['serviceIds'][0],'area':row['location']})
def servicefeat(id,cat,ko,name,loc,parent,baseurl,note,sources=None):
    add(id,name,ko,cat,loc,baseurl,'관련 시설 대표점 · 근사',note,extra={'parentId':parent,'relatedSources':sources or []})
# Additional operational overlays are separate from the physical location count.
for alias,ko,cat,note,link in [
 ('main-street-collectibles','메인 스트리트 컬렉터블스 · 핀 교환','pin','교환과 픽사판 메달 수령 위치는 방문 당일 직원에게 문의.','https://www.disney-magical-kingdom-blog.com/2026/07/hong-kong-disneyland-expands-story-driven-interactive-shopping-experiences.html'),
 ('pavilion','컬렉터 페어 · 핀 교환','pin','2026.10.10–12.18. 시간표와 입장 정책 당일 확인.',C+'shops/disney-gamers-and-collectors-fair/'),
 ('emporium','엠포리움 · 핀 판매','pin','공식 판매처. 교환 보드 위치와 재고는 당일 확인.',C+'events/disney-pin-trading/'),
 ('archive-shop','아카이브 샵 · 핀 판매','pin','공식 판매처. 교환 보드 위치와 재고는 당일 확인.',C+'events/disney-pin-trading/'),
 ('story','스토리북 극장 · 공연','show','현장 입구와 다음 회차를 공식 앱에서 확인.',C+'entertainment/mickey-and-the-wondrous-book/'),
 ('storybook-shoppe','스토리북 숍 · 공주 변신','birthday','파크 내 예약 장소. 호텔 지점과 구분하세요.',C+'shops/storybook-shoppe/'),
 ('animation-academy','애니메이션 아카데미 · 그림','mission','현장 시간표에서 그리고 싶은 캐릭터의 수업을 찾으세요.',C+'attractions/animation-academy/'),
 ('pavilion-gifts','파빌리온 기프트 · 앤트맨 미션 문의','mission','패스포트 판본, 점수 기록, 스티커 잔여 여부를 먼저 문의.','https://hkmsg.blogspot.com/2026/06/pixar-summer-fest.html'),
 ('main-street-collectibles','픽사판 메달 수령 문의','stamp','픽사판 현지 매체 보도. 당일 수령처와 마감 시간을 구매할 때 확인.','https://hkmsg.blogspot.com/2026/06/pixar-summer-fest.html')]:
    k=find_id(alias)
    if k in points:
        category = 'mission' if cat == 'stamp' else cat
        servicefeat(cat+'-'+alias,category,ko,points[k]['name'],points[k]['coordinate'],k,link,note)
# A January visitor video shows the four windows on a real sign; they are not current schedules.
for key,window in [('space-traders','12–13시'),('pt','13–14시'),('archive-shop','15–16시'),('pooh-corner','16–17시')]:
    k=find_id(key)
    if k in points:
        p=points[k];servicefeat('pin-history-'+key,'pin',p['ko']+' · 과거 교환 보드',p['name'],p['coordinate'],k,'https://www.youtube.com/watch?v=XCM16du9U48&t=8s','2026년 1월 게시 영상 안내판에 '+window+' 표기. 12월 운영 시간과 실제 보드 위치는 현장 확인.')
confirmed=[p for p in points.values() if p.get('officialPoiId') and p['category'] in ('water','toilet')]
for k,p in list(points.items()):
    if k.startswith('osm-') and p['category'] in ('water','toilet') and any(q['category']==p['category'] and dist(q['coordinate'],p['coordinate'])<25 for q in confirmed):
        del points[k]
save('unlocated.json',provisional)
# Persist all factual point references separately from the hand-chosen walking stops.
from classify_lands import assign_lands
assign_lands(points)
save('places.geojson',coll([feat('Point',p['coordinate'],{k:v for k,v in p.items()if k!='coordinate'})for p in points.values()]))
# Use the public walking component connected to the Main Street public plaza.
nearest=lambda coord,allowed:min(allowed,key=lambda id:dist(nodes[id],coord))
seed=nearest(points['town-square']['coordinate'],graph)
available=set();pending=[seed]
while pending:
    n=pending.pop()
    if n in available:continue
    available.add(n);pending.extend(graph[n])
def path_between(a,b):
    queue=[(0,a)];prior={a:None};scores={a:0}
    while queue:
        val,n=heappop(queue)
        if n==b:break
        if val>scores[n]:continue
        for j,d in graph[n].items():
            new=val+d
            if new<scores.get(j,inf):scores[j]=new;prior[j]=n;heappush(queue,(new,j))
    current=b;chain=[]
    while current is not None:chain.append(current);current=prior[current]
    return chain[::-1],scores[b]
from walking_order import shortest_order
stamp_ids=['stamp-'+str(i)for i in range(1,17)if i!=10]
def nearest_point(key):return nearest(points[find_id(key)]['coordinate'],available)
from functools import lru_cache
@lru_cache(None)
def reach(key):return nearest_point(key)
def walking_distance(a,b):return path_between(reach(a),reach(b))[1]
stamp_run=shortest_order('stamp-10',stamp_ids,'main-street-collectibles',walking_distance)
route_specs=[
 ('day-one','12/18 · 컬렉터 페어와 어드벤처랜드','정문·시청·컬렉터블스·파빌리온을 거쳐 웨이파인더즈 테이블로 갑니다. 표시 거리는 라이온 킹과 정글 크루즈를 모두 거쳐 정문으로 돌아오는 경우입니다. 오후에 하나만 골라도 됩니다. 호텔과 셔틀 구간은 별도입니다.',
  ['park-gate','city-hall','main-street-collectibles','pavilion','wayfinders-table','lion','jungle-river-cruise','park-gate']),
 ('day-two','12/19 · 아렌델과 판타지 가든','정문에서 겨울왕국과 판타지 가든 가챠를 거쳐 스토리북 극장으로 갑니다. 오후 퍼레이드는 타운 스퀘어, 트리는 메인 스트리트, 모멘터스는 성 앞 광장을 기준으로 표시했습니다. 식사·대기·셔틀은 별도입니다.',
  ['park-gate','frozen','crocus','fantasy-gardens','story','town-square','christmas-tree-lighting-ceremony','hub','park-gate']),
 ('west','서쪽 순환 · 어트랙션','입구에서 어드벤처랜드를 거쳐 서쪽 테마 구역으로 연결합니다.', ['city-hall','jungle-river-cruise','spring','mystic-manor','toys','frozen','crocus']),
 ('east','성·공연·투모로우랜드','성 앞을 합류 지점으로 삼아 실내 공연과 동쪽 시설을 묶었습니다.',['town-square','hub','hyperspace-mountain','iron','story','small','royal']),
 ('arrival','역에서 정문·시청','리조트역에서 산책로를 따라 개찰구까지 가고, 입장 후 시청을 찾습니다.',['mtr','park-gate','city-hall']),
 ('collect','패스포트 16곳 순환','센터 스트리트 위치에서 16개 공식 지도 지점을 거쳐 메인 스트리트 컬렉터블스로 돌아갑니다. 고정 출발·종료 지점 사이 OSM 보행거리를 최소화한 순서이며 기기와 보상 운영은 현장 확인.',stamp_run),
 ('pins','핀 매장·교환 보드','수집품 전문점과 과거 영상에 나온 보드 위치를 차례로 연결합니다. 교환 가능 시간과 보드 설치 여부는 먼저 직원에게 확인하세요.',['main-street-collectibles','pt','pavilion','archive-shop','pooh-corner','space-traders']),
 ('birthday','생일·그림·성 앞 사진','시청에서 기념 배지를 문의한 뒤 그리기 수업과 성 주변으로 이동합니다.', ['city-hall','animation-academy','hub','castle','storybook-shoppe']),
 ('rest','쉬어 가는 코스','프로그램 대기 없이 식사와 실내 공연 위주로 움직이는 짧은 구간입니다.', ['hub','royal','mickeys-philharmagic']),
 ('hotelwalk','두 호텔 사이 산책','두 호텔의 공식 셔틀 탑승 위치 가까이에서 시작·종료합니다. 산책로가 열려 있는지 프런트에 먼저 확인하세요.',['hollywood-shuttle','explorers-shuttle']),
 ('hotelpark','호텔에서 파크까지 걷기','할리우드 호텔 앞부터 공공 보행로를 따라 정문 근처까지 걷습니다. 피곤하면 PTI행 호텔 셔틀을 이용하세요.',['hollywood-shuttle','park-gate']),
 ('pti','환승장·정문','호텔 셔틀 하차 뒤 파크 입구로. 정류장 내 개별 승강장은 현장 확인.', ['pti','park-gate','city-hall'])]
rf=[];summary=[]
for rid,title,description,stops in route_specs:
    chosen=[find_id(k)for k in stops]
    if any(k not in points for k in chosen):
        raise ValueError(f"Unknown mapped stop in {rid}: {stops}")
    legs=[];total=0
    for k,j in zip(chosen,chosen[1:]):
        p=points[k]['coordinate'];q=points[j]['coordinate'];a=nearest(p,available);b=nearest(q,available)
        sequence,length=path_between(a,b);total+=length;distance=round(length)
        leg={'route':rid,'from':k,'to':j,'meters':distance,'minutes':[max(1,ceil(distance/70)),max(1,ceil(distance/40))],
            'fromOffset':round(dist(nodes[a],p)),'toOffset':round(dist(nodes[b],q)),'ways':list(dict.fromkeys(edgeway[i,j]for i,j in zip(sequence,sequence[1:]))),'nodes':sequence}
        if len(sequence)>1:rf.append(feat('LineString',[nodes[i]for i in sequence],leg))
        legs.append({k:v for k,v in leg.items()if k not in ('ways','nodes')})
    summary.append(dict(id=rid,title=title,description=description,stops=chosen,meters=round(total),minutes=[ceil(total/70),ceil(total/40)],legs=legs))
save('routes.geojson',coll(rf));save('routes.json',summary)
print('Points',len(points),'geometry',len(geom),'walking graph',len(graph),'connected',len(available),'routed legs',len(rf),'unlocated records',len(provisional))
for r in summary:print(r['id'],r['meters'],r['minutes'])
