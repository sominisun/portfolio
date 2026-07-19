/* ============ SOMIN BAE - light magic build (content: data/content.js) ============ */
(() => {
  const S = window.SITE;
  /* 첫 방문 시 브라우저 언어로 자동 선택 (ko → KR, 그 외 → EN). 이후엔 사용자의 선택을 기억 */
  let LANG = localStorage.getItem('lang') ||
    ((navigator.language || 'ko').toLowerCase().startsWith('ko') ? 'kr' : 'en');
  const t = (o) => (typeof o === 'string' ? o : (o && (o[LANG] || o.en)) || '');
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = (s) => String(s).replace(/"/g, '&quot;');

  /* ================= one-time magic layers ================= */

  /* scroll progress */
  const prog = document.createElement('div'); prog.className = 'progress'; document.body.appendChild(prog);
  /* 스크롤 드리븐 마퀴 - 두 열이 스크롤에 서로 반대로 흐름 */
  let mqHalf = 0;
  function mqMeasure() { const tr = $('.marquee-track'); mqHalf = tr ? tr.scrollWidth / 2 : 0; }
  addEventListener('resize', mqMeasure);
  function mqUpdate() {
    if (mqHalf <= 0) return;
    const off = ((scrollY * .5) % mqHalf + mqHalf) % mqHalf;
    const t1 = $('.marquee-track.mt1'), t2 = $('.marquee-track.mt2');
    if (t1) t1.style.transform = `translateX(${-off}px)`;
    if (t2) t2.style.transform = `translateX(${off - mqHalf}px)`;
  }

  addEventListener('scroll', () => {
    const h = document.documentElement;
    prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
    $('.nav').classList.toggle('scrolled', scrollY > 30);
    mqUpdate();
  }, { passive: true });

  /* scrollspy - 현재 섹션 내비 하이라이트 */
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    $$('.nav-links a').forEach(a =>
      a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  $$('section[id], header[id]').forEach(s => spy.observe(s));

  /* custom cursor */
  const fine = matchMedia('(pointer:fine)').matches;
  let ring, dot;
  if (fine) {
    dot = document.createElement('div'); dot.className = 'cursor-dot';
    ring = document.createElement('div'); ring.className = 'cursor-ring';
    document.body.append(dot, ring);
    let mx = -100, my = -100, rx = -100, ry = -100;
    addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx - 4}px,${my - 4}px)`; });
    (function loop() {
      rx += (mx - rx) * .16; ry += (my - ry) * .16;
      ring.style.transform = `translate(${rx - ring.offsetWidth / 2}px,${ry - ring.offsetHeight / 2}px)`;
      requestAnimationFrame(loop);
    })();
    document.addEventListener('pointerover', e => {
      const hot = e.target.closest('[data-cur], a, button, .work, .film, .clip, .g, .edu-card, .case-media');
      if (hot) { ring.classList.add('hot'); ring.textContent = hot.dataset?.cur || hot.closest('[data-cur]')?.dataset.cur || ''; }
      else { ring.classList.remove('hot'); ring.textContent = ''; }
    });
  }

  /* click ripple - 단색, 은은한 파동 두 겹 */
  addEventListener('pointerdown', e => {
    ['', 'r2'].forEach(cls => {
      const r = document.createElement('span');
      r.className = ('ripple ' + cls).trim();
      r.style.left = e.clientX + 'px'; r.style.top = e.clientY + 'px';
      document.body.appendChild(r); setTimeout(() => r.remove(), 900);
    });
  });

  /* magnetic buttons + tilt cards (delegated, survive re-render) */
  if (fine) {
    document.addEventListener('pointermove', e => {
      const b = e.target.closest('.btn');
      if (b) {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .28}px)`;
      }
      const c = e.target.closest('.case-media, .film, .step, .str');
      if (c) {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translateY(-4px)`;
      }
    });
    document.addEventListener('pointerout', e => {
      const b = e.target.closest('.btn'); if (b) b.style.transform = '';
      const c = e.target.closest('.case-media, .film, .step, .str'); if (c) c.style.transform = '';
    });
  }

  /* ================= i18n ================= */
  function applyI18n() {
    $$('[data-i18n]').forEach(el => { if (S.i18n[el.dataset.i18n]) el.textContent = t(S.i18n[el.dataset.i18n]); });
    $$('.lang-toggle span').forEach(s => s.classList.toggle('on', s.dataset.lang === LANG));
    document.documentElement.lang = LANG === 'kr' ? 'ko' : 'en';
    const bq = $('#bot-q'); if (bq) bq.placeholder = t(S.i18n['bot.input']);
    const fab = $('#bot-fab'); if (fab) fab.title = t(S.i18n['bot.open']);
  }

  /* hero headline word animation */
  function heroWords() {
    ['hero.line1', 'hero.line2'].forEach((key, li) => {
      const el = $(`.hero h1 .l${li + 1}`); if (!el) return;
      el.innerHTML = t(S.i18n[key]).split(' ').map((w, i) =>
        `<span class="word" style="animation-delay:${li * .25 + i * .12}s">${w}&nbsp;</span>`).join('');
    });
  }

  /* ================= renders ================= */
  const ytThumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  const upThumb = `onload="if(this.naturalWidth>140){const m=this.src.replace('hqdefault','maxresdefault');const im=new Image();im.onload=()=>{if(im.naturalWidth>140)this.src=m};im.src=m}"`;

  function renderCases() {
    $('#cases').innerHTML = S.cases.map(c => {
      let media;
      if (c.yt) media = `<div class="case-media rv" data-yt="${c.yt}" data-cur="PLAY" data-t="${esc(t(c.title))}">
          <img loading="lazy" src="${ytThumb(c.yt)}" ${upThumb} alt="${esc(t(c.title))}">
          <div class="play-badge"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div></div>`;
      else if (c.video) media = `<div class="case-media rv"><video src="${c.video}" poster="${c.poster}" muted loop playsinline autoplay></video></div>`;
      else media = `<div class="case-media rv" data-full="${c.img}" data-cur="VIEW" data-t="${esc(t(c.title))}"><img loading="lazy" src="${c.img}" alt="${esc(t(c.title))}"></div>`;
      const thumbs = c.gallery ? `<div class="case-thumbs">${c.gallery.map(g =>
        `<img loading="lazy" src="${g.replace('.webp', '_t.webp')}" data-full="${g}" data-cur="VIEW" alt="">`).join('')}</div>` : '';
      const cta = c.cta ? (c.cta.type === 'link'
        ? `<a class="btn btn-primary" href="${c.cta.url}" target="_blank" rel="noopener">${t(c.cta.label)} ↗</a>`
        : c.cta.type === 'anchor'
          ? `<a class="btn btn-ghost" href="${c.cta.url}">${t(c.cta.label)}</a>`
          : `<button class="btn btn-primary" data-yt="${c.yt}" data-t="${esc(t(c.title))}">▶&nbsp; ${t(c.cta.label)}</button>`) : '';
      return `<article class="case rv">
        <div>
          <div class="tag">${t(c.tag)}</div>
          <div class="client">${c.client}</div>
          <h3>${t(c.title)}</h3>
          <div class="ppr">
            <div class="row"><span class="k" data-i18n="lbl.problem">${t(S.i18n['lbl.problem'])}</span><span class="v">${t(c.problem)}</span></div>
            <div class="row"><span class="k" data-i18n="lbl.process">${t(S.i18n['lbl.process'])}</span><span class="v">${t(c.process)}</span></div>
            <div class="row"><span class="k" data-i18n="lbl.result">${t(S.i18n['lbl.result'])}</span><span class="v">${t(c.result)}</span></div>
          </div>
          <div class="case-cta">${cta}</div>
        </div>
        <div style="position:relative">${media}${thumbs}</div>
      </article>`;
    }).join('');
    $$('#cases [data-yt]').forEach(el => el.addEventListener('click', () =>
      openLightbox(`<iframe src="https://www.youtube-nocookie.com/embed/${el.dataset.yt}?autoplay=1&rel=0" allow="autoplay; fullscreen" allowfullscreen></iframe>`, el.dataset.t)));
    $$('#cases [data-full]').forEach(el => el.addEventListener('click', e => {
      e.stopPropagation();
      openLightbox(`<div class="imgwrap"><img src="${el.dataset.full}" alt=""></div>`, el.dataset.t || '', true);
    }));
  }

  function renderFilms() {
    $('#films-grid').innerHTML = S.films.map(f => `
      <article class="film ${f.featured ? 'featured' : ''} rv" data-yt="${f.id}" data-cur="PLAY" data-t="${esc(t(f.title))}">
        <div class="thumb">
          <img loading="lazy" src="${ytThumb(f.id)}" ${upThumb} alt="${esc(t(f.title))}">
          <div class="veil"></div>
          <div class="play-badge"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div>
          <div class="info"><div class="tag">${t(f.tag)}</div><h3>${t(f.title)}</h3><p class="desc">${t(f.desc)}</p></div>
        </div>
      </article>`).join('');
    $$('#films-grid .film').forEach(el => el.addEventListener('click', () =>
      openLightbox(`<iframe src="https://www.youtube-nocookie.com/embed/${el.dataset.yt}?autoplay=1&rel=0" allow="autoplay; fullscreen" allowfullscreen></iframe>`, el.dataset.t)));
  }

  function renderSunny() {
    $('#process').innerHTML = S.sunny.process.map(p => `
      <div class="step rv">
        <div class="media">${p.video ? `<video src="${p.img}" muted loop playsinline autoplay></video>` : `<img loading="lazy" src="${p.img}" alt="">`}</div>
        <div class="body"><div class="no">${t(p.step)}</div><p>${t(p.cap)}</p></div>
      </div>`).join('');
    $('#clip-strip').innerHTML = S.sunny.clips.map(c =>
      `<div class="clip rv"><video src="${c.src}" poster="${c.poster}" muted loop playsinline preload="none"></video></div>`).join('');
    $('#sunny-gallery').innerHTML = S.sunny.gallery.map(g =>
      `<div class="g rv" data-full="${g.img}" data-cur="VIEW"><img loading="lazy" src="${g.img.replace('.webp', '_t.webp')}" alt="SUNNY character IP"></div>`).join('');
    $$('#sunny-gallery .g').forEach(el => el.addEventListener('click', () =>
      openLightbox(`<div class="imgwrap"><img src="${el.dataset.full}" alt=""></div>`, 'SUNNY - Original Character IP', true)));
    const vio = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target; if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }), { threshold: .25 });
    $$('#clip-strip video').forEach(v => vio.observe(v));
  }

  function renderEdu() {
    const V = S.edu.video;
    const deckCard = (d) => `
      <article class="edu-card deck-card rv" data-deck="${d.id}" data-cur="FLIP">
        <div class="media"><img loading="lazy" src="${d.pages[0].src}" alt="${esc(t(d.title))}" style="object-position:top">
          <div class="pages-fan">${d.pages.slice(1, 4).map(p => `<img src="${p.src}" alt="">`).join('')}</div></div>
        <div class="body"><div class="tag">${t(d.tag)}</div><h3>${t(d.title)}</h3><p>${t(d.desc)}</p>
          <div class="act"><span>${t(S.i18n['edu.flip'])} ⟶</span>
          ${d.pdf ? `<a class="pdf-dl" href="${d.pdf}" download onclick="event.stopPropagation()">↓ ${t(S.i18n['edu.pdf'])}</a>` : ''}</div>
        </div>
      </article>`;
    $('#edu-grid').innerHTML = `
      <article class="edu-card video-card rv" id="edu-video" data-cur="PLAY">
        <div class="media"><img src="${V.poster}" alt="${esc(t(V.title))}">
          <div class="play-badge" style="inset:0;margin:auto;width:74px;height:74px"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div></div>
        <div class="body"><div class="tag">${t(V.tag)}</div><h3>${t(V.title)}</h3><p>${t(V.desc)}</p>
          <div class="act"><span>▶ ${t(S.i18n['edu.play'])}</span></div></div>
      </article>
      ${S.edu.decks.map(deckCard).join('')}`;
    $('#edu-video').addEventListener('click', () =>
      openLightbox(`<video class="lbv" src="${V.src}" poster="${V.poster}" controls autoplay playsinline></video>`, t(V.title)));
    $$('#edu-grid [data-deck]').forEach(el => el.addEventListener('click', () =>
      openBook(S.edu.decks.find(d => d.id === el.dataset.deck))));
  }

  function renderServices() {
    $('#svc-grid').innerHTML = S.services.map(s => `
      <div class="svc rv"><div class="no">${s.no}</div><h3>${t(s.title)}</h3><p>${t(s.desc)}</p>
      <div class="proof">${t(s.proof)}</div></div>`).join('');
  }

  function renderStrengths() {
    $('#str-grid').innerHTML = S.strengths.map(x => `
      <div class="str rv"><b>${x.n}<small style="font-size:.45em">${t(x.unit)}</small></b>
      <h3>${t(x.title)}</h3><p>${t(x.desc)}</p></div>`).join('');
  }

  /* ---------- works ---------- */
  let activeCat = 'all';
  function renderWorkFilters() {
    $('#filter-bar').innerHTML = S.workCats.map(c =>
      `<button class="fbtn ${c.key === activeCat ? 'on' : ''}" data-cat="${c.key}">${t(c.label)}</button>`).join('');
    $$('#filter-bar .fbtn').forEach(b => b.addEventListener('click', () => {
      activeCat = b.dataset.cat;
      $$('#filter-bar .fbtn').forEach(x => x.classList.toggle('on', x === b));
      filterWorks();
    }));
  }
  function renderWorks() {
    $('#works-grid').innerHTML = S.works.map((w, i) => `
      <figure class="work rv ${w.tall ? 'tall' : ''}" data-cat="${w.cat}" data-i="${i}"
        data-full="assets/img/${w.cat}/${w.id}.webp" data-cur="${w.deck ? 'FLIP' : 'VIEW'}"
        data-t="${esc(t(w.title))} - ${w.meta}">
        ${w.deck ? `<span class="tallbar" style="opacity:1">◫ ${w.deck.length} SCREENS</span>` : (w.tall ? '<span class="tallbar">⇣ HOVER</span>' : '')}
        ${w.link ? `<a class="ext" href="${w.link}" target="_blank" rel="noopener" onclick="event.stopPropagation()">LIVE ↗</a>` : ''}
        <div class="imgbox"><img loading="lazy" src="assets/img/${w.cat}/${w.id}_t.webp" alt="${esc(t(w.title))}"></div>
        <figcaption class="cap"><span>${w.meta}</span><b>${t(w.title)}</b></figcaption>
      </figure>`).join('');
    $$('#works-grid .work').forEach(el => {
      const w = S.works[+el.dataset.i];
      el.addEventListener('click', () => {
        if (w.deck) {
          openBook({
            title: w.title, pdf: null,
            pages: w.deck.map(id => ({ src: `assets/img/${w.cat}/${id}.webp`, r: w.deckR || 1 })),
          });
        } else {
          openLightbox(`<div class="imgwrap"><img src="${el.dataset.full}" alt=""></div>`, el.dataset.t, true);
        }
      });
      if (el.classList.contains('tall') && !w.deck) tallPan(el);
    });
  }
  /* tall boards: hover → swap to full image and slowly pan down */
  function tallPan(el) {
    const box = $('.imgbox', el), img = $('img', box);
    let ready = false, panning = false;
    el.addEventListener('mouseenter', () => {
      if (!ready) {
        box.style.height = box.clientHeight + 'px';
        const full = new Image();
        full.src = el.dataset.full;
        full.onload = () => { img.src = full.src; ready = true; startPan(); };
      } else startPan();
    });
    el.addEventListener('mouseleave', () => {
      panning = false;
      img.style.transition = 'transform .8s cubic-bezier(.22,.9,.28,1)';
      img.style.transform = 'translateY(0)';
    });
    function startPan() {
      panning = true;
      requestAnimationFrame(() => {
        if (!panning) return;
        const over = img.scrollHeight - box.clientHeight;
        if (over > 10) {
          img.style.transition = `transform ${Math.max(2, over / 130)}s linear`;
          img.style.transform = `translateY(-${over}px)`;
        }
      });
    }
  }
  function filterWorks() {
    $$('#works-grid .work').forEach(el => {
      const show = activeCat === 'all' || el.dataset.cat === activeCat;
      if (show && el.classList.contains('hide')) {
        el.classList.remove('hide'); el.classList.add('enter');
        requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('enter')));
      } else if (!show) el.classList.add('hide');
    });
  }

  function renderTimeline() {
    $('#tl').innerHTML = S.timeline.map((x, i) => `
      <div class="tl-item rv ${i === S.timeline.length - 1 ? 'now' : ''}">
        <div class="yr">${x.year}</div><h3>${t(x.title)}</h3><p>${t(x.desc)}</p></div>`).join('');
  }

  function renderMarquee() {
    const items = S.brands.map(b => `<span>${b}</span>`).join('');
    $('.marquee').innerHTML =
      `<div class="marquee-track mt1">${items}${items}</div>` +
      `<div class="marquee-track mt2">${items}${items}</div>`;
    requestAnimationFrame(() => { mqMeasure(); mqUpdate(); });
  }

  /* ================= lightbox ================= */
  const lb = $('#lb');
  function openLightbox(html, cap, imgMode) {
    $('.frame', lb).classList.toggle('img-mode', !!imgMode);
    $('#lb-content').innerHTML = html;
    $('#lb-cap').textContent = cap || '';
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lb.classList.remove('open'); $('#lb-content').innerHTML = ''; document.body.style.overflow = '';
  }
  lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.x')) closeLightbox(); });

  /* ================= flipbook ================= */
  const book = $('#book');
  const B = { deck: null, i: 0, auto: false, timer: null, busy: false };
  function pageHTML(p) {
    return `<div class="pg-scroll"><img src="${p.src}" alt="" draggable="false"></div>`;
  }
  function openBook(deck) {
    B.deck = deck; B.i = 0; B.auto = false; clearTimeout(B.timer);
    $('#book-title').textContent = t(deck.title);
    $('#book-pdf').style.display = deck.pdf ? '' : 'none';
    if (deck.pdf) $('#book-pdf').href = deck.pdf;
    $('#book-pages').innerHTML = `<div class="book-page flip-in">${pageHTML(deck.pages[0])}</div>`;
    renderDots(); updateAutoBtn();
    book.classList.add('open'); document.body.style.overflow = 'hidden';
    preload(1);
  }
  function closeBook() {
    book.classList.remove('open'); document.body.style.overflow = '';
    B.auto = false; clearTimeout(B.timer); $('#book-pages').innerHTML = '';
  }
  function preload(i) { if (B.deck && B.deck.pages[i]) { const im = new Image(); im.src = B.deck.pages[i].src; } }
  function renderDots() {
    $('#book-dots').innerHTML = B.deck.pages.map((_, i) =>
      `<i class="${i === B.i ? 'on' : ''}" data-i="${i}"></i>`).join('');
    $$('#book-dots i').forEach(d => d.addEventListener('click', () => goTo(+d.dataset.i)));
    $('#book-count').textContent = `${B.i + 1} / ${B.deck.pages.length}`;
  }
  function goTo(n, dir) {
    if (B.busy || !B.deck || n === B.i || n < 0 || n >= B.deck.pages.length) return;
    B.busy = true;
    const stage = $('#book-pages');
    const cur = $('.book-page', stage);
    const nxt = document.createElement('div');
    nxt.className = 'book-page'; nxt.innerHTML = pageHTML(B.deck.pages[n]);
    const forward = dir !== undefined ? dir > 0 : n > B.i;
    if (forward) {
      stage.appendChild(nxt);
      nxt.style.zIndex = 1; cur.style.zIndex = 2;
      cur.classList.add('flip-out');
      setTimeout(() => { cur.remove(); nxt.classList.add('flip-in'); B.busy = false; }, 520);
    } else {
      nxt.classList.add('flip-out'); nxt.style.zIndex = 2; cur.style.zIndex = 1;
      stage.appendChild(nxt);
      requestAnimationFrame(() => {
        nxt.classList.remove('flip-out'); nxt.classList.add('flip-out-r');
        setTimeout(() => { cur.remove(); B.busy = false; }, 520);
      });
    }
    B.i = n; renderDots(); preload(n + 1);
    if (B.auto) scheduleAuto();
  }
  function scheduleAuto() {
    clearTimeout(B.timer);
    const stage = $('#book-pages');
    // pan tall pages while reading
    setTimeout(() => {
      const sc = $('.book-page:last-child .pg-scroll', stage) || $('.book-page .pg-scroll', stage);
      let extra = 800;
      if (sc && sc.scrollHeight > sc.clientHeight + 20) {
        const dist = sc.scrollHeight - sc.clientHeight;
        const dur = Math.min(14000, dist * 9);
        const t0 = performance.now();
        (function pan(now) {
          if (!B.auto) return;
          const k = Math.min(1, (now - t0) / dur);
          sc.scrollTop = dist * k;
          if (k < 1) requestAnimationFrame(pan);
        })(t0);
        extra = Math.min(14000, dist * 9) + 900;
      }
      B.timer = setTimeout(() => {
        if (!B.auto) return;
        if (B.i + 1 < B.deck.pages.length) goTo(B.i + 1);
        else { B.auto = false; updateAutoBtn(); }
      }, 2600 + extra - 800);
    }, 600);
  }
  function updateAutoBtn() {
    const b = $('#book-auto');
    b.classList.toggle('on', B.auto);
    b.textContent = B.auto ? '⏸ AUTO' : '▶ AUTO';
  }
  $('#book-auto').addEventListener('click', () => {
    B.auto = !B.auto; updateAutoBtn();
    if (B.auto) scheduleAuto(); else clearTimeout(B.timer);
  });
  $('#book-prev').addEventListener('click', () => goTo(B.i - 1, -1));
  $('#book-next').addEventListener('click', () => goTo(B.i + 1, 1));
  $('#book-close').addEventListener('click', closeBook);
  book.addEventListener('click', e => { if (e.target === book) closeBook(); });

  addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeLightbox(); closeBook(); }
    if (book.classList.contains('open')) {
      if (e.key === 'ArrowRight') goTo(B.i + 1, 1);
      if (e.key === 'ArrowLeft') goTo(B.i - 1, -1);
    }
  });

  /* ================= nav / lang ================= */
  $('.burger').addEventListener('click', () => $('.nav-links').classList.toggle('open'));
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => $('.nav-links').classList.remove('open')));
  $$('.lang-toggle span').forEach(s => s.addEventListener('click', () => {
    if (s.dataset.lang === LANG) return;
    LANG = s.dataset.lang; localStorage.setItem('lang', LANG);
    closeLightbox(); closeBook(); renderAll(); botReset();
  }));

  /* hero parallax cards */
  const hv = $('.hero-visual');
  if (fine && hv) {
    $('.hero').addEventListener('mousemove', e => {
      const r = $('.hero').getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      $$('.float-card', hv).forEach((c, i) => {
        const d = (i + 1) * 8;
        c.style.translate = `${x * d}px ${y * d}px`;
      });
    });
  }

  function renderContact() {
    $('#mail-link').href = `mailto:${S.profile.email}`;
    $('#mail-link2').href = `mailto:${S.profile.email}`;
    $('#mail-link2').textContent = S.profile.email;
    $('#li-link').href = S.profile.linkedin;
    $('#yt-link').href = S.profile.youtube;
    $('#yt-more').href = S.profile.youtube;
  }

  /* copy email + toast */
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2200);
  }
  $('#copy-mail').addEventListener('click', () =>
    navigator.clipboard.writeText(S.profile.email).then(() => toast(t(S.i18n['contact.copied']))));

  /* ================= AI concierge ================= */
  const botPanel = $('#bot-panel'), botBody = $('#bot-body');
  let botStarted = false;
  const CHIP_KEYS = [['bot.q.services', 'bot.a.services'], ['bot.q.process', 'bot.a.process'],
    ['bot.q.lecture', 'bot.a.lecture'], ['bot.q.quote', 'bot.a.quote']];

  function botMsg(cls, text) {
    const d = document.createElement('div');
    d.className = 'msg ' + cls; d.textContent = text;
    botBody.appendChild(d); botBody.scrollTop = botBody.scrollHeight;
    return d;
  }
  function botChips() {
    const w = document.createElement('div'); w.className = 'bot-chips';
    CHIP_KEYS.forEach(([qk, ak]) => {
      const b = document.createElement('button');
      b.textContent = t(S.i18n[qk]);
      b.addEventListener('click', () => {
        botMsg('user', t(S.i18n[qk]));
        setTimeout(() => { botMsg('bot', t(S.i18n[ak])); botHandoff(); botChips(); }, 350);
        w.remove();
      });
      w.appendChild(b);
    });
    botBody.appendChild(w); botBody.scrollTop = botBody.scrollHeight;
  }
  function botHandoff(question) {
    const brief = S.botBrief[LANG] + (question || (LANG === 'kr' ? '(고객이 아직 질문을 입력하지 않음 - 먼저 인사하고 필요한 것을 물어보세요)' : '(no question yet - greet and ask what they need)'));
    const label = document.createElement('div');
    label.className = 'msg bot'; label.textContent = t(S.i18n['bot.handoff']);
    const w = document.createElement('div'); w.className = 'bot-handoff';
    w.innerHTML = `
      <a class="gpt" target="_blank" rel="noopener" href="https://chatgpt.com/?q=${encodeURIComponent(brief)}">ChatGPT ↗</a>
      <a class="cld" target="_blank" rel="noopener" href="https://claude.ai/new?q=${encodeURIComponent(brief)}">Claude ↗</a>
      <a class="mail" href="mailto:${S.profile.email}?subject=${encodeURIComponent(LANG === 'kr' ? '[프로젝트 문의] ' : '[Project inquiry] ')}${encodeURIComponent(question || '')}">${t(S.i18n['bot.mail'])}</a>`;
    botBody.append(label, w); botBody.scrollTop = botBody.scrollHeight;
  }
  function botReset() {
    botBody.innerHTML = ''; botStarted = false;
    if (botPanel.classList.contains('open')) botStart();
  }
  function botStart() {
    if (botStarted) return; botStarted = true;
    botMsg('bot', t(S.i18n['bot.hello']));
    botChips();
  }
  $('#bot-fab').addEventListener('click', () => { botPanel.classList.toggle('open'); botStart(); });
  $('#bot-close').addEventListener('click', () => botPanel.classList.remove('open'));
  function botAsk() {
    const q = $('#bot-q').value.trim(); if (!q) return;
    $('#bot-q').value = '';
    botMsg('user', q);
    setTimeout(() => { botMsg('bot', t(S.i18n['bot.userq'])); botHandoff(q); }, 350);
  }
  $('#bot-send').addEventListener('click', botAsk);
  $('#bot-q').addEventListener('keydown', e => { if (e.key === 'Enter') botAsk(); });

  /* reveal on scroll */
  let ro;
  function observeReveals() {
    ro && ro.disconnect();
    ro = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
    }), { threshold: .1, rootMargin: '0px 0px -40px 0px' });
    $$('.rv:not(.in)').forEach(el => ro.observe(el));
  }

  function renderAll() {
    applyI18n(); heroWords(); renderMarquee();
    renderCases(); renderFilms(); renderSunny(); renderEdu();
    renderServices(); renderStrengths();
    renderWorkFilters(); renderWorks(); filterWorks();
    renderTimeline(); renderContact();
    observeReveals();
  }
  renderAll();
})();
