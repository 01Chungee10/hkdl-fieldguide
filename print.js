import {pdfKinds,coreLinks,h,anchor,url,plain,array,items,titleOf,typeOf,landOf,topicParts,topicSection,sourceRows,facilityFacts,nearInfo,facilityMedia,mediaFigure,videoBlock,mapSheets,loadData,sceneUrl,timestamp} from './common.js';
import {lands} from './lands.js';
import {stampLands,stampNotes,mainStreetPassport} from './stamps.js';
import {hotelSections,hotelEssentials,hotelSources} from './hotel.js';
import {gachaEssentials,gachaSources} from './gacha.js';
import {scheduleDays,timedPerformances} from './schedule.js';
import {fieldSpots} from './social.js';
const book=document.querySelector('#book');
const requested=new URL(location.href).searchParams.get('kind');
const kind=Object.hasOwn(pdfKinds,requested)?requested:'full';
const [bookName]=pdfKinds[kind];
const priv=window.HK_PRIVATE||null;
document.title=(priv?'가족용 ':'')+bookName+' · 홍콩 디즈니랜드';
document.documentElement.dataset.kind=kind;
if(kind==='maps'){const st=document.createElement('style');st.textContent='@page {size:A4 landscape}';document.head.append(st)}
function bsection(id,title,content,attrs=''){return {id,title,content,attrs}}
const sectionHtml=s=>`<section class="chapter ${s.attrs||''}" id="${h(s.id)}"><h2>${h(s.title)}</h2>${s.content}</section>`;
const subsection=(n,content)=>`<div class="subsection"><h3>${h(n)}</h3>${content}</div>`;
function fields(f){const list=facilityFacts(f);return list.length?`<dl class="p-facts">${list.map(([k,v])=>`<div><dt>${h(k)}</dt><dd>${h(v)}</dd></div>`).join('')}</dl>`:''}
function checkList(lines){
 return `<ul class="check-list">${array(lines).map(plain).filter(Boolean).map(line=>`<li><i aria-hidden="true"></i><span>${h(line)}</span></li>`).join('')}</ul>`;
}
function ordered(list,labels){return array(list).map(x=>labels.includes(x.id)?x:null).filter(Boolean)}
function routeSummary(r,brief=false){
 const stops=array(r.stops);
 const line=s=>`<div class="p-stop"><strong>${s.code?'<span style="color:'+r.color+';font-size:11pt">'+s.code+'</span><br>':''}${h(s.time||'이동')}</strong><div><b>${h(s.title||s.place)}</b>${s.note?`<p>${h(s.note)}</p>`:''}</div></div>`;
 const context=[r.conditions&&h(plain(r.conditions)),r.calendarUrl&&anchor(r.calendarUrl,'이날 공식 운영 캘린더')].filter(Boolean).join(' · ');
 return `<article class="p-route"><h3 style="color:${r.color||"inherit"}">${r.symbol||""} ${h(r.title)}</h3><p>${h(r.summary)}</p>${context?`<p class="small">${context}</p>`:''}${stops.map(line).join('')}${brief&&r.extra?'<div class="quickday" style="border-color:'+r.color+'"><b style="color:'+r.color+'">'+(r.id==='arrival'?'귀국편 수속 · 홍콩 현지 시각':'공연 회차와 현장 메모 · 당일 앱 확인')+'</b>'+r.extra.map(v=>'<p>'+h(v)+'</p>').join('')+'</div>':''}${!brief&&array(r.alternatives).length?'<h4>현장 대안</h4>'+items(r.alternatives):''}</article>`
}
function personal(){
 if(!priv)return null;
 return bsection('private','가족 일정',`<h3>${h(priv.title||'가족 여행 일정')}</h3>${items(priv.lines)}${array(priv.days).map(x=>subsection(x.title,items(x.lines))).join('')}`);
}
function qrLine(d,link,label,show=false){
 const q=d.qr?.[link]||d.qr?.[url(link)];
 const src=typeof q==='string'?q:q?.path;
 return `<div class="qrline">${src&&/^(?:\.\/)?(?:assets\/qr|qr)\/[A-Za-z0-9_.-]+\.(?:svg|png)$/.test(src)?`<img src="${h(src)}" alt="${h(label)} QR">`:''}<span>${anchor(link,label)}${show?'<small>'+h(link)+'</small>':''}</span></div>`;
}
function core(d){return `<div class="qr-grid">${qrLine(d,coreLinks.app,'공식 앱 · 대기시간')}${qrLine(d,coreLinks.calendar,'공식 운영 캘린더')}${qrLine(d,coreLinks.map,'공식 파크 지도')}</div>`}
function maps(d){return mapSheets.map(([key,title])=>bsection('map-'+key,title,`<img class="map-sheet" src="maps/${['routes','resort','airport-route'].includes(key)?'day-':''}${key}.svg"  alt="${h(title)}"><p class="small">운휴·공사·행사 통제는 현장 안내를 따르세요. 지도에 표시된 지점의 정확도와 출처는 범례에서 확인하세요.</p>`,'sheet'))}
function checklistGroups(d){
 return array(d.checklist).map(g=>g.id==='stamps'?landPassport():bsection('check-'+g.id,g.title,`<p class="small">${h(g.note)}</p><div class="paper-checks">${g.rows.map(x=>`<div class="checkrow"><i></i><div><b>${h(x.item)}</b><p>${h(x.note)}</p></div></div>`).join('')}</div>`, 'check-part'));
}
function landPassport(){
 const areas=new Map(lands.map(land=>[land.slug,land]));
 const rows=stampLands.map(group=>{
   const land=areas.get(group.slug);
   const stops=group.stops.map(stop=>`<li><i aria-hidden="true"></i><span>${h(stop.name)} <small>· ${h(stop.kind)}</small>${kind==='maps'?'':`<small class="stamp-en" lang="en">${h(stop.en)}</small>`}</span></li>`).join('');
   const sights=land.stops.slice(0,2).map(stop=>stop.label).join(' · ');
   return `<tr><th scope="row">${h(land.name)}<small lang="en">${h(land.area)}</small></th><td>${h(sights)}</td><td><ul>${stops}</ul></td></tr>`;
 }).join('');
 const table=`<table class="passport-table"><thead><tr><th scope="col">파크 구역</th><th scope="col">대표 시설·체험</th><th scope="col">북스탬프 16곳</th></tr></thead><tbody>${rows}</tbody></table>`;
 const notes=`<div class="passport-desk"><p><b>구입할 때</b>　${h(stampNotes.purchase)}</p><p><b>카트가 닫혔을 때</b>　${h(stampNotes.rain)}</p><p><b>다 모았을 때</b>　${h(stampNotes.reward)}</p></div>`;
 return bsection('check-stamps','8개 구역과 매직 패스포트 북스탬프',table+notes+`<p class="small">${anchor('https://www.hongkongdisneyland.com/ko/guest-services/magic-passport/','홍콩 디즈니랜드 공식 매직 패스포트 지도')}</p>`,'passport-page');
}
function hotelChapter(data,brief=false){
 const rows=entries=>`<dl class="hotel-notes">${entries.map(({label,text})=>`<div><dt>${h(label)}</dt><dd>${h(text)}</dd></div>`).join('')}</dl>`;
 const hotelPhotos=['hollywood.webp','inkplate.webp'].map(file=>data.media.find(photo=>photo.file===file)).filter(Boolean);
 const photos=brief?`<div class="hotel-print-photos">${hotelPhotos.map(mediaFigure).join('')}</div>`:'';
 const content=brief?rows(hotelEssentials):hotelSections.map(({title,rows:entries})=>subsection(title,rows(entries))).join('');
 const selected=brief?hotelSources.filter(item=>['hotel','desk','water','bus'].includes(item.id)):hotelSources;
 const sources=`<p class="small hotel-refs">확인 자료　${selected.map(({url,label})=>anchor(url,label)).join(' · ')}</p>`;
 return bsection('hollywood-hotel','디즈니 할리우드 호텔 생활 가이드',photos+content+sources,brief?'pocket-page':'');
}
function collectingExperiences(){
 const passport=mainStreetPassport;
 const route=passport.steps.map(({title,note})=>`<li><strong>${h(title)}</strong><p>${h(note)}</p></li>`).join('');
 const passportRefs=passport.sources.map(source=>anchor(source.url,source.title)).join(' · ');
 const gachaRefs=gachaSources.map(source=>anchor(source.url,source.label)).join(' · ');
 const gachaRows=gachaEssentials.map(({label,text})=>`<div><dt>${h(label)}</dt><dd>${h(text)}</dd></div>`).join('');
 return bsection('collect-experiences','메인 스트리트 도장과 판타지 가든 가챠',
   subsection(passport.title,`<p>${h(passport.price)} ${h(passport.payment)}</p><ol class="passport-trail">${route}</ol><p class="small" lang="en">${h(passport.question)}</p><p class="small">확인 자료　${passportRefs}</p>`)+
   subsection('판타지 가든의 디즈니 가챠 매직',`<dl class="hotel-notes">${gachaRows}</dl><p class="small">확인 자료　${gachaRefs}</p>`),'collect-experiences');
}
function performanceTimetable(data,days,calendar){
 if(!calendar)return '';
 const performances=days.map(day=>({date:day.date,events:timedPerformances(data,day.date)})).filter(day=>day.events?.length);
 if(!performances.length)return topicSection(calendar,'facts','h4');
 const times=new Map();
 for(const day of performances){
   for(const event of day.events){
     if(!times.has(event.time))times.set(event.time,new Map());
     const slot=times.get(event.time),name=event.title+(event.until?' ('+event.until+'까지 운영)':'');
     if(!slot.has(name))slot.set(name,[]);
     slot.get(name).push(day.date);
   }
 }
 const rows=[...times].sort(([a],[b])=>a.localeCompare(b)).map(([time,slot])=>{
   const shows=[...slot].map(([name,dates])=>h(name)+(dates.length<performances.length?' <small>('+h(dates.map(date=>date.slice(-2)+'일').join('·'))+')</small>':''));
   return `<tr><th scope="row">${h(time)}</th><td>${shows.join(' / ')}</td></tr>`;
 }).join('');
 const notes=array(calendar.facts).filter(f=>!f.includes(' · ')&&!f.includes('Playhouse'));
 return `<table class="cost-table show-clock"><thead><tr><th scope="col">현지 시각</th><th scope="col">공연·퍼레이드</th></tr></thead><tbody>${rows}</tbody></table>`+items(notes);
}
function visitorStops(data){
 const keys=['town-square','pavilion','arendelle-bridge','winter-market','fantasy-gacha'];
 const stories=fieldSpots.filter(spot=>keys.includes(spot.key)).map(spot=>{
   const image=data.media.find(photo=>photo.file===spot.photo);
   const figure=image?`<figure class="spot-thumb"><img src="media/${h(image.file)}" alt="${h(image.alt)}"><figcaption>장소 참고 사진 · ${anchor(image.source,image.author)} · ${anchor(image.licenseUrl,image.license)}</figcaption></figure>`:'';
   return `<article class="p-spot">${figure}<h3>${h(spot.title)}</h3><p class="small">${h(spot.when)}</p><p>${h(spot.seen)}</p><p>${h(spot.action)}</p><p class="small">${spot.posts.map(([title,url])=>anchor(url,title)).join(' · ')}</p></article>`;
 });
 return bsection('field-spots','현장 사진에 나온 장소와 방문 팁',stories.join(''));
}
function audit(d){
 const x=d.audit||{};
 return `<table class="audit"><thead><tr><th>공식 목록</th><th>공식</th><th>수록</th><th>대조 결과</th></tr></thead><tbody>${array(x.counts).map(c=>`<tr><th>${h(c.category)}</th><td>${h(c.official??'미확인')}</td><td>${h(c.included??'미확인')}</td><td>${h(c.note)}</td></tr>`).join('')}</tbody></table>${items(x.limitations)}`;
}
const isAlt=r=>r.kind==='alternative'||r.group==='alternative'||r.kind==='scenario'||String(r.id).startsWith('alt-');
const scheduleKey='<p class="small">● 18일　◆ 19일　■ 20일　▲ 21일　｜ 숫자는 날짜별 방문 순서 · 홍콩 현지 시각, 귀국 후 한국 시각</p>';
function allSections(d){
 const days=scheduleDays(d),dayIds=new Set(days.map(route=>route.id));
 const otherRoutes=d.routes.filter(route=>!isAlt(route)&&!dayIds.has(route.id));
 const roster=[...days,...otherRoutes],alternatives=d.routes.filter(isAlt);
 const lookup=new Map();
 const ref=(u,title)=>{if(!url(u))return '';if(!lookup.has(u))lookup.set(u,{title:title||new URL(u).hostname,i:lookup.size+1});return `<a class="ref" href="${h(url(u))}">[${lookup.get(u).i}]</a>`};
 const topicHtml=t=>`<article class="p-topic"><h3>${h(t.title)}</h3><p>${h(t.summary)}</p><p class="small">${h([t.status,array(t.places).join(' · ')].filter(Boolean).join('　|　'))}</p>${topicParts.map(([k])=>t.id==='calendar-winter'&&k==='facts'?performanceTimetable(d,days,t):topicSection(t,k,'h4')).join('')}<p class="refline">근거 ${sourceRows(t.sources).map(s=>ref(s.url,s.title)+' '+h([s.note,s.date&&'게시 '+s.date,s.visit&&'체험 '+s.visit,s.checked&&'확인 '+s.checked].filter(Boolean).join(' · '))).join('<br>')}</p></article>`;
 const facility=f=>`<article class="p-facility"><h3>${h(titleOf(f))}${f.name!==titleOf(f)?'<small>'+h(f.name)+'</small>':''}</h3><p class="small">${h(landOf(f))} · ${h(typeOf(f))}　${ref(f.urlKo||f.url,'시설 공식 페이지 · '+titleOf(f))}</p>${f.summary?'<p>'+h(plain(f.summary))+'</p>':''}${facilityMedia(f,d.media).slice(0,1).map(mediaFigure).join('')}${fields(f)}${nearInfo(f,true)}${array(f.menuUrls).length?'<p class="refline">공식 메뉴 '+array(f.menuUrls).map(m=>ref(typeof m==='string'?m:m.url,'메뉴 · '+titleOf(f))).join(' ')+'</p>':''}</article>`;
 const group=(rows,key,fn,prefix)=>[...new Set(rows.map(key))].map((g,i)=>bsection(prefix+i,g,rows.filter(x=>key(x)===g).map(fn).join('')));
 const booked=personal();
 if(kind==='pocket'){
 const byId=new Map(d.topics.map(t=>[t.id,t]));
 const compact=(id,key,index=0)=>{const t=byId.get(id);return t?`<div class="p-compact"><b>${h(t.title)}</b>　${h(array(t.places).slice(0,2).join(' · '))}<p>${h(t.summary)} ${h(array(t[key])[index]||'')}</p></div>`:''};
 const calendar=byId.get('calendar-winter');
 const shows=calendar?'<h3>'+h(calendar.title)+'</h3><p>'+h(calendar.summary)+'</p>'+performanceTimetable(d,days,calendar):'';
 const shortDecision=alternatives.map(r=>`<div class="p-compact"><b>${h(r.title)}</b><p>${h(r.stops?.[0]?.note||r.summary)}</p></div>`).join('');
 return [
  booked,
  bsection('field','날짜별 동선',scheduleKey+days.map(r=>routeSummary(r,true)).join('')),
  bsection('events','공연 시간과 필수 수령처',shows+compact('collectors-fair','facts')+compact('birthday-button','steps',0)+compact('passport-pixar','steps',3)+core(d),'pocket-page'),
  bsection('decisions','상황별 대안과 공항 복귀',shortDecision+compact('hotel-bags','steps')+compact('resort-shuttles','facts')+compact('airport-back','facts'),'pocket-page'),
  bsection('gifts','입장 후 배지와 수집 미션',[
 ['타운 스퀘어 시티홀 · 생일과 첫 방문','생일이 전날이거나 이달 초였다면 실제 날짜를 말한다. “We’re celebrating two birthdays this month. Could we get birthday buttons?” 처음이라면 “Do you have My 1st Visit buttons today?” 생일월 허용 범위와 증빙 기준은 미확인이다. 여권은 요청에 대비해 챙긴다. 배지를 옷 앞에 달면 축하 인사를 받을 수도 있다.'],
 ['핀 교환 · 캐스트 한 명당 최대 2개','기념 버튼과 교환 핀은 다르다. 공식 Pin Trading 로고가 있는 온전한 정품을 준비한다. “Could I see your trading pins?” 직원 랜야드에 없는 디자인으로 하나씩 교환한다. 마개를 끼워 건네고 히든 핀은 직접 찾아본다.'],
 ['매직 패스포트 · 지도에서 16곳 확인','Main Street Collectibles에서 픽사판 재고·가격·교환 마감부터 묻는다. 출시가 HK$149, 두 권 HK$298. 완성 보상은 픽사 미스터리 메달이다. 후기의 HK$80 원더러스 북과 스티커는 현행 조건으로 확인되지 않았다. 닫힌 카트의 도장은 가까운 매장에 문의한다.'],
 ['퀴즈와 스티커 · 지나갈 때 한 번만','시티홀 출구 → 메인 스트리트 중간 → 놀이기구 출구 → 야간쇼 뒤 출구가 후기 속 후보지다. 직원이 바쁘지 않을 때 물어본다. 퀴즈 진행과 선물은 보장되지 않는다.']
 ].map(([k,v])=>`<h3>${k}</h3><p>${v}</p>`).join(''),'pocket-page'),
  bsection('new-tips','캐릭터와 겨울왕국 체험',topicSection(byId.get('character-meeting-tips'),'steps','h3')+compact('frozen-market','steps',3)+'<p>아렌델 숲에서 스스로 움직이고 눈을 깜박이며 인사하는 올라프 로봇을 만났다는 후기다. 13:30 등장과 통역 지원은 보장되지 않는다. 아렌델에서 당일 회차를 확인하고 13:45 극장 공연과 겹치면 하나만 고른다.</p><h3>겨울왕국 미니 피규어 골라 담기</h3><p>후기 기준 한 통 HK$259, 두 통 HK$518. 스노글로브 가챠와 별개다.</p>'+topicSection(byId.get('frozen-mini-figurines'),'steps','h4'),'pocket-page'),
  bsection('views','공연 관람과 귀국일 쇼핑','<h3>16:45 퍼레이드 · 후기 후보</h3><p>'+h(byId.get('show-castle').steps[3])+'</p><h3>21:00 모멘터스 · 관람 위치 선택</h3><p>'+h(byId.get('tree-night').steps[3])+' 아이 눈높이에서 가로등과 앞사람에 가리지 않는지 확인한다. 공연 시각은 당일 앱에서 다시 본다.</p><h3>퉁청 시티게이트 · Hong Kong Disneyland Treasures</h3>'+topicSection(byId.get('citygate-disney-outlet'),'steps','h4')+'<h3>예약 할인 후기</h3><p>Trip.com 검색 코드 HK0627은 @tripwithchen 영상에 소개된 제휴 정보다. 유효기간과 적용 여부는 미확인이다.</p>','pocket-page'),
  bsection('quiz','아이와 디즈니 퀴즈',compact('disney-quiz','steps',1)+'<ol>'+[...byId.get('disney-quiz').facts.slice(0,2),'젤라토니의 출신지는? 이탈리아 베네치아라는 후기 답은 미확인. 대신 특기는 그림 그리기(painting).',...byId.get('disney-quiz').facts.slice(3,5),...byId.get('disney-quiz').facts.slice(6,10),'홍콩 야간쇼 이름은? 현재 Momentous. 후기 속 Disney in the Stars는 과거 공연명이다.',byId.get('disney-quiz').facts[11],'셸리메이가 가장 좋아하는 인형은? 후기 답은 곰 인형(미확인). 셸리메이를 만든 캐릭터는 미니(Minnie Mouse).','도널드 덕 모자의 무늬는? 후기 답은 파란색 물방울무늬(미확인).'].map(q=>'<li>'+h(q)+'</li>').join('')+'</ol>','pocket-page'),
  landPassport(),collectingExperiences(),hotelChapter(d,true),...maps(d)
 ].filter(s=>s&&s.content);

 }
 if(kind==='maps')return [...maps(d),landPassport(),bsection('walk','코스별 방문 순서',roster.map(r=>`<div class="p-compact"><h3 style="color:${r.color||"inherit"}">${r.symbol||""} ${h(r.title)}</h3><p>${h(array(r.stops).map(s=>s.title||s.place).join(' → '))}</p></div>`).join('')+core(d),'pocket-page')];
 if(kind==='check')return [booked,...checklistGroups(d),collectingExperiences()].filter(Boolean);
 const sections=[booked,bsection('itineraries','여행 동선',scheduleKey+roster.map(r=>routeSummary(r)).join('')+core(d)),hotelChapter(d),collectingExperiences(),visitorStops(d),alternatives.length?bsection('alternatives','상황별 대안',alternatives.map(r=>routeSummary(r)).join('')):null,...maps(d),...group(d.topics,x=>x.group||'테마 가이드',topicHtml,'topic-'),...group(d.catalog,typeOf,facility,'facilities-'),...checklistGroups(d),bsection('video','현장 영상과 장면',d.videos.map(v=>`<article class="p-video">${videoBlock(v,{print:true})}<div class="qr-grid">${v.scenes?.length?v.scenes.map(s=>qrLine(d,sceneUrl(v,s),timestamp(s.seconds))).join(''):qrLine(d,v.url,'영상 열기')}</div></article>`).join('')),bsection('audit','수록 현황과 미확인 정보',audit(d)),bsection('sources','자료 출처',`<ol class="source-index">${[...lookup.entries()].map(([addr,x])=>`<li>${anchor(addr,x.title)}<small>${h(addr)}</small></li>`).join('')}</ol>`)].filter(Boolean);return sections;
}
try{
 const d=await loadData(),ss=allSections(d);
 const toc=ss.length>4&&kind==='full'?`<nav class="toc"><h2>차례</h2><ol>${ss.map(s=>`<li><a href="#${h(s.id)}">${h(s.title)} <span class="toc-page"></span></a></li>`).join('')}</ol></nav>`:'';
 const shortContents=kind==='maps'?'<p class="small">'+ss.map((section,i)=>String(i+1)+' '+h(section.title)).join('　')+'</p>':'';
 book.innerHTML=`<header class="book-head"><p class="book-label">HONG KONG DISNEYLAND</p><h1>${h(bookName)}</h1><p>${priv?'가족용 여행수첩':'홍콩 디즈니랜드 가족 여행수첩'} · 홍콩 현지 시각(HKT) · 기본 자료 ${h(d.audit.checked||'미확인')} · 현장 팁 2026-12-16</p>${shortContents}</header>${toc}${ss.map(sectionHtml).join('')}`;
 for(const img of document.images) img.loading='eager';
 await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
 for (const img of document.querySelectorAll('.facility-photo img')) {
   const canvas=document.createElement('canvas');
   const ratio=Math.min(1,850/img.naturalWidth,850/img.naturalHeight);
   canvas.width=Math.max(1,Math.round(img.naturalWidth*ratio));canvas.height=Math.max(1,Math.round(img.naturalHeight*ratio));
   canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
   img.src=canvas.toDataURL('image/jpeg',0.78);await img.decode();
 }
 if(kind==='full'&&!priv){
   try {const res=await fetch('data/toc-pages.json');if(res.ok){const pages=await res.json();for(const a of document.querySelectorAll('.toc a')){const n=pages[a.hash.slice(1)];if(n)a.querySelector('.toc-page').textContent=n+'쪽';}}}catch{}
 }
 await document.fonts.ready;
 window.HK_PRINT_READY=true;document.body.dataset.ready='true';
}catch(e){book.innerHTML='<h1>인쇄본을 열 수 없습니다</h1><p>'+h(e.message)+'</p>';document.body.dataset.error='true';}
