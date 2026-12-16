import {anchor, findPlace, h, titleOf, sceneCard, sceneUrl} from './common.js';
import {socialBlock} from './social.js';

const shows = [
  'entertainment-festival-of-the-lion-king',
  'entertainment-mickey-and-friends-christmas-surprise',
  'entertainment-mickey-and-the-wondrous-book',
  'attractions-wof-playhouse-in-the-woods',
  'entertainment-friendtastic-parade',
  'entertainment-christmas-tree-lighting-ceremony',
  'entertainment-momentous-nighttime-spectacular'
];
const dailyFacilities = [
  'shops-disney-gamers-and-collectors-fair',
  'shops-main-street-collectibles',
  'attractions-jungle-river-cruise',
  'dining-wayfinders-table',
  'attractions-frozen-ever-after',
  'attractions-wandering-oakens-sliding-sleighs',
  'dining-golden-crocus-inn',
  'attractions-fantasy-gardens',
  'attractions-its-a-small-world',
  'dining-main-street-corner-cafe'
];

export function scheduleDays(data) {
  return data.routes.filter(route => route.date).sort((a,b) => a.date.localeCompare(b.date));
}

export function timedPerformances(data, date) {
  const entries = [];
  for (const placeId of shows) {
    const place = data.catalog.find(item => item.id === placeId);
    for (const slot of place?.dateSchedules?.[date] || []) {
      const clock = /^(\d\d:\d\d)(?:[–-](\d\d:\d\d))?$/.exec(slot);
      if (!clock) continue;
      entries.push({time:clock[1], title:titleOf(place), placeId, ...(clock[2] && {until:clock[2]})});
    }
  }
  return entries.sort((a,b) => a.time.localeCompare(b.time));
}

function link(href,label) {
  return '<a href="'+h(href)+'">'+h(label)+'</a>';
}

function dayPicker(days,day) {
  return '<nav class="schedule-picker" aria-label="날짜별 일정">'+days.map(item =>
    '<a href="#schedule/'+h(item.date)+'"'+(item.date===day.date?' aria-current="page"':'')+'><strong>'+h(item.dayLabel)+'</strong><span>'+h(item.shortTitle)+'</span></a>'
  ).join('')+'</nav>';
}

function photoCredit(item) {
  return '<figure class="schedule-photo"><img src="media/'+h(item.file)+'" alt="'+h(item.alt)+'" loading="lazy" decoding="async" width="320" height="180"><figcaption>'+h(item.alt)+' · '+anchor(item.source,item.author)+' · '+anchor(item.licenseUrl,item.license)+'</figcaption></figure>';
}

function timeline(data,day) {
  const steps = day.stops.map(stop => {
    const place = stop.place && findPlace(data.catalog, stop.place);
    const links = (stop.links || []).map(item => link(item.href,item.label));
    if (place) links.push(link('#place/'+place.id,'시설 안내'));
    const photo = stop.photo && data.media.find(item => item.file === stop.photo);
    const video=stop.scene&&data.videos.find(v=>v.id===stop.scene.video);
    const moment=video?.scenes.find(s=>s.seconds===stop.scene.seconds);
    const snapshot=moment?sceneCard(sceneUrl(video,moment),moment.note):'';
    return '<li><div class="schedule-clock"><span style="color:'+day.color+'">'+h(stop.code)+'</span> '+h(stop.time)+'</div><div class="schedule-step"><h3>'+h(stop.title)+'</h3><p>'+h(stop.note)+'</p>'+
      (links.length?'<div class="schedule-links">'+links.join('')+'</div>':'')+
      (snapshot|| (photo?photoCredit(photo):''))+'</div></li>';
  });
  return '<section class="schedule-timeline"><header><h2>추천 시간과 이동 순서</h2><p>각 시간대에는 이동·대기·휴식 여유가 포함되어 있다.</p></header><ol>'+steps.join('')+'</ol></section>';
}

