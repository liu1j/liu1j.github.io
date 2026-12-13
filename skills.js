(() => {
 const entries = [
  ['Python','Python','python.svg'],['Wind','Wind','wind.png'],
  ['Excel','Excel','microsoftexcel.svg'],['PowerPoint','PowerPoint','microsoftpowerpoint.svg'],
  ['Word','Word','microsoftword.svg'],['SQL','SQL','database.svg'],
  ['C++','C++','cplusplus.svg'],['R','R','r.svg'],['Java','Java','java.svg'],
  ['JavaScript','JavaScript','javascript.svg'],['MATLAB','MATLAB','matlab.svg'],
  ['EViews','EViews','eviews.png'],['Stata','Stata','stata.svg'],
  ['摄影','Photography','camera.svg'],['剪辑','Video editing','clapperboard.svg'],
  ['普通话','Mandarin','languages.svg','中'],['英语','English','languages.svg','EN']
 ];
 const copy={
  zh:{nav:'工具箱',title:'我的工具箱',intro:'从写代码、看市场，到拍照和剪片。',hint:'选择图标查看名称，点击文件夹可以收放。',open:'打开工具箱',close:'收起工具箱',idle:'技能与工具'},
  en:{nav:'Toolkit',title:'Skills & tools',intro:'For code, markets, photographs and film.',hint:'Select an icon to see its name. Use the folder to gather or reveal them.',open:'Open toolkit',close:'Close toolkit',idle:'In my toolkit'}
 };
 const section=document.createElement('section');section.id='skills';section.className='skills-section container chapter';section.setAttribute('aria-labelledby','skills-title');
 section.innerHTML=`<div class="skills-heading section-heading"><div><p class="eyebrow">05 <span></span> TOOLKIT</p><h2 id="skills-title"></h2></div><p class="skills-intro note"></p></div>
 <div class="skills-stage"><div class="toolbox-halo" aria-hidden="true"></div>
 <button class="toolbox" type="button" aria-controls="skill-items" aria-expanded="false">
 <svg viewBox="0 0 220 176" aria-hidden="true"><defs>
 <linearGradient id="back" x2=".3" y2="1"><stop stop-color="#d1a56c"/><stop offset="1" stop-color="#8c4f26"/></linearGradient>
 <linearGradient id="front" x2="0" y2="1"><stop stop-color="#e5b477"/><stop offset="1" stop-color="#ba743d"/></linearGradient>
 </defs>
 <path d="M23 142 15 35Q14 22 28 22h49q8 0 14 7l8 9h91q15 0 14 15l-7 89Z" fill="url(#back)"/>
 <g class="papers">
  <rect x="36" y="46" width="150" height="88" rx="7" fill="#d3d1c8" transform="rotate(5 110 125)"/>
  <rect x="35" y="49" width="150" height="90" rx="7" fill="white" transform="rotate(-8 110 125)"/>
  <path d="m51 72 108-15m-106 25 63-9" stroke="#ccc9c1" stroke-width="4" stroke-linecap="round"/>
 </g>
 <g class="toolbox-lid">
  <path d="M21 149 10 73q-2-13 11-13h178q13 0 11 13l-11 76q-2 12-14 12H35q-12 0-14-12" fill="url(#front)" stroke="#daab77" stroke-width="1"/>
  <use href="#brand" x="86" y="85" width="48" height="50" fill="white" opacity=".94"/>
 </g></svg>
 <span class="toolbox-action"></span></button>
 <div class="skill-items" id="skill-items"></div></div>
 <div class="skill-readout" role="status" aria-live="polite"><span class="skill-readout-label"></span><p class="skill-readout-name"></p></div>
 <p class="skills-hint"></p>`;
 document.getElementById('journey').after(section);
 const stage=section.querySelector('.skills-stage'),items=section.querySelector('.skill-items'),box=section.querySelector('.toolbox');
 const mobile=matchMedia('(max-width:600px)');
 let opened=false,interacted=false,selected=-1;
 const lang=()=>document.documentElement.lang.startsWith('zh')?'zh':'en';
 const buttons=entries.map((entry,i)=>{
  const button=document.createElement('button');button.type='button';button.className='skill-token';button.tabIndex=-1;
  button.style.setProperty('--delay',`${i*22}ms`);button.style.setProperty('--tilt',`${[ -7,5,-3,7,-5][i%5]}deg`);
  const image=document.createElement('img');image.src=`assets/skills/${entry[2]}`;image.alt='';image.width=36;image.height=36;
  button.append(image);
  if(entry[3]){
   const badge=document.createElement('span');badge.className='skill-language';
   badge.textContent=entry[3];badge.lang=entry[3]==='EN'?'en':'zh-CN';button.append(badge);
  }
  button.addEventListener('click',()=>{selected=i;render()});items.append(button);return button;
 });
 function render(){
  const c=copy[lang()];section.querySelector('#skills-title').textContent=c.title;
  document.querySelector('[data-skills-nav]').textContent=c.nav;
  section.querySelector('.skills-intro').textContent=c.intro;section.querySelector('.skills-hint').textContent=c.hint;
  box.setAttribute('aria-label',opened?c.close:c.open);box.setAttribute('aria-expanded',String(opened));
  section.querySelector('.toolbox-action').textContent=opened?c.close:c.open;
  section.querySelector('.skill-readout-label').textContent=selected<0?String(entries.length):String(selected+1).padStart(2,'0')+' / '+entries.length;
  section.querySelector('.skill-readout-name').textContent=selected<0?c.idle:entries[selected][lang()==='zh'?0:1];
  buttons.forEach((button,i)=>{button.setAttribute('aria-label',entries[i][lang()==='zh'?0:1]);button.setAttribute('aria-pressed',String(selected===i));button.tabIndex=opened?0:-1;button.setAttribute('aria-hidden',String(!opened))});
 }
 function toggle(value){opened=value;stage.classList.toggle('is-open',opened);if(!opened){selected=-1;if(items.contains(document.activeElement))box.focus()}render()}
 box.addEventListener('click',()=>{interacted=true;toggle(!opened)});
 section.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened){interacted=true;toggle(false)}});
 function layout(){
  const positions=mobile.matches?
   [[14,10],[38,10],[62,10],[86,10],[14,24],[38,24],[62,24],[86,24],[12,43],[88,43],[14,73],[38,73],[62,73],[86,73],[22,89],[50,89],[78,89]]:
   [[16,13],[33,10],[50,12],[67,10],[84,13],[10,38],[29,35],[71,35],[90,38],[12,68],[29,69],[71,69],[88,68],[23,87],[41,87],[59,87],[77,87]];
  const {width,height}=stage.getBoundingClientRect();
  buttons.forEach((button,i)=>{button.style.setProperty('--x',`${(positions[i][0]-50)*width/100}px`);button.style.setProperty('--y',`${(positions[i][1]-50)*height/100}px`)});
 }
 new ResizeObserver(layout).observe(stage);mobile.addEventListener('change',layout);
 const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)&&!interacted){toggle(true);observer.disconnect()}},{threshold:.25});observer.observe(stage);
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 layout();render();
})();
