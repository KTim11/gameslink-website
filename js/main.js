(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* nav: border on scroll, mobile menu */
  const nav = document.getElementById('nav');
  if (nav) {
    const toggle = nav.querySelector('.nav__toggle');
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const setMenu = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  }

  /* scroll reveal */
  const items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(el); });
  }

  /* live bet feed in the dashboard mock */
  document.querySelectorAll('[data-feed]').forEach((feed) => {
    if (reduce) return;
    const games = ['Baccarat', 'Slots', 'Football', 'Roulette', 'Sic Bo', 'Fishing', 'Blackjack', 'Basketball', 'Keno'];
    const stakes = [15, 20, 35, 40, 60, 80, 120, 150, 210];
    const pick = (a) => a[Math.floor(Math.random() * a.length)];
    setInterval(() => {
      if (document.hidden) return;
      const li = document.createElement('li');
      li.innerHTML = `<b>pl_${1000 + Math.floor(Math.random() * 9000)} · ${pick(games)}</b><span>+$${pick(stakes)}</span>`;
      feed.prepend(li);
      while (feed.children.length > 4) feed.lastElementChild.remove();
    }, 2200);
  });

  /* background dots in network maps */
  document.querySelectorAll('[data-dots]').forEach((g) => {
    let s = '';
    for (let y = 20; y < 450; y += 26) for (let x = 14; x < 520; x += 26) s += `<circle cx="${x}" cy="${y}" r="1.4"/>`;
    g.innerHTML = s;
  });

  /* forms: validate, then open the visitor's mail app with everything filled in */
  const EMAIL = 'info@gameslinkmy.com';
  const params = new URLSearchParams(location.search);
  document.querySelectorAll('form[data-mailform]').forEach((form) => {
    const status = form.querySelector('.form__status');
    const consent = form.querySelector('[data-consent]');
    const consentErr = form.querySelector('[data-consent-err]');

    // preselect a subject or model from ?subject=… in the link
    const want = params.get('subject');
    if (want) form.querySelectorAll('select').forEach((s) => {
      const opt = [...s.options].find((o) => o.text.toLowerCase() === want.toLowerCase());
      if (opt) s.value = opt.text;
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let first = null;
      form.querySelectorAll('[required]').forEach((f) => {
        if (f.type === 'checkbox') return;
        const ok = f.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()) : f.value.trim() !== '';
        f.setAttribute('aria-invalid', String(!ok));
        const err = f.parentElement.querySelector('.field__err');
        if (err) err.hidden = ok;
        if (!ok && !first) first = f;
      });
      if (consent) {
        consentErr.hidden = consent.checked;
        if (!consent.checked && !first) first = consent;
      }
      if (first) { first.focus(); status.textContent = 'Please check the highlighted fields.'; return; }

      const lines = [];
      form.querySelectorAll('input[name], select[name], textarea[name]').forEach((f) => {
        if (f.value.trim()) lines.push(`${f.name}: ${f.value.trim()}`);
      });
      const topic = form.querySelector('select[name="Subject"], select[name="Model"]');
      const subject = `${form.dataset.subjectPrefix || '[Website]'} ${topic ? topic.value : ''}`.trim();
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
      status.textContent = 'Your email app should open with the message ready to send.';
    });
  });
})();

/* model finder quiz (compare page) */
(() => {
  const quiz = document.querySelector('[data-quiz]');
  if (!quiz) return;
  const base = quiz.dataset.base || '';
  const out = quiz.querySelector('[data-quiz-result]');
  const hint = quiz.querySelector('[data-quiz-hint]');
  const MODELS = {
    wl: { name: 'White Label', why: 'You can launch quickly under the licence arrangement we provide, without building or licensing a platform first.', href: 'solutions/white-label.html' },
    tk: { name: 'Turnkey', why: 'You hold (or will hold) a licence and want your own environment, data and payment channels.', href: 'solutions/turnkey.html' },
    api: { name: 'Game API & Aggregation', why: 'You already run a platform, so one wallet integration adds our full catalogue without changing your stack.', href: 'solutions/api.html' },
  };
  quiz.addEventListener('change', () => {
    const v = (n) => (quiz.querySelector(`input[name="${n}"]:checked`) || {}).value;
    const licence = v('licence'), platform = v('platform'), speed = v('speed');
    if (!licence || !platform || !speed) return;
    let pick;
    if (platform === 'yes' && licence === 'yes') pick = speed === 'control' ? 'tk' : 'api';
    else if (licence === 'no') pick = 'wl';
    else if (licence === 'soon') pick = speed === 'fast' ? 'wl' : 'tk';
    else pick = speed === 'fast' ? (platform === 'yes' ? 'api' : 'wl') : 'tk';
    const m = MODELS[pick];
    hint.hidden = true;
    out.innerHTML = `<div><small>Your best match</small><h3>${m.name}</h3><p>${m.why}</p></div><a class="btn btn--primary" href="${base}${m.href}">See ${m.name}</a>`;
    out.classList.add('is-on');
  });
})();
