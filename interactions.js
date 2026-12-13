(() => {
 const translations = {
  zh: {nav:'联系我',title:'给我写封信',intro:'有想聊的研究、喜欢的照片，或是值得一去的地方？欢迎留言，我会通过邮件回复。',name:'姓名',email:'邮箱',message:'想聊些什么',privacy:'您提供的信息仅用于此次沟通，不会公开展示。点击发送即表示同意将这些信息提交给本站的表单服务用于转达留言。',send:'发送留言',note:'一封邮件，一段新的对话。',unavailable:'留言通道准备中，暂未开放提交。',sending:'正在发送，请稍候…',success:'留言已发送。感谢您的来信，我会通过您填写的邮箱与您联系。',error:'未能确认发送成功，您填写的内容已保留。请稍后重试。',ready:'',namePlaceholder:'如何称呼您',emailPlaceholder:'用于接收我的回复',messagePlaceholder:'写下您的想法，或想与我交流的事情。'},
  en: {nav:'Contact',title:'Say hello',intro:'A research idea, a favorite photograph, or a place worth visiting? Send me a note and I’ll reply by email.',name:'Name',email:'Email',message:'What’s on your mind?',privacy:'Your details are used only for this conversation and will not be displayed publicly. By sending, you agree to share them with this site’s form service to deliver your message.',send:'Send a note',note:'One email. A new conversation.',unavailable:'The message channel is being set up. Submissions are not open yet.',sending:'Sending your note…',success:'Your message has been sent. Thank you — I’ll get in touch at the email address you provided.',error:'Delivery could not be confirmed. Your message is still here; please try again later.',ready:'',namePlaceholder:'How should I address you?',emailPlaceholder:'Where I can reply',messagePlaceholder:'Share an idea or something you’d like to talk about.'}
 };
 const form=document.getElementById('contact-form'),button=document.getElementById('contact-submit'),status=document.getElementById('contact-status');
 const endpoint=window.SITE_CONTACT?.endpoint || '';
 const enabled=window.SITE_CONTACT?.submissionsEnabled === true && /^https:\/\/[^\s]+$/.test(endpoint);
 const hostedCaptcha=window.SITE_CONTACT?.submissionMode === 'hosted-captcha';
 if(enabled && hostedCaptcha){
  form.action=endpoint;form.method='POST';
  translations.zh.note='提交后将前往安全验证页面。';
  translations.en.note='Continue to a secure verification page.';
 }
 let state=enabled?'ready':'unavailable',busy=false;
 const language=()=>document.documentElement.lang.startsWith('zh')?'zh':'en';
 function translate(){
  const copy=translations[language()];
  document.querySelectorAll('[data-contact-copy]').forEach(n=>n.textContent=copy[n.dataset.contactCopy]);
  for(const key of ['name','email','message']) document.getElementById('contact-'+key).placeholder=copy[key+'Placeholder'];
  status.textContent=copy[state];button.disabled=!enabled||busy;
  form.setAttribute('aria-busy',String(busy));
 }
 form.addEventListener('submit',async e=>{
  e.preventDefault();if(!enabled||busy||!form.reportValidity())return;
  if(form.elements._gotcha.value)return;
  const payload={name:form.elements.name.value.trim(),email:form.elements.email.value.trim(),message:form.elements.message.value.trim()};
  if(!payload.name||!payload.message)return;
  if(hostedCaptcha){
   // Submit all named fields (including the honeypot) to Formspree's hosted CAPTCHA flow.
   // Only Formspree can verify the CAPTCHA and confirm delivery; do not show local success.
   HTMLFormElement.prototype.submit.call(form);
   return;
  }
  busy=true;state='sending';translate();
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),20000);
  try{
   const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload),signal:controller.signal});
   if(!response.ok)throw new Error('Submission failed');
   state='success';form.reset();
  }catch(_){state='error'}finally{clearTimeout(timer);busy=false;translate()}
 });
 translate();

  const header = document.querySelector('header');
  const menu = document.querySelector('#menu-toggle');
  const links = [...header.querySelectorAll('nav a')];
  const nav = header.querySelector('nav');
  const sections = links.map(link => document.querySelector(link.hash));
  const hero = sections[0];
  const media = hero.querySelector('.artwork');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width:920px)');

  function showMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    header.classList.toggle('is-open', open);
  }
  menu.addEventListener('click', e => {
    const open = !header.classList.contains('is-open');
    showMenu(open);
    if (open && e.detail === 0) requestAnimationFrame(() => links[0].focus());
  });
  header.addEventListener('click', e => { if (e.target.closest('a, #theme-toggle')) showMenu(false) });
  document.addEventListener('pointerdown', e => { if (!header.contains(e.target)) showMenu(false) });
  header.addEventListener('focusout', e => {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) showMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && header.classList.contains('is-open')) {
      showMenu(false);
      menu.focus();
    }
  });
  narrow.addEventListener('change', () => showMenu(false));

  let pending = false;
  function updateNavigation() {
    pending = false;
    const top = header.offsetHeight + Math.min(innerHeight * .23, 220);
    let active = 0;
    for (const [i, section] of sections.entries()) {
      if (section.getBoundingClientRect().top <= top) active = i;
    }
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) active = sections.length - 1;
    const inCover = scrollY < hero.offsetHeight + 50;
    const current = links[active];
    const cursor = current.offsetLeft + current.offsetWidth / 2;
    header.classList.toggle('is-scrolled', scrollY > 36);
    hero.classList.toggle('offscreen', !inCover);
    if (!narrow.matches) {
      nav.style.setProperty('--cursor', cursor + 'px');
      nav.style.setProperty('--cursor-width', current.offsetWidth + 'px');
    }
    links.forEach((link, i) => {
      link.classList.toggle('is-active', i === active);
      if (i === active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    if (!reduce.matches && inCover) {
      media.style.setProperty('--drift', Math.min(1, Math.max(0, scrollY) / hero.offsetHeight) * 3 + '%');
    }
  }
  function queueUpdate() {
    if (!pending) { pending = true; requestAnimationFrame(updateNavigation) }
  }
  addEventListener('scroll', queueUpdate, {passive:true});
  addEventListener('resize', queueUpdate);
  new ResizeObserver(queueUpdate).observe(document.body);
  new ResizeObserver(queueUpdate).observe(nav);
  updateNavigation();

  // Move the entire print so the edges of the photograph always stay visible.
  const pointer = matchMedia('(hover:hover) and (pointer:fine)');
  let x = 0, y = 0, tx = 0, ty = 0, frame = 0;
  function glide() {
    frame = 0;
    x += (tx - x) * .085;
    y += (ty - y) * .085;
    media.style.setProperty('--dx', x.toFixed(2) + 'px');
    media.style.setProperty('--dy', y.toFixed(2) + 'px');
    if (Math.abs(tx - x) + Math.abs(ty - y) > .08) frame = requestAnimationFrame(glide);
  }
  function aim(dx, dy) {
    if (!pointer.matches || reduce.matches) return;
    tx = dx;
    ty = dy;
    if (!frame) frame = requestAnimationFrame(glide);
  }
  hero.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse') aim((innerWidth / 2 - e.clientX) * .005, (innerHeight / 2 - e.clientY) * .005);
  });
  hero.addEventListener('pointerleave', () => aim(0, 0));

  const reveal = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.classList.add('is-visible');
      reveal.unobserve(target);
    }
  }, {rootMargin:'0px 0px -4% 0px'});
  function setupMotion() {
    reveal.disconnect();
    document.querySelectorAll('.about-content,.portrait,.section-heading,.album,.travel-card,.journey-lists,.skills-heading,.skills-stage,.contact-intro,.contact-form').forEach(node => {
      if (reduce.matches) node.classList.add('is-visible');
      node.classList.add('reveal');
      if (!node.classList.contains('is-visible')) reveal.observe(node);
    });
    queueUpdate();
  }
  setupMotion();
  reduce.addEventListener('change', setupMotion);

  // Two independently filtered noise layers produce a slow surf sound, only on request.
  const sound = document.getElementById('sound');
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  let audio, master, pauseTimer, playing = false;
  sound.hidden = !AudioEngine;
  function soundLabel() {
    const label = window.SITE_CONTENT.copy[playing ? 'soundOff' : 'soundOn'][language()];
    sound.title = label;
    sound.setAttribute('aria-label', label);
    sound.setAttribute('aria-pressed', String(playing));
  }
  function createSurf() {
    audio = new AudioEngine();
    master = audio.createGain();
    master.gain.value = 0;
    master.connect(audio.destination);
    const noise = audio.createBuffer(2, audio.sampleRate * 5, audio.sampleRate);
    for (let i = 0; i < noise.numberOfChannels; i++) {
      const data = noise.getChannelData(i);
      for (let j = 0; j < data.length; j++) data[j] = Math.random() * 2 - 1;
    }
    for (const [hz, rate, gain] of [[315, .103, .36], [1250, .154, .105]]) {
      const source = audio.createBufferSource();
      const filter = audio.createBiquadFilter();
      const level = audio.createGain();
      const swell = audio.createOscillator();
      const depth = audio.createGain();
      source.buffer = noise;
      source.loop = true;
      filter.type = 'lowpass';
      filter.frequency.value = hz;
      filter.Q.value = -.5;
      level.gain.value = gain;
      swell.frequency.value = rate;
      depth.gain.value = gain * .8;
      swell.connect(depth).connect(level.gain);
      source.connect(filter).connect(level).connect(master);
      source.start(0, rate * 10);
      swell.start();
    }
  }
  sound.addEventListener('click', async () => {
    if (!audio) createSurf();
    clearTimeout(pauseTimer);
    playing = !playing;
    if (playing) await audio.resume();
    master.gain.setTargetAtTime(playing ? .68 : 0, audio.currentTime, playing ? .45 : .12);
    if (!playing) pauseTimer = setTimeout(() => audio.suspend(), 700);
    soundLabel();
  });
  document.addEventListener('visibilitychange', () => {
    if (!audio || !playing) return;
    if (document.hidden) audio.suspend();
    else audio.resume();
  });
  soundLabel();
  new MutationObserver(() => {
    translate();
    soundLabel();
    queueUpdate();
  }).observe(document.documentElement, {attributes:true, attributeFilter:['lang']});
})();
