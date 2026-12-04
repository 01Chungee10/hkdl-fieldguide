import {anchor, h} from './common.js';

const eventPage = 'https://www.hongkongdisneyland.com/events/disney-christmas/';
const gardenMap = 'maps/index.html?land=fantasyland&layer=all&q=attractions%2Ffantasy-gardens';
export const gachaPastVisit = 'https://ameblo.jp/monaka1128ka/entry-12949985750.html';
const winterMarket = 'https://www.hongkongdisneyland.com/shops/winter-market-shop/';
const gardenPricePost = 'https://x.com/hk_emporium/status/2117576566213603740';
const arendellePricePost = 'https://x.com/hk_emporium/status/2123288215880896928';

const officialSources = [
  {label:'디즈니 크리스마스 · 캡슐 인형 사진과 구성', url:eventPage+'#:~:text=Something%20special%20is%20waiting%20at%20Fantasy%20Garden'},
  {label:'홍콩 디즈니랜드 · 판타지 가든 입구', url:'https://www.hongkongdisneyland.com/ko/attractions/fantasy-gardens/'},
  {label:'홍콩 디즈니랜드 · 아렌델 겨울시장 체험', url:winterMarket},
  {label:'디즈니 공식 시즌 일정', url:'https://www.hongkongdisneyland.com/hkdl/disney-christmas-intl/'}
];
const priceReports = [
  {label:'판타지 가든 가격·결제 · 2026.11.3 @hk_emporium', url:gardenPricePost},
  {label:'아렌델 겨울시장 가격·선물 · 2026.11.19 @hk_emporium', url:arendellePricePost}
];
export const gachaSources = [...officialSources, ...priceReports];

export const gachaEssentials = [
  {label:'찾아가기', text:'판타지랜드 판타지 가든(Fantasy Gardens)의 마법사 미키 분수를 찾아 정원 안으로 들어가세요. 직원에게 Disney Gacha Magic을 보여 주면 돼요.'},
  {label:'뽑을 수 있는 것', text:'캡슐 하나에 진저브레드 또는 크리스마스 리스 테마 미니 봉제인형 한 개. 9종 가운데 3종은 미스터리 한정 디자인이에요.'},
  {label:'가격과 운영', text:'11/3 현장 기록에서 한 번 HK$60, 신용카드 사용 가능. 아이 둘이 한 번씩 하면 HK$120이에요. 12/18·19 정원은 10:00~21:00. 당일 가격·재고와 매대 마감은 현장에서 확인하세요.'},
  {label:'아렌델 겨울시장', text:'겨울왕국 베이사이드 워프에서는 눈덩이를 건져 선물로 교환해요. 11/19 현장 기록에서 한 번 HK$90(둘이 한 번씩 HK$180). 선물은 올라프 인형, 쿠션, 핀 중 하나예요.'}
];

export function gachaInline() {
  return `<aside class="gacha-snippet"><h3>판타지 가든에서 크리스마스 인형 뽑기</h3>
    <p>마법사 미키 분수를 찾아 정원 안으로 들어가세요. <span lang="en">Disney Gacha Magic</span> 캡슐에는 진저브레드·리스 테마 미니 봉제인형 9종 중 하나가 들어 있어요. 3종은 미스터리 한정 디자인이에요.</p>
    <p>11월 3일 판매 기록은 한 번 <strong>HK$60</strong>, 신용카드 사용 가능. 아이 둘이 한 번씩 뽑을 예산은 HK$120이에요. 당일 가격·남은 수량과 매대 마감은 현장에서 확인하세요.</p>
    <div class="gacha-links"><a href="${gardenMap}">정원 위치 ↗</a><a href="#gacha">두 가챠 비교 →</a>${anchor(gardenPricePost,'11월 3일 현장 게시물 ↗')}${anchor(officialSources[0].url,'디즈니 공식 인형 사진 ↗')}</div></aside>`;
}

export function frozenGachaInline() {
  return `<aside class="gacha-snippet"><h3>아렌델 겨울시장의 눈덩이 가챠</h3><p>베이사이드 워프(Bayside Wharf)에 있는 겨울시장에서 눈덩이를 건져 선물로 교환해요. 11월 19일 현장 기록에서 한 번 <strong>HK$90</strong>이었고, 선물로는 올라프 인형·쿠션·핀이 있었어요. 당일 가격과 남은 선물은 매대에서 확인하세요.</p><p>진저브레드·리스 미니 봉제인형 캡슐은 이웃 판타지랜드의 판타지 가든에서 팔아요.</p><div class="gacha-links"><a href="#place/shops-winter-market-shop">겨울시장 위치와 영업 안내 →</a><a href="#gacha">판타지 가든과 비교 →</a>${anchor(arendellePricePost,'11월 19일 현장 게시물 ↗')}${anchor(winterMarket,'공식 체험 안내 ↗')}</div></aside>`;
}

