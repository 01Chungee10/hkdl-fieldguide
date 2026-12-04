import { anchor, h, sceneCard } from './common.js';

const kiosk = '키오스크';
const manual = '수동 도장';
const stop = (number, name, en, kind) => ({pin: 'stamp-' + number, name, en, kind});

export const stampLands = [
  {slug:'main-street', name:'메인 스트리트 U.S.A.', stops:[
    stop(10, '센터 스트리트 부티크', 'Center Street Boutique', manual),
    stop(5, '큐리오시티 숍', 'The Curiosity Shop', kiosk),
    stop(9, '캐슬 뷰 기프트', 'Castle View Gifts', manual)
  ]},
  {slug:'adventureland', name:'어드벤처랜드', stops:[
    stop(15, '트로피컬 트레이더스', 'Tropical Traders', manual),
    stop(3, '포터 교수의 교역소', 'Professor Porter’s Trading Post', kiosk)
  ]},
  {slug:'grizzly-gulch', name:'그리즐리 걸치', stops:[
    stop(7, '그리즐리 걸치 기차 다리 아래', 'Train bridge at Grizzly Gulch', kiosk),
    stop(1, '어세이 오피스', 'Assay Office', kiosk)
  ]},
  {slug:'mystic-point', name:'미스틱 포인트', stops:[
    stop(4, '아카이브 숍', 'The Archive Shop', kiosk)
  ]},
  {slug:'toy-story', name:'토이 스토리 랜드', stops:[
    stop(8, '앤디의 엔진', 'Andy’s Engine', manual),
    stop(16, '앤디의 토이 박스', 'Andy’s Toy Box', manual)
  ]},
  {slug:'fantasyland', name:'판타지랜드', stops:[
    stop(11, '판타지 가든 쪽 상품 카트', 'Fantasyland Merchandise Cart', manual),
    stop(12, '매드 해터 티컵 쪽 상품 카트', 'Fantasyland Merchandise Cart', manual),
    stop(2, '잇츠 어 스몰 월드', '“it’s a small world”', kiosk)
  ]},
  {slug:'frozen', name:'겨울왕국 세상', stops:[
    stop(14, '트래블링 트레이더스', 'Travelling Traders', manual)
  ]},
  {slug:'tomorrowland', name:'투모로우랜드', stops:[
    stop(13, '오비트론 근처 상품 카트', 'Tomorrowland Merchandise Cart', manual),
    stop(6, '엑스포 숍', 'The Expo Shop', kiosk)
  ]}
];

export const stampNotes = {
  purchase: '입장하면 메인 스트리트 컬렉터블즈에서 픽사 매직 패스포트를 보여 달라고 하세요. 2026년 6월 출시 때는 한 권에 HK$149였습니다. 아이마다 책을 사려면 오늘 가격과 완성한 책 한 권당 메달 수부터 확인하세요.',
  edition: '이 지도는 픽사판 기준입니다. 책 표지에서 픽사 로고를 찾고, 안쪽 안내에 표시된 도안을 확인하세요.',
  method: '책에서 기기와 같은 그림이 있는 면을 펼치세요. 키오스크에서는 표시된 홈에 그 면을 넣고, 수동 기기에서는 책을 맞춘 뒤 손잡이를 누르세요. 다음 곳으로 가기 전에 도안이 온전히 찍혔는지 살펴보세요.',
  rain: '날씨나 운영 사정으로 야외 카트가 문을 닫았으면 가장 가까운 상품 매장에서 해당 스탬프를 요청하세요. 책의 빈 도안을 보여 주면 찾기 쉽습니다.',
  reward: '도안을 전부 모으면 완성한 책을 보여 주고 픽사 미스터리 메달리온을 받습니다. 출시 당시 교환처는 메인 스트리트 컬렉터블즈였습니다. 출발 전에 오늘 교환처와 마감 시각, 남은 수량을 확인하세요.'
};

const official = 'https://www.hongkongdisneyland.com/ko/guest-services/magic-passport/';
const productPhoto = 'https://files.microcms-assets.io/assets/b5bb8ced8fa1487390ad071605410061/317dfd1c60df4357aa407dd0bfe7cf26/20260512knt.pdf#page=3';
const report = 'https://hkmsg.blogspot.com/2026/06/pixar-summer-fest.html';
const video = 'https://www.youtube.com/watch?v=cswyW5RZJBM';
const count = stampLands.reduce((total, land) => total + land.stops.length, 0);

