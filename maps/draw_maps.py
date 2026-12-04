"""Produce offline SVG cartography from GeoJSON; no external services or fonts required."""
from pathlib import Path
from html import escape
from math import ceil
import json
root=Path(__file__).resolve().parent
get=lambda n:json.loads((root/n).read_text())
base=get('base.geojson')['features']; routes=get('routes.geojson')['features']; rr={r['id']:r for r in get('routes.json')}; pts={f['properties']['id']:(f['properties'],f['geometry']['coordinates'])for f in get('places.geojson')['features']}
def xy(pt):return ((pt[0]-114.033)*103030,(22.323-pt[1])*110745)
def line(coords):return 'M'+' L'.join('%.1f,%.1f'%xy(p)for p in coords)
palette={'green':('#e2ecde','none',0),'water':('#c6e3ea','#a0cbd4',0.7),'building':('#dcded8','#bdc6bd',0.75),'road':('none','#d6d6c9',3.2),'plaza':('#f4efe1','#e4ddc9',0.7),'walk':('none','#c7bd9e',1.5),'rail':('none','#b3bec0',1),'shore':('none','#abc9cb',1.5)}
def bounds(f):
 a=f['geometry']['coordinates'];a=a[0] if f['geometry']['type']=='Polygon' else a
 return tuple(q for i in [0,1]for q in (min(p[i]for p in a),max(p[i]for p in a)))
def defsmap(bbox=None):
 out=[]
 for k,(fill,stroke,w)in palette.items():
  arr=[]
  for f in base:
   if f['properties']['class']!=k:continue
   if bbox:
    x1,x2,y1,y2=bounds(f)
    if x2<bbox[0]or x1>bbox[2]or y2<bbox[1]or y1>bbox[3]:continue
   g=f['geometry'];poly=g['type']=='Polygon';ls=g['coordinates'][0] if poly else g['coordinates']
   arr.append(line(ls)+('Z' if poly else ''))
  out.append(f'<path fill="{fill}" stroke="{stroke}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round" d="{" ".join(arr)}"/>')
 return ''.join(out)
def txt(x,y,v,size=18,color='#253e3e',weight=400):
 return f'<text x="{x}" y="{y}" fill="{color}" font-size="{size}" font-weight="{weight}">{escape(v)}</text>'