function officialTimes(data,day) {
  if (!day.calendarUrl) return '';
  const groups = new Map();
  for (const show of timedPerformances(data,day.date)) {
    if (!groups.has(show.time)) groups.set(show.time,[]);
    const title=show.until?show.title+' · '+show.until+'까지 운영':show.title;
    groups.get(show.time).push(link('#place/'+show.placeId,title));
  }
  const scheduleRows = [...groups].map(([time,names]) =>
    '<tr><th scope="row">'+h(time)+'</th><td>'+names.join('<br>')+'</td></tr>'
  ).join('');
  const venueRows = dailyFacilities.map(id => data.catalog.find(item => item.id === id)).filter(Boolean).map(item => {
    const hours=item.dateSchedules?.[day.date]?.join(' / ');
    if (!hours && item.id!=='shops-disney-gamers-and-collectors-fair') return '';
    return '<tr><th scope="row">'+link('#place/'+item.id,titleOf(item))+'</th><td>'+h(hours||'12월 18일 행사 종료')+'</td></tr>';
  }).join('');
  return '<section class="schedule-official"><header><h2>이날의 공식 운영표</h2><p>'+anchor(day.calendarUrl,'디즈니랜드 날짜별 캘린더')+' · 홍콩 현지 시각 · 12월 4일 확인</p></header>'+
    '<div class="schedule-tables"><table><caption>공연·퍼레이드 시작 시각</caption><thead><tr><th scope="col">시각</th><th scope="col">공연</th></tr></thead><tbody>'+scheduleRows+'</tbody></table>'+
    '<div><table><caption>동선에 있는 시설 운영시간</caption><thead><tr><th scope="col">시설</th><th scope="col">운영시간</th></tr></thead><tbody>'+venueRows+'</tbody></table>'+
    '<p>대기열 입장 마감은 운영 종료보다 빠를 수 있다. 판타지 가든 가챠의 판매 마감과 재고는 매대에서 확인한다.</p>'+
    '<p>타잔의 트리하우스와 뗏목, 메인 스트리트 철도역은 이 날 운휴로 공지됐다.</p></div></div></section>';
}

export function scheduleView(data,id='') {
  const days=scheduleDays(data);
  const day=days.find(row=>row.date===id||row.id===id)||days[0];
  if(!day) return '<p>여행 일정을 불러올 수 없습니다.</p>';
  const dayMaps={'west':['airport-route','resort','routes'],'east':['resort','routes'],'arrival':['resort','airport-route'],'return':['airport-route']};
  const numbered=(dayMaps[day.id]||[]).map(k=>link('maps/day-'+k+'.svg',{'routes':'파크 일정 번호 지도','resort':'호텔 일정 번호 지도','airport-route':'공항 이동 지도'}[k])).join('');
  const map=numbered+(day.mapRoute?link(day.mapHref||'#map/'+day.mapRoute,day.mapLabel):'');
  const alternatives=day.alternatives?.length?'<section class="schedule-alternatives"><h2>일정을 줄일 때</h2><ul>'+day.alternatives.map(row=>'<li>'+h(row)+'</li>').join('')+'</ul></section>':'';
  return '<article class="schedule-page"><header class="pagehead"><h1>날짜별 여행 일정</h1><p>12월 18–21일 · 할리우드 호텔 2박, 파크 이틀</p></header>'+
    dayPicker(days,day)+'<header class="schedule-day"><h2 style="color:'+day.color+'">'+day.symbol+' '+h(day.title)+'</h2><p>'+h(day.summary)+'</p><p class="schedule-hours">'+h(day.conditions)+'</p>'+
    (map?'<div class="schedule-links">'+map+'</div>':'')+'</header>'+timeline(data,day)+(day.extra?'<section class="schedule-alternatives"><h2>시간표 메모</h2>'+day.extra.map(t=>'<p>'+h(t)+'</p>').join('')+'</section>':'')+alternatives+
    socialBlock(data,{day:day.date,compact:true})+officialTimes(data,day)+'</article>';
}
