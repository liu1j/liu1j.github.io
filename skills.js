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
 const copy = {
  zh:{nav:'工具箱',title:'我的工具箱',intro:'从写代码、看市场，到拍照和剪片。',open:'打开工具箱',close:'收起工具箱',idle:'技能与工具'},
  en:{nav:'Toolkit',title:'Skills & tools',intro:'For code, markets, photographs and film.',open:'Open toolkit',close:'Close toolkit',idle:'Skills & tools'}
 };
 const section = document.createElement('section');
 section.id = 'skills';
 section.className = 'skills-section container chapter';
 section.setAttribute('aria-labelledby','skills-title');
 section.innerHTML = `
  <div class="skills-heading section-heading">
   <div><p class="eyebrow">05 <span></span> TOOLKIT</p><h2 id="skills-title"></h2></div>
   <p class="skills-intro note"></p>
  </div>
  <div class="skills-stage">
   <svg class="folder-layer folder-back" viewBox="0 0 300 230" aria-hidden="true">
    <defs>
     <linearGradient id="folder-spine" x2=".4" y2="1">
      <stop stop-color="var(--folder-edge)"/>
      <stop offset=".72" stop-color="var(--folder-inside)"/>
     </linearGradient>
    </defs>
    <path d="M17 198 9 32Q8 15 26 15H96Q105 15 111 22L125 36H276Q292 36 291 52L283 198Q282 215 266 215H34Q18 215 17 198Z" fill="url(#folder-spine)"/>
    <g class="folder-pages">
     <rect x="33" y="46" width="234" height="142" rx="7" fill="#d7d7d5" transform="rotate(2 150 155)"/>
     <rect x="32" y="48" width="236" height="147" rx="7" fill="#f8f8f3" transform="rotate(-3 150 155)"/>
     <path d="M53 72h66M53 82h117" stroke="#c0c0bf" stroke-width="3" transform="rotate(-3 150 155)"/>
    </g>
   </svg>
   <button class="toolbox" type="button" aria-controls="skill-items" aria-expanded="false">
    <span class="folder-layer folder-front" aria-hidden="true">
     <svg class="toolbox-lid" viewBox="0 0 300 230">
      <defs>
       <linearGradient id="folder-face" x1=".2" y1="0" x2=".55" y2="1">
        <stop stop-color="var(--folder-light)"/>
        <stop offset=".38" stop-color="var(--folder-face)"/>
        <stop offset="1" stop-color="var(--folder-shade)"/>
       </linearGradient>
      </defs>
      <path d="M14 200 3 78Q1 62 18 62H282Q299 62 297 78L286 200Q285 216 268 216H32Q15 216 14 200Z" fill="url(#folder-face)" stroke="var(--folder-edge)" stroke-width=".8"/>
      <path d="M5 80Q2 64 19 64H281Q298 64 295 80" stroke="#fff" stroke-opacity=".54" fill="none" stroke-width="1.6"/>
      <use href="#brand" x="123" y="109" width="54" height="57" fill="var(--folder-mark)" opacity=".89"/>
     </svg>
    </span>
    <span class="toolbox-action open-label" aria-hidden="true"><span></span><i></i></span>
    <span class="toolbox-action close-label" aria-hidden="true"><span></span><i></i></span>
   </button>
   <div class="skill-items" id="skill-items" inert></div>
  </div>
  <div class="skill-readout" role="status" aria-live="polite" aria-atomic="true">
   <span class="skill-readout-label"></span><span class="skill-readout-name"></span>
  </div>`;
 document.getElementById('journey').after(section);
 const stage = section.querySelector('.skills-stage');
 const items = section.querySelector('.skill-items');
 const box = section.querySelector('.toolbox');
 const language = () => document.documentElement.lang.startsWith('zh') ? 'zh' : 'en';
 let opened = false, selected = -1;

 // Final centers in percentages of the stage. Alternate sides as the tools emerge.
 const desktop = [[16,14],[33,10],[50,12],[67,10],[84,14],[9,39],[29,35],[71,35],[91,39],
                  [12,66],[30,65],[70,65],[88,66],[23,86],[41,89],[59,89],[77,86]];
 const compact = [[14,9],[38,9],[62,9],[86,9],[14,24],[38,24],[62,24],[86,24],[12,45],
                  [88,45],[14,74],[38,74],[62,74],[86,74],[22,93],[50,93],[78,93]];
 const order = [5,2,0,1,6,9,4,3,10,12,7,8,11,15,13,14,16];
 stage.style.setProperty('--last-tool', entries.length-1);
 const buttons = entries.map(([, , source, badgeText], i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'skill-token';
  button.style.setProperty('--order', order[i]);
  button.style.setProperty('--tilt', [-6,4,-3,5,-4][i%5] + 'deg');
  for (const [name, layout] of [['wide',desktop],['compact',compact]]) {
   const [x,y] = layout[i];
   button.style.setProperty('--'+name+'-x', (x-50)+'cqw');
   button.style.setProperty('--'+name+'-y', (y-50)+'cqh');
  }
  const image = document.createElement('img');
  image.src = 'assets/skills/' + source;
  image.alt = '';
  image.width = image.height = 36;
  button.append(image);
  if (badgeText) {
   const badge = document.createElement('span');
   badge.className = 'skill-language';
   badge.textContent = badgeText;
   badge.lang = badgeText==='EN' ? 'en' : 'zh-CN';
   button.append(badge);
  }
  button.addEventListener('click', () => {
   selected = i;
   render();
  });
  items.append(button);
  return button;
 });

 function render() {
  const lang = language(), name = lang==='zh' ? 0 : 1, c = copy[lang];
  section.querySelector('#skills-title').textContent = c.title;
  document.querySelector('[data-skills-nav]').textContent = c.nav;
  section.querySelector('.skills-intro').textContent = c.intro;
  const action = opened ? c.close : c.open;
  box.setAttribute('aria-label', action);
  box.setAttribute('aria-expanded', String(opened));
  box.querySelector('.open-label span').textContent = c.open;
  box.querySelector('.close-label span').textContent = c.close;
  section.querySelector('.skill-readout-label').textContent = selected<0 ? entries.length : String(selected+1).padStart(2,'0')+' / '+entries.length;
  section.querySelector('.skill-readout-name').textContent = selected<0 ? c.idle : entries[selected][name];
  buttons.forEach((button,i) => {
   button.setAttribute('aria-label', entries[i][name]);
   button.setAttribute('aria-pressed',String(selected===i));
   button.tabIndex = opened ? 0 : -1;
  });
 }

 function toggle(value) {
  if (!value) {
   if (items.contains(document.activeElement)) box.focus({preventScroll:true});
   selected = -1;
  }
  opened = value;
  items.inert = !value;
  stage.classList.toggle('is-open',value);
  render();
 }
 // Observe the fixed stage so shrinking the folder cannot trigger a second toggle.
 let handled = false, openTimer;
 const visibility = new IntersectionObserver(entries => {
  for (const entry of entries) {
   // A thin strip can remain behind the fixed header at the bottom of the page.
   const visible = entry.intersectionRect.height / Math.min(innerHeight, entry.boundingClientRect.height);
   if (!entry.isIntersecting || visible < .3) {
    clearTimeout(openTimer);
    handled = false;
    if (opened) toggle(false);
   } else if (!handled && visible >= .55) {
    handled = true;
    openTimer = setTimeout(() => toggle(true), 380);
   }
  }
 }, {threshold:[0,.1,.15,.2,.25,.3,.35,.4,.45,.5,.55]});
 visibility.observe(stage);
 box.addEventListener('click', () => {
  clearTimeout(openTimer);
  handled = true;
  toggle(!opened);
 });
 section.addEventListener('keydown', e => {
  if(e.key==='Escape') {
   clearTimeout(openTimer);
   handled = true;
   if(opened) toggle(false);
  }
 });
 new MutationObserver(render).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 render();
})();
