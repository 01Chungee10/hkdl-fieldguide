import {anchor, h} from './common.js';

const source = (id, label, url) => ({id, label, url});
export const hotelSources = [
  source('hotel', '할리우드 호텔의 냉온수기·세면도구', 'https://www.hongkongdisneyland.com/ko/th/hotels/disneys-hollywood-hotel/'),
  source('desk', '호텔 층별 식당과 운영시간·연락처 (공식 PDF)', 'https://www.hongkongdisneyland.com/hotel-info-page/pdf/dhh-info.pdf'),
  source('water', '파크 무료 급수대·종이컵', 'https://www.hongkongdisneyland.com/ko/guest-services/bottle-filling-water-dispensers/'),
  source('tap', '홍콩 수도국의 건물 내 음용수 안내', 'https://www.wsd.gov.hk/en/water-safety/water-safety-in-buildings/index.html'),
  source('visit', '냉온수기·냉장고·수건 위치가 보이는 객실 방문기', 'https://disneybymark.com/2025/06/photos-video-marvel-standard-room-tour-at-disneys-hollywood-hotel-in-hong-kong-disneyland-resort/'),
  source('power', '홍콩관광청의 전압·플러그 안내', 'https://www.discoverhongkong.com/kr/travel-guide/traveller-essentials.html'),
  source('diet', '호텔 냉장 요청과 파크 음식 반입', 'https://www.hongkongdisneyland.com/en/guest-services/dietary-requests/'),
  source('snack', '파크에 가져갈 수 있는 간식', 'https://www.hongkongdisneyland.com/faq/dining/guest-food/'),
  source('arrival', '호텔 도착 전 짐 보관·입실', 'https://www.hongkongdisneyland.com/en/stay-in-the-magic/'),
  source('bus', '호텔 셔틀 시간·걸어가는 길', 'https://www.hongkongdisneyland.com/ko/guest-services/resort-shuttles-getting-around-hong-kong-disneyland/'),
  source('menu', '잉크 앤 플레이트 조식·저녁 가격과 시간 (공식 PDF)', 'https://secure.cdn1.wdpromedia.com/media/hkdl/dining/ink-plate-buffet-time-prices-en.pdf'),
  source('activities', '호텔 활동 주간표 (공식 PDF)', 'https://www.hongkongdisneyland.com/hotel-info-page/pdf/common-recreation.pdf')
];
const bySource = new Map(hotelSources.map(item => [item.id, item]));
const row = (label, text) => ({label, text});

