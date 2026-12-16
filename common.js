export const pdfKinds = {
  full: ['전체 여행 가이드북','시설 도감부터 미션, 식사와 현장 출처까지'],
  pocket: ['현장 휴대용 요약','일정·현장 팁·퀴즈와 전체 지도, 동선, 스탬프 등 지도 7장'],
  maps: ['지도와 코스','리조트, 파크, 테마 코스와 수집 위치'],
  check: ['준비물과 미션 체크리스트','출발 전 준비와 현장 수령품에 직접 체크']
};
export const coreLinks = {
  calendar: 'https://www.hongkongdisneyland.com/calendars/day/',
  app: 'https://www.hongkongdisneyland.com/guest-services/mobile-app/',
  map: 'https://www.hongkongdisneyland.com/maps/',
  sourcePhoto: 'https://commons.wikimedia.org/wiki/File:Hong_Kong_Disneyland_Castle_in_2024-08.jpg',
  licensePhoto: 'https://creativecommons.org/licenses/by-sa/4.0/'
};
export const types = {attractions:'어트랙션',entertainment:'공연·캐릭터',shops:'상점',dining:'식음시설','guest-services':'편의시설',recreation:'리조트 체험',destinations:'리조트 명소',hotels:'호텔'};
export const areas = {'Main Street, U.S.A.':'메인 스트리트 USA','Main Street, U.S.A':'메인 스트리트 USA','Main Street U.S.A.':'메인 스트리트 USA',Adventureland:'어드벤처랜드','Grizzly Gulch':'그리즐리 걸치','Mystic Point':'미스틱 포인트','Toy Story Land':'토이 스토리 랜드',Fantasyland:'판타지랜드','World of Frozen':'월드 오브 프로즌',Tomorrowland:'투모로우랜드'};
export const mapSheets = [['park','파크 전체 지도'],['routes','첫날·둘째 날 보행 코스'],['themes','서쪽·동쪽 테마 코스'],['collect','패스포트 스탬프 순회'],['pins','핀 판매와 교환 장소'],['resort','리조트와 호텔'],['airport-route','홍콩공항에서 호텔까지']];
export const h = v => String(v ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const enc = value => encodeURIComponent(String(value??''));
export function url(value){
  try{const u=new URL(value);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}
}
export function anchor(value,label,cls=''){
  const href=url(value);
  return href?`<a class="${h(cls)}" href="${h(href)}" target="_blank" rel="noopener noreferrer">${h(label)}</a>`:'';
}
export function array(value){return Array.isArray(value)?value:value==null||value===''?[]:[value]}
export function plain(v){
  if (v==null) return '';
  if (Array.isArray(v)) return v.map(plain).filter(Boolean).join(' · ');
  if (typeof v==='object') return v.text||v.note||v.summary||v.title||v.label||Object.entries(v).map(([k,x])=>k+' '+plain(x)).join(' · ');
  return String(v)
}
export function items(v,ordered=false,cls=''){const rows=array(v).map(plain).filter(Boolean);if(!rows.length)return '';const t=ordered?'ol':'ul';return `<${t} class="${h(cls)}">${rows.map(x=>'<li>'+h(x)+'</li>').join('')}</${t}>`;}
export const titleOf = f => f.ko || f.nameKo || f.name;
export const typeOf = f => f.categoryKo || types[f.type||f.category] || f.type || f.category || '기타';
export const landOf = f => f.areaKo || areas[f.land||f.area] || f.land || f.area || plain(f.location) || '위치 미확인';
export const heightOf=f=> f.heightCm??f.height??null;
export const slug = s => String(s??'').toLowerCase().normalize('NFKC').replace(/[\s,’‘'".!()&®™-]/g,'');
export const contains=(object,q)=>!q||slug(object).includes(slug(q));
const sponsorFree=v=>slug(String(v??'').replace(/\s*[-–—]\s*presented by\s+.+$/i,''));
export function findPlace(catalog,q){
 if(!q)return;
 const target=slug(q);
 return catalog.find(x=>[x.id,x.name,x.ko,x.nameKo].some(v=>v&&slug(v)===target))||catalog.find(x=>x.name&&sponsorFree(x.name)===sponsorFree(q));
}
export function sceneUrl(v,s){
 const u=url(v.url); if(!u)return ''; const dest=new URL(u);
 if(typeof s?.seconds==='number'&&Number.isFinite(s.seconds)&&s.seconds>=0)dest.searchParams.set('t',Math.floor(s.seconds)+'s');return dest.href;
}
export const timestamp=n=>typeof n==='number'?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'';
export const topicParts=[['steps','현장에서 할 일'],['items','준비·수령 목록'],['facts','이용 조건']];
export function sourceRows(sources){
 return array(sources).map(s=>typeof s==='string'?{url:s,title:s}:s).filter(s=>s?.url);
}
export function sourceLink(s, options = {}){
 const meta=[s.date&&'게시 '+s.date,s.visit&&'체험 '+s.visit,s.checked&&'확인 '+s.checked].filter(Boolean).map(plain).join(' · ');
 const timed = parseSceneUrl(s.url);
 if (timed && !options.textOnly) {
  const card = sceneCard(s.url,s.note || sceneNotes.get(timed.key) || s.title,{sourceTitle:s.title});
  return `<li class="scene-citation">${card}${meta?`<small>${h(meta)}</small>`:''}</li>`;
 }
 const description=[meta,s.note].filter(Boolean).join(' · ');
 return `<li>${anchor(s.url,s.title||new URL(url(s.url)||'https://example.org').hostname)}${description?`<small>${h(description)}</small>`:''}</li>`;
}
export const detailKeys={priorityAccessNote:'우선 입장',notice:'운휴·변경 안내',accompaniment:'보호자 동반',coordinateType:'지도 위치',dateSchedules:'날짜별 운영시각',facetsKo:'공식 분류',prices:'공식 메뉴 가격',heightCm:'최소 신장',height:'최소 신장',heightNote:'신장 조건',heightRule:'신장 조건',safety:'보호자·안전',advisory:'체험 주의사항',intensity:'체험 강도',price:'가격',hours:'운영시간',duration:'소요시간',status:'운영·검증 상태',access:'입장 방식',premierAccess:'프리미어 액세스',reservation:'예약',tips:'이용 팁',location:'위치',facets:'공식 분류',verification:'검증',checked:'확인일',sources:'출처',age:'이용 연령',eligible:'이용 조건',sensory:'소음·어두움 등',companion:'보호자 동반',food:'메뉴',minHeight:'최소 신장',operatingStatus:'운영 상태',hoursNote:'운영시간',heightLabel:'신장 조건',accessibility:'접근성',description:'시설 특징',childNotes:'어린이 동반',closure:'운휴',publicNotes:'현장 메모'};
export function facilityFacts(f){
 const out=[], seen=new Set();
 function add(k,v){
  if (k==='facets'&&f.facetsKo?.length) return;
  if (v===undefined||v===null||v===''||Array.isArray(v)&&!v.length) return;
  const label=detailKeys[k]||k;
  let value=plain(v);
  if (['heightCm','height','minHeight'].includes(k)&&/^\d+(\.\d+)?$/.test(value))value=Number(value)>0?value+'cm':'키 제한 없음';
  if(value&&value!==label&&!seen.has(label+'|'+value)){out.push([label,value]);seen.add(label+'|'+value)}
 }
 Object.keys(detailKeys).filter(k=>!['sources','location'].includes(k)).forEach(k=>add(k,f[k]));
 if (f.details&&typeof f.details==='object'&&!Array.isArray(f.details)) Object.entries(f.details).forEach(([k,v])=>add(k,v));
 else if (f.details) add('상세 정보',f.details);
 return out;
}
export function topicMatches(text,topic){return contains([topic.id,topic.group,topic.title,...array(topic.places)].join(' '),text)}
export function videosFor(obj,videos){
 const isFacility=!!(obj.category||obj.type)&&!!obj.name;
 const values=[obj.id,obj.name,obj.ko,obj.nameKo,obj.title,obj.group,...array(obj.places),...array(obj.tags),...array(obj.topics)].filter(Boolean).map(slug);
 return videos.flatMap(v=>{
  if(isFacility&&(array(v.facilityIds).length||array(v.scenes).some(s=>array(s.facilityIds).length))){
   const matched=array(v.scenes).filter(s=>array(s.facilityIds).includes(obj.id));
   return matched.length||array(v.facilityIds).includes(obj.id)?[{...v,scenes:matched}]:[];
  }
  const tv=[...array(v.topics),...array(v.places),...array(v.related),...array(v.facilityIds),v.title].filter(Boolean).map(slug);
  const match=values.some(a=>a.length>=2&&tv.some(b=>b.length>=2&&(b.includes(a)||a.includes(b))));
  return match?[v]:[];
 });
}
const sceneImages = new Map();
const sceneNotes = new Map();
const sceneVideos = new Map();

// A video cover or a neighboring frame can depict a different facility.
function parseSceneUrl(value) {
 const href=url(value);
 if (!href) return null;
 const link=new URL(href);
 const host=link.hostname.toLowerCase();
 const short=host==='youtu.be';
 if(!short && !['youtube.com','www.youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(host))return null;
 const videoId=short?link.pathname.slice(1):link.searchParams.get('v') || link.pathname.match(/^\/(?:shorts|embed)\/([^/]+)/)?.[1];
 if(!/^[\w-]{11}$/.test(videoId || ''))return null;
 const valueTime=link.searchParams.get('t') ?? link.searchParams.get('start') ?? new URLSearchParams(link.hash.slice(1)).get('t');
 if(!valueTime)return null;
 const parts=/^(?:(\d+)h)?(?:(\d+)m)?(\d+s?)?$/.exec(valueTime);
 if(!parts)return null;
 const seconds=Number(parts[1]||0)*3600+Number(parts[2]||0)*60+parseInt(parts[3]||'0',10);
 if(!Number.isSafeInteger(seconds) || seconds < 0)return null;
 return {videoId,seconds,key:videoId+':'+seconds,href};
}

function indexScenes(videos,manifest) {
 sceneImages.clear();sceneNotes.clear();sceneVideos.clear();
 for (const v of videos) {
  sceneVideos.set(v.id,v);
  for(const s of array(v.scenes))sceneNotes.set(v.id+':'+s.seconds, s.note);
 }
 for (const shot of array(manifest)) {
  if(!shot || !/^[\w-]{11}$/.test(shot.videoId) || !Number.isSafeInteger(shot.seconds) || shot.seconds<0)continue;
  if(shot.file!==shot.videoId+'-'+shot.seconds+'.webp')continue;
  sceneImages.set(shot.videoId+':'+shot.seconds,shot.file);
 }
}

// Shared by stand-alone instructions, source notes and the video catalogue.
export function sceneCard(value, caption, options = {}) {
 const scene=parseSceneUrl(value);
 if(!scene)return anchor(value,caption || '원본 영상 보기');
 const video=sceneVideos.get(scene.videoId);
 const note=plain(caption)||sceneNotes.get(scene.key)||'원본 영상의 해당 장면';
 const file=sceneImages.get(scene.key);
 const clock=timestamp(scene.seconds);
 const credit=options.grouped?'':(video?.channel||options.sourceTitle||'YouTube');
 const end=options.print?'영상 '+clock:clock+'부터 재생';
 const media=file?`<a class="scene-frame" href="${h(scene.href)}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true"><img src="media/scenes/${h(file)}" width="320" height="180" loading="${options.print?'eager':'lazy'}" decoding="async" alt=""></a>`:'';
 return `<figure class="scene-card${file?'':' scene-text'}">${media}
   <figcaption><a class="scene-time" href="${h(scene.href)}" target="_blank" rel="noopener noreferrer" aria-label="${h(clock+'부터 원본 영상 재생 · '+note)}">${h(end)}</a>
   <p>${h(note)}</p>${credit?`<small class="scene-credit">${h(credit)}</small>`:''}</figcaption></figure>`;
}
export function videoBlock(v, options = {}) {
 const scenes=array(v.scenes);
 const filtered=scenes.filter(s=>!options.excludeUrls?.has(sceneUrl(v,s)));
 const meta=[v.channel,v.published&&'게시 '+v.published,v.filmed].filter(Boolean).join(' · ');
 return `<article class="video scene-video"><h4>${anchor(v.url,v.title||'원본 영상')}</h4><p class="meta">${h(meta)}</p>${filtered.length?`<div class="scene-grid">${filtered.map(s=>sceneCard(sceneUrl(v,s),s.note,{grouped:true,print:options.print})).join('')}</div>`:''}</article>`;
}

async function optionalJson(path,fallback) {
 try {const res=await fetch(path);return res.ok?await res.json():fallback;}catch{return fallback}
}

function hideUnavailableFrame(event) {
 const img=event.target;
 if (!img?.matches?.('.scene-frame img'))return;
 const frame=img.closest('.scene-frame');
 frame.closest('figure')?.classList.add('scene-text');
 frame.remove();
}

export async function loadData(){
 const names=['catalog','topics','videos','routes','audit','qr','channels','checklist'];
 const resourceData=Promise.all(names.map(async n=>{
  const r=await fetch('data/'+n+'.json');
  if(!r.ok){if(['qr','channels','checklist'].includes(n))return n==='qr'?{}:[];throw Error('데이터를 열 수 없습니다 ('+n+')')}
  return r.json();
 }));
 const [values,media,manifest]=await Promise.all([resourceData,optionalJson('media/manifest.json',[]),optionalJson('media/scenes/manifest.json',[])]);
 const data=Object.fromEntries(names.map((n,i)=>[n,values[i]]));
 data.media=media;
 indexScenes(data.videos,manifest);
 if(typeof document!=='undefined')document.addEventListener('error',hideUnavailableFrame,true);
 return data;
}

export function facilityMedia(f,media){
 return array(media).filter(m=>(m.id?String(m.id)===String(f.id):m.name&&slug(m.name)===slug(f.name))&&typeof m.file==='string'&&/^[A-Za-z0-9._-]+\.webp$/.test(m.file));
}
export function mediaFigure(m){
 return `<figure class="facility-photo"><img src="media/${h(m.file)}" width="850" height="485" loading="lazy" alt="${h(m.alt||m.title||m.name)}"><figcaption>${h(m.alt||m.title||m.name)} · ${h(m.author)} · ${anchor(m.licenseUrl,m.license||'이용 조건')} · ${anchor(m.source,'원본 사진')}${m.shot?' · 촬영 '+h(m.shot):''}${m.note?' · '+h(m.note):''}</figcaption></figure>`;
}
export function topicSection(t,key,level='h2'){
 const values=array(t[key]);
 if(!values.length)return '';
 const base=Object.fromEntries(topicParts);
 const labels=t.id==='calendar-winter'?{steps:'회차 선택과 자리 잡기',facts:'공연 시작 시각과 운휴'}:t.id==='family-total'?{steps:'계산 기준',items:'항목별 비용',facts:'예산을 조정할 때'}:t.group==='식사·비용'?{steps:'선택 순서',items:'비용 항목',facts:'가격과 이용 조건'}:t.id==='birthday-email'?{steps:'영문 문의',items:'문의 전에 준비할 내용',facts:'답변에서 확인할 내용'}:{};
 const heading=`<${level}>${h(labels[key]||base[key])}</${level}>`;
 if(t.id==='birthday-email'&&key==='steps'){
  return heading+`<div class="message-body" lang="en">${values.map(v=>'<p>'+h(plain(v))+'</p>').join('')}</div>`+(level==='h2'?'<button class="outline copy-email" type="button">영문 문의 복사</button>':'');
 }
 if(t.id==='calendar-winter'&&key==='facts'){
  const times=values.map(plain).filter(x=>x.includes(' · ')),notes=values.map(plain).filter(x=>!x.includes(' · '));
  return heading+`<div class="table-wrap"><table class="cost-table"><thead><tr><th>공연</th><th>홍콩 현지 시각</th></tr></thead><tbody>${times.map(x=>{const [name,...clock]=x.split(' · ');return '<tr><th>'+h(name)+'</th><td>'+h(clock.join(' · ').replace(/ HKT$/,''))+'</td></tr>'}).join('')}</tbody></table></div>`+items(notes);
 }
 if(t.id==='family-total'&&key==='items'){
  const rows=values.map(plain).map(line=>{const pos=line.indexOf('|');return pos<0?['비용',line]:[line.slice(0,pos).trim(),line.slice(pos+1).trim()]});
  return heading+`<div class="table-wrap"><table class="cost-table"><thead><tr><th>항목</th><th>4인 금액·계산 기준 (HKD)</th></tr></thead><tbody>${rows.map(([l,r])=>`<tr><th>${h(l)}</th><td>${h(r)}</td></tr>`).join('')}</tbody></table></div>`;
 }
 return heading+items(values,key==='steps'&&t.id!=='birthday-email');
}

export function nearInfo(f,printMode=false){
 const local=array(f.nearestServices),peers=array(f.nearbyFacilities);
 if(!local.length&&!peers.length)return '';
 const distance=p=>Number.isFinite(p.distanceStraightM)?p.distanceStraightM+'m':'거리 미확인';
 const rows=(list,facility)=>list.map(p=>`<li>${!printMode&&facility?'<a href="#place/'+enc(p.id)+'">'+h(p.name)+'</a>':h(p.name)} · ${h(distance(p))}</li>`).join('');
 return printMode?`<p class="near-print"><b>주변 시설 · 대표점 간 직선거리</b>　${h([...local,...peers].map(x=>x.name+' '+distance(x)).join(' / '))}</p>`:`<h2>주변 편의시설과 목적지</h2><p class="meta">지도 대표점 사이의 직선거리입니다. 출입구와 실제 보행로를 지도에서 확인하세요.</p><ul>${rows(local,false)}${rows(peers,true)}</ul>`;
}
