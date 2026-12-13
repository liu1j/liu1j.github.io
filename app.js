(() => {
  const {copy, education, experience, lifePhotos: photos, sections, scenes} = window.SITE_CONTENT;
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let lang = 'zh';
  try { if (localStorage.getItem('yijun-language') === 'en') lang = 'en' } catch {}
  const text = value => typeof value === 'string' ? value : value?.[lang] || '';
  const number = i => String(i).padStart(2, '0');
  function element(tag, cls, value) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value) node.textContent = value;
    return node;
  }

  // Leave vertical scrolling and pinch gestures to the browser.
  function swipe(target, change) {
    let start;
    target.addEventListener('touchstart', e => {
      start = e.touches.length === 1 && !e.target.closest('a, .circle') ? e.touches[0] : null;
    }, {passive:true});
    target.addEventListener('touchcancel', () => { start = null });
    target.addEventListener('touchend', e => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > Math.max(46, Math.abs(dy) * 1.6)) change(dx > 0 ? -1 : 1);
    }, {passive:true});
  }

  function controls(target, change) {
    target.querySelector('.prev').addEventListener('click', () => change(-1));
    target.querySelector('.next').addEventListener('click', () => change(1));
    target.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      change(e.key === 'ArrowRight' ? 1 : -1);
    });
    swipe(target, change);
  }

  function fadeIn(node, direction = 1) {
    if (!motion.matches) node.animate([
      {opacity:0, transform:'translateY(' + direction * 10 + 'px)'},
      {opacity:1, transform:'translateY(0)'}
    ], {duration:460, easing:'cubic-bezier(.22,1,.36,1)'});
  }

  const hero = $('#home');
  const covers = $$('.scene');
  let scene = 0;
  covers.slice(1).forEach((node, i) => {
    const photo = photos.find(p => p.id === scenes[i + 1].id);
    node.querySelector('img').src = photo.src;
  });
  function updateCover() {
    hero.dataset.scene = scene;
    $('.figure-no span').textContent = number(scene + 1);
    covers.forEach((node, i) => {
      node.classList.toggle('is-current', i === scene);
      node.setAttribute('aria-hidden', String(i !== scene));
      node.querySelector('img').alt = text(photos.find(p => p.id === scenes[i].id).alt);
    });
    $('.scene-location').textContent = text(scenes[scene].label);
    $('.counter strong').textContent = number(scene + 1);
    $('.track').style.setProperty('--progress', (scene + 1) / scenes.length);
  }
  controls(hero, step => {
    scene = (scene + step + scenes.length) % scenes.length;
    updateCover();
    fadeIn($('.scene-location'), step);
    fadeIn($('.counter strong'), step);
  });

  const dialog = $('#lightbox');
  const thumbs = $('.thumbnails');
  let photoIndex = 0;
  const photoById = id => photos.findIndex(photo => photo.id === id);
  const frames = photos.map((photo, i) => {
    const img = element('img');
    img.width = photo.width;
    img.height = photo.height;
    img.loading = 'lazy';
    img.src = photo.src;
    const thumbnail = element('button');
    thumbnail.type = 'button';
    thumbnail.append(img.cloneNode());
    thumbnail.addEventListener('click', () => selectPhoto(i));
    thumbs.append(thumbnail);
    $('.frame-images').append(img);
    return img;
  });

  function renderPhoto() {
    const photo = photos[photoIndex];
    frames.forEach((img, i) => {
      const active = i === photoIndex;
      img.classList.toggle('is-current', active);
      img.alt = active ? text(photos[i].alt) : '';
      const button = thumbs.children[i];
      button.setAttribute('aria-label', text(photos[i].caption));
      button.setAttribute('aria-pressed', String(active));
      button.firstChild.alt = '';
    });
    $('.caption').replaceChildren(element('h3', '', text(photo.caption)), element('p', '', photo.location));
    $('.album-count').textContent = number(photoIndex + 1) + ' / ' + number(photos.length);
    if (dialog.open) {
      const img = dialog.querySelector('img');
      img.src = photo.src;
      img.alt = text(photo.alt);
      $('#lightbox-caption').replaceChildren(element('span', '', text(photo.caption)), element('small', '', photo.location));
      fadeIn(img);
    }
  }
  function selectPhoto(index) {
    if (index === photoIndex) return;
    photoIndex = index;
    renderPhoto();
    fadeIn($('.caption'));
  }
  function openPhoto(index) {
    photoIndex = index;
    dialog.showModal();
    renderPhoto();
  }
  const movePhoto = step => selectPhoto((photoIndex + step + photos.length) % photos.length);
  controls($('.album'), movePhoto);
  controls(dialog, movePhoto);
  $('.frame').addEventListener('click', () => openPhoto(photoIndex));
  $('.print').addEventListener('click', () => openPhoto(photoById('horseshoe-bend')));
  dialog.querySelector('.close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() });

  function timeline(items, list) {
    const open = [...list.children].map(row => row.querySelector('details')?.open);
    list.replaceChildren(...items.map((item, i) => {
      const row = element('article', 'timeline-item');
      const date = element('div', 'date', text(item.date));
      if (item.current) date.append(element('span', 'current', text(copy.current)));
      const heading = element('h3', 'institution-heading');
      const link = element('a', 'institution-link');
      link.href = item.website;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      if (item.logo) {
        const img = element('img', 'institution-logo');
        img.src = item.logo;
        img.alt = '';
        img.loading = 'lazy';
        const mark = element('span', 'institution-mark');
        mark.append(img);
        link.append(mark);
      }
      link.append(element('span', '', text(item.title)));
      heading.append(link);
      row.append(date, heading, element('p', 'role', text(item.role)), element('p', 'place', text(item.place)));
      if (item.description || item.details) {
        const details = element('details');
        const summary = element('summary');
        summary.setAttribute('aria-label', text(copy.details) + ' · ' + text(item.title));
        const body = element('div', 'detail-body');
        for (const paragraph of [item.description, item.details]) {
          if (paragraph) body.append(element('p', '', text(paragraph)));
        }
        details.append(summary, body);
        details.open = !!open[i];
        row.append(details);
      }
      return row;
    }));
  }
  const switches = $$('.switcher button');
  switches.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;
    const holder = $('.journey-lists');
    const height = holder.offsetHeight;
    switches.forEach(tab => {
      tab.setAttribute('aria-pressed', String(button === tab));
      document.getElementById(tab.getAttribute('aria-controls')).hidden = tab !== button;
    });
    if (motion.matches) return;
    holder.getAnimations().forEach(animation => animation.cancel());
    holder.animate([{height:height + 'px'}, {height:holder.offsetHeight + 'px'}],
      {duration:510, easing:'cubic-bezier(.22,1,.36,1)'});
    fadeIn(holder.querySelector('.timeline:not([hidden])'));
  }));

  function renderExtras() {
    $('#additional-sections').replaceChildren(...sections.map(entry => {
      const block = element('section', 'additional-section');
      block.append(element('h3', '', text(entry.title)), element('p', '', text(entry.text)));
      const gallery = element('div', 'gallery');
      for (const photo of entry.photos || []) {
        const figure = element('figure');
        const img = element('img');
        img.src = photo.src;
        img.alt = text(photo.alt);
        img.loading = 'lazy';
        figure.append(img, element('figcaption', '', text(photo.caption)));
        gallery.append(figure);
      }
      block.append(gallery);
      return block;
    }));
  }

  const language = $('#language');
  function render() {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    $$('[data-copy]').forEach(node => { node.textContent = text(copy[node.dataset.copy]) });
    $$('[data-label]').forEach(node => node.setAttribute('aria-label', text(copy[node.dataset.label])));
    language.querySelector('span').textContent = lang === 'zh' ? 'EN' : '中文';
    language.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换到中文');
    $('nav').setAttribute('aria-label', text(copy.menu));
    $('#menu-toggle').setAttribute('aria-label', text(copy.menu));
    $('.print img').alt = text(photos[photoById('horseshoe-bend')].alt);
    updateCover();
    renderPhoto();
    renderExtras();
    timeline(education, $('#education-list'));
    timeline(experience, $('#experience-list'));
  }
  language.addEventListener('click', () => {
    const anchor = $('nav a[aria-current]')?.hash;
    const top = anchor && $(anchor).getBoundingClientRect().top;
    lang = lang === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem('yijun-language', lang) } catch {}
    render();
    // The map, contact form and toolkit translate in their own language observers.
    // Wait for them to finish before restoring the reader's position.
    queueMicrotask(() => {
      if (!anchor) return;
      scrollBy({top:$(anchor).getBoundingClientRect().top - top, behavior:'instant'});
      if (motion.matches) return;
      const targets = anchor === '#home'
        ? ['nav', '.greeting', '.tagline', '.discover', '.location']
        : ['nav', anchor];
      targets.forEach(selector => $(selector).animate([{opacity:.4}, {opacity:1}], {duration:330}));
    });
  });
  $('#year').textContent = new Date().getFullYear();
  render();
})();
