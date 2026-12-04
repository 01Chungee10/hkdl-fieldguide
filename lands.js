import {anchor, enc, h, titleOf} from './common.js';
import {gachaInline, frozenGachaInline} from './gacha.js';
import {mainStreetPassportBlock} from './stamps.js';

const attraction = 'https://www.hongkongdisneyland.com/ko/attractions/';
const stop = (id, label, note) => ({id, label, note});

export const lands = [
  {
    slug: 'frozen', name: '겨울왕국 세상', area: 'World of Frozen', photo: 'frozen-zone.webp',
    preview: '아렌델 호수와 엘사의 얼음 궁전',
    intro: '아렌델에서는 배를 타고 엘사의 얼음 궁전을 찾아가요. 보트 대기가 길면 호숫가를 걷거나 겨울시장에 들를 수 있어요.',
    stops: [
      stop('attractions-frozen-ever-after', '겨울왕국 에버 애프터', '가족이 함께 타는 실내 보트예요. 키 제한이 없고, 어두운 구간과 짧은 낙하가 있어요.'),
      stop('attractions-wandering-oakens-sliding-sleighs', '떠돌이 오큰의 슬라이딩 썰매', '95cm부터 탈 수 있는 야외 롤러코스터예요.'),
      stop('shops-winter-market-shop', '아렌델 겨울시장', '12월 여행 중 열리는 크리스마스 시장이에요. 따뜻한 스노기 핫초코와 계절 기념품을 찾아보세요.')
    ],
    nearby: ['fantasyland', 'toy-story'], source: 'https://www.hongkongdisneyland.com/ko/destinations/world-of-frozen/'
  },
  {
    slug: 'toy-story', name: '토이 스토리 랜드', area: 'Toy Story Land', photo: 'toy-zone.webp',
    preview: '앤디의 장난감과 주황색 RC 트랙',
    intro: '앤디의 장난감만큼 작아진 기분으로 돌아보는 구역이에요. 함께 탈 기구를 고를 때는 슬링키, 낙하산, RC 레이서 순서로 키 조건을 비교해 보세요.',
    stops: [
      stop('attractions-slinky-dog-spin', '슬링키 독 스핀', '강아지 모양 좌석이 꼬리를 쫓으며 원을 그려요. 모든 키가 탑승할 수 있어요.'),
      stop('attractions-toy-soldier-parachute-drop', '토이 솔저 낙하산 드롭', '81cm부터 탈 수 있어요. 장난감 병정의 낙하산을 타고 위아래로 움직여요.'),
      stop('attractions-rc-racer', 'RC 레이서', '120cm부터 탈 수 있어요. 주황색 U자 트랙의 양 끝을 번갈아 올라가는 모습을 먼저 보고 결정하세요.')
    ],
    nearby: ['mystic-point', 'frozen'], source: attraction + 'slinky-dog-spin/'
  },
  {
    slug: 'main-street', name: '메인 스트리트 U.S.A.', area: 'Main Street, U.S.A.', photo: 'main-street-zone.webp',
    preview: '타운 스퀘어와 크리스마스트리',
    intro: '정문을 지나면 타운 스퀘어가 나와요. 생일 배지를 문의하려면 먼저 시청(City Hall)에 들르고, 저녁에는 이 광장의 트리 점등식을 보러 돌아오세요.',
    stops: [
      stop('attractions-animation-academy', '애니메이션 아카데미', '입구 시간표에서 그리고 싶은 캐릭터를 골라요. 광둥어로 약 30분간 시범을 따라 그리고, 완성한 그림은 가져갈 수 있어요.'),
      stop('attractions-duffy-and-friends-play-house', '더피와 친구들의 플레이 하우스', '실내에서 더피와 친구들을 만나요. 만나고 싶은 캐릭터가 오늘 등장하는지 공식 앱에서 확인하세요.'),
      stop('entertainment-christmas-tree-lighting-ceremony', '크리스마스트리 점등식', '성 앞으로 이동하기 전에 메인 스트리트의 트리 주변에서 점등식을 볼 수 있어요. 당일 회차를 확인하세요.')
    ],
    nearby: ['fantasyland', 'adventureland'], source: attraction + 'animation-academy/'
  },
  {
    slug: 'fantasyland', name: '판타지랜드', area: 'Fantasyland', photo: 'castle.webp',
    preview: '매지컬 드림 캐슬과 스몰 월드',
    intro: '성 너머에 보트와 회전목마, 곰돌이 푸의 모험이 모여 있어요. 어린아이와 잠시 앉아서 풍경을 보고 싶을 때는 스몰 월드로 가보세요.',
    stops: [
      stop('attractions-castle-magical-dreams', '매지컬 드림 캐슬', '성의 탑과 첨탑에서 디즈니 공주와 여왕들의 상징을 찾아보세요. 크리스마스 낮 공연은 성 앞 무대에서 열려요.'),
      stop('attractions-its-a-small-world', '잇츠 어 스몰 월드', '실내 보트를 타고 여러 나라의 인형과 노래를 만나요. 키 제한이 없어요.'),
      stop('attractions-many-adventures-of-winnie-the-pooh', '곰돌이 푸의 모험', '온 가족이 벌꿀단지 모양 차를 타고 푸의 백 에이커 숲으로 들어가요.')
    ],
    nearby: ['frozen', 'tomorrowland'], source: attraction + 'castle-magical-dreams/'
  },
  {
    slug: 'adventureland', name: '어드벤처랜드', area: 'Adventureland', photo: 'adventure-zone.webp',
    preview: '정글 보트와 라이온 킹 무대',
    intro: '라이온 킹 공연을 보고 싶다면 회차를 먼저 정하세요. 남는 시간에 강을 탐험하거나 카리부니 마켓플레이스를 둘러볼 수 있어요.',
    stops: [
      stop('attractions-jungle-river-cruise', '정글 리버 크루즈', '선장이 모는 배로 약 8분 동안 강을 돌아요. 동물 모형과 물보라, 큰 소리가 나는 장면이 있어요.'),
      stop('entertainment-festival-of-the-lion-king', '페스티벌 오브 라이온 킹', '시어터 인 더 와일드에서 노래와 곡예, 불춤을 보세요. 공연 전까지 극장으로 돌아올 시간을 남겨 두세요.'),
      stop('attractions-karibuni-marketplace', '카리부니 마켓플레이스', '강변을 걷다가 게임과 캐릭터 만남을 찾아볼 수 있는 곳이에요. 캐릭터별 시간은 현장 안내를 확인하세요.')
    ],
    nearby: ['grizzly-gulch', 'main-street'], source: attraction + 'jungle-river-cruise/'
  },
  {
    slug: 'grizzly-gulch', name: '그리즐리 걸치', area: 'Grizzly Gulch', photo: 'grizzly-zone.webp',
    preview: '광산열차가 달리는 서부 마을',
    intro: '광산열차를 타는 가족을 기다릴 때는 마을 감옥의 수배 포스터에서 사진을 찍을 수 있어요. 간헐천 협곡에선 물줄기가 갑자기 솟아요.',
    stops: [
      stop('attractions-big-grizzly-mountain-runaway-mine-cars', '빅 그리즐리 마운틴 광산열차', '112cm부터 탑승해요. 바위산을 통과하며 뒤로도 달리는 롤러코스터예요.'),
      stop('attractions-geyser-gulch', '간헐천 협곡', '물을 뿜는 펌프가 있어요. 옷을 적시고 싶지 않다면 분수와 물탱크에서 몇 걸음 물러서서 보세요.'),
      stop('attractions-wild-west-photo-fun', '와일드 웨스트 포토 펀', '서부 마을 감옥의 창살과 수배 포스터를 배경으로 가족사진을 남겨 보세요.')
    ],
    nearby: ['mystic-point', 'adventureland'], source: attraction + 'geyser-gulch/'
  },
  {
    slug: 'mystic-point', name: '미스틱 포인트', area: 'Mystic Point', photo: 'mystic-pan.webp',
    preview: '헨리 경의 저택과 착시 정원',
    intro: '헨리 경의 원숭이 앨버트가 음악 상자를 열자 박물관의 유물이 움직이기 시작해요. 어두운 장면이 부담스럽다면 정원의 착시 조각부터 찾아보세요.',
    stops: [
      stop('attractions-mystic-manor', '미스틱 매너', '레일 없는 차를 타고 저택 안을 돌아요. 키 제한은 없지만 조명이 어두워지거나 갑자기 소리가 나는 구간이 있어요.'),
      stop('attractions-garden-of-wonders', '신비의 정원', '보는 각도에 따라 모습이 달라지는 조각을 찾아요. 아이와 같은 지점에 서서 사진을 찍어 보세요.'),
      stop('dining-explorers-club-restaurant', '익스플로러 클럽 레스토랑', '미스틱 매너 관람 뒤 가까이에서 식사를 할 수 있어요. 메뉴와 영업시간은 시설 안내에서 확인하세요.')
    ],
    nearby: ['toy-story', 'grizzly-gulch'], source: attraction + 'mystic-manor/'
  },
  {
    slug: 'tomorrowland', name: '투모로우랜드', area: 'Tomorrowland', photo: 'tomorrow-zone.webp',
    preview: '마블 영웅과 우주 비행',
    intro: '아이언맨과 함께 홍콩 상공을 날거나, 앤트맨을 도와 표적을 맞혀 보세요. 102cm 미만인 아이와도 나노 배틀과 오비트론을 이용할 수 있어요.',
    stops: [
      stop('attractions-ant-man-and-the-wasp-nano-battle', '앤트맨과 와스프 나노 배틀', '차량에서 블래스터로 표적을 맞히는 실내 놀이기구예요. 키 제한이 없어 함께 점수를 겨룰 수 있어요.'),
      stop('attractions-iron-man-experience', '아이언맨 체험', '102cm부터 탑승해요. 좌석이 흔들리는 비행 시뮬레이터에서 아이언맨과 홍콩 상공을 날아요.'),
      stop('attractions-hyperspace-mountain', '하이퍼 스페이스 마운틴', '102cm부터 탑승해요. 스타워즈 전투 장면 속 어두운 실내를 빠르게 달려요.')
    ],
    nearby: ['fantasyland', 'main-street'], source: attraction + 'ant-man-and-the-wasp-nano-battle/'
  }
];