export const mainStreetPassport = {
  title: '메인 스트리트에서 매직 패스포트 시작하기',
  steps: [
    {title:'타운 스퀘어에서 성 방향으로 · 책 구입과 첫 수동 도장',
      note:'메인 스트리트 컬렉터블즈(Main Street Collectibles · 大街精品店) 계산대에서 픽사판 판매 여부와 오늘의 메달 교환 마감을 물어보세요. 책을 사면 이 자리에서 첫 도장을 찾으세요. 공식 지도에는 같은 위치가 센터 스트리트 부티크(Center Street Boutique) 수동 기기로 표시됩니다.',
      pin:'stamp-10'},
    {title:'가까운 엠포리엄 쪽 · 큐리오시티 숍',
      note:'엠포리엄 건물의 큐리오시티 숍(The Curiosity Shop)에서 키오스크를 찾으세요. 기기에 표시된 그림과 책장을 맞춘 뒤 펼친 면을 홈에 넣습니다.',
      pin:'stamp-5'},
    {title:'성 앞 광장 방향 · 캐슬 뷰 기프트',
      note:'메인 스트리트 코너 카페를 지나 성 쪽으로 가면 캐슬 뷰 기프트(Castle View Gifts) 야외 카트가 있습니다. 책장을 맞추고 수동 손잡이를 누르세요. 카트가 닫혔으면 가까운 상품 매장에 빈 도안을 보여 주세요.',
      pin:'stamp-9'},
    {title:'나머지 구역을 돌고 메달 받기',
      note:'이 거리의 도장 3개를 포함해 파크 16곳을 돌고, 아침에 확인한 교환처에 완성한 책을 보여 주세요. 픽사판 출시 때는 메인 스트리트 컬렉터블즈에서 미스터리 메달리온을 받았습니다.',
      pin:'stamp-main-street-collectibles'}
  ],
  price:'2026년 6월 픽사판 출시 가격은 한 권에 HK$149, 두 권이면 HK$298였습니다. 방문일 가격과 아이별 메달 수량은 구매 전에 확인하세요.',
  payment:'리조트 공식 결제 안내에 따르면 상품 구매에는 홍콩달러 현금, 비자·마스터카드, 옥토퍼스를 사용할 수 있습니다.',
  question:'Where can I buy the Pixar Magic Passport today? Where and by what time can we redeem the medallion?',
  sources:[
    {title:'홍콩 디즈니랜드 · 공식 도장 위치와 완성 보상',url:official},
    {title:'홍콩 디즈니랜드 · 메인 스트리트 컬렉터블즈',url:'https://www.hongkongdisneyland.com/ko/shops/main-street-collectibles/'},
    {title:'홍콩 디즈니랜드 · 상품 구매 결제수단',url:'https://www.hongkongdisneyland.com/guest-services/visiting-hong-kong/'},
    {title:'홍콩 디즈니랜드 · 캐슬 뷰 기프트 야외 카트',url:'https://www.hongkongdisneyland.com/zh-hk/shops/castle-view-gifts/'},
    {title:'Hong Kong Main Street Gazette · 픽사판 출시 가격과 교환처',url:report},
    {title:'2026년 7월 방문 영상 · 교환 카운터 (12:45)',url:video+'&t=765s'}
  ]
};

export function mainStreetPassportBlock({compact=false} = {}) {
  const info=mainStreetPassport;
  return `<section class="stamp-how stamp-main-street"><h2>${h(info.title)}</h2>
    <ol>${info.steps.map(step=>`<li><h3>${h(step.title)}</h3><p>${h(step.note)} <a href="#map/${step.pin}">위치 보기 ↗</a></p></li>`).join('')}</ol>
    <p class="stamp-tip"><strong>두 아이의 책값</strong> ${h(info.price)} ${h(info.payment)}</p>
    ${compact?'':`<p class="message-body" lang="en">${h(info.question)}</p>
    <p>${anchor(productPhoto,'픽사판 책 표지와 메달 사진 (PDF 3쪽)')}</p>
    <div class="scene-grid">${passportScenes('machine')}${passportScenes('counter')}</div>
    <footer class="stamp-sources"><ul>${info.sources.slice(0,-1).map(source=>'<li>'+anchor(source.url,source.title)+'</li>').join('')}</ul></footer>`}
    <p class="stamp-actions">${compact?'<a class="outline" href="#stamps/main-street">현장 문의 문장과 사용 영상</a>':''}<a class="outline" href="#itinerary">여행 타임테이블</a></p></section>`;
}

function landNav(current) {
  return `<nav class="stamp-land-nav" aria-label="북스탬프 구역 선택">
    <a href="#stamps"${current ? '' : ' aria-current="page"'}>전체 ${count}곳</a>
    ${stampLands.map(land => `<a href="#stamps/${land.slug}"${land === current ? ' aria-current="page"' : ''}>${h(land.name)} <span>${land.stops.length}</span></a>`).join('')}
  </nav>`;
}

function locations(land, heading = 'h3') {
  return `<section class="stamp-land" aria-label="${h(land.name)} 스탬프">
    <${heading}>${h(land.name)} <small>${land.stops.length}곳</small></${heading}>
    <ul class="stamp-locations">${land.stops.map(s => `<li>
      <div><strong>${h(s.name)}</strong><small lang="en">${h(s.en)}</small></div>
      <span class="stamp-kind">${h(s.kind)}</span>
      <a href="#map/${s.pin}" aria-label="${h(s.name)} 스탬프 지도 보기">지도 ↗</a></li>`).join('')}
    </ul>
  </section>`;
}

