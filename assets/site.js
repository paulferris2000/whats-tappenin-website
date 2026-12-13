{
  const CFG = window.WT_CONFIG || {formEndpoint:"",contactEmail:"",social:{}};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  $('#yr').textContent = new Date().getFullYear();

  /* header */
  const hdr = $('.hdr'), burger = $('.burger');
  const onScroll = () => hdr.classList.toggle('stuck', scrollY > 8);
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  const setMenu = open => { hdr.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
  burger.addEventListener('click', () => setMenu(!hdr.classList.contains('open')));
  $$('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* highlight the current page in the menu */
  const here = location.pathname.split('/').pop();
  $$('#nav a').forEach(a => { if (here && a.getAttribute('href') === here) a.setAttribute('aria-current', 'page'); });

  /* reveal */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin:'0px 0px -8% 0px'}) : null;
  $$('.rv').forEach((el, i) => { if (io) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); } else el.classList.add('in'); });

  /* product buttons: tick the product in the enquiry form (or go to it from other pages) */
  const tickProduct = name => { const box = $$('#r-products input').find(i => i.value === name); if (box) box.checked = true; };
  $$('[data-product]').forEach(b => b.addEventListener('click', () => {
    if (!$('#register')) { location.href = './?product=' + encodeURIComponent(b.dataset.product) + '#register'; return; }
    tickProduct(b.dataset.product);
    $('#register').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
    setTimeout(() => $('#r-name').focus({preventScroll:true}), 600);
  }));
  try { const p = new URLSearchParams(location.search).get('product'); if (p) { tickProduct(p); const m = $('#r-msg'); if (m && !m.value) m.value = `I'm interested in: ${p}`; } } catch (e) {}

  /* pricing monthly / yearly */
  $$('[data-bill]').forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.bill;
    $$('[data-bill]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    $$('.plan [data-m]').forEach(el => { el.textContent = el.dataset[k]; });
  }));

  /* customer sign-in link from config */
  const portal = (CFG.portalUrl || '').trim();
  if (/^https:\/\//i.test(portal)) {
    $$('[data-portal]').forEach(a => { a.href = portal; a.closest('[hidden]') && a.closest('[hidden]').removeAttribute('hidden'); a.removeAttribute('hidden'); });
  }

  /* contact details + socials from config */
  const icons = {
    instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    facebook:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/></svg>',
    tiktok:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 3c.3 2.3 1.7 3.8 4 4v3.3c-1.5 0-2.8-.4-4-1.2V15a6 6 0 1 1-6-6v3.4a2.6 2.6 0 1 0 2.6 2.6V3z"/></svg>',
    linkedin:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4v11H4zM6 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.8v1.6c.6-1 1.9-1.9 3.7-1.9 3.4 0 4.5 2 4.5 5.3V20h-4v-5.3c0-1.4-.3-2.6-1.8-2.6s-2.2 1.1-2.2 2.6V20h-4z"/></svg>',
    x:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3.1l-6.8 7.8 8 10.2h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.8 3h6.4l4.5 5.9zm-1.1 16.2h1.7L7.3 4.7H5.5z"/></svg>'
  };
  const names = {instagram:'Instagram',facebook:'Facebook',tiktok:'TikTok',linkedin:'LinkedIn',x:'X'};
  const safeUrl = u => /^https:\/\//i.test(u) ? u : '';
  const email = (CFG.contactEmail || '').trim();
  const validEmail = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(email);
  const socials = Object.entries(CFG.social || {}).filter(([k, u]) => icons[k] && safeUrl(u || ''));
  let html = '';
  if (validEmail) html += `<a class="crow" href="mailto:${esc(email)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg><span><small>Email us</small><b>${esc(email)}</b></span></a>`;
  else html += `<p class="setup-hint">Business email will appear here once it's added in <code>config.js</code>.</p>`;
  const phone = (CFG.phone || '').trim();
  if (phone) html += `<a class="crow" href="tel:${esc(phone.replace(/[^\d+]/g,''))}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg><span><small>Call us</small><b>${esc(phone)}</b></span></a>`;
  if (socials.length) html += `<div class="socials" aria-label="Social media">${socials.map(([k, u]) => `<a href="${esc(safeUrl(u))}" rel="noopener" target="_blank" aria-label="What's Tappenin'? on ${names[k]}">${icons[k]}</a>`).join('')}</div>`;
  else html += `<p class="setup-hint">Social media links will appear here once they're added in <code>config.js</code>.</p>`;
  const cinfo = $('#cinfo'); if (cinfo) cinfo.innerHTML = html;

  /* forms */
  const endpoint = (CFG.formEndpoint || '').trim();
  const fallback = validEmail ? ` You can also email us at ${esc(email)}.` : '';
  const showStatus = (box, cls, msg) => { const s = $('[data-status]', box); s.className = 'status show ' + cls; s.innerHTML = msg; };
  if (!endpoint) $$('.form').forEach(box => showStatus(box, 'setup', '<b>Setup needed:</b> this form isn\'t connected to a lead service yet, so messages can\'t be sent or saved. Add your form endpoint in <code>config.js</code> (see SETUP.md).'));

  const fieldErr = (el, msg) => {
    const host = el.closest('.fgrid > div, .fld, fieldset, .consent') || el.parentElement;
    let e = host.querySelector('.err');
    if (!msg) { if (e) e.remove(); el.removeAttribute('aria-invalid'); return; }
    if (!e) { e = document.createElement('p'); e.className = 'err'; e.id = (el.id || el.name) + '-err'; host.appendChild(e); }
    e.textContent = msg; el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', e.id);
  };
  const validate = form => {
    let first = null;
    $$('input[required],select[required],textarea[required]', form).forEach(el => {
      let msg = '';
      if (el.type === 'checkbox' && !el.checked) msg = 'Please tick this box to confirm you\'ve read how we\'ll use your details.';
      else if (el.type !== 'checkbox' && !el.value.trim()) msg = 'This field is required.';
      else if (el.type === 'email' && !el.checkValidity()) msg = 'Please enter a valid email address.';
      fieldErr(el, msg); if (msg && !first) first = el;
    });
    const group = $('#r-products', form);
    if (group) {
      const any = $$('input', group).some(i => i.checked);
      const anchor = $('input', group);
      fieldErr(anchor, any ? '' : 'Please choose at least one option.');
      if (!any && !first) first = anchor;
    }
    if (first) first.focus();
    return !first;
  };
  $$('form').forEach(f => f.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid')) fieldErr(e.target, ''); }));

  const success = {
    'reg-form': ['Thanks! We\'ll be in touch soon to arrange your free pilot.', 'Usually within a day. Keep an eye on your inbox.'],
    'quick-form': ['Thanks! You\'re on the list.', 'We\'ll be in touch within a day to arrange your free pilot.'],
    'contact-form': ['Thanks for your message!', 'We\'ll get back to you as soon as we can.']
  };

  /* sales referrals: ?ref=jamie credits the sign-up to whoever shared the link (kept for 30 days) */
  (() => {
    const clean = v => String(v || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30);
    let ref = clean(new URLSearchParams(location.search).get('ref'));
    try {
      if (ref) localStorage.setItem('wt_ref', JSON.stringify({ ref, at: Date.now() }));
      else { const s = JSON.parse(localStorage.getItem('wt_ref') || 'null'); if (s && Date.now() - s.at < 30 * 864e5) ref = clean(s.ref); }
    } catch (e) {}
    const input = $('#r-ref'), note = $('#refnote');
    if (!ref || !input) return;
    input.value = ref;
    const name = ref.split('-').filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
    if (note) { note.textContent = `Signing up with ${name}`; note.hidden = false; }
  })();

  $$('#reg-form, #contact-form, #quick-form').forEach(form => form.addEventListener('submit', async e => {
    e.preventDefault();
    const box = form.closest('.form');
    if (!validate(form)) return;
    if (!endpoint) { showStatus(box, 'setup', '<b>Not sent.</b> This form isn\'t connected yet, so nothing was saved. The site owner needs to add a form endpoint in <code>config.js</code>.'); box.scrollIntoView({block:'nearest'}); return; }
    if ($('[name=company_website]', form).value) return; // bot
    const btn = $('.submit', form), label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Sending…';
    const data = new FormData(form);
    if (form.id === 'reg-form') data.set('products', data.getAll('products').join(', '));
    data.set('marketing_consent', data.get('marketing_consent') ? 'yes' : 'no');
    data.set('submitted_at', new Date().toISOString());
    try {
      const isNetlify = endpoint === '/';
      const res = await fetch(endpoint, isNetlify
        ? {method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body:new URLSearchParams(data).toString()}
        : {method:'POST', headers:{Accept:'application/json'}, body:data});
      if (!res.ok) throw new Error(res.status);
      const [h, p] = success[form.id];
      box.innerHTML = `<div class="done" role="status" tabindex="-1"><div class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`;
      $('.done', box).focus();
    } catch (err) {
      showStatus(box, 'bad', '<b>Sorry, that didn\'t send.</b> Please check your connection and try again.' + fallback);
      btn.disabled = false; btn.textContent = label;
    }
  }));

  /* pilot sign-up as a step-by-step flow (without JS it stays a plain form) */
  const flow = $('#flow');
  if (flow) {
    const form = flow.closest('form'), steps = $$('.fstep', flow), total = steps.length;
    const top = $('.flow-top', flow), bar = $('.flow-bar i', flow), count = $('.flow-count', flow);
    const next = $('.next', flow), submit = $('.submit', flow), back = $('.flow-back', flow);
    flow.classList.add('on');
    [top, $('.flow-bar', flow), next].forEach(el => el.hidden = false);
    let cur = 0;
    const first = s => s.split(/\s+/)[0];
    const show = (i, focus) => {
      cur = Math.max(0, Math.min(total - 1, i));
      steps.forEach((st, n) => { st.hidden = n !== cur; });
      const last = cur === total - 1;
      next.hidden = last; submit.hidden = !last;
      back.style.visibility = cur ? 'visible' : 'hidden';
      count.textContent = `Step ${cur + 1} of ${total}`;
      bar.style.width = `${(cur + 1) / total * 100}%`;
      const val = q => (($(q) || {}).value || '').trim(), biz = val('#r-biz'), nm = val('#r-name');
      const hi = $('[data-hi]', flow), nmEl = $('[data-name]', flow);
      if (hi) hi.textContent = biz ? `${biz}, love it.` : 'Lovely.';
      if (nmEl) nmEl.textContent = nm ? `Nice to meet you, ${first(nm)}.` : 'Nice to meet you.';
      if (focus) {
        const f = $('input:not([type=radio]):not([type=checkbox]),textarea', steps[cur]) || $('input', steps[cur]);
        if (f) f.focus({preventScroll: true});
      }
    };
    const ok = i => {
      let bad = null;
      $$('input[required]', steps[i]).forEach(el => {
        const msg = !el.value.trim() ? 'This one\'s needed so we can reply.' : (el.type === 'email' && !el.checkValidity() ? 'Please check your email address.' : '');
        fieldErr(el, msg); if (msg && !bad) bad = el;
      });
      if (bad) bad.focus();
      return !bad;
    };
    const go = () => { if (ok(cur)) show(cur + 1, true); };
    next.addEventListener('click', go);
    back.addEventListener('click', () => show(cur - 1, true));
    $$('input[type=radio]', flow).forEach(r => r.addEventListener('change', () => setTimeout(() => show(cur + 1, true), 220)));
    form.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.tagName === 'INPUT' && e.target.type !== 'checkbox' && cur < total - 1) { e.preventDefault(); go(); }
    });
    /* if the final check finds a gap, jump back to that step */
    form.addEventListener('submit', () => {
      const bad = $$('input[required]', form).find(el => !el.value.trim() || !el.checkValidity());
      if (bad) { show(steps.indexOf(bad.closest('.fstep')), false); ok(cur); }
    }, true);
    show(0, false);
  }

  /* sticky "Get a free pilot" button on phones: hidden at the top and once the form is on screen */
  const sticky = $('.stickycta'), reg = $('#register');
  if (sticky && reg) {
    sticky.removeAttribute('hidden');
    let formSeen = false;
    const upd = () => sticky.classList.toggle('away', scrollY < 520 || formSeen);
    if ('IntersectionObserver' in window) {
      const seen = new Set();
      const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); formSeen = seen.size > 0; upd(); }, { rootMargin: '0px 0px -10% 0px' });
      [reg, $('#quick'), $('#try-build')].forEach(el => el && io.observe(el));
    }
    addEventListener('scroll', upd, { passive: true }); upd();
  }
}

