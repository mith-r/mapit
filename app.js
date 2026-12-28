{
const $ = (s, r = document) => r.querySelector(s), body = $('#body');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const app = $('#app'), sheet = $('#sheet'), nav = $('#nav'), W = () => app.clientWidth, H = () => app.clientHeight;
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const NEW = 7 * 24; // hours a post counts as new

const KINDS = {
  swim: ['Swim', '#0b7f93', '<path d="M2 18c2.500 0 2.500-1.500 5-1.500S9.500 18 12 18s2.500-1.500 5-1.500 2.500 1.500 5 1.500M5 13l5-4-3-3 5-2 5 8"/><circle cx="18.500" cy="7.500" r="2"/>'],
  hike: ['Hike', '#4c7a2b', '<path d="m2 20 7-13 4 7 2.500-4L22 20zM7 11l2 1.500 2-1.500"/>'],
  view: ['Views', '#6b4aa8', '<path d="M2 12s3.500-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'],
  eat: ['Eat', '#b85c12', '<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-3 1.500-4 5-4 9h4"/>'],
  wander: ['Wander', '#34568f', '<path d="M4 21V9l6-4v16M10 21V11h10v10M2 21h20M14 15h2M14 18h2"/>'],
};
const ico = (d, a = '') => `<svg viewBox="0 0 24 24" ${a}>${d}</svg>`;
const kico = k => ico(KINDS[k][2]);
const BOOK = '<path d="M6 3h12v18l-6-4.500L6 21z"/>', BACK = '<path d="M15 5l-7 7 7 7"/>', NAVI = '<path d="M21 3 3 10.500l7.500 3L13.500 21z"/>', CAM = '<path d="M4 8h4l2-3h4l2 3h4v11H4z"/><circle cx="12" cy="13" r="3.500"/>';

// Drawn stand-ins for the sample friends' photos
const DRAW = (() => {
  const s = (a, b, d) => `<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/>${d}`;
  const p = (d, f, x = '') => `<path d="${d}" fill="${f}" ${x}/>`;
  const S = {
    fall: s('#bfe3dc', '#7fc0b4', p('M0 90Q90 40 160 110V400H0z', '#245c4a') + p('M400 60Q310 50 240 120V400h160z', '#1b4a3f') + p('M160 110Q200 90 240 120L262 330H140z', '#e9f8f6') + p('M176 112 168 330h14zM214 112l12 218h-14z', '#b4dfe0') + p('M0 320Q120 290 210 325T400 310V400H0z', '#1d8492') + p('M130 326q70-34 142 0-70 24-142 0z', '#d9f3f1') + p('M20 330q40-40 90 0zM300 340q50-50 100-10v40z', '#3b4d49')),
    pool: s('#ffe3b8', '#f7b98c', p('M0 190 110 90l90 80 90-110 110 120v120H0z', '#4f8a6a') + p('M0 230 140 150l120 90 140-70v90H0z', '#2d6a55') + p('M0 240h400v160H0z', '#2aa0ae') + p('M0 240h400v26H0z', '#8fd6d2') + p('M40 310h110M210 292h130M150 355h170', 'none', 'stroke="#c8f0ec" stroke-width="7" stroke-linecap="round"') + p('M0 400V310q60-20 110 90zM400 400V330q-60-10-90 70z', '#5a5f58')),
    sea: s('#ffd9a0', '#ff9c7a', '<circle cx="270" cy="150" r="42" fill="#fff3d2"/>' + p('M0 190h400v210H0z', '#1b7f95') + p('M0 190h400v40H0z', '#58b3bd') + p('M20 400V190L70 60l50 90 30 130v120z', '#33413f') + p('M70 60l50 90 30 130-60-60z', '#56645f') + p('M160 262l34-90 34 100z', '#3f4d4a') + p('M0 400q160-90 400-50v50z', '#f0d9ae') + p('M90 352q150-50 310-26', 'none', 'stroke="#fff" stroke-width="9"')),
    hill: s('#a8d4ea', '#e8f3ea', p('M0 210 100 120l80 60 100-110 120 130v200H0z', '#7fa7a4') + p('M280 70l-44 48 30 6 16-14 22 18 14-16z', '#f7fbf8') + p('M0 280 130 190l110 90 160-80v200H0z', '#4c7f58') + p('M0 340q180-70 400-20v80H0z', '#2c5a3d') + p('M200 400q30-60-10-90t30-60', 'none', 'stroke="#f0e2b4" stroke-width="10"')),
    tower: s('#ffcf9a', '#f28d7c', '<circle cx="100" cy="130" r="38" fill="#fff0c9"/>' + p('M0 300 120 230l130 60 150-70v180H0z', '#46705f') + p('M190 110h70v200h-70z', '#c74a3a') + p('M190 110h24v200h-24z', '#e36a52') + p('M178 110l47-60 47 60z', '#5b2f45') + p('M212 140h26v34h-26zM212 200h26v34h-26z', '#ffe9b0') + p('M0 350q200-70 400-10v60H0z', '#254b41')),
    food: s('#f6c55c', '#ee9a43', '<circle cx="200" cy="215" r="150" fill="#fffaf0"/><circle cx="200" cy="215" r="112" fill="#efe4cf"/>' + p('M110 230q0-80 90-80t90 80z', '#c8792f') + p('M130 214q10-46 66-50', 'none', 'stroke="#e6a65c" stroke-width="12" stroke-linecap="round"') + p('M104 230q24 22 48 0t48 0 48 0 48 0v18H104z', '#4f9a4a') + p('M110 248h180q0 38-40 38H150q-40 0-40-38z', '#d98d41')),
    city: s('#8fb4e6', '#ffd5b0', p('M0 230h60v-60h50v40h40v-90h50v70h40v-50h60v80h100v180H0z', '#6d7fa8') + p('M0 290h80v-50h70v30h60v-60h60v70h50v-30h80v150H0z', '#d9694f') + p('M80 240h70l-35-26zM210 210h60l-30-26z', '#8d3a3a') + p('M20 310h16v22H20zM100 262h16v22h-16zM232 240h16v22h-16zM340 280h16v22h-16zM300 310h16v22h-16z', '#ffe6a8') + p('M0 350q200-50 400 0v50H0z', '#2f6b52')),
    light: s('#c9d8dc', '#eef2ee', p('M0 250h400v150H0z', '#5f94a3') + p('M120 400 180 280l220-20v140z', '#5a5a52') + p('M180 280l220-20v26l-200 20z', '#6f8f56') + p('M236 90h48l12 190h-72z', '#fff') + p('M262 90h22l12 190h-30z', '#d5dcdb') + p('M230 90h60v-14h-60zM242 76h36V48h-36zM238 48h44l-22-22z', '#2f3b3c') + p('M250 54h20v18h-20z', '#ffd35a') + p('M300 262v-34l26-20 26 20v32z', '#b8412f')),
  };
  return Object.fromEntries(Object.entries(S).map(([k, v]) => [k, 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">${v}</svg>`)]));
})();
const thumb = im => im && !/^(~|data:)/.test(im) ? `t-${im}.jpg` : src(im);
const src = im => !im ? '' : im[0] === '~' ? DRAW[im.slice(1)] : im.startsWith('data:') ? im : `p-${im}.jpg`;

// ---------- saved in this browser only ----------
const load = (k, d) => { try { return JSON.parse(localStorage.getItem('mapit-' + k)) ?? d; } catch { return d; } };
const keep = (k, v) => { try { localStorage.setItem('mapit-' + k, JSON.stringify(v)); return true; } catch { return false; } };
let mine = load('posts', []), seen = new Set(load('seen', [])), saved = new Set(load('saved', LISTED.filter(p => p.want).map(p => p.id)));
const BLANK = { place: '', kind: 'swim', note: '', photo: '' };
let draft = { ...BLANK, ...load('draft', {}) };

const ago = p => p.at ? (Date.now() - p.at) / 36e5 : p.ago;
const all = () => [...mine, ...POSTS].sort((a, b) => ago(a) - ago(b));
const find = id => [...mine, ...POSTS, ...LISTED].find(p => p.id === id);
const when = p => { const h = ago(p); return h < 1 / 60 ? 'now' : h < 1 ? Math.floor(h * 60) + 'm' : h < 24 ? Math.floor(h) + 'h' : h < 168 ? Math.floor(h / 24) + 'd' : Math.floor(h / 168) + 'w'; };
const fresh = p => !p.listed && ago(p) < NEW && !seen.has(p.id);
const inB = (p, b) => p.lng >= b[0] && p.lng <= b[2] && p.lat >= b[1] && p.lat <= b[3];
const near = (a, b) => Math.hypot((a.lat - b.lat) * 111, (a.lng - b.lng) * 80) < .25;
const av = (w, s = 24) => `<span class="av" style="--c:${PEOPLE[w].color};--s:${s}px">${PEOPLE[w].name[0]}</span>`;
const nameOf = w => PEOPLE[w].you ? 'You' : PEOPLE[w].name;

// ---------- state ----------
let view = 'home', who = null, cur = null, hl = null, kind = '', q = '', seek = false, from = 'home', step = 1, spotAt = null;
const match = p => (!kind || p.kind === kind) && (!q || (p.place + ' ' + p.note + ' ' + KINDS[p.kind][0] + ' ' + PEOPLE[p.who].name).toLowerCase().includes(q.toLowerCase()));
function pool() { // the posts this screen puts on the map
  const every = [...all(), ...LISTED];
  if (view === 'post') return [];
  if (view === 'saved') return every.filter(p => saved.has(p.id));
  if (view === 'person') return every.filter(p => p.who === who);
  if (view === 'spot') { const w = from.startsWith('map-') && from.slice(4); return from === 'saved' ? every.filter(p => saved.has(p.id) || p.id === cur) : w ? every.filter(p => p.who === w) : every.filter(p => !p.listed || p.id === cur); }
  return (q ? every : all()).filter(match);
}

// ---------- the sheet: every screen is a map with a sheet that slides over it ----------
let stops = [200], stop = 0;
const sheetH = () => stops[stop];
function setStops() {
  app.dataset.view = view;
  const room = H() - nav.offsetHeight, bar = $('#status').offsetHeight, tall = room - bar - (view === 'home' ? 66 : 10), mid = Math.min(tall, Math.max(300, room * .58));
  stops = view === 'home' ? [186, tall] : view === 'person' ? [Math.min(232, tall), tall] : view === 'post' ? (step === 1 ? [178] : [tall]) : [mid, tall];
  stop = Math.min(stop, stops.length - 1); sheet.style.height = stops.at(-1) + 'px'; sheet.style.bottom = nav.offsetHeight + 'px';
}
function slide(i, now) {
  stop = Math.max(0, Math.min(i, stops.length - 1)); const top = stop === stops.length - 1;
  sheet.classList.toggle('now', !!now); sheet.classList.toggle('full', top); sheet.classList.toggle('peek', !top);
  sheet.style.transform = `translateY(${stops.at(-1) - stops[stop]}px)`; if (!top) body.scrollTop = 0;
  app.style.setProperty('--sheet', stops[stop] + nav.offsetHeight + 'px');
  $('#grab').setAttribute('aria-expanded', top); $('#grab').hidden = stops.length < 2;
}

// ---------- map ----------
const COL = { light: { sea: '#3d9db0', land: '#e3ebd2', water: '#3d9db0', road: '#fffdf2', big: '#f2c879', line: '#7d9385', text: '#1d3d38', halo: '#f1f5e6', wtext: '#e9fbfb', whalo: '#26788a', sh: .8 },
  dark: { sea: '#0a3642', land: '#1d332d', water: '#0f5263', road: '#3f5a50', big: '#7a6a44', line: '#6d8a7e', text: '#d9e8d8', halo: '#142621', wtext: '#a9dbe0', whalo: '#0a3642', sh: .75 } };
const theme = () => { const t = document.documentElement.dataset.theme; return t === 'dark' || t === 'light' ? t : matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'; };
const F = ['Overpass'], none = { type: 'FeatureCollection', features: [] };
const topBar = () => $('#status').offsetHeight + (view === 'home' ? 118 : 56);
const pad = () => { const top = topBar() + 24, bottom = nav.offsetHeight + stops[Math.min(stop, 0)] + 34; return { top, bottom: Math.max(20, Math.min(bottom, H() - top - 90)), left: 42, right: 42 }; };
let map, up = false;
const REL = { 'r-world': [[-180, 79.17133], [180, 79.17133], [180, -66.51326], [-180, -66.51326]], 'r-ne': [[-74.53125, 46.07323], [-68.90625, 46.07323], [-68.90625, 41.50858], [-74.53125, 41.50858]], 'r-uv': [[-72.94922, 44.08759], [-71.89453, 44.08759], [-71.89453, 43.32518], [-72.94922, 43.32518]], 'r-is': [[-23.20313, 64.77413], [-17.57813, 64.77413], [-17.57813, 62.91523], [-23.20313, 62.91523]], 'r-pt': [[-9.84375, 39.09596], [-8.78906, 39.09596], [-8.78906, 38.27269], [-9.84375, 38.27269]] };
const DET = { ne: { b: [-74.4, 42, -69.2, 45.8], z: 5.5 }, uv: { b: [-72.8, 43.35, -71.95, 44], z: 8.5 }, is: { b: [-22.8, 63.2, -18, 64.6], z: 5.5 }, pt: { b: [-9.7, 38.4, -8.8, 39.05], z: 7 } };
const loaded = {};
const get = f => fetch(f + '.json').then(r => { if (!r.ok) throw Error(f); return r.json(); });

function paints() {
  const c = COL[theme()], set = (l, p, v) => map.getLayer(l) && map.setPaintProperty(l, p, v);
  set('bg', 'background-color', c.sea); set('land', 'fill-color', c.land);
  set('border-c', 'line-color', c.line); set('border-s', 'line-color', c.line);
  for (const r of Object.keys(DET)) { set(r + '-box', 'fill-color', c.land); for (const u of ['', '-u']) { set(r + '-w' + u, 'fill-color', c.water); set(r + '-l' + u, 'line-color', c.water); set(r + '-r' + u, 'line-color', ['match', ['get', 'c'], ['mo', 'tr'], c.big, c.road]); }
    set(r + '-name', 'text-color', c.wtext); set(r + '-name', 'text-halo-color', c.whalo); }
  set('places', 'text-color', c.text); set('places', 'text-halo-color', c.halo);
}
async function detail(r) {
  if (loaded[r]) return; loaded[r] = 1;
  try {
    const [w, rd] = await Promise.all([get(r + '-water'), get(r + '-roads')]);
    const { b, z } = DET[r];
    map.addSource(r + 'w', { type: 'geojson', data: w, tolerance: .2 }); map.addSource(r + 'r', { type: 'geojson', data: rd, tolerance: .3 });
    if (r === 'is' || r === 'pt') {
      map.addSource(r + 'b', { type: 'geojson', data: { type: 'Polygon', coordinates: [[[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]], [b[0], b[1]]]] } });
      if (w.features.some(f => f.properties.k === 'ocean')) map.addLayer({ id: r + '-box', type: 'fill', source: r + 'b', minzoom: z, paint: { 'fill-antialias': false } }, 'r-' + r);
    }
    const parts = r === 'ne' ? [['', ['!', ['has', 'u']], {}], ['-u', ['has', 'u'], { maxzoom: 9.5 }]] : [['', ['literal', true], r === 'uv' ? { minzoom: 9.5 } : { minzoom: z }]];
    for (const [s, f, zz] of parts) {
      map.addLayer({ id: r + '-w' + s, type: 'fill', source: r + 'w', ...zz, filter: ['all', f, ['==', ['geometry-type'], 'Polygon']], paint: { 'fill-antialias': true } }, r === 'is' || r === 'pt' ? 'r-' + r : 'slot');
      map.addLayer({ id: r + '-l' + s, type: 'line', source: r + 'w', ...zz, filter: ['all', f, ['==', ['geometry-type'], 'LineString']], layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-width': ['interpolate', ['linear'], ['zoom'], 6, ['match', ['get', 'k'], 'r', .5, .2], 10, ['match', ['get', 'k'], 'r', 1.8, .9], 14, ['match', ['get', 'k'], 'r', 5, 2.6]] } }, 'slot');
      map.addLayer({ id: r + '-r' + s, type: 'line', source: r + 'r', ...zz, filter: f, layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-width': ['interpolate', ['linear'], ['zoom'], 6, ['match', ['get', 'c'], 'mo', .9, .3], 10, ['match', ['get', 'c'], 'mo', 2.6, 'tr', 2, 1.1], 14, ['match', ['get', 'c'], 'mo', 7, 'tr', 5, 3]] } }, 'slot');
    }
    map.addLayer({ id: r + '-name', type: 'symbol', source: r + 'w', minzoom: r === 'uv' ? 10 : 8.5, filter: ['all', ['==', ['geometry-type'], 'LineString'], ['has', 'n']], layout: { 'symbol-placement': 'line', 'text-field': ['get', 'n'], 'text-font': F, 'text-size': 13, 'symbol-spacing': 420 }, paint: { 'text-halo-width': 1.4 } }, 'places');
    paints();
  } catch (e) { loaded[r] = 0; }
}
function details() {
  const z = map.getZoom(), b = map.getBounds();
  for (const [r, d] of Object.entries(DET)) if (z >= d.z - .8 && b.getWest() < d.b[2] && b.getEast() > d.b[0] && b.getSouth() < d.b[3] && b.getNorth() > d.b[1]) detail(r);
}

// ---------- pins ----------
const pins = new Map();
function drawPins() {
  if (!up) return;
  const groups = [], z = map.getZoom();
  for (const p of pool().slice().sort((a, b) => (b.id === (cur || hl)) - (a.id === (cur || hl)) || (!!a.listed - !!b.listed) || fresh(b) - fresh(a) || ago(a) - ago(b))) {
    const xy = map.project([p.lng, p.lat]), r = p.listed ? 26 : 50;
    const g = groups.find(g => Math.hypot(g.xy.x - xy.x, g.xy.y - xy.y) < (z > 14.5 && !near(p, g.p) ? 20 : r));
    g ? (g.n++, g.all.push(p)) : groups.push({ p, xy, n: 1, all: [p] });
  }
  const live = new Set();
  for (const g of groups) {
    const p = g.p, hot = g.all.some(fresh), isNew = fresh(p), im = thumb(p.img), dot = !!p.listed && !im;
    const on = p.id === (cur || hl), s = dot ? 28 : ago(p) < NEW ? 56 : 44, sig = [g.n, hot, isNew, on, p.img?.length].join();
    live.add(p.id); let m = pins.get(p.id);
    if (!m) {
      const el = document.createElement('button'); el.type = 'button';
      el.addEventListener('click', e => { e.stopPropagation(); tapPin(p.id); });
      m = { mk: new maplibregl.Marker({ element: el }).setLngLat([p.lng, p.lat]).addTo(map), el }; pins.set(p.id, m);
    }
    m.g = g;
    if (m.sig === sig) continue; m.sig = sig;
    const el = m.el; el.classList.add('pin');
    for (const [c, v] of [['fresh', hot], ['dot', dot], ['on', on]]) el.classList.toggle(c, v);
    el.style.setProperty('--s', s + 'px'); el.style.setProperty('--k', KINDS[p.kind][1]); el.style.zIndex = on ? 6 : hot ? 3 : dot ? 1 : 2;
    el.innerHTML = `<i>${im ? `<img src="${im}" alt="" draggable="false">` : kico(p.kind)}</i>` + (hot && isNew && !on ? `<em>${when(p)}</em>` : '') + (g.n > 1 && !(dot && g.n < 3) ? `<b>${g.n}</b>` : '') + (on ? `<u></u>` : '');
    if (on) $('u', el).textContent = p.place;
    el.setAttribute('aria-label', g.n > 1 ? `${g.n} posts around ${p.place}` : `${p.place}, ${nameOf(p.who)}`);
  }
  for (const [id, m] of pins) if (!live.has(id)) { m.mk.remove(); pins.delete(id); }
}
function tapPin(id) {
  const g = pins.get(id)?.g; if (!g) return;
  if (g.n > 1 && g.all.some(p => !near(p, g.p)) && map.getZoom() < 15) {
    const b = new maplibregl.LngLatBounds(); g.all.forEach(p => b.extend([p.lng, p.lat]));
    map.fitBounds(b, { padding: pad(), maxZoom: Math.max(map.getZoom() + 2, 11.5), duration: calm.matches ? 0 : 900 }); return;
  }
  go('spot-' + id);
}
const fly = (o) => up && (o.b ? map.fitBounds([[o.b[0], o.b[1]], [o.b[2], o.b[3]]], { padding: pad(), duration: calm.matches ? 0 : 1600, maxZoom: 13 }) : map.flyTo({ center: [o.lng, o.lat], zoom: o.z || Math.max(map.getZoom(), 11.5), offset: [0, clear().y - H() / 2], duration: calm.matches ? 0 : 1300 }));
const boundsOf = ps => ps.length && { b: [Math.min(...ps.map(p => p.lng)) - .02, Math.min(...ps.map(p => p.lat)) - .02, Math.max(...ps.map(p => p.lng)) + .02, Math.max(...ps.map(p => p.lat)) + .02] };

// the part of the map not under the panel or bars
function clear() { const t = topBar(), b = H() - nav.offsetHeight - stops[Math.min(stop, 0)]; return { x: W() / 2, y: Math.max(t + 40, (t + b) / 2 + 12) }; }
function visible(p) { const a = map.project([p.lng, p.lat]), b = H() - nav.offsetHeight - stops[0]; return a.x > -10 && a.x < W() + 10 && a.y > $('#status').offsetHeight + 40 && a.y < b + 20; }

// ---------- screens ----------
const pic = (p, w = 34) => p.img ? `<img class="pic" src="${thumb(p.img)}" alt="" draggable="false">` : `<span class="pic blank" style="--k:${KINDS[p.kind][1]}">${ico(KINDS[p.kind][2], `width="${w}"`)}</span>`;
const by = p => `<span class="by">${av(p.who, 20)}${nameOf(p.who)} ${p.listed ? '' : fresh(p) ? `<span class="tag">${when(p)}</span>` : when(p)}</span>`;
const item = p => `<button class="item" type="button" data-go="spot-${p.id}">${pic(p)}<span>${by(p)}<strong>${esc(p.place)}</strong><p>${esc(p.note)}</p></span></button>`;
const line = p => `<button class="small" type="button" data-go="spot-${p.id}" style="--k:${KINDS[p.kind][1]}">${kico(p.kind)}<span>${esc(p.place)}</span></button>`;
const jumps = ps => { const r = REGIONS.map(r => [r, ps.filter(p => inB(p, r.b)).length]).filter(x => x[1]); return r.length > 1 ? `<div class="hs jump">${r.map(([r, n]) => `<button type="button" data-fly="${r.id}">${r.name}<b>${n}</b></button>`).join('')}</div>` : ''; };
const FOOT = '<p class="note">Demo. Micah\'s spots, notes and photos are real (some notes shortened). The friends, their posts and drawings, and all dates are samples. What you add is saved in this browser only.</p>';
const PIN = '<path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/>';
let around = [];

const V = {
  home() {
    if (seek) {
      const ps = pool(), t = q ? PL.filter(f => f.properties.n.toLowerCase().startsWith(q.toLowerCase())).slice(0, 4) : [];
      if (!q) return `<h2>Try</h2><div class="pick">${['rope swing', 'waterfall', 'sunset', 'lobster', 'easy'].map(x => `<button type="button" data-try="${x}">${x}</button>`).join('')}</div><h2 class="gap">Go to</h2>${REGIONS.map(r => `<button class="small" type="button" data-fly="${r.id}">${ico(PIN)}<span>${r.name}</span><b class="sub">${all().filter(p => inB(p, r.b)).length}</b></button>`).join('')}`;
      return `<h2>${ps.length ? `${ps.length} ${ps.length === 1 ? 'spot' : 'spots'} for “${esc(q)}”` : `No spots for “${esc(q)}” yet`}</h2>${ps.map(item).join('')}${t.length ? '<h2 class="gap">Go to</h2>' + t.map(f => `<button class="small" type="button" data-at="${f.geometry.coordinates}">${ico(PIN)}<span>${esc(f.properties.n)}</span></button>`).join('') : ''}`;
    }
    const v = up ? pool().filter(visible) : pool(), news = v.filter(fresh), old = v.filter(p => !fresh(p)); around = [...news, ...old];
    const title = q ? `${v.length} here for “${esc(q)}”` : news.length ? `${news.length} new around here` : v.length ? `${v.length} ${v.length === 1 ? 'spot' : 'spots'} around here` : 'Nothing here yet';
    return `<div class="head"><h2>${title}</h2>${v.length > 1 ? '<button class="link" type="button" data-slide="1">See all</button>' : ''}</div>
<div class="cards" tabindex="0" aria-label="Spots on this part of the map">${around.map(p => `<button type="button" class="card" data-go="spot-${p.id}">${pic(p)}<span>${by(p)}<strong>${esc(p.place)}</strong><p>${esc(p.note) || 'No story yet.'}</p></span></button>`).join('') || `<div class="card none"><span>Nobody has posted on this part of the map${kind ? ' for ' + KINDS[kind][0].toLowerCase() : ''}. Zoom out, or be the first.<button class="link" type="button" data-go="post">Post a spot here</button></span></div>`}</div>
<div class="feed">${jumps(all())}${news.length ? '<h2 class="gap">New</h2>' + news.map(item).join('') : ''}${old.length ? '<h2 class="gap">Earlier</h2>' + old.map(item).join('') : ''}${FOOT}</div>`;
  },
  friends() {
    return `<h1>Friends</h1>${Object.entries(PEOPLE).filter(([, p]) => !p.you).map(([id, p]) => { const ps = all().filter(x => x.who === id), n = ps.filter(fresh).length;
      return `<button type="button" class="friend" data-go="map-${id}"><span class="row"><span class="ring ${n ? 'new' : ''}">${av(id, 48)}</span><span class="grow"><strong>${p.name}</strong><span class="sub">${p.bio}</span></span>${n ? `<span class="tag">${n} new</span>` : ''}</span><span class="strip">${ps.slice(0, 4).map(x => pic(x)).join('')}</span></button>`; }).join('')}`;
  },
  saved() {
    const ps = pool();
    return `<h1>Want to go</h1><p class="sub">${ps.length ? `${ps.length} saved ${ps.length === 1 ? 'spot' : 'spots'}` : 'Tap “Want to go” on any spot and it shows up here.'}</p><div class="list">${ps.map(item).join('')}</div>`;
  },
  person() {
    const p = PEOPLE[who], ps = all().filter(x => x.who === who), ls = LISTED.filter(x => x.who === who && !x.want), n = ps.filter(fresh).length;
    return `<div class="row me">${av(who, 60)}<div class="grow"><h1>${p.you ? 'Micah' : p.name}</h1><p class="sub">${p.bio}</p></div></div>
<p class="stats"><b>${ps.length}</b> posts${ls.length ? `<b>${ls.length}</b> more pins` : ''}<b>${n}</b> new</p>
${jumps([...ps, ...ls]) || `<div class="hs jump"><button type="button" data-slide="1">See all posts</button></div>`}
<div class="grid">${ps.map(x => `<button type="button" data-go="spot-${x.id}">${pic(x)}<span class="cap">${esc(x.place)}</span>${fresh(x) ? `<span class="tag">${when(x)}</span>` : ''}</button>`).join('')}</div>
${ls.length ? `<h2 class="gap">On the map, no story yet</h2>${ls.map(line).join('')}` : ''}${FOOT}`;
  },
  spot() {
    const p = find(cur), here = [...all(), ...LISTED].filter(x => x.id !== p.id && near(x, p)), ims = [p.img, ...(p.more || [])].filter(Boolean), k = KINDS[p.kind], on = saved.has(p.id);
    return `${ims.length ? `<div class="hero">${ims.map((m, i) => `<img src="${src(m)}" alt="${esc(p.place)}${m[0] === '~' ? ' (drawing)' : ', photo ' + (i + 1)}" draggable="false">`).join('')}</div>${ims.length > 1 ? `<div class="dots">${ims.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}` : '<div style="height:26px"></div>'}
<h1>${esc(p.place)}</h1>
<div class="row meta"><button type="button" class="row" data-go="map-${p.who}">${av(p.who, 30)}<b>${nameOf(p.who)}</b></button><span class="sub">${p.listed ? '' : when(p) === 'now' ? 'just now' : when(p) + ' ago'}</span><span class="sub row k" style="--k:${k[1]}">${ico(k[2], 'width="18"')}${k[0]}</span></div>
<div class="acts"><button type="button" class="btn main" data-save="${p.id}" aria-pressed="${on}">${ico(BOOK)}${on ? 'Saved' : 'Want to go'}</button><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}">${ico(NAVI)}Directions</a></div>
<p class="say">${p.note ? esc(p.note) : '<span class="sub">No story yet, just the pin.</span>'}</p>
${p.away ? `<p class="sub" style="margin-top:10px">${p.away.replace('~', 'About ')} from campus</p>` : ''}
${here.length ? `<h2 class="gap">Also been here</h2>${here.map(item).join('')}` : ''}
${mine.includes(p) ? `<button class="link" type="button" data-del="${p.id}">Delete this post</button>` : ''}`;
  },
  post() {
    if (step === 1) return `<h2 id="where">Pick the spot</h2><p class="sub">Drag the map until the pin is on it.</p><div class="acts"><button type="button" class="btn hot" id="f-here">Use this spot</button></div>`;
    return `<form id="form"><h1>Your take</h1><button type="button" class="small" id="f-move">${ico(PIN)}<span class="grow">${esc(nearText(spotAt))}</span><b class="link">Move pin</b></button>
<label class="drop" for="f-photo">${draft.photo ? `<img src="${draft.photo}" alt="Your photo">` : `<span class="row">${ico(CAM, 'width="26"')}Add a photo</span>`}<input id="f-photo" type="file" accept="image/*"></label>
<label for="f-place">What’s it called?<input id="f-place" type="text" maxlength="60" autocomplete="off" value="${esc(draft.place)}"></label>
<div class="pick" role="group" aria-label="What do you do there?">${Object.entries(KINDS).map(([k, v]) => `<button type="button" data-pick="${k}" style="--k:${v[1]}" aria-pressed="${draft.kind === k}">${ico(v[2])}${v[0]}</button>`).join('')}</div>
<label for="f-note">What should friends know?<textarea id="f-note" maxlength="600" placeholder="Where to park, how to get in…">${esc(draft.note)}</textarea></label>
<div class="acts"><button class="btn hot" id="f-send">Post to my map</button></div></form>`;
  },
};
const TAB = () => view === 'person' && PEOPLE[who].you ? 'map-micah' : view === 'person' ? 'friends' : view === 'spot' ? (from === 'map-micah' || from === 'saved' ? from : from.startsWith('map-') || from === 'friends' ? 'friends' : 'home') : view;
function render(stay) {
  const top = body.scrollTop; body.innerHTML = V[view](); body.scrollTop = stay ? top : 0;
  app.dataset.view = view; app.classList.toggle('seek', seek);
  $('#aim').hidden = !(view === 'post' && step === 1); $('#search').hidden = view !== 'home'; $('#kinds').hidden = view !== 'home' || seek;
  $('#back').hidden = !(view === 'spot' || view === 'post' || (view === 'person' && !PEOPLE[who].you));
  for (const b of nav.children) b.dataset.go === TAB() ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
  if (view === 'post' && step === 1) { const c = clear(); $('#aim').style.left = c.x + 'px'; $('#aim').style.top = c.y + 'px'; aim(); }
  send(); drawPins();
}
const kinds = () => $('#kinds').innerHTML = Object.entries(KINDS).map(([k, v]) => `<button type="button" data-kind="${k}" style="--k:${v[1]}" aria-pressed="${kind === k}">${ico(v[2])}${v[0]}</button>`).join('');
const aimAt = () => { const c = clear(); return map.unproject([c.x, c.y]); };
function nearText(c) {
  if (!c) return ''; let best = null, bd = 40;
  for (const f of PL) { const [x, y] = f.geometry.coordinates, d = Math.hypot((y - c.lat) * 111, (x - c.lng) * 111 * Math.cos(c.lat * Math.PI / 180)); if (d < bd) { bd = d; best = f; } }
  return best ? `Near ${best.properties.n}` : `${c.lat.toFixed(3)}, ${c.lng.toFixed(3)}`;
}
function aim() { const w = $('#where'); if (w && up) w.textContent = nearText(aimAt()); }
const send = () => { const b = $('#f-send'); if (b) b.disabled = !draft.place.trim() || !up; };
const saveDraft = () => keep('draft', { ...draft, photo: '' });

// ---------- navigation: the hash names the screen ----------
const START = [-72.75, 43.45, -71.95, 44.0];
function go(h) { if (location.hash.slice(1) === h) route(); else location.hash = h; }
function show(i = 0) { setStops(); slide(i); render(); }
function stopSeek() { seek = false; $('#q').blur(); }
function route(first) {
  const h = location.hash.slice(1) || 'home', was = view; stopSeek(); hl = null;
  if (h === 'post') { if (was !== 'post') { step = 1; } view = 'post'; cur = null; show(); if (up && map.getZoom() < 9) fly({ lng: map.getCenter().lng, lat: map.getCenter().lat, z: 10 }); return; }
  if (h.startsWith('spot-') && find(h.slice(5))) {
    cur = h.slice(5); view = 'spot'; const p = find(cur); show(); fly({ lng: p.lng, lat: p.lat });
    if (!seen.has(cur) && !p.listed) { seen.add(cur); keep('seen', [...seen]); drawPins(); } return;
  }
  const w = h.startsWith('map-') && PEOPLE[h.slice(4)] ? h.slice(4) : null, back = was === 'spot' && from === h;
  cur = null; who = w; view = w ? 'person' : h === 'friends' || h === 'saved' ? h : 'home'; from = w ? h : view;
  show(); if (first || back || (view === 'home' && was === 'post')) return;
  if (w) fly(boundsOf(all().filter(p => p.who === w))); else if (view === 'home') { if (was !== 'home') fly({ b: START }); } else { const b = boundsOf(pool()); if (b) fly(view === 'friends' ? { b: [-73.6, 42.3, -69.9, 45.5] } : b); }
}

let undo;
function toast(t, fn) { const e = $('#toast'); $('span', e).textContent = t; $('button', e).hidden = !fn; undo = fn; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => e.hidden = true, 5000); }
$('#toast button').addEventListener('click', () => { undo?.(); $('#toast').hidden = true; });
function back() { if (view === 'post' && step === 2) { step = 1; show(); } else go(view === 'person' ? 'friends' : from); }

document.addEventListener('click', e => {
  const t = e.target.closest('button,[data-go]'); if (!t) return; const d = t.dataset;
  if (t.id === 'back') back();
  else if (t.id === 'grab') slide(stop ? 0 : 1);
  else if (d.go) { if (d.go === 'home' && view === 'home') { q = $('#q').value = ''; kind = ''; kinds(); stopSeek(); show(); fly({ b: START }); } else go(d.go); }
  else if (d.slide) slide(+d.slide);
  else if (d.fly) { stopSeek(); q = $('#q').value = ''; show(); fly(REGIONS.find(r => r.id === d.fly)); }
  else if (d.at) { const [lng, lat] = d.at.split(',').map(Number); stopSeek(); q = $('#q').value = ''; show(); fly({ lng, lat, z: 11 }); }
  else if (d.try) { q = $('#q').value = d.try; render(); }
  else if (d.kind) { kind = kind === d.kind ? '' : d.kind; hl = null; kinds(); show(); const ps = pool(); if (kind && up && ps.length && !ps.some(visible)) fly(boundsOf(ps)); }
  else if (d.save) { saved.has(d.save) ? saved.delete(d.save) : saved.add(d.save); keep('saved', [...saved]); render(true); toast(saved.has(d.save) ? 'Saved to Want to go' : 'Removed from Want to go'); }
  else if (d.pick) { draft.kind = d.pick; saveDraft(); for (const b of t.parentNode.children) b.setAttribute('aria-pressed', b === t); }
  else if (d.del) { const i = mine.findIndex(p => p.id === d.del), p = mine[i]; mine.splice(i, 1); keep('posts', mine); go('map-micah'); toast('Post deleted', () => { mine.splice(i, 0, p); keep('posts', mine); render(); }); }
  else if (t.id === 'f-here') { if (!up) return; spotAt = aimAt(); step = 2; show(); }
  else if (t.id === 'f-move') { step = 1; show(); }
});
$('#q').addEventListener('focus', () => { if (seek) return; seek = true; setStops(); slide(1); render(); });
$('#q').addEventListener('input', e => { q = e.target.value.trim(); if (!seek) { seek = true; slide(1); } render(); });
$('#q').addEventListener('keydown', e => {
  if (e.key === 'Escape') { q = e.target.value = ''; stopSeek(); show(); }
  if (e.key !== 'Enter') return;
  const ps = pool(); stopSeek(); show(); if (q && ps.length) fly(boundsOf(ps));
});
body.addEventListener('input', e => { if (e.target.id === 'f-place') draft.place = e.target.value; else if (e.target.id === 'f-note') draft.note = e.target.value; else return; saveDraft(); send(); });
body.addEventListener('change', async e => {
  if (e.target.id !== 'f-photo' || !e.target.files[0]) return;
  try {
    const bm = await createImageBitmap(e.target.files[0]), k = Math.min(1, 900 / Math.max(bm.width, bm.height)), c = document.createElement('canvas');
    c.width = bm.width * k; c.height = bm.height * k; c.getContext('2d').drawImage(bm, 0, 0, c.width, c.height);
    draft.photo = c.toDataURL('image/jpeg', .78); render(true);
  } catch { toast('That photo could not be read. Try a JPEG or PNG.'); }
});
body.addEventListener('submit', e => {
  e.preventDefault(); if (!draft.place.trim() || !up || !spotAt) return;
  const p = { id: 'mine-' + Date.now(), who: 'micah', place: draft.place.trim(), lat: +spotAt.lat.toFixed(5), lng: +spotAt.lng.toFixed(5), kind: draft.kind, note: draft.note.trim(), img: draft.photo, at: Date.now() };
  mine.unshift(p); const ok = keep('posts', mine); draft = { ...BLANK }; saveDraft();
  view = 'person'; who = 'micah'; from = 'map-micah'; history.replaceState(null, '', '#map-micah'); show(); fly({ lng: p.lng, lat: p.lat });
  toast(ok ? 'Posted to your map' : 'Posted, but this browser could not save it for next time');
});
addEventListener('hashchange', () => route());
document.addEventListener('keydown', e => { if (e.key === 'Escape' && e.target.id !== 'q' && !$('#back').hidden) back(); });

// swiping the cards walks the pins; swiping a photo moves its dots
let hush = false, settle;
body.addEventListener('scroll', e => {
  const t = e.target;
  if (t.classList.contains('hero')) { const i = Math.round(t.scrollLeft / t.clientWidth); [...$('.dots')?.children || []].forEach((d, n) => d.classList.toggle('on', n === i)); }
  if (!t.classList.contains('cards')) return;
  clearTimeout(settle); settle = setTimeout(() => {
    if (!t.isConnected || view !== 'home') return;
    const i = t.scrollLeft + t.clientWidth >= t.scrollWidth - 4 ? around.length - 1 : Math.round(t.scrollLeft / (t.children[0].offsetWidth + 10)), p = around[i]; if (!p || p.id === hl) return;
    hl = p.id; drawPins(); hush = true; map.easeTo({ center: [p.lng, p.lat], offset: [0, clear().y - H() / 2], duration: calm.matches ? 0 : 450 });
  }, 130);
}, true);
body.addEventListener('keydown', e => { if (e.target.classList.contains('cards') && /Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); e.target.scrollBy({ left: (e.key === 'ArrowLeft' ? -1 : 1) * (e.target.children[0].offsetWidth + 10), behavior: 'smooth' }); } });

// dragging: up and down moves the sheet; with a mouse, sideways moves the row under it
{
  let d = null, moved = false;
  sheet.addEventListener('pointerdown', e => { moved = false; if (e.button || e.target.closest('input,textarea')) return; d = { x: e.clientX, y: e.clientY, t: e.timeStamp, id: e.pointerId, h: sheetH(), top: body.scrollTop, grip: !!e.target.closest('#grab'), row: e.target.closest('.cards,.hs,.hero') }; });
  sheet.addEventListener('pointermove', e => {
    if (!d || e.pointerId !== d.id) return; const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.mode) {
      if (Math.hypot(dx, dy) < 7) return;
      const full = sheet.classList.contains('full');
      d.mode = Math.abs(dx) > Math.abs(dy) ? (d.row && e.pointerType === 'mouse' ? 'row' : 'no') : (stops.length > 1 || view === 'spot') && (!full || d.grip || (d.top <= 0 && dy > 0)) ? 'sheet' : 'no';
      if (d.mode === 'no') return; moved = true; sheet.setPointerCapture(d.id); if (d.mode === 'row') { d.left = d.row.scrollLeft; d.row.style.scrollSnapType = 'none'; } else sheet.classList.add('now');
    }
    if (d.mode === 'row') d.row.scrollLeft = d.left - dx;
    if (d.mode === 'sheet') sheet.style.transform = `translateY(${stops.at(-1) - Math.max(60, Math.min(stops.at(-1), d.h - dy))}px)`;
  });
  const end = e => {
    if (!d || e.pointerId !== d.id) return; const { mode, row, left } = d, dy = e.clientY - d.y, v = dy / Math.max(1, e.timeStamp - d.t), h = d.h - dy; d = null;
    if (mode === 'row') { const w = (row.children[0]?.offsetWidth || 0) + (row.classList.contains('cards') ? 10 : 0); if (!row.classList.contains('hs')) row.scrollTo({ left: (left < row.scrollLeft ? Math.ceil : Math.floor)(row.scrollLeft / w - (left < row.scrollLeft ? .15 : -.15)) * w, behavior: 'smooth' }); setTimeout(() => row.style.scrollSnapType = '', 420); }
    if (mode !== 'sheet') return;
    if (view === 'spot' && !stop && (h < stops[0] - 90 || v > .7)) return go(from);
    if (seek && dy > 40) { stopSeek(); return show(); }
    slide(Math.abs(v) > .45 ? (v < 0 ? stop + 1 : stop - 1) : stops.reduce((a, s, i) => Math.abs(s - h) < Math.abs(stops[a] - h) ? i : a, 0));
  };
  sheet.addEventListener('pointerup', end); sheet.addEventListener('pointercancel', end);
  sheet.addEventListener('click', e => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  let y0 = 0; body.addEventListener('touchstart', e => y0 = e.touches[0].clientY, { passive: true });
  body.addEventListener('touchmove', e => { if (e.cancelable && body.scrollTop <= 0 && e.touches[0].clientY > y0 && !e.target.closest('textarea') && stops.length > 1) e.preventDefault(); }, { passive: false });
  let quiet = 0; sheet.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || stops.length < 2) return; const n = Date.now(); if (n - quiet < 500) { quiet = sheet.classList.contains('full') && body.scrollTop > 0 ? 0 : n - 300; return; } if (!sheet.classList.contains('full') && e.deltaY > 4) { slide(1); quiet = n; } else if (sheet.classList.contains('full') && body.scrollTop <= 0 && e.deltaY < -12) { if (seek) { stopSeek(); show(); } else slide(0); quiet = n; } }, { passive: true });
  body.addEventListener('focusin', e => { if (!sheet.classList.contains('full') && e.target.matches(':focus-visible') && e.target.getBoundingClientRect().bottom > sheet.getBoundingClientRect().top + sheetH()) slide(1); });
}
const clock = () => $('#clock').textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }).replace(/\s?[AP]M/i, ''); clock(); setInterval(clock, 15000);

// ---------- start ----------
let PL = [];
kinds(); route(true);
(async () => {
  const fail = () => { $('#loading').textContent = 'The map could not load. The posts still work in the sheet below.'; };
  try {
    const [land, borders, places] = await Promise.all([get('land'), get('borders'), get('places')]); PL = places.features;
    await Promise.race([document.fonts.load('16px "Overpass"'), new Promise(r => setTimeout(r, 2500))]).catch(() => {});
    const h = location.hash.slice(1), s0 = h.startsWith('spot-') && find(h.slice(5)), w0 = h.startsWith('map-') && PEOPLE[h.slice(4)] && h.slice(4);
    const b0 = s0 ? [s0.lng - .06, s0.lat - .05, s0.lng + .06, s0.lat + .05] : w0 ? boundsOf(all().filter(p => p.who === w0)).b : START;
    const abs = f => new URL(f, location.href.split('#')[0]).href;
    map = new maplibregl.Map({
      container: 'map', attributionControl: false, minZoom: 1.2, maxZoom: 16.5, dragRotate: false, pitchWithRotate: false, bounds: [[b0[0], b0[1]], [b0[2], b0[3]]], fitBoundsOptions: { padding: pad() },
      style: { version: 8, sources: {
          land: { type: 'geojson', data: land, tolerance: .2 }, borders: { type: 'geojson', data: borders }, places: { type: 'geojson', data: places },
          ...Object.fromEntries(Object.entries(REL).map(([k, c]) => [k, { type: 'image', url: abs(k + '.webp'), coordinates: c }])) },
        layers: [
          { id: 'bg', type: 'background' }, { id: 'land', type: 'fill', source: 'land' },
          { id: 'r-world', type: 'raster', source: 'r-world', maxzoom: 7, paint: { 'raster-opacity': ['interpolate', ['linear'], ['zoom'], 5, .75, 6.800, 0] } },
          { id: 'r-ne', type: 'raster', source: 'r-ne', minzoom: 5, paint: { 'raster-opacity': ['interpolate', ['linear'], ['zoom'], 5, 0, 6.500, .8, 10, .75, 11.500, .3] } },
          { id: 'r-is', type: 'raster', source: 'r-is', minzoom: 5, paint: { 'raster-opacity': .8 } }, { id: 'r-pt', type: 'raster', source: 'r-pt', minzoom: 6, paint: { 'raster-opacity': .8 } },
          { id: 'r-uv', type: 'raster', source: 'r-uv', minzoom: 9.500, paint: { 'raster-opacity': ['interpolate', ['linear'], ['zoom'], 9.500, 0, 11.500, .8] } },
          { id: 'slot', type: 'background', layout: { visibility: 'none' } },
          { id: 'border-c', type: 'line', source: 'borders', filter: ['==', ['get', 'k'], 'c'], paint: { 'line-width': 1.200 } },
          { id: 'border-s', type: 'line', source: 'borders', filter: ['==', ['get', 'k'], 's'], minzoom: 3.500, paint: { 'line-width': 1.300, 'line-dasharray': [3, 2] } },
          { id: 'places', type: 'symbol', source: 'places', minzoom: 5.500, filter: ['>=', ['get', 'p'], ['step', ['zoom'], 90000, 7, 10000, 8.500, 4000, 9.500, 2200, 10.500, 0]],
            layout: { 'text-field': ['get', 'n'], 'text-font': F, 'text-size': ['interpolate', ['linear'], ['zoom'], 6, 14, 12, ['step', ['get', 'p'], 15, 5000, 19]], 'text-padding': 6, 'symbol-sort-key': ['-', 0, ['get', 'p']] }, paint: { 'text-halo-width': 1.600 } },
        ] },
    });
    map.touchZoomRotate.disableRotation(); map.keyboard.disableRotation();
        map.addControl(new maplibregl.AttributionControl({ compact: true, customAttribution: 'Map data © OpenStreetMap contributors, Overture Maps Foundation. Terrain: Mapzen/AWS Terrain Tiles. Borders: Natural Earth, US Census.' }));
    window.demoMap = map;
    map.on('load', () => {
      up = true; document.body.classList.add('ready'); paints(); details(); $('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'); render(true);
      let raf = 0; const soon = () => raf ||= requestAnimationFrame(() => { raf = 0; drawPins(); });
      map.on('zoom', soon); map.on('move', () => { if (view === 'post') aim(); });
      map.on('dragstart', () => { if (view === 'home' && stop) { stopSeek(); show(); } });
      map.on('moveend', () => { details(); drawPins(); if (hush) { hush = false; return; } if (view === 'home' && !seek) { hl = null; render(true); } });
    });
    map.on('resize', () => { setStops(); slide(stop, true); if (view === 'post') render(true); });
    const re = () => up && paints(); new MutationObserver(re).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', re);
  } catch (e) { console.error(e); fail(); }
})();
}
