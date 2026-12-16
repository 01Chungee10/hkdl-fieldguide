import {hotelView} from './hotel.js';
import {landGrid, landsView, lands} from './lands.js';
import {stampsView, mainStreetPassportBlock} from './stamps.js';
import {gachaView, gachaInline} from './gacha.js';
import {scheduleView} from './schedule.js';
import {officialPlaceInfo, officialDailyInfo} from './official.js';
import {socialBlock, spotsView} from './social.js';
import {pdfKinds,coreLinks,h,enc,anchor,url,plain,items,array,titleOf,typeOf,landOf,heightOf,slug,contains,findPlace,topicParts,topicSection,topicMatches,sourceRows,sourceLink,facilityFacts,nearInfo,facilityMedia,mediaFigure,videosFor,videoBlock,loadData} from './common.js';
const $=s=>document.querySelector(s),main=$('#main');
const navs = [
 ['schedule','일정','book'], ['lands','8개 구역','lands'], ['map','지도','map'],
 ['stamps','북스탬프','stamp'], ['hotel','숙소','hotel'], ['catalog','시설 도감','search'], ['guides','테마','compass']
];
const paths={hotel:'M3 18v-9m0 6h18v5m0-5v-3a2 2 0 0 0-2-2H9v5 M5 7h3v3H5z',lands:'M3 4h7v7H3z M14 4h7v7h-7z M3 15h7v6H3z M14 15h7v6h-7z',stamp:'M4 19h16v2H4z M6 16v-3c0-1 2-2 4-3l-1-5a3 3 0 0 1 6 0l-1 5c2 1 4 2 4 3v3z',book:'M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z M12 6v14',map:'m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16 M15 5v16',search:'M15.5 15.5l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',compass:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M15.5 8.5l-2 5-5 2 2-5z',down:'M12 3v12m-5-5 5 5 5-5 M4 16v4h16v-4',more:'M3 12h3m4.5 0h3m4.5 0h3',arrow:'m8 5 7 7-7 7',pin:'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z M14 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0',link:'M10 14l4-4 M8 8l2-2a5 5 0 0 1 7 7l-2 2 M16 16l-2 2a5 5 0 1 1-7-7l2-2',sun:'M12 1v3m0 16v3 M1 12h3m16 0h3 M4 4l2 2m12 12 2 2 M20 4l-2 2M6 18l-2 2 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',bag:'M4 8h16l-1 13H5z M8 8V6a4 4 0 0 1 8 0v2'};
function icon(k){return `<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]||paths.book}"/></svg>`}
const to=(view,id='')=>'#'+view+(id?'/'+enc(id):'');
const link=(view,id,label,cls='')=>`<a class="${h(cls)}" href="${to(view,id)}">${h(label)}</a>`;
const catalogState={q:'',type:'',land:'',height:'',limit:50};
const guideState={group:'',q:''};
const mapState={q:'',route:'',land:'',layer:'all',area:'park',selection:null};
let data=null,typeLabelsByCode={},currentMain='',oldHash='';
function current(){const [v,...rest]=location.hash.slice(1).split('/');let id='';try{id=decodeURIComponent(rest.join('/'))}catch{}return [v||'today',id]}
function navEntry([v,label,k],active,mobile=false){return `<a href="#${v}" ${active===v?'aria-current="page"':''}>${mobile?icon(k):''}<span>${label}</span></a>`}
function nav(view){
 const active = ({itinerary:'schedule',route:'schedule',today:'schedule',place:'catalog',topic:'guides',gacha:'lands',spots:'guides',alternatives:'schedule',checklist:'guides'})[view] || view;
 $('#desk-nav').innerHTML=navs.map(n=>navEntry(n,active)).join('');
 $('#mobile-nav').innerHTML=navs.slice(0,6).map(n=>navEntry(n,active,true)).join('');
}
function head(title,desc=''){return `<div class="pagehead"><h1>${h(title)}</h1>${desc?'<p>'+h(desc)+'</p>':''}</div>`;}
function row(view,id,title,sub='',ic=''){return `<a class="linkrow" href="${to(view,id)}">${ic?'<i>'+icon(ic)+'</i>':''}<span><strong>${h(title)}</strong>${sub?'<small>'+h(sub)+'</small>':''}</span>${icon('arrow')}</a>`}
function backs(view,label){return `<a class="back" href="#${view}">← ${h(label)}</a>`}
function groupBy(list,f){const m=new Map;for(const x of list){const k=f(x)||'기타';if(!m.has(k))m.set(k,[]);m.get(k).push(x)}return m}
function official(){return `<div class="official"><span class="tiny-title">당일 운영 확인</span>${anchor(coreLinks.app,'공식 앱 · 대기시간 ↗')}${anchor(coreLinks.calendar,'공연·운영 캘린더 ↗')}</div>`;}
function routeMap(r){return r?.mapRoute||r?.map||({west:'west',east:'east',arrival:'arrival',collect:'collect'}[r?.id])||''}
function relatedForRoute(q){
 const p=findPlace(data.catalog,q);
 if(p)return link('place',p.id,'시설 도감','inline-link');
 const t=data.topics.find(x=>slug(q)===slug(x.id)||slug(q)===slug(x.title));return t?link('topic',t.id,'이용 안내','inline-link'):''
}
function routeStops(route) {
 const shown=new Set();
 return '<ol class="timeline">'+array(route.stops).map(stop=>{
  const names=array(stop.place);
  const place=names.map(name=>findPlace(data.catalog,name)).find(Boolean);
  const photo=place&&facilityMedia(place,data.media)[0];
  const withPhoto=photo&&!shown.has(photo.file);
  if(withPhoto)shown.add(photo.file);
  const topicLinks=array(stop.topics).map(id=>{
   const topic=data.topics.find(t=>t.id===id);
   return topic?link('topic',id,topic.title,'inline-link'):'';
  });
  return `<li><div class="slot">${h(stop.time||'이동')}</div><div class="step"><h3>${h(stop.title||stop.place)}</h3>
   <p>${h(stop.note||stop.summary)}</p>
   ${withPhoto?`<figure class="stop-photo"><img src="media/${h(photo.file)}" loading="lazy" width="420" height="236" alt="${h(photo.alt)}"><figcaption>${h(photo.alt)} · ${anchor(photo.source,photo.author)} · ${anchor(photo.licenseUrl,photo.license)}</figcaption></figure>`:''}
   ${names.map(relatedForRoute).filter(Boolean).join(' ')} ${topicLinks.join(' ')}</div></li>`;
 }).join('')+'</ol>';
}
function routePanel(r){
 const others=array(r.alternatives);
 return `<div class="route-intro"><h3>${h(r.title)}</h3><p>${h(r.summary)}</p>${r.conditions?'<p class="note">'+h(plain(r.conditions))+'</p>':''}${link('map',routeMap(r),'지도 보기　↗','inline-link')}</div>${routeStops(r)}${others.length?`<section class="open-notes"><h4>현장 대안</h4>${items(others)}</section>`:''}`;
}
function home() {
 const days=[
  ['2026-12-18','12.18 금','입장 · 메인 스트리트'],
  ['2026-12-19','12.19 토','겨울왕국 · 판타지 가든'],
  ['2026-12-20','12.20 일','호텔 · 공항 이동'],
  ['2026-12-21','12.21 월','인천 도착']
 ];
 return `<section class="hero"><div class="hero-copy"><div class="hero-loc">HONG KONG DISNEYLAND</div>
  <h1>홍콩 디즈니랜드<br>가족 여행수첩</h1><p>파크에서 이틀, 할리우드 호텔에서 두 밤</p>
  <a class="primary" href="#schedule">${icon('book')}날짜별 일정</a><a class="hero-stamps" href="#map">현장 지도</a>
  </div><figure><img src="assets/castle.webp" width="1500" height="843" fetchpriority="high" alt="메인 스트리트에서 바라본 매지컬 드림 캐슬">
  <figcaption>Castle of Magical Dreams · Main Street, U.S.A.</figcaption></figure></section>
  <nav class="day-strip" aria-label="날짜별 상세 동선">${days.map(([date,day,label])=>`<a href="#schedule/${date}"><strong>${day}</strong><span>${label}</span></a>`).join('')}</nav>
  ${landGrid(data)}
  <div class="home-grid"><section><div class="section-head"><h2>파크에서 해 볼 것</h2></div><div class="fieldlinks">
  ${row('stamps','main-street','메인 스트리트에서 패스포트 시작','책을 구할 곳, 첫 도장 3곳, 메달 교환','stamp')}
  ${row('gacha','','판타지 가든 가챠 매직','크리스마스 캡슐과 인형 뽑는 곳','bag')}
  ${row('topic','birthday-button','생일·첫 방문 배지','입장하면 City Hall에서 문의','stamp')}
  ${row('topic','disney-quiz','디즈니 퀴즈와 스티커','아이와 미리 정답 연습','book')}
  ${row('topic','character-meeting-tips','캐릭터 미팅','더피·마블·공주·푸','map')}
  ${row('topic','frozen-mini-figurines','겨울왕국 피규어 골라 담기','유료 체험 · 당일 재고 확인','bag')}
  ${row('topic','citygate-disney-outlet','귀국일 디즈니 아울렛','퉁청 Citygate · 여유 시 선택','bag')}
  ${row('spots','','사진 스팟과 방문객 팁','게시물에서 확인한 장소를 동선에 맞춰 찾기','map')}
  ${row('scenes','','영상 장면으로 미리 보기','실제 도장 기기, 셔틀 승강장, 공연 시야','book')}
  ${row('topic','calendar-winter','공식 공연 시간표','퍼레이드, 트리 점등, 모멘터스','sun')}</div></section>
  <aside><div class="section-head"><h2>숙소와 여행 준비</h2></div><div class="fieldlinks">
  ${row('hotel','','할리우드 호텔 생활','객실 식수, 식사, 셔틀과 짐 보관','hotel')}
  ${row('checklist','','준비·수령 체크리스트','물병, 세면도구, 현장 수령품','bag')}
  ${row('guides','','테마 가이드','생일, 수집, 식사와 예약','compass')}
  ${row('print','','인쇄·PDF','휴대용 요약, 지도, 체크리스트','down')}</div></aside></div>`;
}
function scenarioRoutes(){return data.routes.filter(r=>r.kind==='alternative'||r.group==='alternative'||r.kind==='scenario'||String(r.id).startsWith('alt-'))}
function alternatives(){
 const rr=scenarioRoutes(),topic=data.topics.filter(x=>/상황|대안|대기|피로|우천|지연|분리|rider/i.test(x.group+' '+x.title+' '+x.id));
 return head('상황별 대안','아이의 체력과 당일 운영 상황에 맞춰 다음 행동을 고르세요.')+rr.map(r=>`<section class="scenario-card">${routePanel(r)}</section>`).join('')+topic.map(t=>row('topic',t.id,t.title,t.summary)).join('')+(rr.length||topic.length?'':data.routes.flatMap(r=>array(r.alternatives).map(s=>`<div class="guidance"><h2>${h(r.title)}</h2><p>${h(plain(s))}</p></div>`)).join(''))+official();
}
function selectOptions(values,chosen){return values.map(v=>`<option value="${h(v)}" ${v===chosen?'selected':''}>${h(v)}</option>`).join('')}
function places(){
 const a=catalogState;
 return head('시설 도감',`파크와 리조트 시설 ${data.catalog.length.toLocaleString('ko-KR')}곳`)+`<div class="filters"><label class="searchbox">${icon('search')}<input id="place-search" autocomplete="off" type="search" value="${h(a.q)}" placeholder="시설명, 구역 또는 특징" aria-label="시설 찾기"></label><div class="filter-row"><label class="field">시설 유형<select id="type"><option value="">모든 유형</option>${selectOptions([...new Set(data.catalog.map(typeOf))].sort(),a.type)}</select></label><label class="field">테마 구역<select id="land"><option value="">모든 구역</option>${selectOptions([...new Set(data.catalog.map(landOf))].sort(),a.land)}</select></label><label class="field">최소 신장<select id="height"><option value="">모든 조건</option>${selectOptions(['키 제한 없음','제한 있음','조건 미확인'],a.height)}</select></label></div></div><div id="place-results"></div>`;
}
function heightGroup(f){
 const hv=heightOf(f); if(hv!=null&&hv!==''&&Number.isFinite(Number(hv)))return Number(hv)>0?'제한 있음':'키 제한 없음';
 const facts=plain(f.facets)+' '+plain(f.heightLabel)+' '+plain(f.details?.['신장 조건']||'');
 if(/any height|키 제한 없음|신장 제한 없음/i.test(facts))return '키 제한 없음'; return '조건 미확인'
}
function typeLabels(f){return [...new Set([typeOf(f),...array(f.categories).map(code=>typeLabelsByCode[code]).filter(Boolean)])]}
function updatePlaces(){
 const a=catalogState;const list=data.catalog.filter(f=>(!a.type||typeLabels(f).includes(a.type))&&(!a.land||a.land===landOf(f))&&(!a.height||a.height===heightGroup(f))&&contains([titleOf(f),f.name,typeOf(f),landOf(f),f.summary,plain(f.facets)].join(' '),a.q));
 $('#place-results').innerHTML=`<div class="result-head" role="status">${list.length.toLocaleString('ko-KR')}곳</div><div class="place-table">${list.slice(0,a.limit).map(facilityRow).join('')}</div>${!list.length?'<p class="empty">조건에 맞는 시설이 없습니다.</p>':''}${list.length>a.limit?'<button class="soft" id="more-places">다음 시설 더 보기</button>':''}`;
 $('#more-places')?.addEventListener('click',()=>{a.limit+=50;updatePlaces()});
}
function facilityRow(f) {
 const sub=[landOf(f),typeLabels(f).join('·'),f.heightCm>0?f.heightCm+'cm 이상':''].filter(Boolean).join(' · ');
 const photo=facilityMedia(f,data.media)[0];
 if(!photo)return row('place',f.id,titleOf(f),sub);
 return `<div class="catalog-photo-row"><a href="${to('place',f.id)}" tabindex="-1" aria-hidden="true"><img src="media/${h(photo.file)}" loading="lazy" width="88" height="66" alt=""></a><div>${row('place',f.id,titleOf(f),sub)}<small class="photo-credit">${h(photo.author)} · ${anchor(photo.licenseUrl,photo.license)} · ${anchor(photo.source,'사진 원본')}</small></div></div>`;
}
function factsMarkup(f){
 const schedulePresent=Object.keys(f.dateSchedules||{}).length>0;
 const list=facilityFacts(f).filter(([label])=>!(schedulePresent&&['운영시간','날짜별 운영시각'].includes(label))&&!(f.prices?.length&&['공식 메뉴 가격','가격'].includes(label)));return list.length?`<dl class="facts">${list.map(([k,v])=>`<div><dt>${h(k)}</dt><dd>${h(v)}</dd></div>`).join('')}</dl>`:''}
function placeView(f){
 if(!f)return missing();
 const photos=facilityMedia(f,data.media),vids=videosFor(f,data.videos), rel=data.topics.filter(t=>array(t.places).some(v=>[f.name,titleOf(f)].some(s=>s&&contains(v,s))));
 const links=Array.from(new Set([f.urlKo,f.url].filter(Boolean))),menus=array(f.menuUrls);
 return backs('catalog','시설 도감')+`<article class="prose"><div class="overline">${h(typeOf(f))} · ${h(landOf(f))}</div><h1>${h(titleOf(f))}</h1>${titleOf(f)!==f.name?`<p class="english">${h(f.name)}</p>`:''}<div class="action-line">${link('map',f.name,'지도에서 찾기　↗','primary small')}${links[0]?anchor(links[0],'공식 정보·사진 ↗','outline'):''}</div>${f.summary?'<p class="lead">'+h(plain(f.summary))+'</p>':''}${photos.map(mediaFigure).join('')}${officialPlaceInfo(f,data)}${f.id==='attractions-fantasy-gardens'?gachaInline():''}${f.id==='shops-main-street-collectibles'?mainStreetPassportBlock({compact:true}):''}${socialBlock(data,{placeId:f.id,compact:true})}${factsMarkup(f)}${nearInfo(f)}${f.priorityAccessUrl?anchor(f.priorityAccessUrl,'우선 입장 공식 대상·이용 조건 ↗','inline-link'):''}${menus.length?'<h2>공식 메뉴</h2><ul>'+menus.map((m,i)=>'<li>'+anchor(typeof m==='string'?m:m.url,m.title||'메뉴 '+(i+1))+'</li>').join('')+'</ul>':''}${rel.length?'<h2>함께 볼 가이드</h2>'+rel.map(t=>row('topic',t.id,t.title,t.group)).join(''):''}${vids.length?'<h2>관련 현장 영상</h2>'+vids.map(videoBlock).join(''):''}<h2>운영정보 확인</h2><ul class="sources">${links.map((u,i)=>'<li>'+anchor(u,i===0?'시설 공식 페이지':'공식 영문 페이지')+'</li>').join('')}${sourceRows(f.sources).filter(s=>!links.includes(s.url)).map(sourceLink).join('')}<li>${anchor(coreLinks.calendar,'당일 공연·운휴 캘린더')}</li></ul></article>`;
}
function themes(){
 const groups=[...groupBy(data.topics,x=>x.group).keys()];return head('테마 가이드','수집, 생일, 호텔 이용과 출발 전 준비를 한곳에서 확인하세요.')+`<div class="filters"><label class="searchbox">${icon('search')}<input id="guide-search" type="search" value="${h(guideState.q)}" placeholder="패스포트, 생일, 짐 보관…" aria-label="테마 가이드 검색"></label><label class="field narrow">주제<select id="guide-group"><option value="">모든 주제</option>${selectOptions(groups,guideState.group)}</select></label></div><div class="theme-quick">${link('gacha','','판타지 가든 가챠 매직','outline')}${link('stamps','main-street','메인 스트리트 패스포트','outline')}${link('spots','','사진 스팟과 방문객 팁','outline')}</div>${officialDailyInfo(data)}<div id="theme-results"></div>`;
}
function updateThemes(){
 const list=data.topics.filter(t=>(!guideState.group||t.group===guideState.group)&&contains([t.group,t.title,t.summary,...array(t.places)].join(' '),guideState.q));
 $('#theme-results').innerHTML=list.length?[...groupBy(list,t=>t.group)].map(([g,t])=>`<section class="theme-group"><h2>${h(g)}</h2>${t.map(x=>row('topic',x.id,x.title,x.summary)).join('')}</section>`).join(''):'<p class="empty">조건에 맞는 가이드가 없습니다.</p>';
}
function topicView(t){
 if(!t)return missing();const video=videosFor(t,data.videos);const areaPhoto=t.id==='frozen-market'?array(data.media).find(m=>!m.id&&m.name==='World of Frozen'):null;
 return backs('guides','테마 가이드')+`<article class="prose"><div class="overline">${h(t.group)}</div><h1>${h(t.title)}</h1><p class="lead">${h(t.summary)}</p>${areaPhoto?mediaFigure(areaPhoto):''}${t.id==='christmas-merch'?gachaInline():''}${t.status?'<p class="note">'+h(t.status)+'</p>':''}${topicParts.map(([key])=>topicSection(t,key)).join('')}${array(t.places).length?'<h2>관련 장소</h2><div class="place-links">'+array(t.places).map(n=>{const f=findPlace(data.catalog,n);return f?link('place',f.id,titleOf(f),'outline'):link('map',n,n,'outline')}).join('')+'</div>':''}${video.length?'<h2>관련 현장 영상</h2>'+video.map(videoBlock).join(''):''}${sourceRows(t.sources).length?'<h2>출처와 확인일</h2><ul class="sources">'+sourceRows(t.sources).map(sourceLink).join('')+'</ul>':''}</article>`;
}
const routeNames={'day-one':'1일차 파크 이동','day-two':'2일차 파크 이동',arrival:'리조트 도착',west:'서쪽 테마 구역',east:'동쪽 테마 구역',collect:'수집 지점',birthday:'생일·그림·성 앞 사진',rest:'휴식 코스',pti:'호텔 셔틀 환승장·정문'};
function mapFilterLinks() {
 const choices=[['','파크 전체'],...lands.map(l=>[l.slug,l.name])];
 return choices.map(([code,label])=>`<a href="${code?'#map/land-'+code:'#map'}" ${code===mapState.land?'aria-current="true"':''}>${h(label)}</a>`).join('');
}
function mapLayout(id) {
 const land=lands.find(l=>'land-'+l.slug===id);
 const route=Object.hasOwn(routeNames,id)?id:'';
 const preset=({water:'water','stamp-locations':'stamp'})[id];
 const point=land||route||preset?'':id;
 Object.assign(mapState,{land:land?.slug||'',route,layer:preset||(route?'key':'all'),area:'park',q:'',selection:findPlace(data.catalog,point)||null});
 const params=new URLSearchParams();
 if(land)params.set('land',land.slug);
 if(route)params.set('route',route);
 if(point)params.set('q',point);
 if(!route)params.set('layer',mapState.layer);
 const dest='maps/index.html?'+params;
 return head('현장 지도')+`<nav class="map-land-links" aria-label="지도 구역 선택">${mapFilterLinks()}</nav>
 <div class="map-layout"><aside class="map-controls"><label class="field">보행 코스<select id="map-route"><option value="">전체 지도</option>${Object.entries(routeNames).map(([v,n])=>'<option value="'+v+'" '+(mapState.route===v?'selected':'')+'>'+n+'</option>').join('')}</select></label>
 <label class="searchbox">${icon('search')}<input id="map-search" type="search" aria-label="지도에서 시설 찾기" placeholder="시설 찾기"></label><div id="map-list"></div></aside>
 <div class="map-surface"><iframe id="park-map" src="${h(dest)}" title="홍콩 디즈니랜드 리조트 현장 지도"></iframe><div class="map-shortcuts"><a class="inline-link map-expand" href="${h(dest)}" target="_blank" rel="noopener">지도 크게 보기 ↗</a><a href="#map/water">급수대</a><a href="#map/stamp-locations">북스탬프</a></div></div>
 <aside class="map-detail" id="map-info" aria-live="polite"></aside></div>`;
}
function mapDetails(f,raw){
 const out=$('#map-info');if(!out)return;
 if(!f&&!raw){
  const land=lands.find(l=>l.slug===mapState.land);
  if(land){out.innerHTML='<h2>'+h(land.name)+'</h2>'+link('lands',land.slug,'사진과 시설 보기','inline-link')+'　'+link('stamps',land.slug,'이 구역 북스탬프','inline-link');return}
  out.innerHTML='<h2>선택한 장소</h2><p>지도 위의 지점이나 시설 목록에서 한 곳을 선택하세요.</p>'+official();return}
 const nm=f?titleOf(f):raw.ko||raw.name;
 const photo=f&&facilityMedia(f,data.media)[0];
 out.innerHTML=`<span class="tiny-title">${h(f?landOf(f):raw.category||'지도 지점')}</span><h2>${h(nm)}</h2>${photo?mediaFigure(photo):''}${f&&f.name!==nm?'<small>'+h(f.name)+'</small>':''}${f?'<p>'+h(f.summary||typeOf(f))+'</p>'+link('place',f.id,'시설 상세 보기 →','inline-link'):''}${f?.id==='attractions-fantasy-gardens'?link('gacha','','여기서 가챠 매직 이용하기','inline-link'):''}${raw?.note?'<p>'+h(raw.note)+'</p>':''}${!f&&url(raw?.detailUrl)?anchor(raw.detailUrl,'공식 시설 정보 ↗','inline-link'):''}`;
}
function mapList(){
 const land=lands.find(l=>l.slug===mapState.land);
 const list=$('#map-list');
 if(!mapState.q&&!['all','key'].includes(mapState.layer)){list.innerHTML='';return}
 const f=data.catalog.filter(x=>(!land||x.area===land.area)&&contains([x.name,titleOf(x),landOf(x)].join(' '),mapState.q)).slice(0,35);
 $('#map-list').innerHTML=`<div class="map-results">${f.map(x=>`<button type="button" data-map-id="${h(x.id)}">${h(titleOf(x))}</button>`).join('')||'<small>검색 결과 없음</small>'}</div>`;
}
function checklistView(){
 return head('준비·수령 체크리스트','인쇄해서 출발 가방, 현장 수령품, 스탬프를 종이에 체크하세요.')+'<div class="action-line"><a href="pdf/check.pdf" download class="primary small">체크리스트 PDF ↓</a><a href="print.html?kind=check" class="outline">인쇄 화면</a></div>'+data.checklist.map(g=>`<section class="prose"><h2>${h(g.title)}</h2><p class="meta">${h(g.note)}</p><ul class="paper-list">${g.rows.map(x=>`<li><span class="paper-box" aria-hidden="true"></span><span><strong>${h(x.item)}</strong><small>${h(x.note)}</small></span>${x.sourceTopic?link('topic',x.sourceTopic,'안내','inline-link'):''}</li>`).join('')}</ul></section>`).join('');
}
function printMenu(){return head('인쇄·PDF','오프라인으로 볼 파일을 내려받거나, 필요한 인쇄 화면에서 바로 출력하세요.')+`<div class="pdf-menu">${Object.entries(pdfKinds).map(([k,[n,d]],i)=>`<article><div><span class="sheet-icon" aria-hidden="true">${icon('book')}</span><h2>${n}</h2><p>${d}</p></div><div class="action-line"><a class="primary small" href="pdf/${k}.pdf" download>PDF 다운로드</a><a class="outline" href="print.html?kind=${k}">인쇄 화면</a></div></article>`).join('')}</div>`;}
function sources(){
 const byUrl=new Map;for(const t of data.topics)for(const s of sourceRows(t.sources))if(!byUrl.has(s.url))byUrl.set(s.url,s);
 const audit=data.audit||{},counts=audit.counts||[],cs=Array.isArray(data.channels)?data.channels:[];
 return head('출처와 확인 범위',audit.checked?'자료 확인일 '+audit.checked:'')+`<div class="prose wide"><h2>시설 목록 대조</h2><div class="table-wrap"><table><thead><tr><th>공식 목록</th><th>공식</th><th>수록</th><th>확인 메모</th></tr></thead><tbody>${counts.map(y=>`<tr><th>${h(y.category)}</th><td>${h(y.official??'미확인')}</td><td>${h(y.included??'미확인')}</td><td>${h(y.note)}</td></tr>`).join('')}</tbody></table></div>${array(audit.limitations).length?'<h2>확인이 더 필요한 정보</h2>'+items(audit.limitations):''}<section class="source-section"><h2>공식 자료와 방문 기록 (${byUrl.size})</h2><ul class="sources">${[...byUrl.values()].map(s=>sourceLink(s,{textOnly:true})).join('')}</ul></section><section class="source-section"><h2>영상과 타임스탬프 (${data.videos.length})</h2>${data.videos.map(videoBlock).join('')}</section>${cs.length?'<section class="source-section"><h2>커뮤니티 조사 기록 ('+cs.length+')</h2><ul class="sources">'+cs.map(c=>'<li><strong>'+h(c.channel||c.platform||c.name||c.title)+'</strong> '+h(c.status||'')+'<small>'+h(c.note||c.result||c.findings||'')+'</small>'+anchor(c.url,c.title||'자료 확인')+'</li>').join('')+'</ul></section>':''}<h2>사진과 지도</h2><p>표지 사진은 NNNH가 2024년 8월 25일 촬영한 홍콩 디즈니랜드 성입니다. WebP로 축소하고 기기 폭에 맞게 잘라 표시했습니다. 이 사진에 CC BY-SA 4.0이 적용됩니다.</p><div class="action-line">${anchor(coreLinks.sourcePhoto,'원본 사진 ↗','inline-link')}${anchor(coreLinks.licensePhoto,'CC BY-SA 4.0 ↗','inline-link')}</div>${array(data.media).length?'<section class="source-section"><h2>구역·시설 사진 '+data.media.length+'장과 이용 조건</h2><ul class="sources">'+data.media.map(m=>'<li>'+anchor(m.source,m.name)+' · '+h(m.author)+' · '+anchor(m.licenseUrl,m.license)+'<small>'+h([m.shot&&'촬영 '+m.shot,m.note].filter(Boolean).join(' · '))+'</small></li>').join('')+'</ul></section>':''}<p>지도에 표시된 데이터 출처와 저작자 표기는 각 지도 하단에서 확인할 수 있습니다.</p><a href="maps/index.html" class="inline-link">지도 열기 ↗</a></div>`;
}
function directory(){return head('전체 메뉴')+`<div class="menu-directory">${[...navs,['print','인쇄·PDF','down'],['sources','출처','link'],['gacha','판타지 가든 가챠','bag'],['spots','사진 스팟과 방문객 팁','map'],['scenes','영상 장면','book']].map(([v,n,i])=>row(v,'',n,'',i)).join('')}${row('alternatives','','상황별 대안','','sun')}${row('topic','calendar-winter','공연 시간표·운휴','','book')}${row('checklist','','준비·수령 체크리스트','','bag')}</div>`;}
function missing(){return head('해당 항목을 찾을 수 없습니다.')+link('today','','여행 일정으로','primary small')}
function render(){
 const [v,id]=current();nav(v);const prior=currentMain;currentMain=v;
 switch(v){
 case 'today':main.innerHTML=home();break;
 case 'itinerary':
 case 'schedule':main.innerHTML=scheduleView(data,id)+
  '<nav class="theme-quick" aria-label="다른 코스"><a class="outline" href="#alternatives">비·긴 대기 등 상황별 대안</a><a class="outline" href="#route/collect">스탬프 집중 코스</a><a class="outline" href="#route/rides">기구 집중 코스</a></nav>';break;
 case 'route':{
  const route=data.routes.find(r=>r.id===id);
  main.innerHTML=route?backs('schedule','날짜별 일정')+head(route.title)+routePanel(route):missing();
  break;
 }
 case 'gacha':main.innerHTML=gachaView(data);break;
 case 'scenes':main.innerHTML=head('영상 장면으로 미리 보기','장면 아래의 시각을 누르면 원본 영상이 해당 지점에서 열립니다.')+data.videos.map(video=>videoBlock(video)).join('');break;
 case 'spots':main.innerHTML=spotsView(data,id);break;
 case 'hotel':main.innerHTML=hotelView(data);break;
 case 'lands':main.innerHTML=landsView(data,id);
 if(id)main.querySelector('.land-directory')?.insertAdjacentHTML('beforebegin',socialBlock(data,{land:id,compact:true}));
 break;
 case 'stamps':main.innerHTML=stampsView(data,id);break;
 case 'catalog':main.innerHTML=places();updatePlaces();for(const [el,k,event] of [['#place-search','q','input'],['#type','type','change'],['#land','land','change'],['#height','height','change']])$(el).addEventListener(event,e=>{catalogState[k]=e.target.value;catalogState.limit=50;updatePlaces()});break;
 case 'place':main.innerHTML=placeView(data.catalog.find(x=>String(x.id)===id));break;
 case 'guides':main.innerHTML=themes();updateThemes();$('#guide-search').addEventListener('input',e=>{guideState.q=e.target.value;updateThemes()});$('#guide-group').addEventListener('change',e=>{guideState.group=e.target.value;updateThemes()});break;
 case 'topic':main.innerHTML=topicView(data.topics.find(x=>String(x.id)===id));
 if(['passport-pixar','passport-loop'].includes(id))main.querySelector('.lead')?.insertAdjacentHTML('afterend','<a class="primary small" href="#stamps">구역별 북스탬프 16곳 보기</a>');
 $('.copy-email')?.addEventListener('click',async e=>{const btn=e.currentTarget,body=$('.message-body');try{await navigator.clipboard.writeText(body.innerText);btn.textContent='복사했습니다'}catch{const range=document.createRange();range.selectNodeContents(body);const selection=getSelection();selection.removeAllRanges();selection.addRange(range);btn.textContent='선택한 문장을 복사하세요'}});break;
 case 'map':main.innerHTML=mapLayout(id);mapList();mapDetails(mapState.selection,null);
 $('#map-route').addEventListener('change',e=>{const next=to('map',e.target.value);if(next===location.hash)render();else location.hash=next});
 $('#map-search').addEventListener('input',e=>{mapState.q=e.target.value;mapList()});
 $('#map-list').addEventListener('click',e=>{const b=e.target.closest('button[data-map-id]');if(!b)return;const f=data.catalog.find(x=>String(x.id)===b.dataset.mapId);if(!f)return;mapState.selection=f;mapDetails(f);const dest='maps/index.html?'+new URLSearchParams({...mapState.land&&{land:mapState.land},q:f.name});$('#park-map').src=dest;$('.map-expand').href=dest;});break;
 case 'alternatives':main.innerHTML=alternatives();break;
 case 'sources':main.innerHTML=sources();break;
 case 'more':main.innerHTML=directory();break;
 case 'print':main.innerHTML=printMenu();break;
 case 'checklist':main.innerHTML=checklistView();break;
 default:main.innerHTML=missing();
 }
 document.title=(main.querySelector('h1')?.textContent||'여행수첩')+' · 홍콩 가족 여행수첩';
 if(oldHash!==location.hash){const sameMap=prior==='map'&&v==='map';if(!sameMap){window.scrollTo(0,0);if(oldHash) main.focus({preventScroll:true})}}
 oldHash=location.hash;
}
window.addEventListener('message', e=>{
 const frame=$('#park-map');
 if(!frame||e.origin!==location.origin||e.source!==frame.contentWindow)return;
 const value=e.data;
 if(value?.type==='hkdl:mapFilter'){
  Object.assign(mapState,{land:value.land,layer:value.layer,route:value.route,area:value.area,selection:null});
  $('.map-land-links').innerHTML=mapFilterLinks();
  $('#map-route').value=mapState.route;
  const params=new URLSearchParams({area:value.area,layer:value.layer});
  if(value.land)params.set('land',value.land);
  if(value.route)params.set('route',value.route);
  $('.map-expand').href='maps/index.html?'+params;
  mapList();mapDetails(null,null);
 }else if(value?.type==='hkdl:place'){
  const payload=value.place||value;
  const f=payload.category==='stamp'?null:findPlace(data.catalog,payload.catalogId)||findPlace(data.catalog,payload.id)||findPlace(data.catalog,payload.name);
  mapState.selection=f;
  mapDetails(f,payload);
  const dest=new URL($('.map-expand').href);
  dest.searchParams.set('q',payload.mapId||payload.id);
  $('.map-expand').href=dest.href;
 }
});
$('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});
try{data=await loadData();typeLabelsByCode=Object.fromEntries(data.catalog.map(f=>[f.category||f.type,typeOf(f)]));render();window.addEventListener('hashchange',render);
 if(window.isSecureContext&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
}catch(e){main.innerHTML=head('여행수첩을 열 수 없습니다.',e.message)+'<p><a href="pdf/pocket.pdf">휴대용 PDF 열기</a></p>';}
