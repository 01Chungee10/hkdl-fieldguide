import {pdfKinds,coreLinks,h,anchor,url,plain,array,items,titleOf,typeOf,landOf,topicParts,topicSection,sourceRows,facilityFacts,nearInfo,facilityMedia,mediaFigure,videoBlock,mapSheets,loadData,sceneUrl,timestamp} from './common.js';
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
 const line=s=>`<div class="p-stop"><strong>${h(s.time||'이동')}</strong><div><b>${h(s.title||s.place)}</b>${!brief&&s.note?`<p>${h(s.note)}</p>`:''}</div></div>`;
 return `<article class="p-route"><h3>${h(r.title)}</h3><p>${h(r.summary)}</p>${stops.map(line).join('')}${!brief&&array(r.alternatives).length?'<h4>현장 대안</h4>'+items(r.alternatives):''}</article>`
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
function maps(d){return mapSheets.map(([key,title])=>bsection('map-'+key,title,`<img class="map-sheet" src="maps/${key}.svg" alt="${h(title)}"><p class="small">운휴·공사·행사 통제는 현장 안내를 따르세요. 지도에 표시된 지점의 정확도와 출처는 범례에서 확인하세요.</p>`,'sheet'))}
function checklistGroups(d){
 return array(d.checklist).map(g=>bsection('check-'+g.id,g.title,`<p class="small">${h(g.note)}</p><div class="paper-checks">${g.rows.map(x=>`<div class="checkrow"><i></i><div><b>${h(x.item)}</b><p>${h(x.note)}</p></div></div>`).join('')}</div>`, 'check-part'));
}
function audit(d){
 const x=d.audit||{};
 return `<table class="audit"><thead><tr><th>공식 목록</th><th>공식</th><th>수록</th><th>대조 결과</th></tr></thead><tbody>${array(x.counts).map(c=>`<tr><th>${h(c.category)}</th><td>${h(c.official??'미확인')}</td><td>${h(c.included??'미확인')}</td><td>${h(c.note)}</td></tr>`).join('')}</tbody></table>${items(x.limitations)}`;
}
const isAlt=r=>r.kind==='alternative'||r.group==='alternative'||r.kind==='scenario'||String(r.id).startsWith('alt-');
function allSections(d){
 const roster=d.routes.filter(x=>!isAlt(x)),alternatives=d.routes.filter(isAlt);
 const lookup=new Map();
 const ref=(u,title)=>{if(!url(u))return '';if(!lookup.has(u))lookup.set(u,{title:title||new URL(u).hostname,i:lookup.size+1});return `<a class="ref" href="${h(url(u))}">[${lookup.get(u).i}]</a>`};
 const topicHtml=t=>`<article class="p-topic"><h3>${h(t.title)}</h3><p>${h(t.summary)}</p><p class="small">${h([t.status,array(t.places).join(' · ')].filter(Boolean).join('　|　'))}</p>${topicParts.map(([k])=>topicSection(t,k,'h4')).join('')}<p class="refline">근거 ${sourceRows(t.sources).map(s=>ref(s.url,s.title)+' '+h([s.note,s.date&&'게시 '+s.date,s.visit&&'체험 '+s.visit,s.checked&&'확인 '+s.checked].filter(Boolean).join(' · '))).join('<br>')}</p></article>`;
 const facility=f=>`<article class="p-facility"><h3>${h(titleOf(f))}${f.name!==titleOf(f)?'<small>'+h(f.name)+'</small>':''}</h3><p class="small">${h(landOf(f))} · ${h(typeOf(f))}　${ref(f.urlKo||f.url,'시설 공식 페이지 · '+titleOf(f))}</p>${f.summary?'<p>'+h(plain(f.summary))+'</p>':''}${facilityMedia(f,d.media).slice(0,1).map(mediaFigure).join('')}${fields(f)}${nearInfo(f,true)}${array(f.menuUrls).length?'<p class="refline">공식 메뉴 '+array(f.menuUrls).map(m=>ref(typeof m==='string'?m:m.url,'메뉴 · '+titleOf(f))).join(' ')+'</p>':''}</article>`;
 const group=(rows,key,fn,prefix)=>[...new Set(rows.map(key))].map((g,i)=>bsection(prefix+i,g,rows.filter(x=>key(x)===g).map(fn).join('')));
 const booked=personal();
 if(kind==='pocket'){
 const curated=roster.filter(r=>r.kind==='day'||r.group==='day'||/^day[-_]?\d/i.test(r.id));const days=curated.length?curated:roster.slice(0,3);
 const byId=new Map(d.topics.map(t=>[t.id,t]));
 const compact=(id,key,index=0)=>{const t=byId.get(id);return t?`<div class="p-compact"><b>${h(t.title)}</b>　${h(array(t.places).slice(0,2).join(' · '))}<p>${h(t.summary)} ${h(array(t[key])[index]||'')}</p></div>`:''};
 const calendar=byId.get('calendar-winter');
 const shows=calendar?'<p>'+h(calendar.summary)+'</p>'+topicSection(calendar,'facts','h4'):'';
 const shortDecision=alternatives.map(r=>`<div class="p-compact"><b>${h(r.title)}</b><p>${h(r.stops?.[0]?.note||r.summary)}</p></div>`).join('');
 return [
  booked,
  bsection('field','날짜별 동선',days.map(r=>routeSummary(r,true)).join('')),
  bsection('events','공연 시간과 필수 수령처',shows+compact('collectors-fair','facts')+compact('birthday-button','steps',0)+compact('passport-pixar','steps',3)+core(d),'pocket-page'),
  bsection('decisions','상황별 대안과 공항 복귀',shortDecision+compact('hotel-bags','steps')+compact('resort-shuttles','facts')+compact('airport-back','facts'),'pocket-page')
 ].filter(s=>s&&s.content);

 }
 if(kind==='maps')return [...maps(d),bsection('walk','코스별 방문 순서',roster.map(r=>`<div class="p-compact"><h3>${h(r.title)}</h3><p>${h(array(r.stops).map(s=>s.title||s.place).join(' → '))}</p></div>`).join('')+core(d))];
 if(kind==='check')return [booked,...checklistGroups(d)].filter(Boolean);
 const sections=[booked,bsection('itineraries','여행 동선',roster.map(r=>routeSummary(r)).join('')+core(d)),alternatives.length?bsection('alternatives','상황별 대안',alternatives.map(r=>routeSummary(r)).join('')):null,...maps(d),...group(d.topics,x=>x.group||'테마 가이드',topicHtml,'topic-'),...group(d.catalog,typeOf,facility,'facilities-'),...checklistGroups(d),bsection('video','현장 영상과 장면',d.videos.map(v=>`<article class="p-video">${videoBlock(v)}<div class="qr-grid">${v.scenes?.length?v.scenes.map(s=>qrLine(d,sceneUrl(v,s),timestamp(s.seconds))).join(''):qrLine(d,v.url,'영상 열기')}</div></article>`).join('')),bsection('audit','수록 현황과 미확인 정보',audit(d)),bsection('sources','자료 출처',`<ol class="source-index">${[...lookup.entries()].map(([addr,x])=>`<li>${anchor(addr,x.title)}<small>${h(addr)}</small></li>`).join('')}</ol>`)].filter(Boolean);return sections;
}
try{
 const d=await loadData(),ss=allSections(d);
 const toc=ss.length>4&&kind==='full'?`<nav class="toc"><h2>차례</h2><ol>${ss.map(s=>`<li><a href="#${h(s.id)}">${h(s.title)} <span class="toc-page"></span></a></li>`).join('')}</ol></nav>`:'';
 const shortContents=kind==='maps'?'<p class="small">'+mapSheets.map(([,n],i)=>String(i+1)+' '+h(n)).join('　')+'</p>':'';
 book.innerHTML=`<header class="book-head"><p class="book-label">HONG KONG DISNEYLAND</p><h1>${h(bookName)}</h1><p>${priv?'가족용 여행수첩':'홍콩 디즈니랜드 가족 여행수첩'} · 홍콩 현지 시각(HKT) · 자료 확인 ${h(d.audit.checked||'미확인')}</p>${shortContents}</header>${toc}${ss.map(sectionHtml).join('')}`;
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
