import {anchor, enc, h} from './common.js';

const tripDates = ['2026-12-18', '2026-12-19'];
const dates = {'2026-12-18':'12월 18일 (금)', '2026-12-19':'12월 19일 (토)', '2026-12-20':'12월 20일 (일)'};
const fairId = 'shops-disney-gamers-and-collectors-fair';
const gardensId = 'attractions-fantasy-gardens';

// Short operational instructions paraphrased from each facility's official page.
const instructions = {
  'guest-services-stroller-rental': [
    ['대여', '메인 스트리트 시청 옆 옛 소방서에서 선착순으로 빌려요. 유모차 한 대는 하루 HK$170, 보증금은 HK$100예요.'],
    ['반납', '파크 안에서 사용하고 당일 폐장 전 대여한 곳에 영수증과 함께 반납하면 보증금을 돌려받아요. 레인커버와 잠금장치는 각각 하루 HK$50에 보증금 HK$100이 별도예요.']
  ],
  'guest-services-luggage-valet-and-storage-lockers': [
    ['큰 캐리어', '디즈니랜드 리조트역 가까운 파크 프롬나드의 수하물 보관소에서는 크기에 관계없이 짐 한 개당 하루 HK$150를 받아요.'],
    ['파크 안 보관함', '메인 스트리트의 보관함은 45 × 35 × 43cm, 하루 HK$150예요. 운영시간 중 여러 번 열 수 있어요. 맡긴 짐은 폐장 전 찾아가세요.']
  ],
  'guest-services-package-express': [
    ['기념품 맡기기', '파크 매장에서 결제할 때 직원에게 Package Express를 신청하면 무료로 보내 줘요. 접수는 보통 폐장 약 3시간 전까지예요.'],
    ['어디서 찾을까?', '파크 출구 밖 게스트 서비스 건물 근처에서 접수 약 3시간 뒤 찾을 수 있어요. 디즈니 호텔 투숙객은 당일 저녁 호텔 벨 데스크로 보내 달라고 요청할 수 있어요.']
  ],
  'guest-services-baby-care-center': [
    ['두 곳의 위치', '메인 스트리트 코너 카페 옆, 그리즐리 걸치 광산열차 입구 근처에 있어요. 파크 운영 중 무료로 이용해요.'],
    ['안에 있는 것', '수유 의자, 유아용 식탁의자, 기저귀 교환대, 전자레인지와 싱크대가 있어요. 아이와 떨어졌다면 직원에게 알리세요. 보호자와 떨어진 아이는 메인 스트리트 베이비 케어 센터로 안내해요.']
  ],
  'guest-services-bottle-filling-water-dispensers': [
    ['무료 리필', '개인 물병이나 컵으로 물을 받아요. 물병을 놓고 왔다면 가까운 매점이나 식당에 급수대용 무료 컵을 요청하세요.']
  ],
  'guest-services-rider-switch': [
    ['이용 순서', '기구 입구에서 직원에게 Rider Switch를 요청하고 가족이 함께 줄에 서세요. 한 보호자가 아이와 지정 장소에서 기다리고, 일행이 돌아오면 교대해서 타요. 교대하는 보호자는 앞서 탄 일행 한 명과 함께 탈 수 있어요.']
  ],
  'guest-services-magical-coin-press': [
    ['결제', '압착 동전 한 개는 HK$15예요. HK$5 동전 세 개나 옥토퍼스 카드로 결제한 뒤 도안을 고르세요.']
  ],
  'guest-services-disney-medallion-machine': [
    ['메인 스트리트', '시청 근처와 엠포리엄에서 디즈니 기념 메달을 구입할 수 있어요. 메인 스트리트 기기는 신용카드·유니온페이·위챗페이·알리페이 등 전자결제를 받아요.'],
    ['숙소에서도', '할리우드 호텔의 잉크 앤 플레이트 근처에도 기기가 있어요. 기계에 표시된 도안과 가격을 보고 고르세요.']
  ],
  'guest-services-city-hall': [
    ['정문에서', '입장 후 타운 스퀘어의 시청에서 게스트 릴레이션 직원을 만날 수 있어요. 파크 이용 문의와 분실물 확인이 가능하고 안에 ATM도 있어요.']
  ],
  'attractions-animation-academy': [
    ['수업', '메인 스트리트 오페라 하우스 옆에서 디즈니 작가의 시범을 따라 약 30분간 캐릭터를 그려요. 광둥어로 진행하고 완성한 그림은 가져갈 수 있어요. 입구 회차표에서 그리고 싶은 캐릭터를 확인하세요.']
  ],
  'attractions-wof-playhouse-in-the-woods': [
    ['입장', '안나와 엘사의 어린 시절 은신처에서 관객이 참여하는 실내 공연이에요. 현장 줄에 바로 서면 돼요. 2025년 10월 28일부터 스탠바이 패스 없이 입장해요.']
  ],
  [gardensId]: [
    ['입구 찾기', '마법사 모자를 쓴 미키와 물통을 든 빗자루가 있는 분수가 정원 앞에 있어요. 아래 시간은 판타지 가든의 운영시간이에요. 가챠 매직의 판매 시간과 재고는 현장 부스에서 확인하세요.']
  ],
  [fairId]: [
    ['마지막 날', '어드벤처랜드 더 파빌리온에서 캡슐·인형 뽑기와 핀·로르카나 카드 교환을 할 수 있어요. 행사 마지막 날은 12월 18일이에요.']
  ],
  'shops-winter-market-shop': [
    ['식음과 상품 매대', '12월 18·19일 간식은 10:30부터, 상품은 11:30부터 살 수 있어요. 식음과 상품 모두 19:30에 마감하는 일정이에요.'],
    ['베이사이드 부두', '스노기 핫초코와 캐릭터 커스터드 번을 파는 크리스마스 시장이에요. 아렌델 스노글로브는 눈덩이를 떠서 기념품과 교환하는 별도 체험이에요.']
  ]
};