const bySlug = new Map(lands.map(land => [land.slug, land]));
const officialChristmas = 'https://www.hongkongdisneyland.com/hkdl/disney-christmas-intl/';
const officialHeights = 'https://www.hongkongdisneyland.com/ko/faq/park/height-requirements/';
const officialMap = 'https://www.hongkongdisneyland.com/ko/attractions/map/';
const landLink = land => '#lands/' + land.slug;
const placeLink = id => '#place/' + enc(id);

function credit(photo) {
  return `<span class="land-credit">${anchor(photo.source, photo.author)} · ${anchor(photo.licenseUrl, photo.license)}</span>`;
}

function photoElement(photo) {
  return `<img class="land-image" src="media/${h(photo.file)}" alt="${h(photo.alt)}" width="800" height="450" decoding="async">`;
}

function firstPhoto(land, data) {
  return data.media.find(photo => photo.file === land.photo) || data.media.find(photo => photo.area === land.area);
}

function landCard(land, data) {
  const photo = firstPhoto(land, data);
  return `<article class="land-card">
    <a class="land-card-link" href="${landLink(land)}">${photo ? photoElement(photo) : ''}
      <span class="land-card-name">${h(land.name)}<span aria-hidden="true">↗</span></span>
      <span class="land-card-line">${h(land.preview)}</span>
    </a>${photo ? credit(photo) : ''}
  </article>`;
}