export const hotelSections = [
  {id:'water', title:'마실 물은 어디서 받을까?', sources:['hotel','visit','water','tap'], rows:[
    row('객실 안', '옷장 옆 차·커피를 놓는 선반에서 냉온수기를 찾으세요. 객실 방문 사진에서 확인한 위치예요. 파크에 나가기 전 개인 물병에 냉수를 받고, 뜨거운 물은 어른이 컵에 받으세요. 물이 떨어졌으면 객실 전화 0번으로 보충을 요청하세요.'),
    row('세면대 수돗물', '홍콩 수도국은 공급하는 물이 음용 기준을 충족하며 건물 내부 배관에 따라 수도꼭지에서의 수질이 달라질 수 있다고 안내해요. 이 호텔에서는 식수용으로 마련된 객실 냉온수기를 이용하면 돼요. 무료 일회용 플라스틱 생수병은 제공하지 않아요.'),
    row('파크에서도 무료 리필', '정문에서 한 번 채우고, 겨울왕국에서는 노던 딜라이츠 또는 숲속의 플레이하우스 근처, 토이 스토리 랜드에서는 앤디의 토이 박스에서 다시 받으세요. 물병을 두고 왔다면 가까운 레스토랑·간식 매점에서 급수대용 무료 컵을 요청할 수 있어요.')
  ]},
  {id:'pack', title:'가방에 넣을 것과 객실에 있는 것', sources:['hotel','visit','power','diet','snack'], rows:[
    row('아이와 함께 챙길 것', '칫솔·치약은 한 사람당 한 세트씩 챙기세요. 아이에게 익숙한 어린이 치약, 비유리 물병, 젖은 옷을 넣을 봉투, 갈아입을 옷이 있으면 파크와 호텔을 오가기 편해요.'),
    row('욕실에서 쓸 것', '호텔은 샴푸·컨디셔너·바디워시를 제공해요. 객실 방문 사진에서는 세면대 주변의 수건과 헤어드라이어도 확인돼요. 세면도구를 놓고 왔다면 프런트에서 성인·어린이 칫솔 세트가 든 4인용 키트(HK$40)를 살 수 있어요.'),
    row('뜨거운 물과 음식 보관', '차를 만들 때는 냉온수기의 온수 기능을 쓰세요. 별도 전기 주전자는 필요하면 프런트에 문의하세요. 방문 사진에서 미니 냉장고가 확인되지만 꼭 냉장해야 할 음식이 있으면 입실 전에 호텔에 요청하세요. 냉장고 추가 배정은 재고에 따르며 비용이 들 수 있어요.'),
    row('충전과 간식', '홍콩 콘센트는 사각 핀 3개짜리 G형(220V·50Hz)이에요. 한국 충전기를 쓸 어댑터와 케이블을 챙기세요. 파크 가방에는 상온 보관 가능한 비스킷이나 바나나를 넣고, 가열하거나 냉장해야 하는 음식은 숙소에서 드세요.')
  ]},
  {id:'meals', title:'아침과 야간 공연 뒤 저녁', sources:['desk','menu','snack'], rows:[
    row('조식 포함 여부', '예약 바우처에서 조식 포함 인원과 어린이 조건을 먼저 보세요. 호텔 L1의 잉크 앤 플레이트(Ink & Plate)는 07:30~11:00에 조식을 운영해요. 유료 이용 시 성인 HK$298, 3~11세 HK$208부터이고 봉사료 10%가 붙어요.'),
    row('파크 안에서 먼저 먹기', '아렌델에 있으면 골든 크로커스 인, 투모로우랜드에 있으면 스타라이너 다이너, 성 뒤쪽에 있으면 로얄 뱅킷 홀이 가까워요. 저녁 공연을 보려면 식당에 들어가기 전 공식 앱에서 영업 종료와 공연 회차를 같이 확인하세요.'),
    row('늦게 호텔로 돌아오는 날', '호텔 L1의 더 아키비스트(The Archivist)는 안내표상 음식 14:00~22:30, 음료 14:00~23:00예요. 잉크 앤 플레이트의 저녁 뷔페는 17:30~22:30예요. 마지막 주문과 입장은 다를 수 있으니 공연이 끝난 뒤 식사하려면 미리 확인하세요.'),
    row('마감이 빠듯하면', '정문에서 셔틀 승강장까지 걷고, 줄을 선 뒤 호텔로 돌아와야 해요. 늦어질 것 같다면 공연 전에 파크에서 저녁을 먹고, 호텔에서는 챙겨 둔 간식을 꺼내세요.')
  ]},
  {id:'transit', title:'파크 셔틀과 도보 이동', sources:['bus'], rows:[
    row('셔틀을 타는 길', '호텔에서 무료 셔틀을 타고 대중교통 환승장(PTI)에 내려 정문까지 걸어요. 돌아올 때는 정문을 나와 PTI의 호텔 셔틀 표지를 따라가세요. 승차하기 전에 Disney’s Hollywood Hotel 경유 여부를 확인하세요.'),
    row('시간 계산', '공식 안내상 06:00~다음 날 01:00에 PTI에서 10~20분 간격으로 출발해요. 거점 사이 주행 약 5~7분에 기다리는 시간과 도보 이동을 더하세요. 파크에서 호텔까지 걸으면 파크 프롬나드와 매직 로드를 따라 약 20~30분이에요.')
  ]},
  {id:'stay', title:'도착일부터 귀가일까지', sources:['arrival','desk','activities'], rows:[
    row('도착일 · 방을 받기 전', '택시에는 Disney’s Hollywood Hotel(迪士尼好萊塢酒店)을 보여 주세요. 입실은 15:00부터예요. 일찍 도착하면 컨시어지에 큰 짐을 맡기고, 보관증과 여권·입장권은 직접 챙기고, 빈 물병은 파크 정문 급수대에서 채우세요.'),
    row('프런트에서', '입실할 때 쓸 여권과 보증금 결제 수단을 꺼내 두세요. 보증금 금액과 취소·환불 시점, 조식 포함 인원은 프런트에서 확인하세요.'),
    row('온종일 파크에 가는 날', '아침에 물병을 채우고, 돌아와 저녁을 먹을지 출발 전에 정하세요. 중간에 호텔로 쉬러 오면 로비에서 이번 주 활동표를 받아 아이가 참여할 수 있는 공예나 프로그램 시간도 확인하세요.'),
    row('체크아웃·저녁 출국일', '11:00까지 객실을 비우세요. 아침에 프런트에 퇴실 후 짐을 맡길 수 있는지, 요금과 회수 마감은 언제인지 물어보고 보관증을 챙기세요. 캐리어를 되찾아 공항으로 갈 시간을 먼저 정한 뒤 남은 시간에 호텔 정원이나 로비를 둘러보세요.'),
    row('다음 날 새벽 귀가', '전날 저녁에 홍콩을 출발해 한국에는 다음 날 새벽 도착하는 일정이에요. 귀가 교통은 한국 시각으로 확인하고 아이 겉옷과 꼭 쓸 물건은 기내 가방에 남겨 두세요.')
  ]}
];