function instructionsFor(f) {
  const rows = instructions[f.id] || [];
  return rows.map(([term,text])=>`<div><dt>${h(term)}</dt><dd>${h(text)}</dd></div>`).join('');
}

function timesFor(f, date) {
  const times = f.dateSchedules?.[date] || [];
  if (times.length) return times.join(' · ');
  if (f.id === fairId && date > tripDates[0]) return '행사 종료';
  return '공식 시간 미게시';
}

function sourceUrl(f) { return f.urlKo || f.url; }

export function officialPlaceInfo(f) {
  if (!f) return '';
  const listedDates = Object.keys(f.dateSchedules || {}).sort();
  if (f.id === fairId && !listedDates.includes(tripDates[1])) listedDates.push(tripDates[1]);
  const liveRows = instructionsFor(f);
  const fee = f.prices || f.costNote;
  const names = f.amenityNames || [];
  if (!listedDates.length && !fee && !liveRows && !names.length) return '';
  const schedule = listedDates.length ? `<h3>날짜별 운영 · 홍콩 시각</h3>
    <dl class="disney-times">${listedDates.map(day=>`<div><dt>${h(dates[day] || day)}</dt><dd>${h(timesFor(f,day))}</dd></div>`).join('')}</dl>` : '';
  const locations = names.length ? `<h3>공식 지도에 표시된 위치 · ${names.length}곳</h3>
    <ul class="disney-locations">${names.map((name,i)=>{
      const id=f.amenityIds?.[i];
      return `<li>${id?`<a href="#map/${enc(id)}">${h(name)}</a>`:h(name)}</li>`;
    }).join('')}</ul>` : '';
  const source = sourceUrl(f);
  const marketDining = f.id==='shops-winter-market-shop' ? ' · '+anchor('https://www.hongkongdisneyland.com/dining/hong-kong-disneyland-park/winter-market-dine/','겨울시장 공식 식음 안내') : '';
  const feeSource = f.prices ? (f.menus || []).find(m=>m?.url && !/cake-album/i.test(m.url))?.url : f.costSource;
  const related = f.id===gardensId ? '<a href="#gacha">판타지 가든 가챠 매직 이용 방법</a>'
    : f.id==='guest-services-magic-passport' || f.id==='shops-main-street-collectibles' ? '<a href="#stamps/main-street">메인 스트리트에서 패스포트 구입과 도장 찍기</a>'
    : '';
  return `<section class="disney-facts"><h2>디즈니 공식 이용 안내</h2>${schedule}
    ${liveRows||fee?`<dl class="disney-conditions">${liveRows}${fee?`<div><dt>${f.prices?'메뉴와 가격':'비용'}</dt><dd>${h(fee)}</dd></div>`:''}</dl>`:''}
    ${locations}${related?`<p class="disney-related">${related}</p>`:''}
    <p class="disney-citations">${anchor(source,'공식 시설 안내')}${marketDining}${feeSource&&feeSource!==source?' · '+anchor(feeSource,f.prices?'공식 메뉴판':'공식 비용 안내'):''} · 확인 ${h(f.checked || '2026-12-04')}</p></section>`;
}