export function landGrid(data, page = false) {
  const heading = page ? 'h1' : 'h2';
  return `<section class="land-atlas" aria-label="파크 구역별 안내">
    <header class="land-section-head"><${heading}>파크 8개 구역</${heading}>
      ${page ? '' : '<a class="land-text-link" href="#lands">구역 안내 전체 보기 →</a>'}
    </header>
    <div class="land-grid">${lands.map(land => landCard(land, data)).join('')}</div>
  </section>`;
}

function groupLabel(item) {
  if (item.kind === '캐릭터 만남') return '캐릭터 만남';
  return ({attractions:'놀이기구와 체험', entertainment:'공연과 행사', shops:'쇼핑', dining:'식사와 간식'})[item.category] || item.categoryKo || '기타 시설';
}

const groupOrder = ['놀이기구와 체험', '공연과 행사', '캐릭터 만남', '식사와 간식', '쇼핑'];

function facilityRow(item) {
  const status = item.status === '휴장' ? '휴장' : item.status === '기간 한정' ? '기간 한정' : '';
  const facts = [item.heightCm > 0 ? item.heightCm + 'cm 이상' : '', status].filter(Boolean);
  return `<li><a href="${placeLink(item.id)}"><span>${h(titleOf(item))}</span>${facts.length ? '<small>' + h(facts.join(' · ')) + '</small>' : ''}<span class="land-more-arrow" aria-hidden="true">›</span></a></li>`;
}

