from pathlib import Path
import re,json
root=Path(__file__).resolve().parents[1]
days=json.loads((root/'data/routes.json').read_text())[:4]
def label(x,y,t,c='#213e42',size=15):
 return f'<text x="{x}" y="{y}" font-size="{size}" fill="{c}" font-weight="700">{t}</text>'
def tag(x,y,i,j):
 c=days[i]['color'];code=days[i]['stops'][j-1]['code']
 return f'<rect x="{x-17}" y="{y-11}" width="34" height="22" rx="7" fill="{c}" stroke="white" stroke-width="1.5"/>'+label(x-13,y+5,code,'white',14)
for name in ['routes','resort','airport-route']:
 p=root/'maps'/(name+'.svg');s=p.read_text();extra=''
 if name=='airport-route':
  extra='<g transform="translate(-11800,-2500) scale(12)"><rect width="995" height="107" rx="8" fill="white" opacity=".96"/>'+label(14,28,'●1   12/18 새벽   홍콩공항 도착 → 택시 → 할리우드 호텔',days[0]['color'],20)+label(14,60,'■7–10   12/20 16:30 짐 수령 → 17:00 호텔 출발 → 18:00 공항 수속 → 21:00 출국 예정',days[2]['color'],20)+label(14,91,'▲1   12/21 새벽   인천공항 → 귀가  (한국 시각 · 지도 밖)',days[3]['color'],20)+'</g>'
 else:
  pts=[(round(float(x)),round(float(y))) for x,y in re.findall('<circle cx="([^"]+)" cy="([^"]+)" r="10"',s)]
  if name=='routes':
   s=s.replace('#236b5f',days[0]['color']).replace('#8c493c',days[1]['color'])
   s=re.sub('<circle cx="[^"]+" cy="[^"]+" r="10"[^>]+/><text [^>]+>\\d+</text>','',s)
   extra='<rect x="797" y="95" width="360" height="655" fill="white"/>'
   rows=[(0,3,1,'정문 · 입장'),(0,4,2,'시청 → 컬렉터블즈'),(0,5,4,'파빌리온 이동'),(0,6,4,'컬렉터 페어'),(0,7,5,'웨이파인더즈 점심'),(0,8,6,'라이온 킹 또는 정글 크루즈'),(0,9,1,'정문 → 호텔'),(1,2,1,'정문 → 아렌델'),(1,3,8,'에버 애프터 · 호숫가'),(1,4,9,'골든 크로커스 인'),(1,5,10,'판타지 가든'),(1,6,11,'스토리북 극장'),(1,7,10,'판타지랜드 휴식 구역'),(1,8,12,'퍼레이드 관람 후보'),(1,9,13,'트리 점등'),(1,10,3,'메인 스트리트 저녁 구역'),(1,11,14,'성 앞 → 정문 → 셔틀')]
   for k,(i,j,n,t) in enumerate(rows):
    y=155+30*k+40*i
    if k in [0,7]:extra+=label(806,y-25,['12/18 금 · 실선','12/19 토 · 점선'][i],days[i]['color'],19)
    extra+=tag(824,y,i,j)+label(849,y+5,days[i]['stops'][j-1]['time'].split('–')[0]+'   '+t,days[i]['color'],15)
   extra+=label(805,719,'시간은 일정 시작 기준 · 식사와 휴식은 구역 예시',size=13)
   marks=[(1,0,3,22,-16),(1,0,9,22,12),(1,1,2,-13,-37),(2,0,4,18,12),(3,0,4,-8,-18),(4,0,5,0,-16),(4,0,6,0,14),(5,0,7,0,0),(6,0,8,0,0),(7,0,8,0,0),(8,1,3,-10,0),(9,1,4,12,0),(10,1,5,0,-12),(10,1,7,0,16),(11,1,6,0,0),(12,1,8,0,-12),(13,1,9,-10,14),(3,1,10,-8,14),(14,1,11,0,0)]
  else:
   marks=[(5,0,2,-44,-25),(5,0,10,-44,4),(5,0,11,-85,4),(5,1,1,-44,32),(6,0,3,-42,58),(1,0,9,36,-15),(1,1,2,36,15),(1,1,11,36,43),(5,2,1,4,-68),(5,2,2,44,-68),(7,2,3,48,-51),(7,2,4,48,-22),(7,2,5,48,7),(5,2,6,0,103),(5,2,7,42,103)]
   for k,(i,t) in enumerate([(0,'●2 조식 → ●3 셔틀 → ●9 복귀 → ●10 저녁 → ●11 수속'),(1,'◆1 조식 → ◆2 환승장 → ◆11 귀환'),(2,'■1~2 퇴실 준비 → ■3~5 로지 산책·식사'),(2,'■6 호텔 복귀 → ■7 짐 수령 → ■8~10 공항')]):extra+=label(805,590+k*34,t,days[i]['color'],15)
  lines='';tags=''
  for n,i,j,dx,dy in marks:
   x,y=pts[n-1];c=days[i]['color']
   lines+=f'<path d="M{x} {y}l{dx} {dy}" stroke="{c}" stroke-width="1.5"/><circle cx="{x}" cy="{y}" r="2.8" fill="{c}"/>'
   tags+=tag(x+dx,y+dy,i,j)
  extra+=lines+tags
 (p.parent/('day-'+p.name)).write_text(s.replace('</svg>',extra+'</svg>'))
