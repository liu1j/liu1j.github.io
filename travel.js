(() => {
 'use strict';
 const section=document.getElementById('travels');
 if(!section)return;
 const data=window.SITE_TRAVEL;
 // Selected flag-icons SVGs, MIT; license/source: assets/atlas/LICENSE-flags.txt and SOURCES.md.
 // Inline only the 10 visited countries: no icon framework, font, CDN or extra image requests.
 const countryFlags={
  CN:'<defs><path id="travel-flag-cn-a" fill="#ff0" d="M-.6.8 0-1 .6.8-1-.3h2z"/></defs><path fill="#ee1c25" d="M0 0h640v480H0z"/><use href="#travel-flag-cn-a" width="30" height="20" transform="matrix(71.9991 0 0 72 120 120)"/><use href="#travel-flag-cn-a" width="30" height="20" transform="matrix(-12.33562 -20.5871 20.58684 -12.33577 240.3 48)"/><use href="#travel-flag-cn-a" width="30" height="20" transform="matrix(-3.38573 -23.75998 23.75968 -3.38578 288 95.8)"/><use href="#travel-flag-cn-a" width="30" height="20" transform="matrix(6.5991 -23.0749 23.0746 6.59919 288 168)"/><use href="#travel-flag-cn-a" width="30" height="20" transform="matrix(14.9991 -18.73557 18.73533 14.99929 240 216)"/>',
  RU:'<path fill="#fff" d="M0 0h640v160H0z"/><path fill="#0039a6" d="M0 160h640v160H0z"/><path fill="#d52b1e" d="M0 320h640v160H0z"/>',
  JP:'<defs><clipPath id="travel-flag-jp-a"><path fill-opacity=".7" d="M-88 32h640v480H-88z"/></clipPath></defs><g fill-rule="evenodd" stroke-width="1pt" clip-path="url(#travel-flag-jp-a)" transform="translate(88 -32)"><path fill="#fff" d="M-128 32h720v480h-720z"/><circle cx="523.1" cy="344.1" r="194.9" fill="#bc002d" transform="translate(-168.4 8.6)scale(.76554)"/></g>',
  KR:'<defs><clipPath id="travel-flag-kr-a"><path fill-opacity=".7" d="M-95.8-.4h682.7v512H-95.8z"/></clipPath></defs><g fill-rule="evenodd" clip-path="url(#travel-flag-kr-a)" transform="translate(89.8 .4)scale(.9375)"><path fill="#fff" d="M-95.8-.4H587v512H-95.8Z"/><g transform="rotate(-56.3 361.6 -101.3)scale(10.66667)"><g id="travel-flag-kr-c"><path id="travel-flag-kr-b" fill="#000001" d="M-6-26H6v2H-6Zm0 3H6v2H-6Zm0 3H6v2H-6Z"/><use href="#travel-flag-kr-b" width="100%" height="100%" y="44"/></g><path stroke="#fff" d="M0 17v10"/><path fill="#cd2e3a" d="M0-12a12 12 0 0 1 0 24Z"/><path fill="#0047a0" d="M0-12a12 12 0 0 0 0 24A6 6 0 0 0 0 0Z"/><circle cy="-6" r="6" fill="#cd2e3a"/></g><g transform="rotate(-123.7 191.2 62.2)scale(10.66667)"><use href="#travel-flag-kr-c" width="100%" height="100%"/><path stroke="#fff" d="M0-23.5v3M0 17v3.5m0 3v3"/></g></g>',
  US:'<path fill="#bd3d44" d="M0 0h640v480H0"/><path stroke="#fff" stroke-width="37" d="M0 55.3h640M0 129h640M0 203h640M0 277h640M0 351h640M0 425h640"/><path fill="#192f5d" d="M0 0h364.8v258.5H0"/><marker id="travel-flag-us-a" markerHeight="30" markerWidth="30"><path fill="#fff" d="m14 0 9 27L0 10h28L5 27z"/></marker><path fill="none" marker-mid="url(#travel-flag-us-a)" d="m0 0 16 11h61 61 61 61 60L47 37h61 61 60 61L16 63h61 61 61 61 60L47 89h61 61 60 61L16 115h61 61 61 61 60L47 141h61 61 60 61L16 166h61 61 61 61 60L47 192h61 61 60 61L16 218h61 61 61 61 60z"/>',
  AU:'<path fill="#00008B" d="M0 0h640v480H0z"/><path fill="#fff" d="m37.5 0 122 90.5L281 0h39v31l-120 89.5 120 89V240h-40l-120-89.5L40.5 240H0v-30l119.5-89L0 32V0z"/><path fill="red" d="M212 140.5 320 220v20l-135.5-99.5zm-92 10 3 17.5-96 72H0zM320 0v1.5l-124.5 94 1-22L295 0zM0 0l119.5 88h-30L0 21z"/><path fill="#fff" d="M120.5 0v240h80V0zM0 80v80h320V80z"/><path fill="red" d="M0 96.5v48h320v-48zM136.5 0v240h48V0z"/><path fill="#fff" d="m527 396.7-20.5 2.6 2.2 20.5-14.8-14.4-14.7 14.5 2-20.5-20.5-2.4 17.3-11.2-10.9-17.5 19.6 6.5 6.9-19.5 7.1 19.4 19.5-6.7-10.7 17.6zm-3.7-117.2 2.7-13-9.8-9 13.2-1.5 5.5-12.1 5.5 12.1 13.2 1.5-9.8 9 2.7 13-11.6-6.6zm-104.1-60-20.3 2.2 1.8 20.3-14.4-14.5-14.8 14.1 2.4-20.3-20.2-2.7 17.3-10.8-10.5-17.5 19.3 6.8L387 178l6.7 19.3 19.4-6.3-10.9 17.3 17.1 11.2ZM623 186.7l-20.9 2.7 2.3 20.9-15.1-14.7-15 14.8 2.1-21-20.9-2.4 17.7-11.5-11.1-17.9 20 6.7 7-19.8 7.2 19.8 19.9-6.9-11 18zm-96.1-83.5-20.7 2.3 1.9 20.8-14.7-14.8-15.1 14.4 2.4-20.7-20.7-2.8 17.7-11L467 73.5l19.7 6.9 7.3-19.5 6.8 19.7 19.8-6.5-11.1 17.6zM234 385.7l-45.8 5.4 4.6 45.9-32.8-32.4-33 32.2 4.9-45.9-45.8-5.8 38.9-24.8-24-39.4 43.6 15 15.8-43.4 15.5 43.5 43.7-14.7-24.3 39.2 38.8 25.1Z"/>',
  ID:'<path fill="#e70011" d="M0 0h640v240H0Z"/><path fill="#fff" d="M0 240h640v240H0Z"/>',
  FR:'<path fill="#000091" d="M0 0h213.3v480H0z"/><path fill="#fff" d="M213.3 0h213.4v480H213.3z"/><path fill="#e1000f" d="M426.7 0H640v480H426.7z"/>',
  IT:'<g fill-rule="evenodd" stroke-width="1pt"><path fill="#fff" d="M0 0h640v480H0z"/><path fill="#009246" d="M0 0h213.3v480H0z"/><path fill="#ce2b37" d="M426.7 0H640v480H426.7z"/></g>',
  CH:'<g fill-rule="evenodd" stroke-width="1pt"><path fill="red" d="M0 0h640v480H0z"/><g fill="#fff"><path d="M170 195h300v90H170z"/><path d="M275 90h90v300h-90z"/></g></g>'
 };
 const lang=()=>document.documentElement.lang.startsWith('zh')?'zh':'en';
 const name=item=>item?.name?.[lang()]||item?.name?.en||'';
 const copy={
  zh:{nav:'足迹',title:'旅行足迹',intro:'转动地球，看看我去过的地方。',world:'世界',globe:'回到地球',map:'世界地图',back:'上一级',pause:'暂停自转',play:'继续自转',loading:'正在展开世界…',error:'地图暂未加载成功，您仍可查看下方目的地。',retry:'重新加载地图',drag:'拖动旋转 · 点击点亮的国家',pan:'拖动平移 · 双指缩放 · 点击足迹',countries:'已到访国家',regions:'已到访省 / 州',cities:'到访地点',countryCount:n=>`${n} 个国家`,cityCount:n=>`${n} 处足迹`,regionCount:n=>`${n} 个省级地区`,summary:'选择一个国家查看详情。',regionHint:'选择点亮的省级地区，继续探索足迹。',cityHint:'点击地图中的地点，或从列表中选择。周边已有足迹也会显示。',visited:'已到访',note:'拖动地图，使用加减键缩放，按 Esc 返回上一级。',keys:'可用方向键旋转或平移，加减键缩放，Esc 返回。',zoomIn:'放大',zoomOut:'缩小',sources:'地图',citySelected:'地点',nearby:'周边足迹'},
  en:{nav:'Places',title:'Places I’ve been',intro:'Spin the globe to explore the places I’ve visited.',world:'World',globe:'Back to globe',map:'World map',back:'Back',pause:'Pause rotation',play:'Resume rotation',loading:'Unfolding the world…',error:'The map could not load. You can still browse the destinations below.',retry:'Reload map',drag:'Drag to rotate · Select a highlighted country',pan:'Drag to pan · Pinch to zoom · Select a place',countries:'COUNTRIES VISITED',regions:'PROVINCES / STATES VISITED',cities:'PLACES VISITED',countryCount:n=>`${n} countries`,cityCount:n=>`${n} places`,regionCount:n=>`${n} regions`,summary:'Choose a country to explore.',regionHint:'Select a highlighted region to discover its places.',cityHint:'Select a place on the map or in the list. Nearby places visited remain visible.',visited:'Visited',note:'Drag to move, use + or − to zoom, press Esc to go back.',keys:'Arrow keys rotate or pan; plus/minus zoom; Escape goes back.',zoomIn:'Zoom in',zoomOut:'Zoom out',sources:'Map',citySelected:'PLACE',nearby:'Nearby places'}
 };
 const countries=data.countries.filter(c=>data.cities.some(city=>city.country===c.code));
 const countryByCode=new Map(data.countries.map(c=>[c.code,c]));
 section.innerHTML=`<div class="section-heading"><div><p class="eyebrow">03 <span></span> TRAVEL ATLAS</p><h2 id="travels-title" data-travel-copy="title"></h2></div><p class="note" data-travel-copy="intro"></p></div>
 <div class="travel-card"><div class="travel-toolbar"><div class="travel-breadcrumbs" aria-label="Breadcrumb"></div><div class="travel-controls">
 <button type="button" class="travel-back" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m13 5-7 7 7 7M6 12h14"/></svg><span></span></button>
 <button type="button" class="travel-world"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18"/></svg><span></span></button>
 <button type="button" class="travel-pause"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg><span></span></button></div></div>
 <div class="travel-body"><div class="travel-stage is-globe"><canvas class="travel-canvas" tabindex="0" role="img"></canvas><div class="travel-markers"></div>
 <div class="travel-tooltip" hidden></div><div class="travel-loading" role="status"></div><div class="travel-zoom"><button type="button" data-zoom="1">+</button><button type="button" data-zoom="-1">−</button></div><span class="travel-stage-hint"></span></div>
 <aside class="travel-sidebar"><p class="eyebrow travel-level"></p><h3 class="travel-side-title"></h3><p class="travel-summary"></p><div class="travel-region-switcher" hidden><label for="travel-region-select"></label><select id="travel-region-select"></select></div><div class="travel-place-list"></div><div class="travel-selected-city" role="status" aria-live="polite"></div><div class="travel-legend"><i></i><span></span></div></aside></div></div>
 <div class="travel-bottom"><p data-travel-copy="note"></p><p class="travel-attribution"><a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth</a> / <a href="https://datav.aliyun.com/" target="_blank" rel="noopener noreferrer">DataV</a> / US Census / <a href="https://www.geonames.org/" target="_blank" rel="noopener noreferrer">GeoNames</a></p></div>`;
 const q=s=>section.querySelector(s),stage=q('.travel-stage'),canvas=q('canvas'),ctx=canvas.getContext('2d'),markers=q('.travel-markers'),tooltip=q('.travel-tooltip');
 const backButton=q('.travel-back'),worldButton=q('.travel-world'),pauseButton=q('.travel-pause'),list=q('.travel-place-list');
 const regionSwitcher=q('.travel-region-switcher'),regionSelect=q('#travel-region-select');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const state={scene:'globe',worldScene:'globe',country:null,region:null,city:null,paused:false};
 let ready=false,initPromise=null,visible=false,width=1,height=1,dpr=1,unit=1;
 let world,detail,land,borders,regions=[],projection,graticule,rotation=[-108,-23,0],globeZoom=1;
 let camera={center:[0,15],scale:1},frame=0,lastTime=0,animation=null,hitPoints=[],resumeAt=0;
 const mapCaches=new Map();
 const regionLabelAnchors=new Map();
 const regionLabelContext=document.createElement('canvas').getContext('2d');
 const pointers=new Map();let gesture=null,canvasTap=null;
 const countryFeature=c=>detail?.find(f=>Number(f.id)===Number(c.id));
 const regionFeature=id=>regions.find(r=>r.country===state.country&&String(r.id)===String(id));
 const regionData=(country,id)=>data.regions.find(r=>r.country===country&&r.id===String(id))||{name:{zh:regions.find(r=>r.country===country&&String(r.id)===String(id))?.properties.name||id,en:regions.find(r=>r.country===country&&String(r.id)===String(id))?.properties.name||id}};
 const countryCities=code=>data.cities.filter(c=>c.country===code);
 const visitedRegions=code=>[...new Set(countryCities(code).map(c=>c.region).filter(Boolean))];
 function regionLabelAnchor(feature){
  const key=`${feature.country}:${feature.id}`;if(regionLabelAnchors.has(key))return regionLabelAnchors.get(key);
  const centroid=d3.geoCentroid(feature),candidates=[centroid,feature.properties.centroid,feature.properties.center,...countryCities(feature.country).filter(city=>city.region===String(feature.id)).map(city=>city.coordinates)];
  let anchor=candidates.find(p=>p?.every(Number.isFinite)&&d3.geoContains(feature,p));
  // Concave/coastal regions and island groups can have an offshore centroid.
  // Pick a real interior point once, not a new location on every zoom frame.
  if(!anchor){
   const bounds=d3.geoBounds(feature);let nearest=Infinity;
   for(let i=1;i<20;i++)for(let j=1;j<20;j++){
    const p=[bounds[0][0]+(bounds[1][0]-bounds[0][0])*i/20,bounds[0][1]+(bounds[1][1]-bounds[0][1])*j/20],distance=d3.geoDistance(p,centroid);
    if(distance<nearest&&d3.geoContains(feature,p)){anchor=p;nearest=distance}
   }
  }
  anchor=anchor||centroid;regionLabelAnchors.set(key,anchor);return anchor;
 }
 function button(label,action,small){const b=document.createElement('button');b.type='button';const s=document.createElement('span');s.textContent=label;b.append(s);if(small){const sub=document.createElement('small');if(small==='↗'||small==='●'){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('width','12');svg.setAttribute('height','12');svg.setAttribute('aria-hidden','true');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',small==='↗'?'M5 19 19 5M5 5h14v14':'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8');path.setAttribute('fill',small==='↗'?'none':'currentColor');path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','1.5');svg.append(path);sub.append(svg)}else{sub.textContent=small}b.append(sub)}b.addEventListener('click',action);return b}
 function countryButton(country){
  const b=button(name(country),()=>selectCountry(country),copy[lang()].cityCount(countryCities(country.code).length));
  const label=b.firstElementChild;label.className='travel-country-name';
  if(countryFlags[country.code]){
   const flag=document.createElementNS('http://www.w3.org/2000/svg','svg');
   flag.classList.add('travel-country-flag');flag.dataset.country=country.code;
   flag.setAttribute('viewBox','0 0 640 480');flag.setAttribute('aria-hidden','true');flag.setAttribute('focusable','false');
   flag.innerHTML=countryFlags[country.code];label.prepend(flag);
  }
  return b;
 }
 function renderUI(){
  const c=copy[lang()],country=countryByCode.get(state.country),city=data.cities.find(x=>x.id===state.city);
  section.querySelectorAll('[data-travel-copy]').forEach(e=>e.textContent=c[e.dataset.travelCopy]);
  document.querySelector('[data-travel-nav]').textContent=c.nav;
  canvas.setAttribute('aria-label',`${c.title}. ${state.scene==='globe'?c.drag:c.pan}. ${c.keys}`);
  q('.travel-stage-hint').textContent=state.scene==='globe'?c.drag:country?.hierarchy&&!state.region?(lang()==='zh'?'点击已到访省／州进入 · 点击未到访地区返回':'Tap visited regions to explore · Unvisited regions to go back'):state.country?(lang()==='zh'?'拖动平移 · 双指缩放 · 点击空白处返回':'Drag to pan · Pinch to zoom · Tap blank map to go back'):c.pan;
  stage.classList.toggle('is-globe',state.scene==='globe');canvas.dataset.scene=state.scene;canvas.dataset.country=state.country||'';canvas.dataset.region=state.region||'';canvas.dataset.city=state.city||'';
  backButton.hidden=!state.country;backButton.querySelector('span').textContent=c.back;
  worldButton.querySelector('span').textContent=state.scene==='globe'?c.map:c.globe;
  const rotationPaused=state.paused||reduce.matches;
  pauseButton.hidden=state.scene!=='globe';pauseButton.querySelector('span').textContent=rotationPaused?c.play:c.pause;
  pauseButton.querySelector('path').setAttribute('d',rotationPaused?'M9 5 19 12 9 19Z':'M8 5v14M16 5v14');
  pauseButton.setAttribute('aria-pressed',String(rotationPaused));pauseButton.disabled=reduce.matches;
  section.querySelectorAll('[data-zoom]').forEach(b=>b.setAttribute('aria-label',Number(b.dataset.zoom)>0?c.zoomIn:c.zoomOut));
  const crumbs=q('.travel-breadcrumbs');crumbs.setAttribute('aria-label',lang()==='zh'?'当前位置':'Breadcrumb');crumbs.replaceChildren(button(c.world,()=>goWorld(state.scene==='globe'?'globe':'map')));
  if(country){crumbs.append(document.createTextNode(' / '),button(name(country),()=>selectCountry(country)))}
  if(state.region){crumbs.append(document.createTextNode(' / '),button(name(regionData(state.country,state.region)),()=>selectRegion(state.region)))}
  if(city){const s=document.createElement('span');s.textContent=name(city);crumbs.append(document.createTextNode(' / '),s)}
  regionSwitcher.hidden=!(country?.hierarchy&&state.region);
  regionSwitcher.querySelector('label').textContent=lang()==='zh'?'切换省 / 州':'Switch province / state';
  regionSelect.replaceChildren();
  if(!regionSwitcher.hidden){
   visitedRegions(country.code).forEach(id=>{const option=document.createElement('option');option.value=id;option.textContent=name(regionData(country.code,id));regionSelect.append(option)});
   regionSelect.value=state.region;
  }
  list.replaceChildren();list.classList.toggle('is-country-list',!country);q('.travel-selected-city').textContent=city?`${name(city)} · ${name(countryByCode.get(city.country))}`:'';
  if(!country){
   q('.travel-level').textContent=c.countries;q('.travel-side-title').textContent=c.countryCount(countries.length);
   q('.travel-summary').textContent=`${c.cityCount(data.cities.length)} · ${c.summary}`;
   countries.forEach(place=>list.append(countryButton(place)));
  }else if(country.hierarchy&&!state.region){
   q('.travel-level').textContent=c.regions;q('.travel-side-title').textContent=name(country);
   q('.travel-summary').textContent=lang()==='zh'?'点击已到访省／州的地图区域或名称查看足迹；点击未到访地区返回上一级。':'Select a visited province/state on the map or by name to explore. Tap an unvisited region to go back.';
   visitedRegions(country.code).forEach(id=>list.append(button(name(regionData(country.code,id)),()=>selectRegion(id),c.cityCount(countryCities(country.code).filter(city=>city.region===id).length))));
  }else{
   q('.travel-level').textContent=c.cities;q('.travel-side-title').textContent=state.region?name(regionData(country.code,state.region)):name(country);
   q('.travel-summary').textContent=lang()==='zh'?'点击地点查看足迹；再次点击已选地点，或点击地图空白处，返回上一级。':'Select a place to zoom in. Select it again, or tap blank map space, to go back.';
   countryCities(country.code).filter(city=>!state.region||city.region===state.region).forEach(place=>{const b=button(name(place),()=>selectCity(place),state.city===place.id?'●':'↗');b.setAttribute('aria-current',String(state.city===place.id));b.setAttribute('aria-pressed',String(state.city===place.id));list.append(b)});
  }
  q('.travel-legend span').textContent=c.visited;
  if(!ready)q('.travel-loading').textContent=c.loading;
  updateMarkers();draw();
 }
 function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=()=>{s.remove();reject(new Error(src))};document.head.append(s)})}
 function init(){
  if(ready)return Promise.resolve();if(initPromise)return initPromise;
  q('.travel-loading').hidden=false;
  initPromise=(async()=>{
  try{
   if(!window.d3)await loadScript('assets/vendor/d3.min.js');
   if(!window.topojson)await loadScript('assets/vendor/topojson-client.min.js');
   if(!window.TRAVEL_GEOGRAPHY)await loadScript('assets/atlas/geography.js');
   const g=window.TRAVEL_GEOGRAPHY;
   world=topojson.feature(g.globe,g.globe.objects.countries).features;
   detail=topojson.feature(g.detail,g.detail.objects.countries).features;
   land=topojson.merge(g.globe,g.globe.objects.countries.geometries);borders=topojson.mesh(g.globe,g.globe.objects.countries,(a,b)=>a!==b);
   regions=g.china.features.filter(f=>f.geometry).map(f=>({...f,id:String(f.properties.adcode),country:'CN'}));
   // D3 spherical polygons use clockwise exterior rings, unlike many planar GeoJSON sources.
   regions.forEach(f=>{if(d3.geoArea(f)>2*Math.PI){const polygons=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;polygons.forEach(p=>p.forEach(r=>r.reverse()))}});
   regions.push(...topojson.feature(g.usa,g.usa.objects.states).features.map(f=>({...f,country:'US'})));
   graticule=d3.geoGraticule().step([20,20])();
   // Compile geographic paths once. Zooming then uses native Canvas transforms instead of
   // projecting tens of thousands of boundary vertices again on every animation frame.
   for(const country of [null,...countries]){buildMapCache(country);await new Promise(resolve=>setTimeout(resolve,0))}
   readColors();ready=true;q('.travel-loading').hidden=true;resize();renderUI();requestFrame();
  }catch(error){q('.travel-loading').replaceChildren(document.createTextNode(copy[lang()].error));const retry=button(copy[lang()].retry,init);q('.travel-loading').append(retry);console.error('Travel atlas could not load',error)}finally{initPromise=null}
  })();return initPromise;
 }
 function globeScale(){return Math.min(width*.42,height*.41)*globeZoom}
 function mapProjection(cam=camera){return d3.geoMercator().rotate([-cam.center[0],0]).center([0,cam.center[1]]).scale(cam.scale).translate([width/2,height/2]).clipExtent([[0,0],[width,height]]).precision(.6)}
 function worldCamera(){return {center:[0,15],scale:Math.min((width-36)/(2*Math.PI),(height-62)/5.1)}}
 function focusCamera(feature,center,minSpan=false){
  const p=d3.geoMercator().rotate([-center[0],0]).center([0,center[1]]).translate([0,0]).scale(1);
  const bounds=d3.geoPath(p).bounds(feature),dx=bounds[1][0]-bounds[0][0],dy=bounds[1][1]-bounds[0][1];
  let scale=Math.min((width-90*unit)/(dx*1.18),(height-100*unit)/(dy*1.18));
  if(minSpan)scale=Math.min(scale,(width-60)*180/(Math.PI*28),(height-80)*180/(Math.PI*19));
  const offset=[(bounds[0][0]+bounds[1][0])/2,(bounds[0][1]+bounds[1][1])/2];
  const fittedCenter=p.invert(offset);return {center:fittedCenter,scale:Math.max(worldCamera().scale,Math.min(scale,8000*unit))};
 }
 function countryCamera(c){
  if(c.code==='RU')return {center:[90,60],scale:Math.min((width-70)*180/(Math.PI*175),(height-80)*180/(Math.PI*73))};
  if(c.focusBounds){const [[w,s],[e,n]]=c.focusBounds;return focusCamera({type:'Polygon',coordinates:[[[w,s],[w,n],[e,n],[e,s],[w,s]]]},c.center,true)}
  const f=countryFeature(c);return f?focusCamera(f,c.center,c.code!=='CN'&&c.code!=='US'):worldCamera();
 }
 function currentCamera(){
  const c=countryByCode.get(state.country);if(!c)return worldCamera();
  if(state.city){const city=data.cities.find(x=>x.id===state.city),region=state.region&&regionFeature(state.region);const regionScale=region?focusCamera(region,d3.geoCentroid(region),false).scale:0;return {center:city.coordinates,scale:Math.min(16000*unit,Math.max(countryCamera(c).scale,regionScale*1.4,Math.min(width,height)*13))}}
  if(state.region){const f=regionFeature(state.region);if(f)return focusCamera(f,d3.geoCentroid(f),false)}
  return countryCamera(c);
 }
 function resize(){
  const rect=stage.getBoundingClientRect();width=rect.width;height=rect.height;dpr=Math.min(devicePixelRatio||1,1.75);unit=Math.min(2,Math.max(1,width/1000));
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  if(ready){cancelAnimation();camera=currentCamera();draw();updateMarkers();requestFrame()}
 }
 function fillGeometry(path,feature,fill,stroke,line=.6){ctx.beginPath();path(feature);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line;ctx.stroke()}}
 function buildMapCache(country){
  const key=country?.code||'world';if(mapCaches.has(key))return mapCaches.get(key);
  const anchor=country?.center[0]||0,p=d3.geoMercator().rotate([-anchor,0]).translate([0,0]).scale(1).precision(.00003),path=d3.geoPath(p);
  const compile=f=>new Path2D(path(f)||'');
  const cached={anchor,projection:p,grid:compile(graticule),countries:detail.map(f=>({id:Number(f.id),shape:compile(f)})),regions:country?.hierarchy?regions.filter(f=>f.country===country.code).map(f=>({id:String(f.id),shape:compile(f)})):[]};
  mapCaches.set(key,cached);return cached;
 }
 function fillCached(shape,fill,stroke,line=.6){if(fill){ctx.fillStyle=fill;ctx.fill(shape)}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=line/camera.scale;ctx.stroke(shape)}}
 function pointVisible(coordinates,p=projection){if(state.scene==='globe')return d3.geoDistance(coordinates,p.invert([width/2,height/2]))<Math.PI/2-.01;const v=p(coordinates);return v&&v[0]>12&&v[0]<width-12&&v[1]>12&&v[1]<height-45}
 const palettes = {
  light: {
   seaLight:'#fdfdfa', sea:'#eeede9', seaDark:'#deddd8', rim:'#aaa8a17a', grid:'#4947422c',
   land:'#c3c2bb', boundary:'#fbfaf4ad', visited:'#575751'
  },
  dark: {
   seaLight:'#474745', sea:'#2e2e2c', seaDark:'#222220', rim:'#deddd452', grid:'#fffef626',
   land:'#63635f', boundary:'#201f1d91', visited:'#cccbc2'
  }
 };
 // Read the site colors only when the theme changes, outside the animation loop.
 let accent, ink, activeLand;
 function readColors(){
  const style=getComputedStyle(section);
  accent=style.getPropertyValue('--accent').trim();
  ink=style.getPropertyValue('--on-accent').trim();
  // Keep a visible contrast between the city dots and the land below them.
  activeLand=d3.interpolateRgb(style.getPropertyValue('--paper').trim(),accent)(.42);
 }
 function draw(){
  if(!ready||!ctx)return;
  const palette = palettes[document.documentElement.dataset.theme] || palettes.light;
  ctx.clearRect(0,0,width,height);
  if(state.scene==='globe'){
   const scale=globeScale();projection=d3.geoOrthographic().rotate(rotation).scale(scale).translate([width/2,height/2]).precision(.7);
   const path=d3.geoPath(projection,ctx);
   ctx.save();ctx.beginPath();ctx.arc(width/2,height/2,scale+2,0,2*Math.PI);ctx.shadowColor='#16151424';ctx.shadowBlur=18*unit;ctx.strokeStyle=palette.rim;ctx.lineWidth=1.2*unit;ctx.stroke();ctx.restore();
   const sea=ctx.createRadialGradient(width*.38,height*.30,scale*.12,width/2,height/2,scale);sea.addColorStop(0,palette.seaLight);sea.addColorStop(.7,palette.sea);sea.addColorStop(1,palette.seaDark);
   fillGeometry(path,{type:'Sphere'},sea,palette.rim);fillGeometry(path,graticule,null,palette.grid,.6);
   fillGeometry(path,land,palette.land,palette.boundary,.5);
   countries.forEach(c=>{const f=world.find(x=>Number(x.id)===Number(c.id));if(f)fillGeometry(path,f,palette.visited,palette.boundary,.75)});
   fillGeometry(path,borders,null,palette.boundary,.5);
   const shade=ctx.createRadialGradient(width*.35,height*.26,scale*.1,width/2,height/2,scale);shade.addColorStop(0,'#ffffff09');shade.addColorStop(.65,'#00000000');shade.addColorStop(1,'#17151137');fillGeometry(path,{type:'Sphere'},shade);
   ctx.save();
   ctx.fillStyle=accent;ctx.strokeStyle=ink;ctx.lineWidth=1.1*unit;
   data.cities.forEach(city=>{
    if(!pointVisible(city.coordinates))return;
    const [x,y]=projection(city.coordinates);
    ctx.beginPath();ctx.arc(x,y,2.85*unit,0,Math.PI*2);ctx.fill();ctx.stroke();
   });
   ctx.restore();
   canvas.dataset.longitude=rotation[0].toFixed(3);
  }else{
   projection=mapProjection();const selected=countryByCode.get(state.country),cached=buildMapCache(selected);
   const longitude=((camera.center[0]-cached.anchor+540)%360)-180;
   const centerX=longitude*Math.PI/180,centerY=-Math.log(Math.tan(Math.PI/4+camera.center[1]*Math.PI/360));
   ctx.save();ctx.translate(width/2,height/2);ctx.scale(camera.scale,camera.scale);ctx.translate(-centerX,-centerY);
   ctx.beginPath();ctx.rect(centerX-Math.PI,-Math.PI,2*Math.PI,2*Math.PI);ctx.clip();
   for(const shift of [-2*Math.PI,0,2*Math.PI]){
    const halfWidth=Math.min(Math.PI,width/(2*camera.scale));if(shift+Math.PI<=centerX-halfWidth||shift-Math.PI>=centerX+halfWidth)continue;
    ctx.save();ctx.translate(shift,0);fillCached(cached.grid,null,palette.grid,.6);
    cached.countries.forEach(f=>{
     const visited=countries.some(c=>Number(c.id)===f.id),active=selected&&Number(selected.id)===f.id;
     fillCached(f.shape,active?activeLand:visited?palette.visited:palette.land,active?accent:palette.boundary,.65);
    });
    if(state.country&&selected?.hierarchy){
     const visited=visitedRegions(state.country);
     cached.regions.forEach(f=>{
      const active=f.id===state.region;
      fillCached(f.shape,active?activeLand:visited.includes(f.id)?palette.visited:palette.land,active?accent:palette.boundary,.75);
     });
    }ctx.restore();
   }
   ctx.restore();
  }
 }
 function updateMarkers(){
  if(!ready||state.scene==='globe'){markers.replaceChildren();hitPoints=[];return}
  projection=mapProjection();const c=countryByCode.get(state.country);let points=[];
  if(c?.hierarchy&&!state.region){
   visitedRegions(c.code).forEach(id=>{const f=regionFeature(id);if(!f)return;points.push({type:'region',id,name:name(regionData(c.code,id)),coordinates:regionLabelAnchor(f)})});
  }
  if(state.country){
   data.cities.forEach(city=>{
    if(city.country===state.country&&c?.hierarchy&&!state.region)return;
    if(city.country===state.country&&state.region&&city.region!==state.region)return;
    points.push({type:'city',id:city.id,name:name(city),coordinates:city.coordinates,city});
   });
  }
  // Give the selected place and current region priority over neighboring visits.
  const priority=point=>point.id===state.city?0:point.type==='region'||point.city?.country===state.country?1:2;
  points.sort((a,b)=>priority(a)-priority(b));
  markers.replaceChildren();hitPoints=[];const placed=[],pinItems=[];
  const leaders=document.createElementNS('http://www.w3.org/2000/svg','svg');leaders.setAttribute('viewBox',`0 0 ${width} ${height}`);leaders.classList.add('travel-pin-leaders');leaders.setAttribute('aria-hidden','true');markers.append(leaders);
  points.filter(point=>pointVisible(point.coordinates)).forEach(point=>{
   const xy=projection(point.coordinates),b=document.createElement('button');b.type='button';b.className='travel-pin'+(point.type==='region'?' region-pin':'');
   b.style.left=xy[0]+'px';b.style.top=xy[1]+'px';b.setAttribute('aria-label',point.name);b.dataset.place=point.id;
   if(point.type==='city'){const active=point.id===state.city;b.setAttribute('aria-current',String(active));b.setAttribute('aria-pressed',String(active));if(active)b.title=lang()==='zh'?'再次点击返回上一级':'Select again to go back'}
   const dot=document.createElement('span');dot.className='pin-dot';b.append(dot);
   // Neighboring countries keep clickable coordinates, but no visual city label.
   let label=null;
   if(point.type==='region'||point.city?.country===state.country){label=document.createElement('span');label.className='pin-name';label.textContent=point.name;b.append(label)}
   b.addEventListener('click',()=>point.type==='region'?selectRegion(point.id):selectCity(point.city));markers.append(b);
   pinItems.push({point,xy,b,label});
   hitPoints.push({...point,xy});
  });
  // Batch DOM measurements, then place every label without covering a neighboring coordinate.
  const labeledItems=pinItems.filter(item=>item.label);
  const regionalCache=c?.hierarchy&&mapCaches.get(c.code),regionalCenter=regionalCache?.projection(camera.center),regionShapes=new Map(regionalCache?regionalCache.regions.map(f=>[f.id,f.shape]):[]);
  const insideRegion=(id,x,y)=>regionalCenter&&regionLabelContext.isPointInPath(regionShapes.get(id),regionalCenter[0]+(x-width/2)/camera.scale,regionalCenter[1]+(y-height/2)/camera.scale);
  labeledItems.forEach(item=>{item.labelWidth=item.label.offsetWidth;item.labelHeight=item.label.offsetHeight});
  // Reserve nearby space for the smallest/densest regions first. Larger regions
  // can accommodate a small local adjustment without sending names across a map.
  labeledItems.forEach(item=>{item.density=pinItems.filter(p=>p!==item&&Math.hypot(p.xy[0]-item.xy[0],p.xy[1]-item.xy[1])<45*unit).length});
  labeledItems.sort((a,b)=>a.point.type==='region'&&b.point.type==='region'?b.density-a.density||a.labelWidth-b.labelWidth:0);
  labeledItems.forEach(({point,xy,b,label,labelWidth,labelHeight})=>{
   let position=null;
   const isRegion=point.type==='region',candidates=[];
   if(isRegion){
    candidates.push({x:0,y:-labelHeight/2});
    for(const gap of [5,13,23,35].map(n=>n*unit)){
     const side=labelWidth/2+gap,top=-labelHeight-gap,bottom=gap;
     candidates.push({x:0,y:top},{x:0,y:bottom},{x:side,y:-labelHeight/2},{x:-side,y:-labelHeight/2},
      {x:side*.7,y:top},{x:-side*.7,y:top},{x:side*.7,y:bottom},{x:-side*.7,y:bottom});
    }
    // Prefer names whose centers remain inside their actual province/state.
    // Native cached paths keep this cheap enough for smooth zoom frames.
    candidates.forEach(p=>{const x=Math.max(-xy[0]+labelWidth/2+5,Math.min(p.x,width-xy[0]-labelWidth/2-5));p.outside=!insideRegion(point.id,xy[0]+x,xy[1]+p.y+labelHeight/2)});
    candidates.sort((a,b)=>Number(a.outside)-Number(b.outside)||Math.hypot(a.x,a.y+labelHeight/2)-Math.hypot(b.x,b.y+labelHeight/2));
   }else{
    for(let ring=0;ring<8;ring++)for(const y of [12+ring*(labelHeight+6),-labelHeight-12-ring*(labelHeight+6)])for(const x of [0,labelWidth*.65+10,-labelWidth*.65-10,labelWidth*1.3+20,-labelWidth*1.3-20])candidates.push({x,y});
   }
   for(const candidate of candidates){
    const x=Math.max(-xy[0]+labelWidth/2+5,Math.min(candidate.x,width-xy[0]-labelWidth/2-5)),y=candidate.y;
    const rect={left:xy[0]+x-labelWidth/2,right:xy[0]+x+labelWidth/2,top:xy[1]+y,bottom:xy[1]+y+labelHeight};
    const gap=isRegion?2:4,gapY=isRegion?2:3,pointGap=isRegion?3:7;
    const overlapsLabel=placed.some(r=>rect.left<r.right+gap&&rect.right>r.left-gap&&rect.top<r.bottom+gapY&&rect.bottom>r.top-gapY);
    const overlapsPoint=pinItems.some(p=>p.point.id!==point.id&&p.xy[0]>rect.left-pointGap&&p.xy[0]<rect.right+pointGap&&p.xy[1]>rect.top-pointGap&&p.xy[1]<rect.bottom+pointGap);
    const tooFar=isRegion&&Math.hypot(x,y+labelHeight/2)>(width<400?58:68)*unit;
    if(rect.bottom<height-42&&rect.top>5&&!overlapsLabel&&!overlapsPoint&&!tooFar){position={x,y,rect};break}
   }
   if(!position){
    // A dense small-screen view must not stack unreadable labels. Keep every
    // point accessible; its name appears on hover/focus or after selecting it.
    b.classList.add('is-unlabeled');
    const x=Math.max(-xy[0]+labelWidth/2+5,Math.min(0,width-xy[0]-labelWidth/2-5));position={x,y:Math.max(5-xy[1],Math.min(isRegion?-labelHeight/2:12,height-44-xy[1]-labelHeight))};
   }
   const {x,y,rect}=position;if(rect)placed.push(rect);label.style.top=(y+b.offsetHeight/2)+'px';label.style.left=`calc(50% + ${x}px)`;
   const centered=isRegion&&Math.abs(x)<1&&Math.abs(y+labelHeight/2)<1;b.classList.toggle('is-centered',centered);
   if(rect&&!centered&&(x||Math.abs(y)>20||isRegion)){
    const line=document.createElementNS('http://www.w3.org/2000/svg','line');line.setAttribute('x1',xy[0]);line.setAttribute('y1',xy[1]);
    line.setAttribute('x2',Math.max(rect.left,Math.min(xy[0],rect.right)));line.setAttribute('y2',Math.max(rect.top,Math.min(xy[1],rect.bottom)));leaders.append(line);
   }
  });
 }
 function cancelAnimation(){if(animation){const old=animation;animation=null;old.resolve(false)}}
 function tween(duration,step){
  cancelAnimation();if(reduce.matches){step(1);draw();updateMarkers();return Promise.resolve(true)}
  return new Promise(resolve=>{animation={start:performance.now(),duration,step,resolve};requestFrame()});
 }
 function requestFrame(){if(!frame&&ready&&!document.hidden)frame=requestAnimationFrame(tick)}
 function tick(time){
  frame=0;const dt=Math.min(50,lastTime?time-lastTime:16);lastTime=time;
  if(animation){const a=animation,t=Math.min(1,(time-a.start)/a.duration);a.step(1-Math.pow(1-t,3));draw();updateMarkers();if(t===1){animation=null;a.resolve(true)}}
  else if(state.scene==='globe'&&visible&&!state.paused&&!reduce.matches&&!pointers.size){
   // Positive longitude rotation moves surface points eastward, counterclockwise from north.
   rotation[0]+=dt*.0024*Math.min(1,(time-resumeAt)/650);rotation[0]=((rotation[0]+180)%360+360)%360-180;draw();
  }
  if(animation||(state.scene==='globe'&&visible&&!state.paused&&!reduce.matches&&!pointers.size))requestFrame();
 }
 function changeScene(scene){state.scene=scene;stage.classList.remove('is-changing');void stage.offsetWidth;stage.classList.add('is-changing');stage.addEventListener('animationend',()=>stage.classList.remove('is-changing'),{once:true});renderUI()}
 async function zoomTo(target){
  const old={center:[...camera.center],scale:camera.scale};const delta=((target.center[0]-old.center[0]+540)%360)-180;
  await tween(850,t=>{camera={center:[old.center[0]+delta*t,old.center[1]+(target.center[1]-old.center[1])*t],scale:Math.exp(Math.log(old.scale)+(Math.log(target.scale)-Math.log(old.scale))*t)}});
 }
 async function selectCountry(c){
  await init();if(!ready)return;
  if(!state.country)state.worldScene=state.scene;
  state.country=c.code;state.region=null;state.city=null;tooltip.hidden=true;renderUI();
  if(state.scene==='globe'){
   const old=[...rotation],delta=((-c.center[0]-old[0]+540)%360)-180,oldZoom=globeZoom;
   const completed=await tween(500,t=>{rotation=[old[0]+delta*t,old[1]+(-c.center[1]-old[1])*t,0];globeZoom=oldZoom+(1.12-oldZoom)*t});
   if(!completed)return;camera=worldCamera();changeScene('map');
  }
  await zoomTo(countryCamera(c));renderUI();
 }
 async function selectRegion(id){
  if(!ready||!state.country)return;state.region=String(id);state.city=null;tooltip.hidden=true;renderUI();await zoomTo(currentCamera());renderUI();
 }
 async function selectCity(city){
  if(!ready)return;
  if(state.city===city.id)return back();
  if(!state.country)state.worldScene=state.scene;
  tooltip.hidden=true;
  state.country=city.country;state.region=countryByCode.get(city.country)?.hierarchy?city.region||null:null;state.city=city.id;
  if(state.scene==='globe'){camera=worldCamera();changeScene('map')}
  renderUI();await zoomTo(currentCamera());renderUI();
 }
 async function goWorld(scene='globe'){
  await init();if(!ready)return;cancelAnimation();state.worldScene=scene;state.country=null;state.region=null;state.city=null;tooltip.hidden=true;
  if(scene==='globe'){globeZoom=1;resumeAt=performance.now();changeScene('globe');requestFrame()}
  else{if(state.scene==='globe'){camera=worldCamera();changeScene('map')}renderUI();await zoomTo(worldCamera())}
  renderUI();
 }
 async function back(){
  if(!ready||!state.country)return;tooltip.hidden=true;
  if(state.city)state.city=null;else if(state.region)state.region=null;else{return goWorld(state.worldScene)}
  renderUI();await zoomTo(currentCamera());renderUI();
 }
 function zoomBy(factor){if(!ready)return;cancelAnimation();if(state.scene==='globe'){globeZoom=Math.max(.7,Math.min(1.45,globeZoom*factor));draw()}else{camera.scale=Math.max(worldCamera().scale*.7,Math.min(16000*unit,camera.scale*factor));draw();updateMarkers()}}
 function pointerPosition(e){const r=canvas.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]}
 function hitCountry(xy){if(!ready)return null;if(state.scene==='globe'&&Math.hypot(xy[0]-width/2,xy[1]-height/2)>globeScale())return null;const ll=projection.invert(xy);if(!ll||!ll.every(Number.isFinite))return null;return countries.find(c=>{const f=(state.scene==='globe'?world:detail).find(f=>Number(f.id)===Number(c.id));return f&&d3.geoContains(f,ll)})}
 function hitRegion(xy){
  if(!ready||state.scene!=='map'||!countryByCode.get(state.country)?.hierarchy)return null;
  const ll=projection.invert(xy);if(!ll||!ll.every(Number.isFinite))return null;
  const visited=visitedRegions(state.country);
  return regions.find(f=>f.country===state.country&&visited.includes(String(f.id))&&d3.geoContains(f,ll))||null;
 }
 function mapClick(xy){
  // Visited region polygons enter/switch regions at every map level.
  // Unvisited regions and other blank space fall through to one-level back.
  const region=hitRegion(xy);
  if(region&&String(region.id)!==state.region)return selectRegion(String(region.id));
  const c=hitCountry(xy);if(c&&c.code!==state.country)return selectCountry(c);
  if(state.country)return back();
 }
 canvas.addEventListener('pointerdown',e=>{
  if(!ready)return;canvasTap=null;cancelAnimation();tooltip.hidden=true;canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,pointerPosition(e));
  gesture={start:pointerPosition(e),last:pointerPosition(e),moved:false,distance:pointers.size===2?Math.hypot(...[...pointers.values()][0].map((v,i)=>v-[...pointers.values()][1][i])):null};canvas.classList.add('is-dragging');
 });
 canvas.addEventListener('pointermove',e=>{
  if(!ready)return;const xy=pointerPosition(e);
  if(pointers.has(e.pointerId)){
   const old=pointers.get(e.pointerId);pointers.set(e.pointerId,xy);const dx=xy[0]-old[0],dy=xy[1]-old[1];
   if(Math.hypot(xy[0]-gesture.start[0],xy[1]-gesture.start[1])>5)gesture.moved=true;
   if(pointers.size===2){gesture.moved=true;const p=[...pointers.values()],distance=Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]);if(gesture.distance)zoomBy(distance/gesture.distance);gesture.distance=distance}
   else if(state.scene==='globe'){rotation[0]+=dx*.22;rotation[1]=Math.max(-70,Math.min(70,rotation[1]-dy*.22));draw()}
   else{camera.center=projection.invert([width/2-dx,height/2-dy]);camera.center[1]=Math.max(-75,Math.min(75,camera.center[1]));draw();updateMarkers()}
  }else if(e.pointerType==='mouse'){
   const region=hitRegion(xy),place=region?regionData(state.country,String(region.id)):hitCountry(xy);
   tooltip.hidden=!place;if(place){tooltip.textContent=name(place);tooltip.style.left=Math.min(width-tooltip.offsetWidth-9,xy[0]+13)+'px';tooltip.style.top=Math.max(7,xy[1]-36)+'px'}
  }
 });
 function release(e){
  if(!pointers.has(e.pointerId))return;const xy=pointerPosition(e),clicked=gesture&&!gesture.moved&&pointers.size===1;pointers.delete(e.pointerId);
  if(!pointers.size){canvasTap=clicked?{time:performance.now()}:null;canvas.classList.remove('is-dragging');resumeAt=performance.now();lastTime=0;requestFrame();if(clicked){if(state.scene==='globe'){const c=hitCountry(xy);if(c)selectCountry(c)}else mapClick(xy)}}
  else if(gesture){gesture.moved=true;gesture.distance=null}
 }
 canvas.addEventListener('pointerup',release);
 // Canvas taps activate immediately on pointerup, including after a pinch.
 // Consume only that gesture's following native click: new markers must not
 // receive a second activation. A fresh pointerdown always permits a new action.
 document.addEventListener('pointerdown',()=>{canvasTap=null},{capture:true});
 stage.addEventListener('click',e=>{const tap=canvasTap;canvasTap=null;if(!tap||!e.detail||performance.now()-tap.time>600)return;e.preventDefault();e.stopImmediatePropagation()},{capture:true});
 canvas.addEventListener('pointercancel',e=>{canvasTap=null;pointers.delete(e.pointerId);canvas.classList.remove('is-dragging');resumeAt=performance.now();requestFrame()});canvas.addEventListener('pointerleave',()=>tooltip.hidden=true);
 canvas.addEventListener('keydown',e=>{
  if(e.key==='Escape'){e.preventDefault();back();return}
  if(['+','=','-'].includes(e.key)){e.preventDefault();zoomBy(e.key==='-'?.85:1.18);return}
  if(e.key===' '&&state.scene==='globe'){e.preventDefault();pauseButton.click();return}
  const deltas={ArrowLeft:[-25,0],ArrowRight:[25,0],ArrowUp:[0,-25],ArrowDown:[0,25]};if(!deltas[e.key]||!ready)return;
  e.preventDefault();cancelAnimation();const [dx,dy]=deltas[e.key];if(state.scene==='globe'){rotation[0]+=dx*.22;rotation[1]=Math.max(-70,Math.min(70,rotation[1]-dy*.22));draw()}else{camera.center=projection.invert([width/2-dx,height/2-dy]);draw();updateMarkers()}
 });
 backButton.addEventListener('click',back);worldButton.addEventListener('click',()=>goWorld(state.scene==='globe'?'map':'globe'));
 regionSelect.addEventListener('change',()=>{if(regionSelect.value!==state.region)selectRegion(regionSelect.value)});
 pauseButton.addEventListener('click',()=>{state.paused=!state.paused;resumeAt=performance.now();renderUI();requestFrame()});
 section.querySelectorAll('[data-zoom]').forEach(b=>b.addEventListener('click',()=>zoomBy(Number(b.dataset.zoom)>0?1.2:1/1.2)));
 new ResizeObserver(resize).observe(stage);
 const visibility=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){lastTime=0;requestFrame()}},{threshold:.05});visibility.observe(stage);
 const loader=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){init();loader.disconnect()}},{rootMargin:'400px'});loader.observe(section);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0}else{lastTime=0;requestFrame()}});
 reduce.addEventListener('change',()=>{renderUI();requestFrame()});new MutationObserver(renderUI).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 // A paused globe or flat map has no pending animation frame.
 new MutationObserver(()=>{if(ready){readColors();draw()}}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 renderUI();
})();