function directory(land, catalog) {
  const all = catalog.filter(item => item.area === land.area);
  const groups = new Map();
  for (const item of all) {
    const label = groupLabel(item);
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push(item);
  }
  const labels = [...new Set([...groupOrder, ...groups.keys()])].filter(label => groups.has(label));
  return `<section class="land-directory"><header class="land-section-head"><h2>시설과 프로그램</h2><span>${all.length}개</span></header>
    <p class="land-directory-help">시설명을 누르면 운영 안내와 위치를 볼 수 있어요. 공연과 캐릭터 만남은 방문일의 회차를 확인하세요.</p>
    <div class="land-directory-grid">${labels.map(label => `<section><h3>${h(label)}</h3><ul>${groups.get(label).map(facilityRow).join('')}</ul></section>`).join('')}</div>
  </section>`;
}

function landHero(land, photo) {
  return `<div class="land-hero"><header><p class="land-english" lang="en">${h(land.area)}</p><h1>${h(land.name)}</h1><p class="land-intro">${h(land.intro)}</p>
    <nav class="land-quick" aria-label="구역에서 할 일"><a href="#map/land-${land.slug}">구역 지도 열기</a>
      <a href="#stamps/${land.slug}">북스탬프 안내</a></nav></header>
    ${photo ? `<figure>${photoElement(photo)}<figcaption>${h(photo.alt)} · ${h(photo.shot.slice(0, 4))}년 촬영 ${credit(photo)}</figcaption></figure>` : ''}
  </div>`;
}

function otherPhotos(land, data, hero) {
  const photos = data.media.filter(photo => photo.area === land.area && photo !== hero);
  if (!photos.length) return '';
  return `<section class="land-gallery"><h2>현장 사진</h2><div class="land-gallery-grid">${photos.map(photo => {
    const caption = photo.id ? `<a href="${placeLink(photo.id)}">${h(photo.alt)}</a>` : h(photo.alt);
    return `<figure>${photoElement(photo)}<figcaption>${caption} · ${h(photo.shot.slice(0, 4))}년 촬영 ${credit(photo)}</figcaption></figure>`;
  }).join('')}</div></section>`;
}

export function landsView(data, id = '') {
  const land = bySlug.get(id);
  if (!land) return landGrid(data, true);
  const photo = firstPhoto(land, data);
  const next = land.nearby.map(key => bySlug.get(key));
  return `<article class="land-detail"><a class="back" href="#lands">← 8개 구역 전체 보기</a>
    ${landHero(land, photo)}
    <section class="land-highlights"><h2>아이와 들를 곳</h2><div class="land-stops">${land.stops.map(stop => `<div><h3><a href="${placeLink(stop.id)}">${h(stop.label)} <span aria-hidden="true">↗</span></a></h3><p>${h(stop.note)}</p></div>`).join('')}</div></section>
    ${land.slug === 'main-street' ? mainStreetPassportBlock({compact:true}) : ''}
    ${land.slug === 'fantasyland' ? gachaInline() : ''}
    ${land.slug === 'frozen' ? frozenGachaInline() : ''}
    <nav class="land-neighbors" aria-label="이어서 갈 구역"><strong>이어서 갈 구역</strong>${next.map(other => `<a href="${landLink(other)}">${h(other.name)} →</a>`).join('')}</nav>
    ${otherPhotos(land, data, photo)}${directory(land, data.catalog)}
    <footer class="land-sources"><strong>홍콩 디즈니랜드 공식 안내</strong>${anchor(land.source, '대표 시설 ↗')} ${anchor(officialMap, '파크 지도 ↗')} ${anchor(officialHeights, '탑승 키 기준 ↗')} ${anchor(officialChristmas, '12월 크리스마스 행사 ↗')}</footer>
  </article>`;
}
