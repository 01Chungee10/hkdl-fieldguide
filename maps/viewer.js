const el = id => document.getElementById(id);
const svg = el('map'), root = el('view'), ns = 'http://www.w3.org/2000/svg';
const xyz = coord => [(coord[0] - 114.033) * 103030, (22.323 - coord[1]) * 110745];
function element(kind, attrs = {}, value) {
  const node = document.createElementNS(ns, kind);
  for (const [key, val] of Object.entries(attrs)) node.setAttribute(key, val);
  if (value !== undefined) node.textContent = value;
  return node;
}
function link(url, name) {
  const a = document.createElement('a'); a.href=url; a.textContent=name; a.target='_blank'; a.rel='noopener'; return a;
}
function textNode(tag,value,cls) { const n=document.createElement(tag); n.textContent=value; if(cls)n.className=cls;return n; }
async function load(file) {const r=await fetch(file);if (!r.ok)throw Error(file);return r.json();}
async function start() {
  const [points, lines, routes, airport] = await Promise.all(['places.geojson','routes.geojson','routes.json','airport.geojson'].map(load));
  const data = points.features.map(f => ({...f.properties,coordinate:f.geometry.coordinates,xy:xyz(f.geometry.coordinates)}));
  const places = new Map(data.map(p => [p.id,p]));
  const choose = (id) => places.get(id) || data.find(p => p.officialPoiId===id || p.id.replaceAll('/','-')===id || p.catalogId===String(id).replaceAll('/','-') || p.ko===id || p.name===id) ||
    (id && data.find(p => (p.ko+' '+p.name).toLowerCase().includes(String(id).toLowerCase())));
  const routeList = new Map(routes.map(r=>[r.id,r]));
  const fixed = {park:[114.0375,22.30905,114.04505,22.31505],resort:[114.0334,22.3054,114.0478,22.3208],airport:[113.931,22.301,114.045,22.332]};
  const priority = ['park-gate','city-hall','attractions/animation-academy','attractions/castle-magical-dreams','attractions/jungle-river-cruise','shops/disney-gamers-and-collectors-fair','attractions/mystic-manor','shops/andys-toy-box','attractions/frozen-ever-after','attractions/its-a-small-world','entertainment/mickey-and-the-wondrous-book','attractions/hyperspace-mountain','first-aid','hollywood','explorers','mtr','pti','disneyhotel','lake'];
  const colors={ride:'#326960',show:'#89503b',character:'#74467d',food:'#9a5a20',stamp:'#794d78',pin:'#265997',shop:'#786541',water:'#12647f',rest:'#4a703a',birthday:'#94495f',toilet:'#485b86',gate:'#203e46',mission:'#5c637c',transport:'#4b5b83'};
  for (const r of routes) el('route').append(new Option(r.title,r.id));
  const q=new URLSearchParams(location.search); let area='park',layer='key',land='',rid='',selected=null, center,scale=1,minScale=1,layoutFrame=0;
  const nudge = (x,y)=>[svg.clientWidth/2+(x-center[0])*scale,svg.clientHeight/2+(y-center[1])*scale];
  const geo=(x,y)=>[center[0]+(x-svg.clientWidth/2)/scale,center[1]+(y-svg.clientHeight/2)/scale];
  const drawline= coords => coords.map((pt,i)=>(i?'L':'M')+xyz(pt).map(v=>v.toFixed(2)).join(',')).join(' ');
  const backdrop=element('g'), airportBackdrop=element('g'), lineLayer=element('g'), markers=element('g');
  root.replaceChildren(airportBackdrop,backdrop,lineLayer,markers);
  const [x0,y0]=xyz([114.0325,22.3233]),[x1,y1]=xyz([114.0502,22.3035]);
  backdrop.append(element('image',{href:'basemap.svg',x:x0,y:y0,width:x1-x0,height:y1-y0}));
  const [ax,ay]=xyz([113.914,22.349]),[bx,by]=xyz([114.063,22.282]);
  airportBackdrop.append(element('image',{href:'airport-base.svg',x:ax,y:ay,width:bx-ax,height:by-ay}));
  const infopanel=el('panel'), options=el('places');
  function getPoints(){
    if(area==='airport')return [];
    if (selected && !places.has(selected.id))selected=null;
    let ps=data.filter(p => layer==='all'||layer==='key'&&priority.includes(p.id)||p.category===layer||layer==='hotel'&&['hotel','transport'].includes(p.category));
    const route=routeList.get(rid);if(route)ps=[...new Set([...ps,...route.stops.map(k=>places.get(k)).filter(Boolean)])];
    if(selected&&!ps.includes(selected))ps.push(selected);
    return land ? ps.filter(p => p.land === land) : ps;
  }
  function pointLabel(p){
    if(p.category !== 'stamp') return p.ko;
    if(p.id === 'stamp-11') return '판타지랜드 상품 카트 A';
    if(p.id === 'stamp-12') return '판타지랜드 상품 카트 B';
    return p.ko.replace(/^매직 패스포트 (?:키오스크|수동 스탬프 기계), /,'').replace(/ 위치$|의 매직 패스포트 (?:키오스크|수동 스탬프 기계)$/,'');
  }
  function refreshOptions(){
    options.replaceChildren(new Option('지점 선택',''));
    for(const p of getPoints().sort((a,b)=>a.ko.localeCompare(b.ko,'ko'))) options.append(new Option(pointLabel(p),p.id));
    if(selected)options.value=selected.id;
  }
  function description() {
    infopanel.replaceChildren();
    if (area==='airport') {
      infopanel.append(textNode('strong','홍콩공항 T1 인근 → 할리우드 호텔'),textNode('span','자동차 도로 예시 약 15.3 km. 승차장과 호텔 앞 도착 차로는 현장 지정에 따르세요.'),
        link('https://www.hongkongdisneyland.com/guest-services/from-airport/','공항 교통'),link('https://www.google.com/maps/dir/?api=1&origin=Hong+Kong+International+Airport+Terminal+1&destination=Disney%27s+Hollywood+Hotel+Hong+Kong&travelmode=driving','차량 길찾기'));return;
    }
    if(selected) {
      const p=selected;
      infopanel.append(textNode('strong',pointLabel(p)),textNode('span',p.method+' · '+(p.suspended?'운영 중단 안내. ':'')+(p.note||''),'near'));
      if(p.detailUrl)infopanel.append(link(p.detailUrl,'시설 안내'));
      if(p.source)infopanel.append(link(p.source,'위치 근거'));
      if(p.relatedSources?.length)infopanel.append(link(p.relatedSources[0],'관련 근거'));
      return;
    }
    const r=routeList.get(rid);
    if(r){infopanel.append(textNode('strong',r.title+' · '+r.meters.toLocaleString('ko-KR')+' m'),textNode('span',r.minutes.join('–')+'분 도보 추정. 대기·체험 별도. '+r.description));
      infopanel.append(textNode('strong','구간별 거리와 보행 시간'));
      const list=document.createElement('ol');
      for(const leg of r.legs){
        const a=places.get(leg.from),b=places.get(leg.to);
        if(a&&b)list.append(textNode('li',a.ko+' → '+b.ko+' · '+leg.meters+' m · '+leg.minutes.join('–')+'분'));
      }
      infopanel.append(list,textNode('span','분당 40–70m 기준. 입구와 기기까지의 짧은 접근 구간은 별도입니다.','near'));return;}
    if (land || layer === 'stamp') {
      const total=getPoints().length;
      const label=land ? el('land').selectedOptions[0].textContent : '파크 전체';
      const subject=layer === 'stamp' ? '북스탬프' : el('layer').selectedOptions[0].textContent;
      infopanel.append(textNode('strong',label+' · '+subject+' '+total+'곳'),
        textNode('span',total ? '지도나 지점 목록에서 장소를 선택하세요.' : '표시 항목을 바꾸면 이 구역의 다른 장소를 볼 수 있습니다.'));
      return;
    }
    infopanel.append(textNode('strong',area==='park'?'파크 안에서 길 찾기':'리조트 둘러보기'),textNode('span','표시할 시설을 고르거나 지도 지점을 누르세요. 통로 변경은 공식 앱에서 확인하세요.'));
  }
  function redraw(){
    layoutFrame=0;const w=svg.clientWidth,h=svg.clientHeight;if(!w||!h||!center)return;
    svg.setAttribute('viewBox','0 0 '+w+' '+h);
    const transform='translate('+(w/2-center[0]*scale)+','+(h/2-center[1]*scale)+') scale('+scale+')';
    backdrop.setAttribute('transform',transform);airportBackdrop.setAttribute('transform',transform);airportBackdrop.style.display=area==='airport'?'':'none';lineLayer.setAttribute('transform',transform);
    lineLayer.replaceChildren();markers.replaceChildren();backdrop.style.display=area==='airport'?'none':'';
    const dataLines=area==='airport'?airport.features:lines.features.filter(f=>f.properties.route===rid);
    for(const f of dataLines){
      const d=drawline(f.geometry.coordinates);
      lineLayer.append(element('path',{d,fill:'none',stroke:'#fff','stroke-width':6/scale,'stroke-linecap':'round','stroke-linejoin':'round'}),element('path',{d,fill:'none',stroke:'#a04f34','stroke-width':3/scale,'stroke-linecap':'round','stroke-linejoin':'round'}));
    }
    if(area==='airport'){
      const coords=airport.features[0].geometry.coordinates;
      for(const [idx,caption] of [[0,'공항 T1 승차장 인근'],[coords.length-1,'할리우드 호텔']]){
        const [x,y]=nudge(...xyz(coords[idx]));markers.append(element('circle',{cx:x,cy:y,r:7,fill:'#27524d',stroke:'white','stroke-width':2}),element('text',{x:x+(idx? -7:9),y:y-12,'text-anchor':idx?'end':'start','font-size':13,'font-weight':'700',fill:'#294745'},caption));
      }
    }
    const route=routeList.get(rid);
    let candidates=getPoints().map(p=>({...p,screen:nudge(...p.xy)})).filter(p=>p.screen[0]>-15&&p.screen[0]<w+15&&p.screen[1]>-15&&p.screen[1]<h+15);
    candidates.sort((a,b)=>(a.id===selected?.id)-(b.id===selected?.id)||(+!!route?.stops.includes(a.id))-(+!!route?.stops.includes(b.id)));
    const labelSlots=[];
    for(const p of candidates){
      const [x,y]=p.screen;
      const orders=route?.stops.flatMap((id,i)=>id===p.id?[i+1]:[])||[];
      const active=selected?.id===p.id, critical=orders.length>0||active;
      const g=element('g',{transform:'translate('+x+','+y+')',class:'marker','data-id':p.id,role:'button','aria-label':pointLabel(p),tabindex:candidates.length<32?0:-1});
      const r=orders.length>1?12:critical?9:5;
      g.append(element('title',{},pointLabel(p)),element('circle',{r:Math.max(r+4,12),fill:'transparent'}),element('circle',{r,class:'dot',fill:active?'#172a30':colors[p.category]||'#476260',stroke:'white','stroke-width':1.6}));
      if(orders.length) g.append(element('text',{y:3.4,'text-anchor':'middle','font-size':10,'font-weight':'700',fill:'white','pointer-events':'none'},orders.join('/')));
      const show=active||layer==='stamp'||layer==='land'||layer==='key'&&!rid&&!p.id.startsWith('osm')||scale>2.8&&layer!=='all';
      if (show) {
        const label=pointLabel(p).split(' · ')[0].split(/[（(]/)[0].trim().slice(0,23);let len=label.length*10+8;
        const dx=x+15+len<w?9:-9,ax=dx>0?x+dx:x+dx-len;const ynew=y-10;
        if(active||!labelSlots.some(s=>ax<s[2]&&ax+len>s[0]&&ynew<s[3]&&ynew+14>s[1])){
          labelSlots.push([ax,ynew,ax+len,ynew+14]);
          g.append(element('text',{x:dx,y:-7,'text-anchor':dx>0?'start':'end',fill:'#163d39',stroke:'#fffef8','stroke-width':3.4,'paint-order':'stroke','pointer-events':'none','font-size':11.2,'font-weight':650},label));
        }
      }
      g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(p.id,false,true);}});
      markers.append(g);
    }
    const lengths=[5,10,20,25,50,100,200,250,500,1000,2000,5000];const m=lengths.filter(x=>x*scale<102).pop()||5;
    el('scale').style.width=(m*scale)+'px';el('scale').textContent=m>=1000?(m/1000)+' km':m+' m';
  }
  function schedule(){if(!layoutFrame)layoutFrame=requestAnimationFrame(redraw);}
  function fit(){
    let box=fixed[area];const selectedRoute=routeList.get(rid);
    let coords=[];
    if (land) coords=data.filter(p=>p.land===land).map(p=>p.coordinate);
    else if (selectedRoute && area!=='airport') coords=lines.features.filter(f=>f.properties.route===rid).flatMap(f=>f.geometry.coordinates);
    if (coords.length) {
      const xs=coords.map(p=>p[0]), ys=coords.map(p=>p[1]), pad=0.00030;
      box=[Math.min(...xs)-pad,Math.min(...ys)-pad,Math.max(...xs)+pad,Math.max(...ys)+pad];
    }
    const [l,t]=xyz([box[0],box[3]]),[r,b]=xyz([box[2],box[1]]);
    center=[(l+r)/2,(t+b)/2];minScale=Math.max(.0001,Math.min(svg.clientWidth/(r-l),svg.clientHeight/(b-t))*.95);scale=minScale;schedule();
  }
  function select(value,focus=true,report=false){
    const p=choose(value);
    if(!p || (land && p.land !== land))return;
    selected=p;
    if(focus){area=!land && (p.xy[0]<420||p.xy[1]>1700)?'resort':'park';el('area').value=area;fit();scale=Math.max(scale,1.15);center=p.xy.slice();}
    refreshOptions();description();schedule();
    if(report&&parent!==window)parent.postMessage({type:'hkdl:place',...p,id:p.catalogId || (p.parentId||p.id).replaceAll('/','-'),mapId:p.id,detailUrl:p.detailUrl||p.source},location.origin);
  }
  function setRoute(id){
    rid=routeList.has(id)?id:'';el('route').value=rid;selected=null;
    if(rid){land='';el('land').value='';area=['pti','arrival','hotelwalk','hotelpark'].includes(rid)?'resort':'park';el('area').value=area;layer='key';el('layer').value=layer;}
    fit();refreshOptions();description();schedule();
  }
  function setLand(value) {
    el('land').value=value;
    land=el('land').value;
    selected=null;
    rid='';
    el('route').value='';
    if (land) {
      area='park';
      el('area').value=area;
      if (layer==='key' || layer==='land' || layer==='hotel') {
        layer='all';
        el('layer').value=layer;
      }
    }
    fit();refreshOptions();description();
  }
  function reportFilter(){
    const params=new URLSearchParams({area,layer});
    if(land)params.set('land',land);
    if(rid)params.set('route',rid);
    history.replaceState(null,'','?'+params);
    if(parent!==window)parent.postMessage({type:'hkdl:mapFilter',area,land,layer,route:rid},location.origin);
  }
  function zoom(f,x=svg.clientWidth/2,y=svg.clientHeight/2) {
    const old=geo(x,y);scale=Math.max(minScale*.65,Math.min(area==='airport'?2:16,scale*f));
    center=[old[0]-(x-svg.clientWidth/2)/scale,old[1]-(y-svg.clientHeight/2)/scale];schedule();
  }
  el('plus').onclick=()=>zoom(1.55);el('minus').onclick=()=>zoom(1/1.55);el('reset').onclick=fit;
  el('area').onchange=e=>{area=e.target.value;setLand('');reportFilter();};
  el('land').onchange=e=>{setLand(e.target.value);reportFilter();};
  el('route').onchange=e=>{setRoute(e.target.value);reportFilter();};
  el('layer').onchange=e=>{layer=e.target.value;setRoute('');reportFilter();};
  options.onchange=e=>{if(e.target.value)select(e.target.value,true,true);};
  const fingers=new Map();let first,dragged=false,pinch;
  const relative=e=>{const box=svg.getBoundingClientRect();return [e.clientX-box.left,e.clientY-box.top];};
  svg.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0025),...relative(e));},{passive:false});
  svg.addEventListener('pointerdown',e=>{
    const point=relative(e);fingers.set(e.pointerId,point);svg.setPointerCapture(e.pointerId);
    if(fingers.size===1){first={point,xy:center.slice(),key:e.target.closest('[data-id]')?.dataset.id};dragged=false;}
    if(fingers.size===2){const [a,b]=[...fingers.values()];pinch={d:Math.hypot(a[0]-b[0],a[1]-b[1]),scale};dragged=true;}
  });
  svg.addEventListener('pointermove',e=>{
    if(!fingers.has(e.pointerId)||!first)return;
    const p=relative(e);fingers.set(e.pointerId,p);
    if(fingers.size===2&&pinch){const [a,b]=[...fingers.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch.d>0)zoom(d/pinch.d*pinch.scale/scale,(a[0]+b[0])/2,(a[1]+b[1])/2);return;}
    const dx=p[0]-first.point[0],dy=p[1]-first.point[1];if(Math.hypot(dx,dy)>5)dragged=true;
    if(dragged){center=[first.xy[0]-dx/scale,first.xy[1]-dy/scale];schedule();}
  });
  function finish(e,cancel){if(!fingers.has(e.pointerId))return;fingers.delete(e.pointerId);
    if(!fingers.size){if(!cancel&&first?.key&&!dragged)select(first.key,false,true);first=null;pinch=null;}
    else if(fingers.size===1){first={point:[...fingers.values()][0],xy:center.slice()};pinch=null;}
  }
  svg.addEventListener('pointerup',e=>finish(e,false));svg.addEventListener('pointercancel',e=>finish(e,true));
  window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==parent)return;if(e.data?.type==='hkdl:setLand')setLand(e.data.value);if(e.data?.type==='hkdl:setRoute')setRoute(e.data.value);if(e.data?.type==='hkdl:select')select(e.data.value,true,false);});
  new ResizeObserver(()=>{
    fit();
    if(selected){center=selected.xy.slice();scale=Math.max(scale,1.15);}
  }).observe(svg);
  setRoute(q.get('route')||'');
  if(q.get('land') && [...el('land').options].some(o=>o.value===q.get('land')))setLand(q.get('land'));
  if(!land && !rid && Object.hasOwn(fixed,q.get('area'))){area=q.get('area');el('area').value=area;fit();}
  if([...el('layer').options].some(o=>o.value===q.get('layer'))){layer=q.get('layer');el('layer').value=layer;refreshOptions();schedule();}
  description();
  if(q.get('q'))select(q.get('q'),true,true);
  if(parent!==window)parent.postMessage({type:'hkdl:ready'},location.origin);
}
start().catch(()=>{el('panel').replaceChildren(textNode('strong','지도를 열 수 없습니다.'),link('park.svg','오프라인 파크 지도 열기'));});