def save(name,s):(root/name).write_text(s,encoding='utf-8')
bbox=[114.0325,22.3035,114.0502,22.3233]
x,y=xy([bbox[0],bbox[3]]);x2,y2=xy([bbox[2],bbox[1]])
save('basemap.svg',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x} {y} {x2-x} {y2-y}" width="{x2-x}" height="{y2-y}"><rect x="{x}" y="{y}" width="{x2-x}" height="{y2-y}" fill="#f8f7ef"/>{defsmap()}</svg>')
pal={'day-one':'#236b5f','day-two':'#8c493c','west':'#236b5f','east':'#8c493c','arrival':'#514c86','collect':'#764d71','pins':'#986545','birthday':'#9b5b1c','rest':'#5b6a3b','pti':'#5d6181'}
def sheet(file,title,subtitle,bounds0,entries,routes0,notes):
 W,H=1160,810;ox,oy,ow,oh=30,91,748,650;sx,sy=xy([bounds0[0],bounds0[3]]);tx,ty=xy([bounds0[2],bounds0[1]])
 sc=min(ow/(tx-sx),oh/(ty-sy));padx=(ow-(tx-sx)*sc)/2;pady=(oh-(ty-sy)*sc)/2;dx=ox+padx-sx*sc;dy=oy+pady-sy*sc
 c=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" font-family="Noto Sans CJK KR, Noto Sans KR, sans-serif"><rect width="1160" height="810" fill="white"/>',txt(30,45,title,30,'#183f40',700),txt(31,74,subtitle,16,'#496565'),f'<defs><clipPath id="clip"><rect x="{ox}" y="{oy}" width="{ow}" height="{oh}" rx="7"/></clipPath></defs>',f'<g clip-path="url(#clip)"><rect x="{ox}" y="{oy}" width="{ow}" height="{oh}" fill="#f8f7ef"/><g transform="translate({dx},{dy}) scale({sc})">',defsmap(bounds0)]
 for rid in routes0:
  paths=[line(f['geometry']['coordinates']) for f in routes if f['properties']['route']==rid];d=' '.join(paths);dash=' stroke-dasharray="6 4"' if rid in ('east','pti','day-two')else''
  c.append(f'<path d="{d}" fill="none" stroke="white" stroke-width="{5/sc}"/><path d="{d}" fill="none" stroke="{pal[rid]}" stroke-width="{3/sc}" stroke-linecap="round" {dash}/>')
 c.append('</g>')
 # Slight marker offset only when needed, with a thin leader to the real anchor.
 used=[]; labels=[]
 for i,(k,label) in enumerate(entries,1):
  if k not in pts:continue
  data,p=pts[k];mx,my=xy(p);ax=mx*sc+dx;ay=my*sc+dy;gx,gy=ax,ay
  candidates=[(0,0),(0,24),(24,0),(-24,0),(0,-24),(18,18),(-18,18),(18,-18),(-18,-18),(35,14),(-35,-14)]
  for a,b in candidates:
   if all((gx+a-u)**2+(gy+b-v)**2>=24**2 for u,v in used):gx,gy=gx+a,gy+b;break
  used.append((gx,gy));tag=str(i)
  c.append(f'<path d="M{ax},{ay}L{gx},{gy}" stroke="#243c3e" stroke-width="1.4"/><circle cx="{gx}" cy="{gy}" r="10" fill="#254c4e" stroke="white" stroke-width="1.8"/><text x="{gx}" y="{gy+4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">{tag}</text>')
  labels.append((tag,label))
 c.append('</g>')
 c.append('<path d="M57 145 L66 116 L75 145 L66 139Z" fill="#234549"/>'+txt(60,112,'N',13,weight=700))
 scale_m=100 if file!='resort.svg'else 250; x0,y0=52,715;ss=round(scale_m*sc)
 c.append(f'<rect x="43" y="686" width="{ss+22}" height="40" fill="white" fill-opacity=".86"/><path d="M{x0} {y0-7}v7h{ss}v-7" fill="none" stroke="#213c3c" stroke-width="2"/>'+txt(x0,707,str(scale_m)+' m',14))
 sx=811;yy=123;c.append(txt(sx,yy,'지도 번호',19,'#254c4e',700));yy+=29
 lineh=min(28, max(21,(520-38*len(routes0))//max(1,len(labels))))
 for tag,label in labels:
  c.append(txt(sx,yy,tag,15,'#836b4b',700)+txt(sx+28,yy,label,16));yy+=lineh
 yy+=10
 for rid in routes0:
  r=rr[rid];c.append(f'<line x1="{sx}" y1="{yy-4}" x2="{sx+27}" y2="{yy-4}" stroke="{pal[rid]}" stroke-width="3" '+('stroke-dasharray="6 4"'if rid in ('east','pti','day-two')else'')+'/>'+txt(sx+35,yy,r['title'],15,weight=600));yy+=22
  c.append(txt(sx+35,yy,f"{r['meters']:,} m  ·  {r['minutes'][0]}–{r['minutes'][1]}분",15));yy+=25
 for n in notes:c.append(txt(sx,yy+8,n,13,'#455a5c'));yy+=21
 c.append(txt(30,774,'© OpenStreetMap contributors  ·  openstreetmap.org/copyright  ·  ODbL 1.0',14))
 c.append(txt(811,774,'시설 위치·프로그램  |  홍콩 디즈니랜드',13))
 c.append('</svg>');save(file,''.join(c))
P=[114.03745,22.309,114.04515,22.3152];R=[114.0323,22.3049,114.0492,22.3223]
metro=[('pti','대중교통 환승장(PTI)'),('mtr','디즈니랜드 리조트역'),('park-gate','파크 정문 개찰구'),('city-hall','시청'),('hollywood','할리우드 호텔'),('hollywood-shuttle','할리우드 호텔 셔틀'),('explorers','익스플로러스 로지'),('explorers-shuttle','익스플로러스 로지 셔틀'),('disneyhotel','디즈니랜드 호텔 · 리뉴얼'),('lake','인스피레이션 레이크 입구')]
central=[('park-gate','파크 입구'),('city-hall','시청'),('attractions/animation-academy','애니메이션 아카데미'),('attractions/castle-magical-dreams','캐슬 오브 매지컬 드림'),('attractions/jungle-river-cruise','정글 리버 크루즈'),('shops/disney-gamers-and-collectors-fair','더 파빌리온 · 컬렉터 페어'),('attractions/big-grizzly-mountain-runaway-mine-cars','빅 그리즐리 산악열차'),('attractions/mystic-manor','미스틱 매너'),('shops/andys-toy-box','앤디의 장난감 상자'),('attractions/frozen-ever-after','겨울왕국 에버 애프터'),('attractions/its-a-small-world','잇츠 어 스몰 월드'),('entertainment/mickey-and-the-wondrous-book','스토리북 극장'),('attractions/hyperspace-mountain','하이퍼스페이스 마운틴'),('dining/hong-kong-disneyland-park/royal-banquet-hall','로열 뱅큇 홀'),('first-aid','메인 스트리트 응급지원')]
sheet('park.svg','파크 안에서 길 찾기','여덟 테마 구역의 주요 시설과 이동 기준점',P,central,[],['번호는 시설의 대표 위치입니다.','입구·공연 대기열은 공식 앱과 현장 표시 확인.','긴급 시 가까운 직원에게 도움을 요청하세요.'])
sheet('resort.svg','호텔·환승장·파크 입구','호텔 셔틀은 환승장까지 운행합니다. 하차한 뒤 파크 입구까지 걸어갑니다.',R,metro,['pti'],['호텔과 환승장 사이에는 셔틀을 이용합니다.','셔틀 승강장 번호와 당일 운영은 현장 확인.','거리에는 보안검색과 개찰 대기가 빠져 있습니다.'])
sheet('themes.svg','서쪽과 동쪽, 두 번의 파크 산책','실선은 서쪽, 점선은 동쪽 코스입니다. 이동 시간이 긴 날에는 일부 구간만 선택하세요.',P,central,['west','east'],['보행시간은 분당 40–70m를 가정한 추정치.','대기·체험·식사 및 혼잡 정체 시간 별도.'])
names={1:'어세이 오피스',2:'잇츠 어 스몰 월드',3:'포터 교수 교역소',4:'아카이브 숍',5:'큐리오시티 숍',6:'엑스포 숍',7:'그리즐리 걸치 철교',8:'앤디스 엔진',9:'캐슬 뷰 기프트',10:'센터 스트리트 부티크',11:'판타지랜드 카트 A',12:'판타지랜드 카트 B',13:'투모로우랜드 카트',14:'트래블링 트레이더스',15:'트로피컬 트레이더스',16:'앤디의 장난감 상자'}
stops=[(k,names[int(k.split('-')[1])] if k.startswith('stamp-')else '메인 스트리트 컬렉터블스 · 수령 문의')for k in rr['collect']['stops']]
sheet('collect.svg','패스포트 스탬프 16곳과 보상 문의처','공식 지도의 각 기기 위치입니다. 번호는 도보거리를 줄이기 위해 계산한 추천 순서입니다.',P,stops,['collect'],['실제 기기·책자와 동일한 수의 도장이 필요한지','구매 시 먼저 확인하세요. 야외 카트가 닫히면','가까운 상품 판매점에 문의하세요.'])
trip=[
 ('park-gate','파크 정문'),
 ('city-hall','시청 · 생일 배지 문의'),
 ('shops/main-street-collectibles','메인 스트리트 컬렉터블스'),
 ('shops/disney-gamers-and-collectors-fair','더 파빌리온 · 컬렉터 페어'),
 ('dining/hong-kong-disneyland-park/wayfinders-table','웨이파인더즈 테이블'),
 ('entertainment/festival-of-the-lion-king','페스티벌 오브 라이온 킹'),
 ('attractions/jungle-river-cruise','정글 리버 크루즈'),
 ('attractions/frozen-ever-after','겨울왕국 에버 애프터'),
 ('dining/hong-kong-disneyland-park/golden-crocus-inn','골든 크로커스 인'),
 ('attractions/fantasy-gardens','판타지 가든 · 가챠 매직'),
 ('entertainment/mickey-and-the-wondrous-book','디즈니 스토리북 극장'),
 ('town-square','타운 스퀘어 · 퍼레이드 관람 예시'),
 ('entertainment/christmas-tree-lighting-ceremony','메인 스트리트 · 트리 점등'),
 ('hub','성 앞 광장 · 모멘터스 관람 예시')]
sheet('routes.svg','12월 18·19일 파크 도보 지도','실선은 18일, 점선은 19일입니다. 점선과 실선은 같은 입구에서 출발해 정문으로 돌아옵니다.',P,trip,['day-one','day-two'],
 ['18일  1 · 2 · 3 · 4 · 5 · 6 · 7 · 1',
  '19일  1 · 8 · 9 · 10 · 11 · 12 · 13 · 14 · 1',
  '18일 ⑥·⑦은 선택, 총거리는 둘 다 방문할 때.',
  '19일 ⑪은 공연 선택 시. 식사·대기·셔틀 별도.'])

pinpoints=[('shops/main-street-collectibles','메인 스트리트 컬렉터블스 · 교환 문의'),('shops/professor-porters-trading-post','포터 교수 교역소 · 과거 보드'),('shops/disney-gamers-and-collectors-fair','더 파빌리온 · 페어 기간 교환'),('shops/archive-shop','아카이브 숍 · 판매·과거 보드'),('shops/pooh-corner','푸 코너 · 과거 보드'),('shops/space-traders','스페이스 트레이더스 · 과거 보드'),('shops/emporium','엠포리움 · 핀 판매')]
sheet('pins.svg','핀을 사고 교환할 곳','판매처·기간 한정 행사·과거 교환 보드의 운영 근거를 구분했습니다.',P,pinpoints,['pins'],['② ④ ⑤ ⑥은 2026년 1월 게시 영상에 등장.','12월에 보드와 시간표가 유지되는지 확인.','③ 페어 기간은 10월 10일–12월 18일.','⑦은 판매처로 안내된 상점입니다.'])