function gardenPhoto(data) {
  const photo = data.media.find(item => item.file === 'fantasy-zone.webp');
  if (!photo) return '';
  return `<figure class="gacha-landmark"><img src="media/${h(photo.file)}" alt="${h(photo.alt)}" width="800" height="450" decoding="async">
    <figcaption>찾아갈 표식 · 판타지 가든 미키 분수 (${h(photo.shot.slice(0,4))}년 촬영)
      <span>${anchor(photo.source,photo.author)} · ${anchor(photo.licenseUrl,photo.license)}</span></figcaption></figure>`;
}

export function gachaView(data) {
  return `<article class="gacha-page"><nav class="gacha-back" aria-label="이전 가이드"><a class="back" href="#itinerary">← 여행 일정</a><a class="back" href="#lands/fantasyland">판타지랜드 구역 안내 →</a></nav>
    <header class="gacha-top"><div><p lang="en" class="gacha-english">Disney Gacha Magic</p><h1>판타지 가든의 크리스마스 캡슐</h1><p class="gacha-intro">마법사 미키가 서 있는 정원에서 아이와 캡슐을 하나 열어 보세요. 안에는 과자 모양 옷을 입거나 크리스마스 리스를 두른 디즈니 친구의 작은 봉제인형이 들어 있어요.</p>
      <div class="gacha-links"><a href="${gardenMap}">판타지 가든 지도 열기 ↗</a>${anchor(gachaSources[0].url,'공식 인형 사진 보기 ↗')}</div></div>${gardenPhoto(data)}</header>
    <section class="gacha-how"><h2>가든에 도착하면</h2><ol>
      <li><div><strong>미키 분수를 찾아 정원으로 들어가요.</strong><p>판타지랜드에서 Fantasy Gardens 표지를 따라가세요. 마법사 차림의 미키와 양동이·빗자루가 보이면 정원 입구예요. 지도 핀은 정원의 위치를 가리켜요.</p></div></li>
      <li><div><strong>캡슐 한 개에 얼마인지 보고 뽑을 횟수를 정해요.</strong><p>2026년 11월 3일 판매를 기록한 @hk_emporium에 따르면 한 번 <strong>HK$60</strong>이고 신용카드로 결제할 수 있었어요. 아이 둘이 한 번씩이면 예산은 <strong>HK$120</strong>이에요. 방문일에는 줄 서기 전에 가격표와 남은 수량을 보세요. 옥토퍼스를 쓰고 싶다면 매대에 먼저 물어보세요.</p><p>${anchor(gardenPricePost,'11월 3일 가격·결제 기록과 현장 사진 ↗')}</p><p class="gacha-phrase" lang="en">“How much is one capsule? Can I pay by Octopus?”</p></div></li>
      <li><div><strong>캡슐을 받아 열어 보세요.</strong><p>9종 중 한 개가 들어 있어요. 3종은 미스터리 한정 디자인이라 개봉 전에는 어떤 인형인지 알 수 없어요. 마음에 드는 디자인이 있어도 같은 인형이 나올 수 있어요.</p></div></li>
    </ol></section>
    <section class="gacha-hours"><h2>여행일에 확인할 시간</h2><p>크리스마스 행사 기간은 2026년 11월 17일~2027년 1월 3일이에요. 12월 18일·19일 공개 일정의 <strong>정원</strong> 운영시간은 10:00~21:00예요. 가챠 매대의 마감 시각과 당일 재입고 일정은 현장에 물어보세요. 인형은 준비된 수량이 소진되면 판매가 끝나요.</p>
      <div class="gacha-links"><a href="#place/attractions-fantasy-gardens">방문일 정원 운영시간 →</a><a href="#stamps/fantasyland">정원 근처 북스탬프 →</a></div></section>
    <section class="gacha-compare"><h2>두 곳에서 받는 선물</h2>
      <div><h3>판타지랜드 · 판타지 가든</h3><p>11월 3일 기록 기준 <strong>한 번 HK$60</strong>. 캡슐을 열면 진저브레드·리스 테마 9종 중 미니 봉제인형 한 개가 나와요.</p><a href="${gardenMap}">판타지 가든 지도 ↗</a></div>
      <div><h3>겨울왕국 세상 · 아렌델 겨울시장</h3><p>베이사이드 워프(Bayside Wharf)의 Arendellian Gacha Snowglobe는 눈덩이를 건져 깜짝 선물로 교환해요. 11월 19일 현장 기록에서 <strong>한 번 HK$90</strong>(둘이 한 번씩 HK$180)이었어요. 그날 선물은 올라프 인형, 올라프·스노기 쿠션, 미스터리 핀이었어요.</p><a href="#place/shops-winter-market-shop">겨울시장 위치와 영업 안내 →</a></div>
    </section><footer class="gacha-official"><h2>디즈니 공식 안내</h2>${officialSources.map(s=>anchor(s.url,s.label+' ↗')).join('')}<h2>이번 시즌 현장 기록</h2>${priceReports.map(s=>anchor(s.url,s.label+' ↗')).join('')}</footer>
  </article>`;
}