export const hotelEssentials = [
  row('마실 물', '객실 냉온수기로 물병을 채우세요. 파크 정문·겨울왕국 노던 딜라이츠·앤디의 토이 박스에서 무료 리필. 컵은 인근 식당·매점에 요청.'),
  row('개인용품', '칫솔·치약, 비유리 물병, G형 어댑터. 샴푸·컨디셔너·바디워시 제공. 프런트의 4인 세면 세트 HK$40.'),
  row('끼니', '잉크 앤 플레이트 조식 07:30~11:00, 포함 여부는 바우처 확인. 더 아키비스트 음식 22:30, 음료 23:00까지. 공연 전 저녁이 여유로워요.'),
  row('셔틀', '무료 호텔 ↔ PTI, PTI ↔ 파크 정문은 도보. PTI 출발 06:00~다음 날 01:00, 10~20분 간격. 파크 ↔ 호텔 도보 약 20~30분.'),
  row('짐·귀국', '입실 15:00부터, 퇴실 11:00까지. 일찍 도착하면 컨시어지에 짐을 맡기세요. 퇴실일은 보관·마감 확인 → 짐 찾기 → 저녁 공항 이동 → 다음 날 새벽 한국 도착.'),
  row('호텔 연락', '객실 전화 0번 · 외부 +852 3510 5000.')
];

const linksBySection = {
  water: [['maps/index.html?layer=water','파크 급수대 지도'],['maps/index.html?land=frozen&layer=water','겨울왕국 급수대']],
  pack: [['#topic/packing-power','충전·의류 준비물'],['#checklist','준비물 체크리스트']],
  meals: [['#place/dining-ink-plate','잉크 앤 플레이트'],['#place/dining-the-archivist','더 아키비스트'],['#topic/food-cash','파크 식당과 4인 예산'],['#topic/calendar-winter','공연 시간표']],
  transit: [['#map/pti','환승장과 정문 지도'],['#topic/resort-shuttles','셔틀과 호텔 간 도보']],
  stay: [['#topic/hotel-bags','짐 보관'],['#topic/guest-activities','호텔에서 아이와 할 일'],['#topic/airport-back','공항 가는 순서']]
};

function renderSources(ids) {
  return ids.map(id => bySource.get(id)).map(s => anchor(s.url, s.label+' ↗')).join('');
}

function renderLinks(links) {
  return links.map(([url,label]) => `<a href="${h(url)}">${h(label)} →</a>`).join('');
}

function renderPhoto(data, file, label) {
  const photo = data.media.find(item => item.file === file);
  if (!photo) return '';
  return `<figure><img src="media/${h(photo.file)}" width="800" height="450" alt="${h(photo.alt)}" decoding="async"><figcaption>${h(label)} · ${h(photo.shot.slice(0,4))}년 촬영<br>${anchor(photo.source,photo.author)} · ${anchor(photo.licenseUrl,photo.license)}</figcaption></figure>`;
}

export function hotelView(data) {
  return `<article class="stay-guide"><header class="stay-top"><div>
    <p lang="en" class="stay-english">Disney’s Hollywood Hotel</p><h1>할리우드 호텔 생활 가이드</h1>
    <p>아침에는 객실에서 물병을 채우고 셔틀로 파크에 가세요. 저녁 식사와 체크아웃 날 짐을 찾는 시간까지 한곳에서 볼 수 있어요.</p>
    <div class="stay-contact"><a href="tel:+85235105000">프런트 +852 3510 5000</a><span>객실 전화 0번</span></div>
  </div>${renderPhoto(data,'hollywood.webp','할리우드 호텔 로비')}</header>
  ${hotelSections.map(s => `<section class="stay-section"><h2>${h(s.title)}</h2>
    <dl>${s.rows.map(item => `<div><dt>${h(item.label)}</dt><dd>${h(item.text)}</dd></div>`).join('')}</dl>
    ${s.id==='meals' ? `<div class="stay-photos">${renderPhoto(data,'inkplate.webp','잉크 앤 플레이트 입구')}${renderPhoto(data,'archivist.webp','더 아키비스트 입구')}</div>` : ''}
    <nav class="stay-links" aria-label="${h(s.title)} 관련 가이드">${renderLinks(linksBySection[s.id])}</nav>
    <div class="stay-sources"><span>확인 자료</span>${renderSources(s.sources)}</div>
  </section>`).join('')}
  <aside class="stay-say"><h2>프런트에서 이렇게 물어보세요</h2><p>냉온수기 물 보충 <span lang="en">“Could you refill the drinking water dispenser in our room?”</span></p><p>퇴실 후 짐 찾기 <span lang="en">“Could you keep our luggage after check-out? What time should we collect it?”</span></p><p>식당 마지막 주문 <span lang="en">“What time is the last food order at The Archivist tonight?”</span></p></aside>
  </article>`;
}