function routeLinks() {
  return `<div class="stamp-actions"><a class="primary small" href="#map/stamp-locations">스탬프 16곳 지도</a>
    <a class="outline" href="#map/collect">추천 순회 코스</a>
    <a class="outline" href="print.html?kind=check">종이 체크리스트</a></div>`;
}

function landmark(data) {
  const image = data?.media?.find(m => m.file === 'smallworld.webp');
  if (!image) return '';
  return `<figure class="stamp-landmark"><img src="media/${h(image.file)}" width="850" height="485"
    alt="${h(image.alt)}" fetchpriority="high">
    <figcaption><strong>판타지랜드 · 잇츠 어 스몰 월드</strong> 키오스크를 찾을 때 보이는 건물입니다.
    <small>${h(image.author)} · ${h(image.shot.slice(0,4))}년 촬영 · ${anchor(image.licenseUrl,image.license)} · ${anchor(image.source,'원본')}</small></figcaption>
    </figure>`;
}

function passportScenes(subject) {
  if (subject === 'counter') {
    return sceneCard(video+'&t=765s', '교환 카운터에 완성한 책 보여 주기');
  }
  return sceneCard(video+'&t=585s', '키오스크 아래쪽 홈에 책 넣기')
    + sceneCard(video+'&t=635s', '야외 카트에서 수동 도장 손잡이 누르기');
}

function walkThrough() {
  return `<section class="stamp-how"><h2>책을 사서 메달을 받기까지</h2>
    <ol><li><h3>입구에서 책 고르기</h3><p>${h(stampNotes.purchase)}</p><p>${h(stampNotes.edition)} ${anchor(productPhoto, '패스포트 표지·메달 사진 보기 (PDF 3쪽)')}</p></li>
    <li><h3>책에 도장 찍기</h3><p>${h(stampNotes.method)}</p>
    <div class="scene-grid">${passportScenes('machine')}</div></li>
    <li><h3>완성한 책 보여 주기</h3><p>${h(stampNotes.reward)}</p>
    <p><a href="#map/stamp-main-street-collectibles">교환 문의 매장 지도 ↗</a></p><div class="scene-grid">${passportScenes('counter')}</div></li></ol>
    <p class="stamp-tip"><strong>개인 수첩도 챙겼다면</strong> 개인 종이에 찍을 수 있는지는 기기를 쓰기 전에 직원에게 물어보세요. 공식 메달 교환은 매직 패스포트의 도안을 완성하는 방식입니다.</p>
  </section>`;
}

function sources() {
  return `<footer class="stamp-sources"><h2>현장에서 다시 확인할 곳</h2>
    <ul><li>${anchor(official,'홍콩 디즈니랜드 공식 안내 · 스탬프 16곳과 메달 조건')}</li>
    <li>${anchor(report,'Hong Kong Main Street Gazette · 출시 당시 가격과 교환처')}</li>
    <li>${anchor(video,'Maine Ybiernas · 실제로 8개 구역을 돌며 찍는 영상')} <small>2026년 7월 1일 게시</small></li></ul>
    <p>2026년 12월 4일 확인. 여행일의 판매 가격, 재고, 교환 마감은 매장에서 확인하세요.</p></footer>`;
}

export function stampsView(data, slug = '') {
  const chosen = stampLands.find(land => land.slug === slug);
  if (chosen) {
    return `<article class="stamp-page"><a class="back" href="#stamps">← 북스탬프 전체</a>
      <header class="pagehead"><h1>${h(chosen.name)} 북스탬프</h1></header>
      ${chosen.slug==='main-street' ? mainStreetPassportBlock() : locations(chosen, 'h2')}
      <p class="stamp-tip"><strong>카트 휴무</strong> ${h(stampNotes.rain)}</p>
      <a class="inline-link" href="#lands/${chosen.slug}">${h(chosen.name)} 놀거리와 식사 →</a>
      <h2>다른 구역 스탬프</h2>${landNav(chosen)}${routeLinks()}</article>`;
  }
  return `<article class="stamp-page">
    <header class="stamp-intro"><div><h1>북스탬프</h1><p>아이와 함께 파크를 돌며 <strong>픽사 매직 패스포트</strong>에 도장을 모아 보세요. 8개 구역에 16곳이 있습니다. 메인 스트리트에서 책을 구입하며 3곳을 들른 뒤 성 앞 광장으로 향하세요.</p>
      ${routeLinks()}<a class="inline-link" href="#stamps/main-street">입구에서 책 사고 첫 도장 3개 찍기 →</a></div>${landmark(data)}</header>
    <section class="stamp-index"><h2>지금 있는 구역</h2>${landNav(null)}
      <p class="stamp-tip"><strong>카트 휴무</strong> ${h(stampNotes.rain)}</p>
      <div class="stamp-grid">${stampLands.map(land=>locations(land)).join('')}</div></section>
    ${walkThrough()}${sources()}</article>`;
}