/* example phones: real pages shown in an iframe, scaled to a 375px-wide phone screen */
(function () {
  var views = document.querySelectorAll('.dp-view');
  if (!views.length) return;
  function fit() {
    views.forEach(function (v) {
      var f = v.querySelector('iframe'), k = v.clientWidth / 375;
      f.style.transform = 'scale(' + k + ')';
      f.style.height = (v.clientHeight / k) + 'px';
    });
  }
  fit(); addEventListener('resize', fit);
  views.forEach(function (v) {
    var f = v.querySelector('iframe'), ph = v.closest('.dphone');
    f.addEventListener('load', function () {
      fit();
      try { var d = f.contentDocument.documentElement; if (d.scrollHeight <= f.contentWindow.innerHeight + 20) ph.classList.add('scrolled'); } catch (e) {}
      try { f.contentWindow.addEventListener('scroll', function () { if (f.contentWindow.scrollY > 20) ph.classList.add('scrolled'); }, { passive: true }); } catch (e) {}
    });
  });
})();
/* dashboard phone: start at "Where people went", hide hint once scrolled */
(function(){
  var sc=document.querySelector('.dph-screen');if(!sc)return;
  var fig=sc.closest('.dph'),img=sc.querySelector('img'),set=false;
  function go(){if(set||!img.complete||!img.naturalHeight)return;set=true;sc.scrollTop=Math.round(img.clientHeight*0.55);var start=sc.scrollTop;sc.addEventListener('scroll',function(){if(Math.abs(sc.scrollTop-start)>20)fig.classList.add('scrolled')},{passive:true})}
  if(img.complete)go();else img.addEventListener('load',go);
  if('IntersectionObserver' in window){new IntersectionObserver(function(e,o){if(e[0].isIntersecting){img.loading='eager';go();if(set)o.disconnect()}}).observe(sc)}
})();


