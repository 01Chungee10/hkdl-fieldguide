import {h,anchor} from './common.js';

const park='https://www.hongkongdisneyland.com/';
const scoop='https://thedisneyscoop.com/';
const christmas=park+'events/disney-christmas/';
const photoWalk='https://thedisneyspecialist.com/best-photo-spots-at-hong-kong-disneyland/';
const me= 'main-street';
const fri='2026-12-18', sat='2026-12-19';

export const fieldSpots = [
 {
  key:'town-square',land:me,day:fri,placeId:'guest-services-city-hall',pin:'city-hall',photo:'city-hall.webp',
  title:'입장 직후, 타운 스퀘어 시청',when:'첫날 · 패스포트를 사기 전',
  seen:'한국 방문객이 시청에서 첫 방문 배지와 생일 배지를 요청해 받은 경험을 남겼어요.',
  action:'정문을 지나 타운 스퀘어에서 City Hall 간판을 찾으세요. 기념일 날짜를 말하고 배지 재고를 물어본 뒤 패스포트 매장으로 이동하면 돼요.',
  posts:[['네이버 · wkzkalsu99 · 2026.04.09','https://blog.naver.com/wkzkalsu99/224245781685']], official:park+'guest-services/city-hall/'
 },
 {
  key:'main-street-castle',land:me,day:fri,placeId:'attractions-castle-magical-dreams',pin:'attractions/castle-magical-dreams',photo:'castle.webp',
  title:'메인 스트리트에서 성까지 한 장에',when:'첫날 · 패스포트 매장 사이',
  seen:'홍콩 디즈니랜드의 인스타그램 사진에는 메인 스트리트 양옆 건물 사이로 성 전체가 보여요.',
  action:'성에 바짝 다가가기 전에 거리 옆에 잠깐 서 보세요. 아이는 가까이에, 성의 가장 높은 탑은 화면 위쪽에 두면 거리 풍경까지 담겨요.',
  posts:[['Instagram · @hkdisneyland · 2020.09.10','https://www.instagram.com/p/CE8K4PtJBX1/'],['게시물 수록 기사','https://wdwnt.com/2020/09/construction-wall-removed-from-around-castle-of-magical-dreams-at-hong-kong-disneyland/']],
  official:park+'attractions/castle-magical-dreams/'
 },
 {
  key:'pavilion',land:'adventureland',day:fri,placeId:'shops-disney-gamers-and-collectors-fair',pin:'shops/disney-gamers-and-collectors-fair',
  title:'더 파빌리온에서 핀과 카드 교환',when:'12월 18일 · 11:00–18:00',
  seen:'디즈니 앰배서더와 홍콩 팬 매체가 핀·로르카나 카드 교환, 캡슐·크레인 게임을 소개했어요. 공식 일정상 여행 첫날이 행사의 마지막 날이에요.',
  action:'교환할 핀이나 카드는 호텔에 맡길 캐리어에서 미리 꺼내세요. 메인 스트리트에서 첫 도장을 찍고 어드벤처랜드의 The Pavilion으로 가세요.',
  posts:[['Instagram · @hkdlambassador','https://www.instagram.com/p/Degsdd8zpX4/'],['X · @DMK_Blog · 2026.10.08','https://x.com/DMK_Blog/status/2108250226758918160']],official:park+'shops/disney-gamers-and-collectors-fair/'
 },
 {
  key:'arendelle-bridge',land:'frozen',day:sat,placeId:'attractions-frozen-ever-after',pin:'land-7',photo:'frozen-zone.webp',
  title:'아그나르 왕의 다리에서 물 건너 성 보기',when:'둘째 날 · 아렌델 보트 다음',
  seen:'방문객이 공개한 사진 1·7·8번에 다리에서 건너다본 아렌델 풍경이 담겼어요. 마을과 숲 사이를 잇는 다리예요.',
  action:'다리를 건너는 길에 물 건너 성이 보이는 쪽을 보세요. 아이와 호수가 함께 나오도록 한두 걸음 물러서고 보행로는 비워 두세요.',
  posts:[['Trip Moments · 다리에서 찍은 사진 1·7·8','https://hk.trip.com/moments/detail/hong-kong-38-144687397?locale=en-HK']],official:park+'destinations/world-of-frozen/'
 },
 {
  key:'winter-market',land:'frozen',day:sat,placeId:'shops-winter-market-shop',pin:'shops/winter-market-shop',photo:'frozen-clock.webp',
  title:'윈터 마켓에서는 눈덩이를 건져 교환',when:'둘째 날 · 아렌델 부두',
  seen:'GOtrip의 크리스마스 현장 취재에서 겨울시장 눈덩이 뽑기와 모자를 쓴 올라프를 소개했어요. 이곳은 아렌델의 베이사이드 워프예요.',
  action:'물가 매대에서 눈덩이를 건져 직원에게 건네면 기념품을 받아요. 아이가 진저브레드 인형을 원하면 판타지랜드의 판타지 가든 가챠 매직으로 가세요.',
  reel:{file:'ig-Df3Rs-xuFtz-31.webp',time:'00:31',author:'@gotriphk',url:'https://www.instagram.com/reel/Df3Rs-xuFtz/',caption:'진행자 앞의 투명한 구형 매대 안에 흰 눈덩이가 보입니다.'},
  posts:[['GOtrip · 인스타그램 취재 수록 · 2026.11.18','https://www.gotrip.hk/生活/香港迪士尼-迪士尼聖誕-張員瑛同款-ig精選-1918195/']],official:park+'shops/winter-market-shop/'
 },
 {
  key:'fantasy-gacha',land:'fantasyland',day:sat,placeId:'attractions-fantasy-gardens',pin:'attractions/fantasy-gardens',photo:'fantasy-zone.webp',
  title:'판타지 가든에서는 가챠 매대 간판 찾기',when:'둘째 날 · 퍼레이드 전',
  seen:'11월 3일 현장 게시물에는 1회 HK$60, 신용카드 결제 가능으로 나와요. 두 아이가 한 번씩 하면 당시 가격으로 HK$120이에요. 디즈니 공식 안내의 선물은 미니 인형 9종 중 하나예요.',
  action:'캐릭터 만남 대기열에 서기 전에 직원에게 가챠 매대를 물어보세요. 결제 전에는 오늘 받을 수 있는 종류와 남은 수량을 확인하세요.',
  posts:[['X · @hk_emporium · 2026.11.03','https://x.com/hk_emporium/status/2117576566213603740'],['Ameblo · 2025.11.22 방문 사진','https://ameblo.jp/monaka1128ka/entry-12949985750.html']],official:christmas,extra:['이번 시즌 가격과 이용법','#gacha']
 },
 {
  key:'fantasy-portraits',land:'fantasyland',day:sat,placeId:'attractions-its-a-small-world',pin:'attractions/its-a-small-world',photo:'smallworld.webp',
  title:'스몰 월드 근처의 무지개 벽',when:'둘째 날 · 가챠에서 스몰 월드로 걷는 길',
  seen:'MARK GLENN의 현장 게시물에서 4~6번은 회전목마, 7~9번은 스몰 월드 근처의 무지개 벽을 배경으로 찍은 사진이에요.',
  action:'기구에 타지 않는 아이도 함께 찍을 수 있어요. 벽 앞에서 아이 눈높이로 한 장 찍고, 회전목마에서는 말이 돌아오는 순간에 셔터를 눌러 보세요.',
  posts:[['Trip Moments · MARK GLENN · 현장 사진 4~9','https://sa.trip.com/moments/detail/hong-kong-38-148240947?locale=en-SA']],official:park+'attractions/its-a-small-world/'
 },
 {
  key:'castle-stage',land:'fantasyland',day:sat,placeId:'entertainment-mickey-and-friends-christmas-surprise',pin:'attractions/castle-magical-dreams',
  title:'성 앞 낮 공연은 단체 장면을 가로로',when:'둘째 날 · 낮 공연을 고를 때',
  seen:'11월 첫 공연을 찍은 HKDL Fantasy의 사진에는 미키·미니와 안나·엘사, 벨과 야수가 한 무대에 서 있어요.',
  action:'아이가 좋아하는 캐릭터는 가까이 당겨 찍고, 여러 캐릭터가 무대 양옆으로 모일 때는 화면을 가로로 넓혀 보세요. 회차는 날짜별 일정에서 고를 수 있어요.',
  posts:[['X · @HKDLFantasy · 2026.11.19','https://x.com/hkdlfantasy/status/2123405128627884350'],['현장 사진 수록 기사',scoop+'mickey-and-friends-christmas-surprise-debuts-hong-kong-disneyland-photos/']],official:park+'entertainment/mickey-and-friends-christmas-surprise/'
 },
 {
  key:'arendelle-night',land:'frozen',placeId:'shops-winter-market-shop',pin:'land-7',
  title:'해가 진 아렌델의 등대와 성',when:'해 질 무렵 아렌델에 남는 대안',
  seen:'HKDL Fantasy의 11월 현장 사진에는 따뜻한 흰 조명을 두른 돌 등대와 파랗게 빛나는 성이 보여요.',
  action:'아렌델에서 저녁까지 머문다면 등대와 성의 빛깔을 한 화면에 담아 보세요. 메인 스트리트에서 트리 점등식을 보기로 한 날은 오전 다리 사진만 찍어도 좋아요.',
  posts:[['X · @HKDLFantasy · 2026.11.14','https://x.com/HKDLFantasy/status/2121582654374264832'],['야간 사진 수록 기사',scoop+'hong-kong-disneyland-christmas-starts-november-17-arendelle-lit-up-photos/']],official:christmas
 },
 {
  key:'toy-potato',land:'toy-story',placeId:'shops-andys-toy-box',pin:'shops/andys-toy-box',photo:'toy-zone.webp',
  title:'도장을 찍고 미스터 포테이토 헤드 찾기',when:'토이 스토리 랜드 · 앤디의 토이 박스 밖',
  seen:'현장 사진 가이드가 앤디의 토이 박스 밖의 미스터 포테이토 헤드와 미스틱 포인트 쪽 입구의 렉스를 소개해요.',
  action:'상점에서 북스탬프를 찍고 밖에서 가족사진을 찍으세요. 렉스는 미스틱 포인트 방향으로 계속 갈 때 들르면 돼요.',
  posts:[['The Disney Specialist · 캐릭터별 사진 위치',photoWalk]],official:park+'shops/andys-toy-box/'
 },
 {
  key:'mystic-lens',land:'mystic-point',placeId:'attractions-garden-of-wonders',pin:'attractions/garden-of-wonders',
  title:'신비의 정원에서 착시가 완성되는 자리',when:'미스틱 매너 옆 산책',
  seen:'방문 가이드가 정원의 조각 앞에 있는 둥근 관찰창으로 카메라를 맞춘 구도를 소개해요.',
  action:'아이에게 먼저 관찰창을 보여 주고 그 자리에 렌즈를 맞춰 보세요. 옆에서 본 조각과 창을 통해 본 조각을 한 장씩 남기면 차이가 보여요.',
  posts:[['The Disney Specialist · 정원 관찰창',photoWalk]],official:park+'attractions/garden-of-wonders/'
 },
 {
  key:'grizzly-lookout',land:'grizzly-gulch',placeId:'attractions-big-grizzly-mountain-runaway-mine-cars',pin:'attractions/big-grizzly-mountain-runaway-mine-cars',photo:'grizzly.webp',
  title:'광산열차를 기다릴 때는 전망 표지 앞으로',when:'그리즐리 걸치 · 광산열차 주변',
  seen:'사진 산책기에는 Big Grizzly Mountain Lookout 표지 너머로 광산을 담을 수 있는 자리가 나와요.',
  action:'기구를 타지 않는 가족은 표지에서 산 쪽을 바라보세요. 광산 배경을 먼저 맞춰 두면 열차가 지날 때 사진을 찍기 쉬워요.',
  posts:[['The Disney Specialist · 광산 전망 구도',photoWalk]],official:park+'attractions/big-grizzly-mountain-runaway-mine-cars/'
 },
 {
  key:'tomorrow-orbit',land:'tomorrowland',placeId:'attractions-orbitron',pin:'attractions/orbitron',photo:'orbitron.webp',
  title:'오비트론과 스페이스 마운틴을 한 화면에',when:'투모로우랜드 · 앤트맨 입구 부근',
  seen:'현장 사진 가이드는 앤트맨과 와스프 쪽에서 오비트론과 스페이스 마운틴을 함께 보는 위치를 소개해요.',
  action:'앤트맨 체험을 나와 회전하는 오비트론 너머로 흰 지붕이 보이는 쪽을 찾으세요. 가로로 찍으면 두 시설이 함께 들어와요.',
  posts:[['The Disney Specialist · 오비트론 촬영 위치',photoWalk]],official:park+'attractions/orbitron/'
 }
];

