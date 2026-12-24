/* PANDOMA — interactions */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------------------------------------------------------------------
     Catalogue data. Prices are per smallest size; larger sizes scale.
     lp = label offset on the atlas [dx, dy].
     --------------------------------------------------------------------- */
  const SMALL = ['1 ml', '3 ml', '5 ml'];
  const STD = ['2 ml', '5 ml', '10 ml'];
  const MULT = [1, 2.6, 4];

  const LOTS = [
    { id: 'oud', lot: '001', name: 'Oud', latin: 'Aquilaria agallocha', family: 'Woods', place: 'Assam, India', lat: 26.14, lon: 91.74, method: 'Hydrodistilled', part: 'Infected heartwood', notes: 'Leather, smoke, dark honey, a barnyard edge that softens to sweetness.', price: 48, sizes: SMALL, lp: [10, -8], low: true },
    { id: 'orris', lot: '002', name: 'Orris butter', latin: 'Iris pallida', family: 'Roots', place: 'Florence, Tuscany', lat: 43.77, lon: 11.25, method: 'Steam distilled', part: 'Rhizome, aged 3 yrs', notes: 'Powder, violet, cold earth, the inside of a leather glove.', price: 54, sizes: ['1 g', '3 g', '5 g'], lp: [10, -10], low: true },
    { id: 'saffron', lot: '003', name: 'Saffron', latin: 'Crocus sativus', family: 'Spices', place: 'Khorasan, Iran', lat: 35.27, lon: 59.22, method: 'Absolute', part: 'Stigma (negin)', notes: 'Metallic honey, dried hay, suede. Warm and slightly medicinal.', price: 36, sizes: SMALL, lp: [10, -8] },
    { id: 'frankincense', lot: '004', name: 'Frankincense', latin: 'Boswellia sacra', family: 'Resins', place: 'Dhofar, Oman', lat: 17.02, lon: 54.09, method: 'Steam distilled', part: 'Hojari resin', notes: 'Lemon peel, pine, cool church stone. Bright on top, mineral underneath.', price: 18, sizes: STD, lp: [-10, 12] },
    { id: 'vetiver', lot: '005', name: 'Vetiver', latin: 'Chrysopogon zizanioides', family: 'Roots', place: 'Les Cayes, Haiti', lat: 18.19, lon: -73.75, method: 'Steam distilled', part: 'Root', notes: 'Smoked earth, grapefruit pith, wet stone after rain.', price: 16, sizes: STD, lp: [10, -6] },
    { id: 'vanilla', lot: '006', name: 'Bourbon vanilla', latin: 'Vanilla planifolia', family: 'Seeds', place: 'Sava, Madagascar', lat: -14.27, lon: 50.17, method: 'Absolute', part: 'Cured pod', notes: 'Dark rum, prune, tobacco leaf. Nothing like a cupcake.', price: 22, sizes: STD, lp: [10, 2] },
    { id: 'ylang', lot: '007', name: 'Ylang-ylang Extra', latin: 'Cananga odorata', family: 'Florals', place: 'Nosy Be, Madagascar', lat: -13.33, lon: 48.26, method: 'Fractional distillation', part: 'Flower, first fraction', notes: 'Banana custard, jasmine, a little rubber. Sun-heated skin.', price: 14, sizes: STD, lp: [-10, -8] },
    { id: 'rose', lot: '008', name: 'Rose de Mai', latin: 'Rosa × centifolia', family: 'Florals', place: 'Grasse, France', lat: 43.66, lon: 6.92, method: 'Absolute', part: 'Petals, May harvest', notes: 'Honey, lychee, beeswax and green stems.', price: 42, sizes: SMALL, lp: [-10, -10], low: true },
    { id: 'labdanum', lot: '009', name: 'Labdanum', latin: 'Cistus ladanifer', family: 'Resins', place: 'Andalusia, Spain', lat: 37.39, lon: -5.98, method: 'Resinoid', part: 'Leaf gum', notes: 'Amber, leather, warm dust. The backbone of every ambery base.', price: 15, sizes: STD, lp: [-10, 8] },
    { id: 'ambrette', lot: '010', name: 'Ambrette seed', latin: 'Abelmoschus moschatus', family: 'Seeds', place: 'Manabí, Ecuador', lat: -1.05, lon: -80.45, method: 'CO₂ extract', part: 'Seed', notes: 'Musky pear, cognac, clean skin. A plant musk.', price: 32, sizes: SMALL, lp: [-10, 8] },
    { id: 'sandalwood', lot: '011', name: 'Sandalwood', latin: 'Santalum austrocaledonicum', family: 'Woods', place: 'Grande Terre, New Caledonia', lat: -21.5, lon: 165.5, method: 'Steam distilled', part: 'Heartwood', notes: 'Milk, cream, pencil shavings. Soft and very long.', price: 28, sizes: STD, lp: [-10, -12] },
    { id: 'cardamom', lot: '012', name: 'Cardamom', latin: 'Elettaria cardamomum', family: 'Spices', place: 'Alta Verapaz, Guatemala', lat: 15.47, lon: -90.37, method: 'CO₂ extract', part: 'Green pod', notes: 'Eucalyptus, lime zest, cold tea.', price: 14, sizes: STD, lp: [-10, 8] },
    { id: 'hinoki', lot: '013', name: 'Hinoki', latin: 'Chamaecyparis obtusa', family: 'Woods', place: 'Kiso Valley, Japan', lat: 35.84, lon: 137.69, method: 'Steam distilled', part: 'Wood & branch', notes: 'Fresh-cut cypress, lemon, a hot bath in a wooden tub.', price: 17, sizes: STD, lp: [10, -8] },
    { id: 'pinkpepper', lot: '014', name: 'Pink pepper', latin: 'Schinus terebinthifolius', family: 'Spices', place: 'Réunion', lat: -21.11, lon: 55.53, method: 'CO₂ extract', part: 'Berry', notes: 'Rosy, peppery, fizzing. Like cracked peppercorns in rosewater.', price: 15, sizes: STD, lp: [10, 10] },
    { id: 'cypriol', lot: '015', name: 'Cypriol', latin: 'Cyperus scariosus', family: 'Roots', place: 'Madhya Pradesh, India', lat: 23.25, lon: 77.41, method: 'Steam distilled', part: 'Rhizome', notes: 'Smoky, earthy, oud-adjacent. Wet wood and incense ash.', price: 16, sizes: STD, lp: [-10, 14] },
    { id: 'tonka', lot: '016', name: 'Tonka bean', latin: 'Dipteryx odorata', family: 'Seeds', place: 'Caura, Venezuela', lat: 6.5, lon: -64.9, method: 'Absolute', part: 'Bean', notes: 'Hay, almond, pipe tobacco. Coumarin in its natural setting.', price: 18, sizes: STD, lp: [10, 6] },
  ];
  const byId = Object.fromEntries(LOTS.map(l => [l.id, l]));
  const money = n => '$' + (Math.round(n * 100) / 100).toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0 });
  const priceFor = (lot, i) => Math.round(lot.price * MULT[i]);
  const fmtCoord = (lat, lon) =>
    `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? 'N' : 'S'}, ${Math.abs(lon).toFixed(2)}° ${lon >= 0 ? 'E' : 'W'}`;

  /* ---------- Ticker ---------- */
  const ticker = $('#ticker');
  const tickHTML = LOTS.map(l => `<span class="ticker__item"><b>${l.name}</b><span>${l.place}</span><i>✦</i></span>`).join('');
  ticker.innerHTML = tickHTML + tickHTML;

  /* ---------- Specimens ---------- */
  const grid = $('#specimens');
  function renderSpecimens(filter = 'all') {
    const list = LOTS.filter(l => filter === 'all' || l.family === filter);
    $('#cat-count').textContent = `${list.length} lot${list.length === 1 ? '' : 's'}`;
    grid.innerHTML = list.map((l, i) => `
      <article class="specimen${l.low ? ' is-low' : ''}" style="animation-delay:${i * 40}ms" id="specimen-${l.id}">
        <div class="specimen__top">
          <span class="specimen__lot">Lot ${l.lot}</span>
          <span class="specimen__fam">${l.low ? 'Low stock · ' : ''}${l.family}</span>
        </div>
        <h4>${l.name}</h4>
        <div class="specimen__latin">${l.latin}</div>
        <p class="specimen__notes">${l.notes}</p>
        <dl class="specimen__data">
          <div><dt>Origin</dt><dd>${l.place}</dd></div>
          <div><dt>Coord.</dt><dd>${fmtCoord(l.lat, l.lon)}</dd></div>
          <div><dt>Method</dt><dd>${l.method}</dd></div>
        </dl>
        <div class="specimen__buy">
          <select aria-label="Size for ${l.name}" data-size="${l.id}" id="size-${l.id}">
            ${l.sizes.map((s, si) => `<option value="${si}">${s}</option>`).join('')}
          </select>
          <button class="specimen__add" data-add="${l.id}" id="add-${l.id}">
            <span>Add</span><span class="specimen__price" data-price="${l.id}">${money(priceFor(l, 0))}</span>
          </button>
        </div>
      </article>`).join('');
  }
  renderSpecimens();

  grid.addEventListener('change', e => {
    const sel = e.target.closest('select[data-size]');
    if (!sel) return;
    const l = byId[sel.dataset.size];
    $(`[data-price="${l.id}"]`, grid).textContent = money(priceFor(l, +sel.value));
  });

  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('.filter');
    if (!b) return;
    $$('.filter').forEach(f => { f.classList.toggle('is-active', f === b); f.setAttribute('aria-selected', f === b); });
    renderSpecimens(b.dataset.filter);
  });

  /* ---------- Bag ---------- */
  const KEY = 'pandoma-bag';
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(KEY)) || []; } catch { bag = []; }
  const save = () => localStorage.setItem(KEY, JSON.stringify(bag));

  function addToBag(id, sizeIdx = 0) {
    const key = `${id}:${sizeIdx}`;
    const found = bag.find(i => i.key === key);
    if (found) found.qty++; else bag.push({ key, id, size: sizeIdx, qty: 1 });
    save(); renderBag();
    const c = $('#cart-count');
    c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    toast(`${byId[id].name}, ${byId[id].sizes[sizeIdx]} — added to bag`);
  }

  function renderBag() {
    const count = bag.reduce((a, i) => a + i.qty, 0);
    $('#cart-count').textContent = count;
    const wrap = $('#cart-items');
    if (!bag.length) {
      wrap.innerHTML = `<div class="drawer__empty"><em>Nothing yet.</em>Start with the Dhofar frankincense — it’s the one everyone reorders.</div>`;
    } else {
      wrap.innerHTML = bag.map(i => {
        const l = byId[i.id];
        return `<div class="line">
          <span class="line__name">${l.name}</span>
          <span class="line__price">${money(priceFor(l, i.size) * i.qty)}</span>
          <span class="line__meta">Lot ${l.lot} · ${l.sizes[i.size]} · ${l.place}</span>
          <span class="line__qty">
            <button data-dec="${i.key}" aria-label="Decrease">−</button>${i.qty}<button data-inc="${i.key}" aria-label="Increase">+</button>
          </span>
        </div>`;
      }).join('');
    }
    $('#cart-total').textContent = money(bag.reduce((a, i) => a + priceFor(byId[i.id], i.size) * i.qty, 0));
  }
  renderBag();

  $('#cart-items').addEventListener('click', e => {
    const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
    if (!inc && !dec) return;
    const item = bag.find(i => i.key === (inc || dec).dataset[inc ? 'inc' : 'dec']);
    item.qty += inc ? 1 : -1;
    bag = bag.filter(i => i.qty > 0);
    save(); renderBag();
  });

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add]');
    if (!b) return;
    const id = b.dataset.add;
    const sel = $(`#size-${id}`);
    addToBag(id, sel ? +sel.value : 0);
  });

  const drawer = $('#drawer'), scrim = $('#scrim');
  function openBag() {
    scrim.hidden = false;
    requestAnimationFrame(() => { scrim.classList.add('is-open'); drawer.classList.add('is-open'); });
    drawer.setAttribute('aria-hidden', 'false');
  }
  function closeBag() {
    scrim.classList.remove('is-open'); drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    setTimeout(() => (scrim.hidden = true), 400);
  }
  $('#cart-open').addEventListener('click', openBag);
  $('#cart-close').addEventListener('click', closeBag);
  scrim.addEventListener('click', closeBag);
  document.addEventListener('keydown', e => e.key === 'Escape' && closeBag());
  $('#checkout').addEventListener('click', () => toast(bag.length ? 'Checkout opens soon — your bag is saved.' : 'Your bag is empty.'));

  /* ---------- Toast ---------- */
  let tt;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(tt); tt = setTimeout(() => t.classList.remove('is-on'), 2400);
  }

  /* ---------- Email forms ---------- */
  function wireForm(formId, inputId, msgId, okText) {
    $(formId).addEventListener('submit', e => {
      e.preventDefault();
      const v = $(inputId).value.trim(), m = $(msgId);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
        m.textContent = 'That email doesn’t look right.'; m.className = 'waitlist__msg err'; return;
      }
      const list = JSON.parse(localStorage.getItem('pandoma-list') || '[]');
      list.push({ email: v, form: formId, at: Date.now() });
      localStorage.setItem('pandoma-list', JSON.stringify(list));
      m.textContent = okText; m.className = 'waitlist__msg ok';
      $(inputId).value = '';
    });
  }
  wireForm('#waitlist', '#waitlist-email', '#waitlist-msg', 'You’re on the list. We’ll write when No. 02 is ready.');
  wireForm('#news-form', '#news-email', '#news-msg', 'Subscribed. Expect a letter when there’s something worth saying.');

  /* ---------- Atlas ---------- */
  const svg = $('#atlas-svg');
  const NS = 'http://www.w3.org/2000/svg';
  const W = 1000, TOP = 20, H = 480, LAT_MAX = 60, LAT_SPAN = 100;
  const X = lon => ((lon + 180) / 360) * W;
  const Y = lat => TOP + ((LAT_MAX - lat) / LAT_SPAN) * H;
  const el = (tag, attrs, parent = svg) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    parent.appendChild(n); return n;
  };

  const lines = [
    { lat: 23.44, label: 'Tropic of Cancer  23°26′N', cls: 'lat lat--dash' },
    { lat: 0, label: 'Equator  0°', cls: 'lat lat--eq' },
    { lat: -23.44, label: 'Tropic of Capricorn  23°26′S', cls: 'lat lat--dash' },
    { lat: 45, label: '45°N', cls: 'lat lat--dash' },
  ];
  lines.forEach(l => {
    el('line', { x1: 0, x2: W, y1: Y(l.lat), y2: Y(l.lat), class: l.cls });
    el('text', { x: 0, y: Y(l.lat) - 6, class: 'lbl' }).textContent = l.label;
  });
  // prime meridian + frame ticks
  el('line', { x1: X(0), x2: X(0), y1: TOP, y2: TOP + H, class: 'lat lat--dash' });
  el('text', { x: X(0) + 6, y: TOP + 10, class: 'lbl' }).textContent = 'Greenwich 0°';
  for (let lon = -180; lon <= 180; lon += 30) {
    el('line', { x1: X(lon), x2: X(lon), y1: TOP + H, y2: TOP + H + 6, class: 'tick' });
    el('text', { x: X(lon), y: TOP + H + 20, class: 'lbl', 'text-anchor': lon === -180 ? 'start' : lon === 180 ? 'end' : 'middle' })
      .textContent = `${Math.abs(lon)}°${lon < 0 ? 'W' : lon > 0 ? 'E' : ''}`;
  }
  el('line', { x1: 0, x2: W, y1: TOP + H, y2: TOP + H, class: 'lat' });

  const pts = {};
  LOTS.forEach(l => {
    const g = el('g', { class: 'pt', tabindex: 0, 'data-id': l.id, role: 'button', 'aria-label': `${l.name}, ${l.place}` });
    const x = X(l.lon), y = Y(l.lat), [dx, dy] = l.lp;
    el('line', { x1: x, y1: y, x2: x + dx * 0.7, y2: y + dy * 0.7, class: 'leader' }, g);
    el('circle', { cx: x, cy: y, r: 9, class: 'halo' }, g);
    el('circle', { cx: x, cy: y, r: 3.6, class: 'core' }, g);
    el('circle', { cx: x, cy: y, r: 14, fill: 'transparent' }, g);
    el('text', { x: x + dx, y: y + dy + 3, 'text-anchor': dx < 0 ? 'end' : 'start' }, g).textContent = l.name;
    pts[l.id] = g;
    const show = () => setAtlas(l.id);
    g.addEventListener('mouseenter', show);
    g.addEventListener('focus', show);
    g.addEventListener('click', show);
  });

  function setAtlas(id) {
    const l = byId[id];
    Object.values(pts).forEach(p => p.classList.toggle('is-active', p.dataset.id === id));
    $('#ad-coords').textContent = `Lot ${l.lot} · ${fmtCoord(l.lat, l.lon)}`;
    $('#ad-name').innerHTML = `${l.name}, <em style="color:var(--ink-2)">${l.place}</em>`;
    $('#ad-text').textContent = `${l.latin} — ${l.part.toLowerCase()}, ${l.method.toLowerCase()}. ${l.notes}`;
  }

  // Slowly cycle through points until the visitor interacts
  let cycle = 0, auto = null, touched = false;
  const startAuto = () => {
    auto = setInterval(() => { if (!touched) setAtlas(LOTS[cycle++ % LOTS.length].id); }, 2600);
  };
  svg.addEventListener('mouseenter', () => (touched = true), { once: true });
  new IntersectionObserver(([en]) => {
    if (en.isIntersecting && !auto) { setAtlas(LOTS[cycle++].id); startAuto(); }
  }, { threshold: 0.3 }).observe(svg);

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((n, i) => { n.style.transitionDelay = `${(i % 4) * 70}ms`; io.observe(n); });

  /* ---------- Nav state + hero parallax ---------- */
  const nav = $('#nav'), bottle = $('#bottle');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      nav.classList.toggle('is-scrolled', y > 40);
      if (!reduce && innerWidth > 900 && y < innerHeight * 1.2) bottle.style.transform = `translateY(${y * -0.06}px)`;
      ticking = false;
    });
  }, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menu-btn'), menu = $('#mobile-menu');
  const setMenu = open => {
    document.documentElement.style.setProperty('--nav-h', nav.getBoundingClientRect().bottom + 'px');
    menu.classList.toggle('is-open', open); menuBtn.setAttribute('aria-expanded', open);
    menuBtn.firstChild.textContent = open ? 'Close ' : 'Menu ';
  };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));

  $('#year').textContent = new Date().getFullYear();
})();