/* "One card. Two sides.": flip the card (turns over once by itself when it comes into view) */
(() => {
  const f = document.querySelector('[data-cflip]'), b = document.querySelector('[data-cflip-btn]');
  if (!f || !b) return;
  const label = b.querySelector('[data-cflip-label]');
  let touched = false;
  const set = on => { f.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); label.textContent = on ? 'See the black side' : 'See the yellow side'; };
  const flip = () => { touched = true; set(!f.classList.contains('on')); };
  f.addEventListener('click', flip); b.addEventListener('click', flip);
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); setTimeout(() => { if (!touched) set(true); }, 1200); } }, { threshold: .6 });
    io.observe(f);
  }
})();

/* "Try it with your business": the visitor's name, type and colour shown in the example phone.
   Preview only: nothing is saved or sent until they use the sign-up form. */
(() => {
  const form = document.getElementById('try-build');
  const phone = form && form.parentElement.querySelector('.dphone');
  const f = phone && phone.querySelector('iframe');
  if (!f) return;
  const nameIn = form.querySelector('#tb-name'), typeIn = form.querySelector('#tb-type');
  const go = form.querySelector('.tb-go'), bar = phone.querySelector('.sp-status');
  const note = form.parentElement.querySelector('.sc-note-s'), qr = form.parentElement.querySelector('.qr-try');
  const subs = {
    'cafes': 'Thanks for popping in!',
    'restaurants-bars': 'Thanks for visiting. We hope you enjoyed it!',
    'barbers-salons': 'Thanks for coming in. See you next time!',
    'shops': 'Thanks for shopping local!',
    'gyms-padel': 'Great to see you. Have a good session!',
    'hotels': 'Welcome! Everything you need for your stay is below.',
    'holiday-lets': 'Welcome! We hope you have a lovely stay. Everything you need is below.'
  };
  let colour = '', touched = false;
  const inkFor = hex => {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
    const L = .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
    return 1.05 / (L + .05) >= (L + .05) / .057 ? '#ffffff' : '#141414';
  };
  const initials = n => n.replace(/&/g, ' ').split(/\s+/).filter(w => w && !/^the$/i.test(w)).slice(0, 2).map(w => [...w][0]).join('').toUpperCase();

  function apply() {
    let d;
    try { d = f.contentDocument; } catch (e) { return; }
    const hero = d && d.querySelector('.hero');
    if (!hero) return;
    const h1 = hero.querySelector('h1'), sub = hero.querySelector('p'), logo = hero.querySelector('img');
    if (!h1.dataset.orig) { h1.dataset.orig = h1.textContent; if (sub) sub.dataset.orig = sub.textContent; }
    const name = nameIn.value.trim();
    h1.textContent = name || h1.dataset.orig;
    if (sub) sub.textContent = name ? subs[typeIn.value] || sub.dataset.orig : sub.dataset.orig;
    const root = d.documentElement.style;
    if (colour) { const ink = inkFor(colour); root.setProperty('--hero', colour); root.setProperty('--band', colour); root.setProperty('--heroink', ink); }
    const cs = getComputedStyle(d.documentElement), heroBg = cs.getPropertyValue('--hero').trim(), heroInk = cs.getPropertyValue('--heroink').trim();
    let ini = hero.querySelector('.tb-ini');
    if (name) {
      if (!ini) {
        ini = d.createElement('span'); ini.className = 'tb-ini'; ini.setAttribute('aria-hidden', 'true');
        ini.style.cssText = 'display:grid;place-items:center;width:96px;height:96px;margin:0 auto 14px;border-radius:24px;font-weight:800;font-size:38px;font-stretch:112%;letter-spacing:-.02em';
        hero.insertBefore(ini, hero.firstChild);
      }
      const accent = colour || heroBg, dark = inkFor(accent) === '#ffffff';
      ini.style.background = dark ? '#ffffff' : '#141414'; ini.style.color = accent;
      ini.textContent = initials(name) || '★';
      if (logo) logo.hidden = true;
    } else {
      if (ini) ini.remove();
      if (logo) logo.hidden = false;
    }
    if (bar && heroBg) { bar.style.background = heroBg; bar.style.color = heroInk; const ic = bar.querySelector('.sp-ic'); if (ic) ic.style.setProperty('--pt', heroInk); }
  }

  function changed() {
    if (!touched) {
      touched = true;
      if (note) note.textContent = 'This is a preview of your page. Nothing is saved. We set up the real one for you, with your logo, links and Wi-Fi.';
      if (qr) qr.hidden = true;
    }
    go.hidden = !nameIn.value.trim();
    apply();
  }

  form.hidden = false;
  f.loading = 'eager';
  f.addEventListener('load', apply);
  nameIn.addEventListener('input', changed);
  typeIn.addEventListener('change', () => {
    f.src = 'assets/examples/for-' + typeIn.value + '.html';
    f.title = 'Preview of your page. Scroll to see it all.';
    phone.classList.remove('scrolled');
    changed();
  });
  form.addEventListener('change', e => { if (e.target.name === 'tb-col') { colour = e.target.value; changed(); } });
  form.addEventListener('submit', e => e.preventDefault());

  go.addEventListener('click', () => {
    const quick = document.getElementById('quick-form');
    if (!quick) return;
    const biz = quick.querySelector('[name=business_name]'), type = quick.querySelector('[name=business_type]'), prod = quick.querySelector('[name=products]');
    const label = typeIn.options[typeIn.selectedIndex].text;
    if (biz && !biz.value) biz.value = nameIn.value.trim();
    if (type) type.value = label;
    if (prod) prod.value = 'Free pilot (quick sign-up). Tried the page preview: ' + label + (colour ? ', colour ' + colour : '');
    const box = quick.closest('.quick-in');
    if (box) { box.classList.remove('tb-flash'); void box.offsetWidth; box.classList.add('tb-flash'); }
    setTimeout(() => { const n = quick.querySelector('[name=full_name]'); if (n) n.focus({ preventScroll: true }); }, 600);
  });
})();