function renderSpot(data,spot,compact) {
 const photo=!spot.reel&&!compact&&spot.photo&&data.media.find(m=>m.file===spot.photo);
 const figure=photo?`<figure><img src="media/${h(photo.file)}" width="640" height="360" loading="lazy" alt="${h(photo.alt)}"><figcaption>장소 참고 사진 · ${h(photo.alt)} · ${h(photo.shot.slice(0,4))}년 · ${anchor(photo.source,photo.author)} · ${anchor(photo.licenseUrl,photo.license)}</figcaption></figure>`:'';
 const clip=spot.reel;
 const video=clip?`<figure class="social-scene"><a href="${h(clip.url)}" target="_blank" rel="noopener"><img loading="lazy" src="media/scenes/${h(clip.file)}" width="270" height="508" alt="${h(clip.caption)}"></a><figcaption><strong>${h(clip.time)}</strong> · ${h(clip.caption)} ${anchor(clip.url,clip.author+' 원본 릴스')} · 원본에서 이 시각으로 이동</figcaption></figure>`:'';
 const evidence=spot.posts.map(([label,url])=>anchor(url,label)).join('');
 return `<article class="spot-item" id="spot-${h(spot.key)}"><div class="spot-byline">${h(spot.when)}</div><h3>${h(spot.title)}</h3>${video||figure}
   <p>${h(spot.seen)}</p><p class="spot-do"><strong>현장에서</strong> ${h(spot.action)}</p>
   <div class="spot-refs"><a href="#map/${encodeURIComponent(spot.pin)}">지도 위치</a>${spot.extra?`<a href="${h(spot.extra[1])}">${h(spot.extra[0])}</a>`:''}${evidence}${anchor(spot.official,'디즈니 공식 안내')}</div></article>`;
}
export function socialBlock(data,{day,land,placeId,compact=false}={}) {
 const matches=fieldSpots.filter(s=>(!day||s.day===day)&&(!land||s.land===land)&&(!placeId||s.placeId===placeId));
 if(!matches.length)return '';
 return `<section class="spot-block"><h2>이곳에서 써 볼 방문 팁</h2><div class="spot-grid">${matches.map(s=>renderSpot(data,s,compact)).join('')}</div></section>`;
}
export function spotsView(data,land='') {
 const landNames={'main-street':'메인 스트리트',adventureland:'어드벤처랜드',frozen:'겨울왕국',fantasyland:'판타지랜드','toy-story':'토이 스토리 랜드','mystic-point':'미스틱 포인트','grizzly-gulch':'그리즐리 걸치',tomorrowland:'투모로우랜드'};
 const active=Object.hasOwn(landNames,land)?land:'';
 const links=Object.entries({'':'모두',...landNames}).map(([key,label])=>`<a href="#spots${key?'/'+key:''}" ${key===active?'aria-current="true"':''}>${label}</a>`).join('');
 return `<article class="spots-page"><div class="pagehead"><h1>사진 스팟과 방문객 팁</h1><p>아이와 걸으면서 찾기 쉬운 곳을 골랐어요. 사진을 찍던 자리, 게시물의 실제 장면, 이번 여행에서 해 볼 일을 함께 보세요.</p></div><nav class="map-land-links" aria-label="방문 팁 구역">${links}</nav><div class="spot-grid">${fieldSpots.filter(s=>!active||s.land===active).map(s=>renderSpot(data,s,false)).join('')}</div></article>`;
}