const serviceExamples = [
  ['guest-services-bottle-filling-water-dispensers','식수','파크 정문에서 물병을 채우세요. 판타지랜드 로열 뱅킷 홀과 겨울왕국 노던 딜라이츠에도 무료 급수대가 있어요.'],
  ['guest-services-stroller-rental','유모차','시청 옆 소방서에서 선착순 대여해요. 하루 HK$170에 보증금 HK$100을 더해 결제하고, 폐장 전에 반납해요.'],
  ['guest-services-package-express','기념품 배송','무거운 기념품은 결제할 때 호텔 벨 데스크 배송을 요청하세요. 무료이며 대체로 폐장 약 3시간 전까지 접수해요.']
];
export function officialDailyInfo(data) {
  const byId = new Map(data.catalog.map(f=>[f.id,f]));
  const rows = [
    ['shops-main-street-collectibles','메인 스트리트 컬렉터블즈'],
    [fairId,'수집가 페어'],
    [gardensId,'판타지 가든 정원'],
    ['shops-winter-market-shop','아렌델 겨울시장 상품 매대'],
    ['entertainment-friendtastic-parade','프렌드타스틱 퍼레이드'],
    ['entertainment-christmas-tree-lighting-ceremony','크리스마스 트리 점등식'],
    ['entertainment-momentous-nighttime-spectacular','모멘터스 야간 공연']
  ];
  return `<section class="disney-board"><h2>파크에서 확인할 운영시간</h2>
    <p>홍콩 현지 시각이에요. 판타지 가든과 컬렉터블즈의 표에는 장소의 운영시간을 적었어요. 가챠 판매 마감과 패스포트 메달 교환 마감은 각각 현장 직원에게 확인하세요.</p>
    <table><thead><tr><th scope="col">장소·공연</th>${tripDates.map(d=>`<th scope="col">${h(dates[d])}</th>`).join('')}</tr></thead>
    <tbody>${rows.filter(([id])=>byId.has(id)).map(([id,label])=>`<tr><th scope="row"><a href="#place/${enc(id)}">${h(label)}</a></th>${tripDates.map(day=>`<td>${h(timesFor(byId.get(id),day))}</td>`).join('')}</tr>`).join('')}</tbody></table>
    <p class="disney-citations">확인 2026-12-04 · ${tripDates.map(d=>anchor('https://www.hongkongdisneyland.com/calendars/day/'+d+'/',dates[d]+' 공식 캘린더')).join(' · ')}</p>
    <h3>아이와 다닐 때 자주 찾는 곳</h3><ul class="disney-service-cards">${serviceExamples.map(([id,label,body])=>`<li><strong>${h(label)}</strong><p>${h(body)}</p><a href="#place/${enc(id)}">위치와 이용 조건</a></li>`).join('')}</ul>
    </section>`;
}
