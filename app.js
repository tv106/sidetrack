'use strict';
/* Le contenu (lieux, textes, photos) est chiffre : ce fichier ne contient que l'interface. */
{
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let onStore = null; /* compte : previent qu'une donnee a change */
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} onStore?.(k); } };

/* ---------- textes ---------- */
let T; /* arrive avec le contenu dechiffre */
const I = {
  eat: '<path d="M4 11h16a8 8 0 0 1-5 7.4V20H9v-1.6A8 8 0 0 1 4 11Z"/><path d="m9 8 8-5M12 8l7-3"/>', cafe: '<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2M9 3v3M12 3v3"/>',
  night: '<path d="M5 4h14l-7 8-7-8ZM12 12v7M8 20h8"/>', shop: '<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>', books: '<path d="M12 6c-2-1.6-5-2-8-1.5V18c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V4.500C17 4 14 4.400 12 6ZM12 6v13"/>',
  culture: '<path d="M3 5c6 1.500 12 1.500 18 0M5 10h14M7 6v14M17 6v14"/>', walk: '<path d="m3 19 6-11 4 7 2-3 6 7H3Z"/><circle cx="17" cy="6" r="2"/>', fun: '<path d="M12 3v18M4 8l16 8M20 8 4 16"/><circle cx="12" cy="12" r="9"/>',
  mode: '<path d="M8 4 3 7l2 4 2-1v10h10V10l2 1 2-4-5-3a4 4 0 0 1-8 0Z"/>', vintage: '<path d="M12 9V8a2.200 2.200 0 1 0-2.200-2.200M12 9l-9 7.200A1 1 0 0 0 3.600 18h16.800a1 1 0 0 0 .6-1.800L12 9Z"/>', jewel: '<path d="M7 5h10l4 5-9 10L3 10l4-5ZM3 10h18M9 10l3 10 3-10"/>',
  records: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M6.500 12A5.500 5.500 0 0 1 12 6.500"/>', home: '<path d="m4 11 8-7 8 7v9H4v-9ZM10 20v-6h4v6"/>', pop: '<path d="m12 3 2.700 5.800 6.300.8-4.600 4.300 1.200 6.200L12 17l-5.600 3.100 1.200-6.200L3 9.600l6.300-.8L12 3Z"/>', flea: '<path d="M7 3v11M17 3v11M7 6h10M7 10h10M5 14h14v3H5ZM6.500 17v4M17.500 17v4"/>', geek: '<path d="M7 8h10a5 5 0 0 1 5 5v1a3.500 3.500 0 0 1-6.300 2H8.300A3.500 3.500 0 0 1 2 14v-1a5 5 0 0 1 5-5ZM8 10.500v4M6 12.500h4M15.500 11.500v.01M18 13.500v.01"/>', mall: '<path d="M4 9h16l-1.500-5h-13L4 9ZM5 9v11h14V9M9 20v-6h6v6"/>',
  heart: '<path d="M12 20S4 15 4 9a4.200 4.200 0 0 1 8-2 4.200 4.200 0 0 1 8 2c0 6-8 11-8 11Z"/>', pin: '<path d="M12 21s7-6.500 7-12A7 7 0 0 0 5 9c0 5.500 7 12 7 12Z"/><circle cx="12" cy="9" r="2.500"/>',
  carte: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2V6ZM9 4v14M15 6v14"/>', lieux: '<path d="M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z"/>', itineraires: '<circle cx="6" cy="18" r="2.500"/><circle cx="18" cy="6" r="2.500"/><path d="M8.500 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.500"/>',
  agenda: '<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>',
  carnet: '<path d="M9 4h6l-.5 6.500H17a3 3 0 0 1 3 3V16H4v-2.500a3 3 0 0 1 3-3h2.500L9 4ZM5 20h14"/>', gacha: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M7.500 8.500A6 6 0 0 1 10 6.500"/>',
  retour: '<path d="M4 12a8 8 0 0 1 14-5.300L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.300L4 15M4 20v-5h5"/>', pratique: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>', x: '<path d="m6 6 12 12M18 6 6 18"/>', down: '<path d="M12 5v14M6 13l6 6 6-6"/>', plus: '<path d="M12 5v14M5 12h14"/>', edit: '<path d="m4 20 1.200-4.500L16 4.700a1.500 1.500 0 0 1 2.100 0l1.200 1.200a1.500 1.500 0 0 1 0 2.100L8.500 18.800 4 20ZM14 7l3 3"/>', copy: '<path d="M9 9h11v11H9zM5 15H4V4h11v1"/>', ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>' };
const ic = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k] || I[k.split('/')[0]]}</svg>`;
/* « shop » regroupe des rayons ; chaque rayon est une categorie a part entiere dans la liste.
   « eat » et « cafe » restent d'un bloc dans la vue d'ensemble et se decoupent (p.r) quand on les choisit. */
const SHOP = ['mode', 'vintage', 'flea', 'jewel', 'records', 'books', 'home', 'pop', 'geek', 'mall'], CATS = ['eat', 'cafe', 'night', 'shop', 'culture', 'walk', 'fun'], SUBS = { shop: SHOP, eat: ['wa', 'noodle', 'asia', 'euro', 'burger', 'falafel', 'green', 'bistro'].map(k => 'eat/' + k), cafe: ['coffee', 'sweet', 'bread', 'brunch', 'garden', 'art', 'local'].map(k => 'cafe/' + k) },
  topCat = c => CATS.find(k => k === c || SUBS[k]?.includes(c)) || '', FIRST = 6, STEP = 18, NAV = ['lieux', 'carte', 'itineraires', 'agenda', 'carnet', 'pratique'], VIEWS = [...NAV, 'favoris', 'gacha', 'defis'];

/* ---------- dechiffrement ---------- */
let key, G, Z, P, lang = store.get('g-lang', (navigator.language || 'fr').startsWith('fr') ? 'fr' : 'en');
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const dec = async (k, buf) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: buf.slice(0, 12) }, k, buf.slice(12));
const idb = (mode, fn) => new Promise(res => { try { const r = indexedDB.open('guide', 1); r.onupgradeneeded = () => r.result.createObjectStore('k'); r.onerror = () => res(null); r.onsuccess = () => { const q = fn(r.result.transaction('k', mode).objectStore('k')); q.onsuccess = () => res(q.result); q.onerror = () => res(null); }; } catch { res(null); } });
let head, blob;
/* Le navigateur peut garder une vieille page (10 minutes chez l'hebergeur, des jours si l'app reste ouverte) alors que le guide, lui, est pris a jour : ce qu'elle ne connait pas disparaitrait.
   Au demarrage et au retour dans l'app, on compare donc avec le site, et on recharge quand la nouvelle page est vraiment servie. */
const PAGE = new URL(document.currentScript.src).searchParams.get('v');
const midst = () => G && (document.querySelector('dialog[open]') || S.q || S.quest || ga.st || ac.busy) || [...document.querySelectorAll('input,textarea')].some(e => e.value !== e.defaultValue && e.offsetParent && !/^(search|checkbox|radio)$/.test(e.type));
async function renew() {
  try {
    const h = await (await fetch('meta.json', { cache: 'no-cache' })).json(); head ??= h;
    if (!h.i || (h.i === PAGE && h.v === head.v) || Date.now() - (sessionStorage.getItem('g-renew') || 0) < 6e4) return false;
    if (!(await (await fetch(location.pathname + location.search, { cache: 'reload' })).text()).includes('app.js?v=' + h.i) || midst()) return false;
    sessionStorage.setItem('g-renew', Date.now()); if (G) sessionStorage.setItem('g-back', JSON.stringify({ cat: S.cat, theme: S.theme, marks: [...S.marks], more: S.more, y: scrollY }));
    location.reload(); return true;
  } catch { return false; }
}
let looked = Date.now(); document.addEventListener('visibilitychange', async () => {
  if (document.hidden || Date.now() - looked < 6e4) return; looked = Date.now();
  for (let i = 0; i < 20; i++) { await new Promise(r => setTimeout(r, 300)); if (!ac.busy) break; } /* laisse finir l'enregistrement du carnet */
  if (!document.hidden) renew();
});
async function load() { if (!head) head = await (await fetch('meta.json', { cache: 'no-cache' })).json(); if (!blob) blob = await (await fetch('guide.bin?v=' + head.v)).arrayBuffer(); }
async function unlock(k) { G = JSON.parse(new TextDecoder().decode(await dec(k, blob))); key = k; }
/* lien d'invitation : « #i=… » porte la cle du guide. Ce qui suit le # n'est jamais envoye au serveur, et la cle quitte l'adresse aussitot lue */
const invite = s => { const m = String(s).trim().match(/(?:^|#i=)([\w-]{43})(?![\w-])/); return m && b64(m[1].replace(/-/g, '+').replace(/_/g, '/') + '='); };
const clean = () => { if (/^#i=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); };
async function enter(bytes) { const k = await crypto.subtle.importKey('raw', bytes, 'AES-GCM', false, ['decrypt']); await unlock(k); await idb('readwrite', s => s.put(k, 'key')); clean(); start(); }
const lockSay = { net: 'Le guide n’a pas pu se charger. Vérifiez la connexion et réessayez. / Could not load the guide. Check your connection and try again.', old: 'Ce lien n’ouvre plus le guide. Demandez-en un nouveau. / This link no longer opens the guide. Please ask for a new one.', part: 'Collez le lien en entier. / Paste the whole link.' };
async function tryLink(s) { const b = invite(s); if (!b) return 'part'; try { await load(); } catch { return 'net'; } try { await enter(b); return ''; } catch { return 'old'; } }
$('#lock-form').addEventListener('submit', async e => {
  e.preventDefault(); const m = $('#lock-msg'), b = $('#pw-go'); b.disabled = true; m.textContent = '…';
  const r = await tryLink($('#lien').value); m.textContent = lockSay[r] || ''; if (r) $('#lien').select(); else $('#lien').value = ''; b.disabled = false;
});
/* demarrage : la fenetre de connexion ne parait que s'il n'y a ni cle gardee ni lien, ou si l'ouverture echoue */
(async () => {
  const link = /^#i=/.test(location.hash), k = await idb('readonly', s => s.get('key')), ask = () => document.body.classList.remove('opening');
  if (!link && !k) ask();
  if (await renew()) return;
  if (link) { const r = await tryLink(location.hash); if (!r) return; clean(); if (API) lockTab('pw'); $('#lock-msg').textContent = lockSay[r]; }
  if (k) { try { await load(); } catch { if (!link) $(API ? '#in-msg' : '#lock-msg').textContent = lockSay.net; return ask(); } try { await unlock(k); return start(); } catch {} }
  ask();
})();

/* ---------- photos ---------- */
const urls = new Map(), ready = new Map();
const photo = f => { if (!urls.has(f)) urls.set(f, fetch('p/' + f + '.bin').then(r => r.arrayBuffer()).then(b => dec(key, b)).then(b => { const u = URL.createObjectURL(new Blob([b], { type: 'image/webp' })); ready.set(f, u); return u; })); return urls.get(f); };
const show = async img => { try { img.src = await photo(img.dataset.f); img.classList.add('on'); } catch {} };
const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { seen.unobserve(e.target); e.target.dataset.u ? remote(e.target) : show(e.target); } }), { rootMargin: '500px' });
/* photo du site officiel du lieu : chargee chez lui, retiree si elle ne repond pas */
const lost = new Set();
const remote = img => { const box = img.closest('.ph'), gone = () => { lost.add(img.dataset.u); if (box.closest('.card')) { box.classList.add('none'); box.innerHTML = ic(box.dataset.c); } else box.remove(); };
  if (lost.has(img.dataset.u)) return gone(); img.onload = () => img.naturalWidth > 80 ? img.classList.add('on') : gone(); img.onerror = gone; img.src = img.dataset.u; };
const watch = root => root.querySelectorAll('img[data-f],img[data-u]').forEach(i => seen.observe(i));

/* dessins du carnet : dans la page, ou dans un plan (balises image d'un svg) */
const art = (n, c = '', st = '') => { const [f, w, h] = G.art[n], u = ready.get(f); return `<img class="art ${c}" ${u ? `src="${u}"` : `data-f="${f}"`} width="${w}" height="${h}"${st && ` style="${st}"`} alt="">`; };
/* dans un cercle : le point du dessin le plus loin du centre arrive toujours a la meme distance du bord */
const round = n => { const [, w, h, r] = G.art[n], d = 2 * r / 88; return `<i class="disc">${art(n, '', `width:${(w / d).toFixed(1)}%;height:${(h / d).toFixed(1)}%`)}</i>`; };
const hang = root => root.querySelectorAll('image[data-a]').forEach(async i => { const [f] = G.art[i.dataset.a]; try { i.setAttribute('href', ready.get(f) || await photo(f)); } catch {} });

/* ---------- etat ---------- */
const S = { view: 'lieux', q: '', cat: '', marks: new Set(), trip: null, shared: null, zone: '', theme: '', more: {}, area: store.get('g-area', '') };
let fav = new Set(store.get('g-fav', []));
const t = k => T[lang][k], tx = (o, k = '') => o[k + lang];
const nm = p => (lang === 'en' && p.nen) || p.n;
const norm = s => s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const begins = (s, w) => { for (let i = s.indexOf(w); i >= 0; i = s.indexOf(w, i + 1)) if (!i || !/[a-z0-9]/.test(s[i - 1])) return true; return false; }; /* w au debut d'un mot */
const words = q => norm(q).split(/\s+/).map(w => w.length > 3 ? w.replace(/[sx]$/, '') : w); /* mots cherches, sans la marque du pluriel */
const inArea = z => !S.area || Z[z]?.area === S.area;
const inCat = p => !S.cat || p.c === S.cat || p.r === S.cat || (S.cat === 'shop' && SHOP.includes(p.c));
const match = (p, anyZone) => (anyZone === true || !S.zone || p.z === S.zone) && inArea(p.z) && inCat(p) && (!S.theme || TH[S.theme].set.has(p.id)) && (!S.quest || hits(quest(S.quest), p)) && [...S.marks].every(m => STATE[m] ? STATE[m](p) : p.o.includes(m)) &&
  (!S.q || words(S.q).every(w => p.s.includes(w)));
const gmaps = p => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent((p.ja && !p.n.includes(p.ja) ? p.ja + ' ' : '') + p.n + ' ' + Z[p.z].name.split(/ & |,/)[0]);
const km = (a, b) => { const r = Math.PI / 180, h = Math.sin((b[0] - a[0]) * r / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin((b[1] - a[1]) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(h)); };
const dist = d => d < 1 ? Math.round(d * 20) * 50 + ' m' : d.toFixed(1).replace('.', lang === 'fr' ? ',' : '.') + ' km';

/* ---------- morceaux ---------- */
const heart = p => `<button class="fav" type="button" data-fav="${p.id}" aria-pressed="${fav.has(p.id)}" aria-label="${esc(t(fav.has(p.id) ? 'delfav' : 'addfav') + ' : ' + nm(p))}">${ic('heart')}</button>`;
const tags = (p, full) => { const o = []; const add = (k, l, c = '') => p.o.includes(k) && o.push(`<span class="${c}">${esc(t(l))}</span>`);
  add('top', 'tTop', 'top'); add('new', 'tNew', 'new'); add('book', 'tBook'); add('book?', 'tBook?'); if (full) { add('ok', 'tOk'); add('night', 'tNight'); add('free', 'free'); } add('weather', 'tWeather'); add('vege', 'vege'); add('gf', 'gf'); add('lgbt', 'lgbt'); return o.length ? `<div class="tags">${o.join('')}</div>` : ''; };
/* noir ou blanc, selon ce qui se lit le mieux sur la couleur de la ligne */
const onc = h => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b > .18 ? '#111' : '#fff'; };
const line = p => `style="--line:${Z[p.z].color};--on:${onc(Z[p.z].color)}"`;
const pic = p => `<div class="ph" data-c="${p.c}"><img ${p.ph ? `data-f="${p.ph.f}"` : `data-u="${esc(p.im)}" referrerpolicy="no-referrer"`}${(p.ph || {}).pos || p.ip ? ` style="object-position:${esc((p.ph || {}).pos || p.ip)}"` : ''} alt=""></div>`, has1 = p => p.ph || p.im;
const zn = p => S.zone && S.view === 'lieux' ? '' : `<span class="zn">${esc(Z[p.z].name)}</span>`;
const card = p => `<article class="card${been[p.id] ? ' seen' : ''}" ${line(p)}>${pic(p)}${doneMark()}${heart(p)}${zn(p)}<h3><a href="#l-${p.id}">${esc(nm(p))}</a></h3>${p.ja ? `<span class="ja" lang="ja">${esc(p.ja)}</span>` : ''}<p>${esc(tx(p))}</p>${tags(p)}</article>`;
const siteName = u => /instagram\./.test(u) ? 'Instagram' : /facebook\./.test(u) ? 'Facebook' : /\/\/(www\.)?(twitter|x)\.com/.test(u) ? 'X'
  : ['Tabelog', 'Retty', 'HotPepper', 'Recoya', 'TableCheck', 'ActivityJapan'].find(n => u.includes(n.toLowerCase() + '.')) || t('site'); /* annuaires : pas « Site officiel » */
const row = p => `<article class="row${been[p.id] ? ' seen' : ''}" ${line(p)}><span class="ic" title="${esc(t(p.c))}">${ic(p.c)}</span><div>${zn(p)}<h3><a href="#l-${p.id}">${esc(nm(p))}</a></h3><p>${esc(tx(p))}</p>${tags(p)}</div>${heart(p)}${doneMark()}</article>`;
const group = ps => { const a = ps.filter(has1), b = ps.filter(p => !has1(p)); return (a.length ? `<div class="cards">${a.map(card).join('')}</div>` : '') + (b.length ? `<div class="rows">${b.map(row).join('')}</div>` : ''); };

/* ---------- vues ---------- */
/* nombre de filtres actifs, ville ou quartier compris */
const active = () => [S.zone || S.area, S.cat, S.q, S.quest, S.theme, ...S.marks].filter(Boolean).length;
function chrome() {
  document.documentElement.lang = lang; document.title = t('title'); $('#brand').textContent = t('title');
  $('#nav').innerHTML = NAV.map(v => `<a href="#${v === 'lieux' && (S.zone || S.left) && S.view !== v ? 'z-' + (S.zone || S.left) : v}" ${(NAV.includes(S.view) ? S.view : 'carnet') === v ? 'aria-current="page"' : ''}>${ic(v)}${v === 'carnet' ? dot((S.view !== 'defis' ? unseen() : 0) + ac.recu.length) : ''}<span>${t(v)}</span></a>`).join('');
  const at = NAV.indexOf(NAV.includes(S.view) ? S.view : 'carnet'); $('#nav').dataset.i = at; $('#nav').style.setProperty('--i', at); /* repere qui glisse d'un onglet a l'autre */
  $('#up').innerHTML = ic('up'); $('#up').setAttribute('aria-label', lang === 'fr' ? 'Haut de page' : 'Back to top'); $('#up').title = $('#up').getAttribute('aria-label');
  $('#tips').innerHTML = ic('pratique'); $('#tips').setAttribute('aria-label', t('pratique'));
  document.querySelectorAll('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('#q').placeholder = t(innerWidth < 700 ? 'searchS' : 'search'); $('#q').setAttribute('aria-label', t('search'));
  const chip = (k, on, a, i = '') => `<button type="button" ${a}="${k}" aria-pressed="${on}">${i}${t(k === 'new' ? 'tNew' : k)}</button>`;
  const had = !!$('#chips .clear'), x = $('#chips').scrollLeft, sx = $('#subs').scrollLeft, on = topCat(S.cat), subs = SUBS[on];
  $('#subs').hidden = !subs; $('#subs').innerHTML = subs ? subs.map(r => chip(r, S.cat === r, 'data-cat', I[r] ? ic(r) : '')).join('') : ''; peek($('#subs')); $('#subs').scrollLeft = sx;
  const n = active(); $('#chips').scrollLeft = 0; $('#chips').innerHTML = (n ? `<button class="clear" type="button" data-reset aria-label="${esc(t('reset') + ' (' + n + ')')}">${ic('x')}${t('clear')}<b>${n}</b></button>` : '') + CATS.map(c => chip(c, c === on, 'data-cat', ic(c))).join('');
  const rf = $('#refine'), rx = rf.scrollLeft; rf.hidden = S.view !== 'carte'; rf.innerHTML = rf.hidden ? '' : refine(); rf.scrollLeft = rx;
  areaSel($('#area'), true); const where = S.zone || S.area, sel = $('#area'); sel.classList.toggle('on', !!where); $('#nowhere').hidden = !where; if (where) { $('#nowhere').innerHTML = ic('x'); $('#nowhere').setAttribute('aria-label', fill('whereOff', { n: sel.selectedOptions[0]?.text || '' })); }
  peek($('#chips')); const c = $('#chips .clear'); $('#chips').scrollLeft = x && c && !had ? x + c.offsetWidth + 8 : x; /* la categorie qu'on vient de toucher ne glisse pas sous le doigt */
}
const areaSel = (s, zones) => { s.innerHTML = Object.entries(t('areas')).map(([k, l]) => `<option value="${k}" ${S.area === k && !(zones && S.zone) ? 'selected' : ''}>${esc(l)}</option>`).join('') + (zones ? `<optgroup label="${esc(t('zones'))}">${G.zones.map(z => `<option value="z:${z.id}" ${S.zone === z.id ? 'selected' : ''}>${esc(z.name)}</option>`).join('')}</optgroup>` : ''); s.setAttribute('aria-label', t('where')); };
let LIST = {}; /* lieux de chaque categorie affichee, dans l'ordre */
const moreBtn = c => { const n = LIST[c].length - (S.more[c] || FIRST); return n > 0 ? `<button class="btn more" type="button" data-more="${c}" aria-label="${esc(t('seeMore') + ' : ' + t(c))}">${t('seeMore')} <small>(${n})</small></button>` : ''; };
function showMore(b, c) {
  const n = S.more[c] || FIRST, body = b.closest('section').querySelector('.body'), box = document.createElement('div');
  S.more[c] = n + STEP; box.innerHTML = group(LIST[c].slice(n, n + STEP)); watch(box); const next = box.querySelector('h3 a');
  for (const k of ['cards', 'rows']) { const add = box.querySelector('.' + k), to = body.querySelector('.' + k); if (add) to ? to.append(...add.children) : k === 'cards' ? body.prepend(add) : body.append(add); }
  b.outerHTML = moreBtn(c); next?.focus({ preventScroll: true });
}
/* rangees des quartiers, des categories et des rayons : elargit un peu les cartes pour que celle du bord soit coupee, ce qui invite a faire defiler */
function peek(r) {
  if (!r) return;
  const W = r.clientWidth, was = parseFloat(r.style.getPropertyValue('--ex')) || 0; r.style.removeProperty('--ex'); if (r.scrollWidth <= W) return;
  const c = getComputedStyle(r), ws = [...r.querySelectorAll('a,button,select')].map(a => a.getBoundingClientRect()).sort((a, b) => a.left - b.left).map(a => a.width), part = e => { let x = parseFloat(c.paddingLeft); for (const w of ws) { if (x + w + 2 * e > W) return (W - x) / (w + 2 * e); x += w + 2 * e + parseFloat(c.columnGap); } return 1; };
  if (was && part(was) > .32 && part(was) < .68) { r.style.setProperty('--ex', was + 'px'); return; } /* deja bon : un bouton choisi, donc plus gras, ne fait pas bouger la rangee */
  for (let e = 0; e <= 24; e += .5) { const v = part(e); if (v > .35 && v < .65) { r.style.setProperty('--ex', e + 'px'); return; } }
}
const peeks = () => ['#rail', '#chips', '#subs', '#list .refine:not(.line) .needs'].forEach(x => peek($(x))); addEventListener('resize', peeks); document.fonts?.ready.then(peeks);
/* bandeau : la photo du quartier choisi, sinon celle de l'accueil ; l'ancienne reste dessous le temps du fondu */
async function hero() {
  const h = Z[S.zone]?.h || { f: G.hero }, box = $('#hero'); if (box.dataset.f === h.f) return; box.dataset.f = h.f;
  const i = new Image(); i.alt = ''; i.style.objectPosition = h.pos || '';
  try { const u = await photo(h.f); await new Promise((ok, ko) => { i.onload = ok; i.onerror = ko; i.src = u; }); } catch { if (box.dataset.f === h.f) delete box.dataset.f; return; }
  if (box.dataset.f !== h.f) return; /* un autre quartier a ete choisi entre-temps */
  const old = [...box.querySelectorAll('img')]; $('#hero-txt').before(i);
  Promise.all(i.getAnimations().filter(a => a.animationName === 'fade').map(a => a.finished)).then(() => old.forEach(o => o.remove()), () => {}); /* sans animation : tout de suite */
}
function lieux() {
  hero();
  const ps = P.filter(p => match(p)).sort((a, b) => !!been[a.id] - !!been[b.id] || a.k - b.k), near = new Set(P.filter(p => match(p, true)).map(p => p.z)), zs = G.zones.filter(z => near.has(z.id)), rx = $('#rail').scrollLeft;
  $('#hero-txt').innerHTML = `<h1>${esc(t('title'))}</h1><p>${esc(t('intro').replace('{n}', P.filter(p => !p.o.includes('new')).length).replace('{m}', P.filter(p => p.o.includes('new')).length).replace('{z}', G.zones.length))}</p><a class="btn" href="#gacha">${ic('gacha')}${t('gaGo')}</a>`;
  $('#rail').innerHTML = zs.map(z => `<a href="#${S.zone === z.id ? 'lieux' : 'z-' + z.id}" ${S.zone === z.id ? 'aria-current="true"' : ''} style="--line:${z.color}"><b lang="ja">${esc(z.ja.split('・')[0])}</b><span>${esc(z.name)}</span><i></i></a>`).join('') || '<a class="void" aria-hidden="true"><b>&nbsp;</b><span>&nbsp;</span><i></i></a>'; /* rangee vide : garde sa hauteur */
  peek($('#rail')); $('#rail').scrollLeft = rx;
  const on = topCat(S.cat), themes = CATS.flatMap(c => c === 'shop' || c === on ? [...SUBS[c] || [], c] : c);
  LIST = {}; themes.forEach(c => { const l = ps.filter(p => (themes.includes(p.r) ? p.r : p.c) === c); if (l.length) LIST[c] = l; });
  /* recherche : une seule liste (noms d'abord, puis mots qui commencent pareil, puis le reste) et un raccourci vers le quartier cherche */
  const w = norm(S.q), near2 = w.length > (/[a-z]/.test(w) ? 2 : 0) ? G.zones.filter(z => z.id !== S.zone && norm(z.name + ' ' + z.ja).split(/[\s&,・]+/).some(x => x.startsWith(w))) : [];
  if (S.q) { const ws = words(S.q), v = ws.join(' '), rk = p => { const n = norm([p.n, p.nen, p.ja].filter(Boolean).join(' ')); return n.startsWith(v) ? 0 : begins(n, v) ? 1 : n.includes(v) ? 2 : ws.every(x => begins(p.s, x)) ? 3 : 4; }, r = new Map(ps.map(p => [p, rk(p)]));
    LIST = ps.length ? { found: [...ps].sort((a, b) => r.get(a) - r.get(b)) } : {}; S.more.found ??= STEP; }
  const busy = active(), sum = busy && ps.length ? `<p class="sum"><b role="status">${esc(plur(S.q ? 'foundQ' : 'foundN', ps.length, { q: S.q }))}</b></p>` : '', jumpTo = near2.length ? `<div class="acts tozone">${near2.map(z => `<button class="btn" type="button" data-tozone="${z.id}" style="--line:${z.color}"><i></i>${esc(z.name)} →</button>`).join('')}</div>` : '';
  const i = zs.findIndex(z => z.id === S.zone), z = Z[S.zone], a = zs[i - 1], b = i < 0 ? null : zs[i + 1], short = x => esc(x.name.split(/ & |,/)[0]);
  const pz = zs.findIndex(x => x.id === S.pz), from = S.pz === S.zone ? '50%' : pz > i ? '96%' : '4%'; S.pz = S.zone; /* le train arrive du cote du quartier precedent */
  const sign = z ? `<section class="zone" id="z-${z.id}" style="--line:${z.color};--from:${from}"><div class="zone-head"><div class="sign"><p class="sign-ja" lang="ja">${esc(z.ja)}</p><h2>${esc(z.name)}</h2><div class="sign-band"><i></i></div><div class="sign-nav">${a ? `<a href="#z-${a.id}">← ${short(a)}</a>` : '<span></span>'}${b ? `<a href="#z-${b.id}">${short(b)} →</a>` : '<span></span>'}</div></div><p class="zone-info">${esc(tx(z))}<small>${esc(tx(z, 'a'))}</small><a class="btn" href="#lieux">${t('allZones')}</a></p></div></section>` : '';
  const ids = S.q && [lang, S.zone, ...S.marks, ...(LIST.found || []).map(p => p.id)].join(), same = S.typed && ids === S.ids && $('.sum'); S.ids = ids; $('#list').classList.toggle('typed', !!S.typed);
  if (same) { $('.tozone')?.remove(); $('.sum').outerHTML = sum + jumpTo; $('#list .refine').outerHTML = refine(); S.more.found = Math.max(STEP, document.querySelectorAll('#list .card,#list .row').length); return; }
  const nx = $('#list .needs')?.scrollLeft, lx = $('#list .refine.line')?.scrollLeft; /* la rangee garde sa place quand on coche */
  $('#list').innerHTML = sign + refine() + themeHead() + sum + jumpTo + (Object.keys(LIST).length ? Object.entries(LIST).map(([c, l]) => `<section class="theme" id="c-${c}">${c === 'found' ? '' : `<h2>${ic(c)}${esc(t(c))}<small>${l.length}</small></h2>`}<div class="body">${group(l.slice(0, S.more[c] || FIRST))}</div>${moreBtn(c)}</section>`).join('')
    : `<div class="empty"><p>${t('none')}</p><button class="btn" type="button" data-reset>${t('reset')}</button></div>`) + ideaLink();
  peek($('#list .refine:not(.line) .needs')); if (nx) $('#list .needs').scrollLeft = nx; if (lx && $('#list .refine.line')) $('#list .refine.line').scrollLeft = lx;
  watch($('#list'));
}
const dirs = (a, b, mode) => `https://www.google.com/maps/dir/?api=1&origin=${a.p}&destination=${b.p}&travelmode=${mode}`;

/* ---------- itineraires : suggestions du guide, et versions personnelles gardees sur l'appareil ---------- */
let mine = store.get('g-trips', []);
const GMAX = 11, NEAR = 5; /* Google Maps : depart, arrivee et 9 etapes entre les deux */
const keep = () => store.set('g-trips', mine);
const tripOf = id => id === 'got' ? S.got : G.trips.find(r => r.id === id) || mine.find(r => r.id === id);
const tname = r => r.name ?? tx(r);
const stopsOf = r => r.stops.map(i => Z.by[i]).filter(p => p?.p);
const fill = (k, o) => Object.entries(o).reduce((s, [a, b]) => s.replace('{' + a + '}', () => b), t(k));
const newTrip = (name, stops) => { let n = name, i = 2; while (mine.some(r => r.name === n)) n = `${name} ${i++}`; const r = { id: 'm' + Date.now().toString(36), name: n, stops: [...stops] }; mine.unshift(r); keep(); return r; };
/* place ou le lieu rallonge le moins le parcours */
const slot = (s, p) => { const d = (a, b) => a && b ? km(a.p, b.p) : 0; let best = s.length, min = Infinity; for (let i = 0; i <= s.length; i++) { const c = d(s[i - 1], p) + d(p, s[i]) - d(s[i - 1], s[i]); if (c < min) { min = c; best = i; } } return best; };
/* lieux proches d'une etape ou de la suivante : favoris, puis incontournables, puis testes */
function nearby(r, i, cat) {
  const s = stopsOf(r), a = s[i], b = s[i + 1], has = new Set(r.stops), rank = p => fav.has(p.id) ? 0 : p.o.includes('top') ? 1 : p.o.includes('ok') ? 2 : 3;
  const all = P.filter(p => p.p && !has.has(p.id) && (!cat || p.c === cat || (cat === 'shop' && SHOP.includes(p.c)))).map(p => { const x = km(a.p, p.p), y = b ? km(b.p, p.p) : Infinity; return { p, d: Math.min(x, y), of: x <= y ? a : b, k: rank(p) }; });
  const ring = d => [.6, 1.2, 2.5, 6].findIndex(m => d <= m); /* du plus proche au plus loin, par cercles */
  return all.filter(x => x.d <= 6).sort((x, y) => ring(x.d) - ring(y.d) || x.k - y.k || x.d - y.d);
}
function nearBox(r, i) {
  const l = nearby(r, i, S.add.c), tag = p => fav.has(p.id) ? 'tripFav' : p.o.includes('top') ? 'tTop' : p.o.includes('ok') ? 'tOk' : '';
  return `<div class="near" role="group" aria-label="${esc(t('tripPlus'))}"><div class="near-cats">${['', ...CATS].map(c => `<button type="button" data-my="cat" data-c="${c}" aria-pressed="${S.add.c === c}">${c ? ic(c) + t(c) : t('tripAll')}</button>`).join('')}</div>` +
    (l.length ? l.slice(0, S.add.n).map(({ p, d, of }) => `<div class="near-row" ${line(p)}><span class="ic" title="${esc(t(p.c))}">${ic(p.c)}</span><div><a href="#l-${p.id}">${esc(nm(p))}</a><small>${esc(fill(d < .025 ? 'tripNext' : 'tripDist', { d: dist(d), p: nm(of) }))}${tag(p) ? `, ${esc(t(tag(p)).toLowerCase())}` : ''}</small></div><button class="btn" type="button" data-my="add" data-t="${r.id}" data-p="${p.id}" aria-label="${esc(t('tripAdd') + ' : ' + nm(p))}">${t('tripAdd')}</button></div>`).join('') : `<p>${t('tripNone')}</p>`) +
    `<div class="acts">${l.length > S.add.n ? `<button class="btn" type="button" data-my="more">${t('seeMore')}</button>` : ''}<button class="btn" type="button" data-my="shut" data-i="${i}">${t('close')}</button></div></div>`;
}
function tripCard(r, kind) {
  const s = stopsOf(r), ed = kind === 'mine' && S.edit === r.id, legs = s.slice(1).map((p, i) => km(s[i].p, p.p)), name = esc(tname(r));
  const walk = kind === 'sug' ? r.mode === 'walking' : s.length > 1 && legs.every(d => d <= 2.5);
  const all = walk && s.length <= GMAX ? `<a class="btn" target="_blank" rel="noopener" href="${esc(dirs(s[0], s.at(-1), 'walking') + (s.length > 2 ? '&waypoints=' + s.slice(1, -1).map(p => p.p).join('%7C') : ''))}">${ic('ext')}${t('tripGo')}</a>` : '';
  const tool = (a, i, icon, off) => `<button type="button" data-my="${a}" data-t="${r.id}" data-i="${i}" aria-label="${esc(t({ up: 'tripUp', down: 'tripDown', del: 'tripDel' }[a]) + ' : ' + nm(s[i]))}" title="${esc(t({ up: 'tripUp', down: 'tripDown', del: 'tripDel' }[a]))}" ${off ? 'disabled' : ''}>${ic(icon)}</button>`;
  const step = (p, i) => { const n = s[i + 1], m = legs[i] > 1.4 ? 'transit' : 'walking', go = n ? `<a class="leg" target="_blank" rel="noopener" href="${esc(dirs(p, n, m))}">${dist(legs[i])}, ${t(m === 'walking' ? 'legw' : 'legt')} ↗</a>` : '', link = `<a class="st" href="#l-${p.id}">${esc(nm(p))}</a>`;
    if (!ed) return `<li ${line(p)}><b>${i + 1}</b>${link}${n ? '<br>' + go : ''}</li>`;
    return `<li ${line(p)}><b>${i + 1}</b><div class="step">${link}<span class="tools">${tool('up', i, 'up', !i)}${tool('down', i, 'down', !n)}${tool('del', i, 'x')}</span></div>${go}${S.add?.i === i ? nearBox(r, i) : `<button class="plus" type="button" data-my="plus" data-i="${i}" aria-label="${esc(t('tripPlus') + ' : ' + nm(p))}">${ic('plus')}${t(n ? 'tripPlus' : 'tripEnd')}</button>`}</li>`; };
  const info = kind === 'sug' ? `${esc(tx(r, 'w'))}. ${esc(tx(r, 'n'))}` : s.length ? esc(fill(s.length > 1 ? 'tripSum' : 'tripSum1', { n: s.length, d: dist(legs.reduce((a, b) => a + b, 0)) })) : t('tripEmpty');
  const see = s.length ? `<button class="btn${kind === 'sug' ? ' main' : ''}" type="button" data-trip="${r.id}">${ic('carte')}${t('tripMap')}</button>` : '';
  const acts = S.ask === r.id ? `<p class="ask">${esc(fill('tripAsk', { n: tname(r) }))}</p><button class="btn main" type="button" data-my="erase" data-t="${r.id}">${t('tripYes')}</button><button class="btn" type="button" data-my="spare" data-t="${r.id}">${t('tripNo')}</button>`
    : kind === 'sug' ? `${see}<button class="btn" type="button" data-my="copy" data-t="${r.id}" aria-label="${esc(t('tripMine') + ' : ' + tname(r))}">${ic('edit')}${t('tripMine')}</button>${all}`
    : kind === 'got' ? `<button class="btn main" type="button" data-my="copy" data-t="got">${ic('plus')}${t('tripGotAdd')}</button>${see}${all}`
    : `<button class="btn main" type="button" data-my="${ed ? 'done' : 'edit'}" data-t="${r.id}">${ed ? t('tripDone') : ic('edit') + t('tripEdit')}</button>${see}${s.length ? `<button class="btn" type="button" data-my="share" data-t="${r.id}">${ic('copy')}${t('share')}</button>` : ''}${all}<button class="btn" type="button" data-my="ask" data-t="${r.id}">${t('tripErase')}</button>`;
  return `<article class="trip${ed ? ' ed' : ''}" id="t-${r.id}" ${s[0] ? line(s[0]) : ''}>${ed ? `<label class="tn">${t('tripName')}<input type="text" maxlength="60" autocomplete="off" data-name="${r.id}" value="${name}"></label>` : `<h4>${name}</h4>`}<p>${info}</p>${s.length ? `<ol>${s.map(step).join('')}</ol>` : ''}${kind !== 'sug' && s.length > GMAX ? `<p class="max">${t('tripMax')}</p>` : ''}<div class="acts">${acts}</div></article>`;
}
/* les themes : un filtre sur tout le guide, et un itineraire pour chacun */
const themeCards = () => Object.keys(TH).length ? `<h3 class="part">${t('themes')}</h3><p class="th-how">${t('thHow')}</p><div class="themes">${Object.values(TH).map(x => `<button type="button" data-thgo="${x.id}" style="--line:${x.color}"><b lang="ja">${esc(x.ja)}</b><strong>${esc(tx(x))}</strong><span>${esc(tx(x, 'n'))}</span><small>${esc(fill('thPlaces', { n: x.set.size }))}</small></button>`).join('')}</div>` : '';
function trips() {
  const part = (k, l, kind) => l.length ? `<h3 class="part">${t(k)}</h3><div class="trips">${l.map(r => tripCard(r, kind)).join('')}</div>` : '';
  $('#v-itineraires').innerHTML = `<h2>${t('itineraires')}</h2><p>${t('tripHow')} ${t('tripIntro')}</p>` + part('tripGot', S.got ? [S.got] : [], 'got') + part('myTrips', mine, 'mine') + themeCards() + part('thTrips', G.trips.filter(r => r.th), 'sug') + part('sugTrips', G.trips.filter(r => !r.th), 'sug');
}
/* choix de l'itineraire depuis la fiche d'un lieu */
const pickBox = p => mine.map(r => { const i = stopsOf(r).indexOf(p); return `<button class="btn" type="button" data-my="into" data-t="${r.id}" data-p="${p.id}" ${i < 0 ? '' : 'disabled'}>${i < 0 ? ic('plus') : '✓ '}${esc(tname(r))}${i < 0 ? '' : ` : ${esc(fill('tripStep', { i: i + 1 }))}`}</button>`; }).join('') + `<button class="btn" type="button" data-my="fresh" data-p="${p.id}">${ic('plus')}${t('tripNew')}</button>` + (mine.some(r => r.stops.includes(p.id)) ? `<a class="btn main" href="#itineraires">${t('tripSee')}</a>` : '');
/* lien partage : « it=nom~id,id,id » */
function readTrip(h) {
  const m = h.match(/^it=([^]*)~([a-z0-9,-]*)$/), ids = m ? [...new Set(m[2].split(','))].filter(i => Z.by[i]?.p).slice(0, 40) : [];
  return ids.length ? { id: 'got', name: m[1].trim().slice(0, 60) || t('tripNew'), stops: ids } : null;
}
function my(d) {
  const r = d.t && tripOf(d.t), i = +d.i, paint = (...sel) => { const y = scrollY; trips(); jump(y); for (const q of sel) { const x = document.querySelector('#v-itineraires ' + q); if (x && !x.disabled) { x.focus({ preventScroll: true }); break; } } };
  const at = (a, n) => `[data-my="${a}"][data-i="${n}"]`, swap = j => { const s = r.stops; [s[i], s[j]] = [s[j], s[i]]; S.add = null; keep(); };
  if (d.my === 'copy') { const got = d.t === 'got', n = newTrip(tname(r), stopsOf(r).map(p => p.id)); S.add = S.ask = null; S.edit = got ? null : n.id;
    if (got) { S.got = null; history.replaceState(null, '', '#itineraires'); } trips(); const x = document.getElementById('t-' + n.id); x.scrollIntoView({ behavior: 'instant' }); x.querySelector('input, .btn')?.focus({ preventScroll: true }); toast(t(got ? 'tripGotDone' : 'tripMade')); }
  else if (d.my === 'edit') { S.edit = d.t; S.add = S.ask = null; paint(`#t-${d.t} .btn.main`); }
  else if (d.my === 'done') { S.edit = S.add = null; paint(`#t-${d.t} .btn.main`); }
  else if (d.my === 'up') { swap(i - 1); paint(at('up', i - 1), at('down', i - 1)); }
  else if (d.my === 'down') { swap(i + 1); paint(at('down', i + 1), at('up', i + 1)); }
  else if (d.my === 'del') { r.stops.splice(i, 1); S.add = null; keep(); paint(at('del', i), at('del', i - 1), '.trip.ed .btn.main'); }
  else if (d.my === 'plus') { S.add = { i, c: '', n: NEAR }; paint('.near-cats button'); }
  else if (d.my === 'cat') { S.add.c = d.c; S.add.n = NEAR; paint(`[data-my="cat"][data-c="${d.c}"]`); const x = document.activeElement; if (x.dataset.my === 'cat') x.parentNode.scrollLeft = x.offsetLeft - 60; }
  else if (d.my === 'more') { const n = S.add.n; S.add.n += NEAR; paint(`.near-row:nth-of-type(${n + 2}) .btn`); }
  else if (d.my === 'shut') { S.add = null; paint(at('plus', i)); }
  else if (d.my === 'add') { const n = S.add.i + 1; r.stops.splice(n, 0, d.p); S.add = null; keep(); paint(at('plus', n)); toast(fill('tripAdded', { n: nm(Z.by[d.p]), i: n + 1 })); }
  else if (d.my === 'share') copy(location.href.split('#')[0] + '#it=' + encodeURIComponent(tname(r)) + '~' + stopsOf(r).map(p => p.id).join(','));
  else if (d.my === 'ask') { S.ask = d.t; paint('[data-my="spare"]'); }
  else if (d.my === 'spare') { S.ask = null; paint(`#t-${d.t} .btn.main`); }
  else if (d.my === 'erase') { mine = mine.filter(x => x !== r); S.ask = S.edit = S.add = null; if (S.trip === d.t) S.trip = null; keep(); paint('.btn'); }
  else { /* depuis la fiche d'un lieu */
    const p = Z.by[d.p], box = $('#pick'), open = $('[data-my="pick"]');
    if (d.my === 'fresh' || (d.my === 'pick' && !mine.length)) newTrip(t('tripNew'), [p.id]);
    else if (d.my === 'into') { r.stops.splice(slot(stopsOf(r), p), 0, p.id); keep(); }
    else if (!box.hidden) { box.hidden = true; open.setAttribute('aria-expanded', false); return; }
    box.hidden = false; open.setAttribute('aria-expanded', true); box.innerHTML = pickBox(p); box.scrollIntoView({ block: 'nearest' }); if (d.my !== 'pick') open.focus({ preventScroll: true });
  }
}
function favs() {
  const sh = S.shared, ps = P.filter(p => (sh || fav).has(p.id));
  $('#v-favoris').innerHTML = seg('favoris') + `<h2>${t(sh ? 'shared' : 'favoris')}</h2>` + (ps.length ? `<p>${sh ? '' : t('favInfo')}</p><div class="acts" style="margin:18px 0 24px">${sh ? `<button class="btn main" type="button" data-addshared>${ic('heart')}${t('sharedAdd')}</button>` : `<button class="btn main" type="button" data-sharefav>${ic('copy')}${t('favShare')}</button>`}</div>${group(ps)}`
    : `<div class="empty"><p>${t('favEmpty')}</p><a class="btn" href="#lieux">${t('favSee')}</a></div>`);
  watch($('#v-favoris'));
}
function tips() {
  const li = f => P.filter(f).map(p => `<li><a href="#l-${p.id}">${esc(nm(p))}<small>${esc(Z[p.z].name)}</small></a></li>`).join('');
  const has = k => p => p.o.includes(k), sec = (h, f) => `<div><h3>${t(h)}</h3><ul>${li(f)}</ul></div>`;
  $('#v-pratique').innerHTML = `<h2>${t('pratique')}</h2><p>${t('pIntro')} ${t('checked')}</p><div class="two">${sec('pMust', has('book'))}${sec('pShould', has('book?'))}${sec('pNight', p => p.o.includes('night') && p.o.includes('top'))}${sec('pWeather', has('weather'))}</div>
    <details><summary>${t('pCredits')}</summary><ul>${G.zones.filter(z => z.h).map(z => `<li>${esc(z.name)} : ${credit(z.h)}</li>`).join('')}${P.filter(p => p.ph?.src).map(p => `<li>${esc(nm(p))} : ${credit(p.ph)}</li>`).join('')}</ul><p>${t('pSites')}</p></details>`;
}
const credit = h => `<a href="${esc(h.src)}" target="_blank" rel="noopener">${esc(h.by)}</a>, ${h.lu ? `<a href="${esc(h.lu)}" target="_blank" rel="noopener">${esc(h.lic)}</a>` : esc(h.lic)}, Wikimedia Commons`;

/* ---------- carnet : visites et avis, gardes sur l'appareil ---------- */
let been = store.get('g-been', {}); /* lieu -> { d: jour, r: 1 bof, 2 bien, 3 a refaire (0 : sans avis), n: note, k: nombre de visites s'il y en a plusieurs, g: sorti du gachapon } */
const GOAL = 10; /* lieux a visiter pour une grande gare, ou moins si le quartier en compte moins */
const zname = z => z.name.split(/ & |,/)[0];
const tally = z => { const l = P.filter(p => p.z === z.id); const n = l.filter(p => been[p.id]).length, g = Math.min(GOAL, l.length); return { n, g, a: l.length, k: g - n, r: l.length - n, s: n >= l.length ? 3 : n >= g ? 2 : n ? 1 : 0 }; }; /* visites, but, total, reste avant le but, reste en tout, palier */
const begun = () => Object.keys(been).length > 0, STATE = { todo: p => !been[p.id], seen: p => !!been[p.id] };
const keepBeen = () => store.set('g-been', been);
/* une gare du reseau, centree sur 0,0. Paliers : fermee, ouverte (l'anneau avance jusqu'au but), grande gare (il avance jusqu'au total), doree */
const station = (z, { n, g, a, s }) => `<g class="st s${s}" style="--line:${z.color};--on:${onc(z.color)}">` + (s ? `<circle class="base" r="15"/><circle class="arc" r="15" pathLength="100" stroke-dasharray="${(s === 1 ? n / g : n / a) * 100} 100" transform="rotate(-90)"/><circle class="core" r="11.500"/><text y="4.400">${n}</text>` : '<circle class="shut" r="7"/>') + '</g>';
const badge = (z, c) => `<svg class="stn-ico" viewBox="-20 -20 40 40" aria-hidden="true">${station(z, c)}</svg>`;
const gauge = (n, m) => `<span class="gauge" aria-hidden="true"><i style="width:${Math.min(100, n / m * 100).toFixed(1)}%"></i></span>`;
/* dans la fiche : valider la visite, donner un avis, ecrire une note */
function beenBox(p, msg, won = '') {
  const v = been[p.id], z = Z[p.z], c = tally(z), { n, g } = c, o = { z: zname(z), ...c };
  return won + `<div class="who">${badge(z, c)}</div><div class="say"><p role="status"><b>${esc(msg || (v ? fill(n === c.a ? 'stampGold' : n > g ? 'stampOver' : n === g ? 'stampDone' : 'stampOf', o) : t('stampAsk')))}</b> ${esc(!v ? fill('stampNow', o) : v.d ? fill('beenOn', { d: full(v.d) }) : '')}</p>` + (v ? '' : `<button class="btn main" type="button" data-been="add" data-p="${p.id}">${ic('carnet')}${t('been')}</button>`) + (v ? `<a class="txt" href="#carnet" data-see>${t('toBook')}</a>` : '') + '</div>'
    + (v ? `<div class="rates" role="group" aria-label="${esc(t('beenRate'))}">${[3, 2, 1].map(k => `<button type="button" data-been="${k}" data-p="${p.id}" aria-pressed="${v.r === k}">${t('rate' + k)}</button>`).join('')}</div><div class="times" role="group" aria-label="${esc(t('times'))}"><span>${t('times')}</span><button type="button" data-been="less" data-p="${p.id}" aria-label="${esc(t('timesLess'))}" ${v.k ? '' : 'disabled'}>−</button><b role="status">${v.k || 1}</b><button type="button" data-been="more" data-p="${p.id}" aria-label="${esc(t('timesMore'))}">+</button></div><div class="note-row"><label>${t(signed() ? 'cpNote' : 'beenNote')}<textarea data-note="${p.id}" rows="2" maxlength="300">${esc(v.n)}</textarea></label><button class="txt" type="button" data-been="del" data-p="${p.id}">${t('beenDel')}</button>${pubBox(p, v)}</div>` : counts(p));
}
function stampIt(d, b) {
  const p = Z.by[d.p], v = been[p.id], box = $('#been'), add = d.been === 'add', was = levels(), wk = prog(quest('semaine')); let msg = '';
  if (add) { been[p.id] = { d: jst(), r: 0, n: '', ...(store.get('g-drawn', []).includes(p.id) && { g: 1 }) }; navigator.storage?.persist?.().catch(() => {}); S.hot = p.z; const c = tally(Z[p.z]); msg = fill(c.n === c.a ? 'stampGold' : !c.k ? 'stampDone' : c.k < 0 ? 'stampOver' : c.n === 1 ? 'stampFirst' : 'stampOf', { z: zname(Z[p.z]), ...c }); }
  else if (d.been === 'del') { if (v.n && !d.sure) { d.sure = 1; b.textContent = t('beenSure'); return; } delete been[p.id]; }
  else if (d.been === 'more' || d.been === 'less') { const k = Math.min(999, (v.k || 1) + (d.been === 'more' ? 1 : -1)); if (k > 1) v.k = k; else delete v.k; }
  else v.r = v.r === +d.been ? 0 : +d.been;
  keepBeen(); const now = levels(); box.innerHTML = beenBox(p, msg, wonBox(G.quests.quests.filter(q => now[q.id] > was[q.id]).map(q => [q, now[q.id]]), prog(quest('semaine')) > wk)); watch(box); if (/^[123]$/.test(d.been) && v.r) toast(t(!signed() ? 'rated' : v.h ? 'cpPriv' : 'cpRated')); box.classList.toggle('fresh', add); box.querySelector(add ? '.rates button' : v && been[p.id] ? `[data-been="${d.been === 'less' && !v.k ? 'more' : d.been}"]` : '.btn').focus({ preventScroll: true });
  document.querySelectorAll(`:is(.card,.row) h3 a[href="#l-${p.id}"]`).forEach(a => a.closest('.card,.row').classList.toggle('seen', !!been[p.id]));
  chrome(); if (S.view === 'carnet') carnet(); const s = $('#list .refine'); if (s) s.outerHTML = refine();
}
const doneMark = () => `<span class="done" role="img" aria-label="${esc(t('beenYes'))}" lang="ja">済</span>`;
const seg = v => `<div class="seg">${[['carnet', t('stamps')], ['favoris', t('favoris') + (fav.size ? ` (${fav.size})` : '')], ['gacha', t('gacha')], ['defis', t('defis') + (v === 'defis' ? '' : dot(unseen()))]].map(([k, l]) => `<a href="#${k}" ${v === k ? 'aria-current="page"' : ''}>${l}</a>`).join('')}</div>`;
const plur = (k, n, o) => fill(n === 1 || (!n && lang === 'fr') ? k + '1' : k, { n, ...o });
/* filtres d'appoint, en tete de liste et au-dessus de la carte. La forme dit la regle : bloc soude = un seul choix, cases a cocher = tout a la fois ;
   le nombre annonce le resultat avant de toucher, et un choix sans aucun lieu ne se touche pas */
const PICKS = { state: ['todo', 'seen'], level: ['top', 'ok', 'new'] }, NEEDS = ['rain', 'late', 'free', 'vege', 'gf', 'lgbt'];
let TH = {}; /* themes (D-38) : id -> theme, avec l'ensemble de ses lieux */
const marksBut = (out, ...add) => new Set([...[...S.marks].filter(m => !out.includes(m)), ...add]);
const countWith = marks => { const was = S.marks; S.marks = marks; const n = P.filter(p => match(p)).length; S.marks = was; return n; };
const themeSel = () => { const was = S.theme, n = k => { S.theme = k; const x = P.filter(p => match(p)).length; S.theme = was; return x; };
  return Object.keys(TH).length ? `<select class="${was ? 'on' : ''}" data-theme aria-label="${esc(t('themes'))}"><option value="">${esc(t('thAll'))}</option>${Object.values(TH).map(x => { const c = n(x.id); return `<option value="${x.id}" ${was === x.id ? 'selected' : ''} ${c || was === x.id ? '' : 'disabled'}>${esc(tx(x))} (${c})</option>`; }).join('')}</select>` : ''; };
const themeTrip = k => G.trips.find(r => r.th === k);
/* en tete de liste, quand un theme est choisi */
const themeHead = () => { const x = TH[S.theme]; return x ? `<div class="th-head" style="--line:${x.color}"><b lang="ja">${esc(x.ja)}</b><div><h2>${esc(tx(x))}</h2><p>${esc(tx(x, 'n'))}</p>${themeTrip(x.id) ? `<button class="btn" type="button" data-thtrip="${x.id}">${ic('itineraires')}${t('thSee')}</button>` : ''}</div></div>` : ''; };
function refine() {
  const pick = (k, label) => `<div class="pick" role="group" aria-label="${esc(t(label))}">${['', ...PICKS[k]].map(m => { const on = m ? S.marks.has(m) : !PICKS[k].some(x => S.marks.has(x)), n = countWith(marksBut(PICKS[k], ...(m ? [m] : []))); return `<button type="button" data-${k}="${m}" aria-pressed="${on}" ${n || on || !m ? '' : 'disabled'}>${t(m ? short(m) : 'stAll')}<small>${n}</small></button>`; }).join('')}</div>`;
  const short = m => ({ ok: 'okS', new: 'tNew', vege: 'vegeS', gf: 'gfS' }[m] || m);
  return `<div class="refine${S.q || S.view === 'carte' ? ' line' : ''}">${S.quest ? `<button class="quest" type="button" data-noquest aria-label="${esc(t('dfOff') + ' : ' + tx(quest(S.quest)))}">${esc(tx(quest(S.quest)))}${ic('x')}</button>` : ''}${begun() ? pick('state', 'visits') : ''}${pick('level', 'level')}<div class="needs" role="group" aria-label="${esc(t('needs'))}">${themeSel()}${NEEDS.map(m => { const on = S.marks.has(m), n = countWith(marksBut([], m)); return `<button type="button" role="checkbox" data-mark="${m}" aria-checked="${on}" ${n || on ? '' : 'disabled'}><i></i><span>${t(short(m))}<small>${n}</small></span></button>`; }).join('')}</div></div>`;
}
/* du carnet vers la liste, sur les seuls lieux non visites, au besoin ceux d'un defi */
let toList = false;
function goTodo(q = '') { S.quest = q; S.trip = null; S.area = S.zone = S.cat = S.q = S.theme = ''; store.set('g-area', ''); $('#q').value = ''; S.marks = new Set(begun() ? ['todo'] : []); S.more = {}; toList = true; go('lieux'); }

/* niveau (nombre de badges) et rang */
const lvl = () => Object.values(levels()).reduce((a, b) => a + b, 0);
function hud(home) {
  const { ranks } = G.quests, n = lvl(), i = ranks.findLastIndex(r => n >= r.n), r = ranks[i], nx = ranks[i + 1];
  return `<section class="hud"><div class="bub"><p class="lv"><span class="plate" lang="ja" style="background:${r.c}">${r.ja}</span><span><b>${t('lv')} ${n}</b>${esc(tx(r))}</span></p><span style="--line:${r.c}">${gauge(nx ? n - r.n : 1, nx ? nx.n - r.n : 1)}</span><p>${esc(home && !begun() ? t('lvHi') : nx ? plur('dfNext', nx.n - n, { r: tx(nx) }) : t('lvTop'))}</p></div></section>`;
}

/* ---------- plan du reseau : une gare par quartier (places, voies et mer dans data/reseau.json) ---------- */
const at = id => { const [c, r] = G.net.nodes[id]; return [36 + c * 70.5, 40 + r * 66]; }, pct = ([x, y]) => ({ left: x / G.net.size[0] * 100 + '%', top: y / G.net.size[1] * 100 + '%' }), css = o => Object.entries(o).map(x => x.join(':')).join(';');
function stnBox(z) {
  const c = tally(z), txt = fill('net' + c.s, c);
  return `<div class="stn-in" style="--line:${z.color}">${badge(z, c)}<div><h3>${esc(z.name)} <span lang="ja">${esc(z.ja.split('・')[0])}</span></h3><p>${fill('cellN', c)}. ${esc(txt)}</p></div><a class="btn main" href="#z-${z.id}">${t('netGo')}</a>${gauge(c.n, c.s > 1 ? c.a : c.g)}</div>`;
}
function network() {
  const { size: [w, h], links, water, deco, short } = G.net, c = Object.fromEntries(G.zones.map(z => [z.id, tally(z)]));
  const rail = (l, k) => l.map(([a, b]) => { const [x, y] = at(a), [u, v] = at(b); return `<path class="${k}" d="M${x} ${y}L${u} ${v}"/>`; }).join(''), lit = l => c[l[0]].n && c[l[1]].n;
  return `<section class="net" id="net"><div class="plan" style="aspect-ratio:${w}/${h}"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(t('netMap'))}">${water.map(d => `<path class="sea" d="${d}"/>`).join('')}${deco.map(([a, x, y, s]) => `<image data-a="${a}" x="${x - s / 2}" y="${y - s}" width="${s}" height="${2 * s}"/>`).join('')}
    ${rail(links, 'way0')}${rail(links, 'way1')}${rail(links.filter(lit), 'way2')}<path class="trail" pathLength="1"/>${G.zones.map(z => { const [x, y] = at(z.id); return `<g transform="translate(${x} ${y})" data-at="${z.id}" style="--line:${z.color}"${S.at === z.id ? ' class="at"' : ''}><circle class="halo" r="15"/>${station(z, c[z.id])}<text class="nm${c[z.id].n ? '' : ' no'}${G.net.sea.includes(z.id) ? ' sea' : ''}" y="${c[z.id].n ? 29 : 22}">${esc(short[z.id] || zname(z))}</text></g>`; }).join('')}<g class="me"><circle r="9"/><circle class="in" r="5"/></g></svg>
    ${G.zones.map(z => `<button class="stop" type="button" data-stop="${z.id}" aria-pressed="${S.at === z.id}" style="${css(pct(at(z.id)))}" aria-label="${esc(zname(z) + ' : ' + fill('cellN', c[z.id]))}"></button>`).join('')}</div><div class="stn" role="status">${stnBox(Z[S.at])}</div></section>`;
}
/* un point suit les voies d'une gare a l'autre et fait gonfler celles qu'il traverse ; a l'arrivee, la gare grandit et bat. Touche en route, il repart d'ou il est */
let course = null;
const light = (id, k = 'at') => document.querySelectorAll('.plan [data-at]').forEach(g => g.classList.toggle(k, g.dataset.at === id));
function ride(from, to) {
  const me = $('.plan .me'), trail = $('.plan .trail'), by = {}; if (!me) return; G.net.links.forEach(([a, b]) => { (by[a] ??= []).push(b); (by[b] ??= []).push(a); });
  let now = null; if (course?.me === me && course.a.playState === 'running') { const d = course.a.effect.getComputedTiming().progress * course.len.at(-1), i = Math.max(1, course.len.findIndex(l => l >= d)), [p, q] = [course.pts[i - 1], course.pts[i]], f = (d - course.len[i - 1]) / (course.len[i] - course.len[i - 1] || 1); now = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; from = course.ids[i]; }
  const prev = { [from]: null }, q = [from]; while (q.length && !(to in prev)) { const a = q.shift(); for (const b of by[a] || []) if (!(b in prev)) { prev[b] = a; q.push(b); } }
  const ids = []; for (let a = to; a; a = prev[a]) ids.unshift(a); const pts = ids.map(at); if (now) { pts.unshift(now); ids.unshift(from); }
  course?.all.forEach(a => a.cancel()); course = null; light(''); light('', 'by'); if (calm() || pts.length < 2) { me.getBoundingClientRect(); return light(to); }
  const len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = len.at(-1) || 1, o = { duration: Math.min(1900, 380 + L * 3.6), easing: 'cubic-bezier(.45,.05,.35,1)' };
  [me, trail].forEach(x => x.style.setProperty('--line', Z[to].color)); trail.setAttribute('d', 'M' + pts.map(p => p.join(' ')).join('L'));
  const a = me.animate(pts.map((p, i) => ({ transform: `translate(${p[0]}px,${p[1]}px)`, opacity: 1, offset: len[i] / L })), o);
  course = { me, a, pts, ids, len, all: [a, trail.animate([{ strokeDashoffset: 1, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], o)] };
  const pass = () => { if (course?.a !== a) return; const d = a.effect.getComputedTiming().progress * L; light(ids.find((_, i) => i && i < ids.length - 1 && Math.abs(len[i] - d) < 16), 'by'); requestAnimationFrame(pass); }; pass();
  a.onfinish = () => { if (course?.a !== a) return; course = null; if (!me.isConnected) return; light('', 'by'); light(to); trail.animate([{ strokeDashoffset: 0, opacity: 1 }, { strokeDashoffset: 0, opacity: 0 }], 600); };
}
function stop(id) {
  if (S.at === id) return; const from = S.at; S.at = id;
  document.querySelectorAll('.stop').forEach(b => b.setAttribute('aria-pressed', b.dataset.stop === id)); $('.stn').innerHTML = stnBox(Z[id]); ride(from, id);
}
function carnet() {
  const all = G.zones.map(z => ({ z, ...tally(z) })), on = all.filter(x => x.n), ok = on.filter(x => x.s > 1), ids = Object.keys(been).filter(i => Z.by[i]).sort((a, b) => (been[b].d || '').localeCompare(been[a].d || ''));
  const hot = dlg.open ? '' : S.hot, was = S.score || [0, 0, 0], from = S.at; S.at = hot || S.at || (ids[0] ? Z.by[ids[0]].z : G.zones[0].id);
  const visit = i => { const p = Z.by[i], v = been[i]; return `<article class="row" ${line(p)}><span class="ic" title="${esc(t(p.c))}">${ic(p.c)}</span><div><span class="zn">${esc(Z[p.z].name)}</span><h3><a href="#l-${i}">${esc(nm(p))}</a></h3><p>${esc([v.d && full(v.d), v.r && t('rate' + v.r), v.k && plur('nVisits', v.k)].filter(Boolean).join(' · '))}</p>${v.n ? `<p>${esc(v.n)}</p>` : ''}</div></article>`; };
  const got = S.gotb, shown = S.vn || 8, app = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  $('#v-carnet').innerHTML = seg('carnet') + `<h2 class="vh">${t('stampsH')}</h2>` + cptTop() + ideaTop()
    + (got ? `<div class="gotb"><h3>${t('gotB')}</h3><p>${esc(plur('nVisits', Object.keys(got).length))}. ${t('gotBhow')}</p><button class="btn main" type="button" data-merge>${ic('plus')}${t('gotBgo')}</button></div>` : '')
    + `<div class="duo">${hud(true)}${network()}<div class="side"><div class="score">${[[ids.length, plur('sVisits', ids.length)], [on.length, plur('sStamps', on.length, { m: all.length })], [ok.length, plur('sFull', ok.length)]].map(([k, l]) => `<p><b>${k}</b>${esc(l)}</p>`).join('')}</div><p>${t('stampsHow')}</p><ul class="legend">${[[0, 0, 'lgNone'], [4, 1, 'lgOne'], [GOAL, 2, 'lgFull'], [24, 3, 'lgGold']].map(([n, s, w]) => `<li>${badge(G.zones[0], { n, g: GOAL, a: 24, s })}<span>${t(w)}</span></li>`).join('')}</ul><div class="acts go"><button class="btn main" type="button" data-gotodo>${ic('lieux')}${ids.length ? plur('goTodo', P.length - ids.length) : t('goFirst')}</button></div><div class="jump">${[ids.length && ['c-visits', 'visits'], ac.me?.chef && signed() && ['c-inv', 'invH'], ...(online() ? [['c-idea', 'idGo'], ['c-cpt', 'cpH']] : [])].filter(Boolean).map(([i, k]) => `<button type="button" data-go="${i}">${t(k)}</button>`).join('')}</div></div></div>`
    + (ids.length ? `<h3 class="part" id="c-visits">${t('visits')}</h3><div class="rows">${ids.slice(0, shown).map(visit).join('')}</div>${ids.length > shown ? `<button class="btn more" type="button" data-visits>${t('seeMore')} <small>(${ids.length - shown})</small></button>` : ''}` : '')
    + `<div class="two keep">${invBox()}${ideaBox()}${online() ? cptBox() : ''}
      ${app ? '' : `<div><h3>${t('icoH')}</h3><p>${t(online() ? 'icoP2' : 'icoP')}</p><ul><li>${t('ico1')}</li><li>${t('ico2')}</li></ul></div>`}</div>`;
  watch($('#v-carnet')); hang($('#v-carnet'));
  if (dlg.open) return; if (hot) ride(from || hot, hot); S.hot = ''; S.score = [ids.length, on.length, ok.length];
  document.querySelectorAll('.score b').forEach((b, i) => count(b, was[i], S.score[i]));
  if (S.see) { S.see = false; requestAnimationFrame(() => $('.stop[aria-pressed=true]')?.scrollIntoView({ block: 'center', behavior: 'instant' })); }
}
/* un nombre qui defile jusqu'a sa valeur */
const count = (b, from, to) => { if (from === to || calm()) return; const t0 = performance.now(), f = now => { const k = Math.min(1, (now - t0) / 700); b.textContent = Math.round(from + (to - from) * (1 - (1 - k) ** 3)); if (k < 1 && b.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); };
/* empreinte courte d'un texte, pour varier un ordre sans hasard */
const hid = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return (h >>> 0).toString(36); };
/* lien « #carnet=ok », non affiche dans l'app : la personne qui tient le guide marque d'un coup tous les lieux testes, apres confirmation */
const tested = () => Object.fromEntries(P.filter(p => p.o.includes('ok')).map(p => [p.id, { d: '', r: 0, n: '' }]));
function merge() { /* complete le carnet sans rien ecraser */
  const b = S.gotb; for (const [i, v] of Object.entries(b)) { const o = been[i]; been[i] = o ? mix(o, v) : v; }
  keepBeen(); S.gotb = null; history.replaceState(null, '', '#carnet'); chrome(); carnet(); jump(0); toast(plur('gotBn', Object.keys(b).length));
}
$('#dlg').addEventListener('input', e => { const v = been[e.target.dataset.note]; if (v) { v.n = e.target.value.trim(); keepBeen(); } });
$('#dlg').addEventListener('click', e => { if (e.target.closest('[data-see]')) S.see = true; });

/* ---------- defis et badges : tout se calcule a partir des visites (regles dans data/defis.json) ---------- */
const METAL = ['', 'bronze', 'silver', 'gold'], WEEK0 = '2026-12-28'; /* un lundi : premiere semaine de defi */
const week = d => Math.floor((Date.parse(d) - Date.parse(WEEK0)) / 6048e5), quest = id => G.quests.quests.find(q => q.id === id);
const weekly = i => { const w = G.quests.week, n = w.length; return quest(w[((i * 5) % n + n) % n]); };
const hits = (q, p) => { const f = q.f || {}; return (!f.c || f.c.includes(p.c)) && (!f.r || f.r.includes(p.r)) && (!f.o || p.o.includes(f.o)) && (!f.z || p.z === f.z) && (!f.a || Z[p.z].area === f.a) && (!f.ids || f.ids.includes(p.id)); };
function prog(q) {
  const l = P.filter(p => been[p.id]), v = p => been[p.id], by = {};
  if (q.k === 'zones') return new Set(l.filter(p => hits(q, p)).map(p => p.z)).size;
  if (q.k === 'gacha') return l.filter(p => v(p).g).length;
  if (q.k === 'review') return l.filter(p => v(p).r).length;
  if (q.k === 'back') return l.filter(p => v(p).k).length;
  if (q.k === 'best') return Math.max(0, ...l.map(p => v(p).k || 1));
  if (q.k === 'trips') return G.trips.filter(r => r.stops.every(i => been[i])).length;
  if (q.k === 'day') { l.forEach(p => v(p).d && (by[v(p).d] ??= new Set()).add(p.z)); return Math.max(0, ...Object.values(by).map(s => s.size)); }
  if (q.k === 'week') return new Set(l.filter(p => v(p).d && hits(weekly(week(v(p).d)), p)).map(p => week(v(p).d))).size;
  return l.filter(p => hits(q, p)).length;
}
const level = (q, n = prog(q)) => q.t.filter(x => n >= x).length, levels = () => Object.fromEntries(G.quests.quests.map(q => [q.id, level(q)]));
/* badges gagnes depuis la derniere visite de la page */
const unseen = () => { const w = store.get('g-won', {}); return Object.entries(levels()).reduce((s, [k, n]) => s + Math.max(0, n - (w[k] || 0)), 0); };
const dot = n => n ? `<i class="dot">${n > 99 ? '99' : n}</i>` : '';
/* badge : le dessin du defi (meme nom que lui, celui indique par « a », ou une icone de l'interface, « i »), cercle du metal gagne ; gris tant qu'il ne l'est pas */
const draws = q => q.a || q.id, pin = (q, lv) => `<span class="med ${METAL[lv] || 'off'}" style="--line:${G.quests.groups[q.g].c}">${face(q)}</span>`;
/* des lieux pour avancer : favoris, incontournables et lieux testes d'abord, et un choix qui tourne chaque semaine */
function ideas(q, n = 3) {
  const w = week(jst()), rank = p => fav.has(p.id) ? 0 : p.o.includes('top') ? 1 : p.o.includes('ok') ? 2 : 3, mix = p => hid(p.id + w); let l;
  if (q.k === 'review') l = P.filter(p => been[p.id] && !been[p.id].r);
  else if (q.k === 'zones') { const z = new Set(P.filter(p => been[p.id]).map(p => p.z)), got = new Set(); l = P.filter(p => !z.has(p.z) && hits(q, p)).sort((a, b) => rank(a) - rank(b)).filter(p => !got.has(p.z) && got.add(p.z)); }
  else if (q.k === 'trips') { const r = G.trips.map(r => [r, r.stops.filter(i => !been[i])]).filter(x => x[1].length).sort((a, b) => a[1].length - b[1].length)[0]; l = r ? r[1].map(i => Z.by[i]) : []; return l.slice(0, n); }
  else if (q.k === 'back') { const o = p => been[p.id].r === 3 ? 0 : fav.has(p.id) ? 1 : 2; return P.filter(p => been[p.id] && !been[p.id].k && been[p.id].r !== 1).sort((a, b) => o(a) - o(b) || rank(a) - rank(b) || mix(a).localeCompare(mix(b))).slice(0, n); }
  else if (q.k === 'best') return P.filter(p => been[p.id]?.k).sort((a, b) => been[b.id].k - been[a.id].k).slice(0, n);
  else if (q.k) return [];
  else l = P.filter(p => !been[p.id] && hits(q, p));
  return l.sort((a, b) => rank(a) - rank(b) || mix(a).localeCompare(mix(b))).slice(0, n);
}
const face = q => q.i ? `<i class="disc pict">${ic(q.i)}</i>` : round(draws(q));
const ideaRow = p => `<li ${line(p)}><a href="#l-${p.id}"><span class="ic">${ic(p.c)}</span><span><b>${esc(nm(p))}</b><small>${esc(Z[p.z].name)}${been[p.id]?.k ? ' · ' + plur('nVisits', been[p.id].k) : ''}</small></span></a></li>`;
const left = q => q.k ? 0 : P.filter(p => !been[p.id] && hits(q, p)).length, allBtn = q => left(q) ? `<button class="btn" type="button" data-quest="${q.id}">${plur('dfPlaces', left(q))}</button>` : '';
/* la voie d'un defi quitte la ligne principale et passe par trois arrets, bronze, argent et or ; le point dit ou on en est, et s'arrete sur un palier tout juste atteint */
function sideway(q, n, lv) {
  const prev = lv ? q.t[lv - 1] : 0, f = lv > 2 ? 0 : (n - prev) / (q.t[lv] - prev), a = 32 * lv - 4, x = lv > 2 ? 'calc(100% + 18px)' : lv ? f ? `calc(${a}% + 20px + (32% - 40px)*${f.toFixed(3)})` : a + '%' : `calc((28% - 20px)*${f.toFixed(3)})`, d = 'M8 24V28Q8 32 11 35L26 50Q31 55 38 55';
  return `<span class="trk${n ? '' : ' idle'}" style="--x:${x}" aria-hidden="true"><svg viewBox="0 0 38 94"><path class="way0" d="${d}"/><path class="way1" d="${d}"/>${n ? `<path class="way2" d="${d}"/>` : ''}</svg><i class="fill"></i>${q.t.map((k, i) => `<i class="stopn${lv > i ? ' ' + METAL[i + 1] : ''}${!f && lv < 3 && lv === i + 1 ? ' here' : ''}" style="left:${28 + 32 * i}%">${k}</i>`).join('')}${f ? '<i class="me"></i>' : ''}</span>`;
}
/* le defi choisi s'ouvre sous sa voie : ce qu'il demande, ou on en est, des idees */
function itemBox(q) {
  const n = prog(q), lv = level(q, n), l = ideas(q), go = q.k === 'gacha' ? 'gacha' : q.k === 'trips' ? 'itineraires' : '';
  return `<div class="item" id="item" style="--line:${G.quests.groups[q.g].c}"><div><p>${esc(tx(q, 'n'))}</p>
    <p class="at"><b>${lv > 2 ? fill('dfAll', { n }) : fill('dfTo' + (lv + 1), { n, t: q.t[lv] })}</b></p></div>${l.length && (lv < 3 || q.k) ? `<div><h5>${t({ review: 'dfRate', back: 'dfBack', best: 'dfBest' }[q.k] || 'dfIdeas')}</h5><ul class="ideas">${l.map(ideaRow).join('')}</ul></div>` : ''}<div class="acts">${allBtn(q)}${go ? `<a class="btn" href="#${go}">${t(go)}</a>` : ''}</div></div>`;
}
function placeItem() {
  $('#item')?.remove(); document.querySelectorAll('.slot').forEach(b => b.setAttribute('aria-expanded', b.dataset.item === S.item)); if (S.item) $(`[data-item="${S.item}"]`)?.insertAdjacentHTML('afterend', itemBox(quest(S.item)));
}
function openItem(id, b) { S.item = S.item === id ? '' : id; placeItem(); const i = $('#item'); if (!i) return; const r = i.getBoundingClientRect(), low = innerHeight - (innerWidth < 1100 ? 70 : 12); if (r.bottom > low) scrollBy({ top: Math.min(r.bottom - low, b.getBoundingClientRect().top - 76) }); }
function board() { /* le panneau des departs : le defi de la semaine, et les sept jours comme autant d'arrets */
  const w = week(jst()), q = weekly(w), end = addD(WEEK0, w * 7 + 6), days = Math.round((Date.parse(end) - Date.parse(jst())) / 864e5), ok = P.find(p => been[p.id]?.d && week(been[p.id].d) === w && hits(q, p));
  return `<section class="week"><div class="board${ok ? ' ok' : ''}"><p class="bh"><span lang="ja">今週</span>${t('dfWeek')}<em>${ok ? t('dfDone') : days ? plur('dfLeft', days) : t('dfLast')}</em></p><div class="bq"><h3>${esc(tx(q))}</h3>${face(q)}</div><div class="days" aria-hidden="true">${Array.from({ length: 7 }, (_, i) => `<i class="${i < 6 - days ? 'past' : i === 6 - days ? 'now' : ''}"></i>`).join('')}</div><p>${esc(ok ? fill('dfWith', { p: nm(ok) }) : fill('dfDo', { q: tx(q, 'n').replace(/\.$/, '') }))}</p>${ok ? '' : `<ul class="ideas">${ideas(q).map(ideaRow).join('')}</ul>${allBtn(q)}`}<p class="nw">${esc(fill('dfNextWeek', { q: tx(weekly(w + 1)) }))}</p></div></section>`;
}
function defis() {
  const { groups, quests } = G.quests, won = store.get('g-won', {}), lv = levels(), n = lvl(), fresh = q => lv[q.id] > (won[q.id] || 0);
  const slot = q => { const k = prog(q), l = lv[q.id]; return `<button class="slot${fresh(q) ? ' new' : ''}" type="button" data-item="${q.id}" aria-expanded="false"><b>${esc(tx(q))}</b><small>${fresh(q) ? `<span class="tag">${t('dfNew')}</span>` : l > 2 ? t('m3') : fill('cellN', { n: k, a: q.t[l] })}</small>${sideway(q, k, l)}${pin(q, l)}</button>`; };
  $('#v-defis').innerHTML = seg('defis') + `<h2 class="vh">${t('dfH')}</h2><div class="duo q">${hud()}${board()}<div class="side"><h3 class="part">${t('inv')}</h3><p>${esc(plur('dfCount', n, { m: quests.length * 3 }))} ${t('dfHow')}</p><div class="trunk">${groups.map((g, k) => `<h4>${esc(tx(g))}</h4><div class="inv">${quests.filter(q => q.g === k).map(slot).join('')}</div>`).join('')}</div></div></div>`;
  watch($('#v-defis')); placeItem(); store.set('g-won', lv); chrome();
}
/* un badge vient d'etre gagne : on le fete dans la fiche */
const confetti = c => calm() ? '' : `<div class="conf" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => { const a = i / 22 * 6.283 + Math.random() * .4, d = 90 + Math.random() * 130; return `<i style="--x:${(Math.cos(a) * d).toFixed()}px;--y:${(Math.sin(a) * d * .8 - 40).toFixed()}px;--r:${(Math.random() * 720 - 360).toFixed()}deg;background:${i % 3 ? c : i % 2 ? 'var(--ink)' : '#ffc400'}"></i>`; }).join('')}</div>`;
const wonBox = (l, wk) => l.length || wk ? `<div class="won" role="status">${confetti(G.quests.groups[(l[0] || [quest('semaine')])[0].g].c)}<div>${wk ? `<p class="wk"><b>${t('dfWeekWon')}</b></p>` : ''}${l.map(([q, lv]) => `<p>${pin(q, lv)}<span>${t('dfWon')}<b>${esc(tx(q))}, ${t('m' + lv)}</b></span></p>`).join('')}<a class="txt" href="#defis">${t('dfSee')}</a></div></div>` : '';
/* ce que rapporte une visite ici */
function counts(p) {
  const w = week(jst()), l = G.quests.quests.filter(q => !q.k && hits(q, p) && level(q) < 3), nq = q => q.k ? t('dfWeek') : tx(q);
  if (hits(weekly(w), p) && !P.some(x => been[x.id]?.d && week(been[x.id].d) === w && hits(weekly(w), x))) l.unshift(quest('semaine'));
  return l.length ? `<ul class="gain" aria-label="${esc(fill('dfFor', { l: l.slice(0, 3).map(nq).join(', ') }))}">${l.slice(0, 3).map(q => `<li>${art(draws(q))}<span>${esc(nq(q))} <b>+1</b></span></li>`).join('')}</ul>` : '';
}

/* ---------- gachapon : un lieu jamais visite, au hasard ---------- */
/* chaque capsule de la vitrine contient un vrai lieu ; b : capsules { p: lieu, x, y, px, py: position precedente, a: angle } */
const ga = { w: '', c: '', no: '', at: null, p: null, st: '', b: [], out: new Set(), n: 0, raf: 0, skip: false };
const RAY = 21, FULL = 15, WIN = { l: 45, r: 255, b: 224 };
/* quatre couleurs de capsules, toujours la meme pour un quartier ; la coque s'ouvre le long du joint */
const HUES = ['rouge', 'jaune', 'verte', 'bleue'], capsule = p => { const i = `<image data-a="capsule-${HUES[G.zones.indexOf(Z[p.z]) % 4]}" x="-22" y="-22" width="44" height="44"/>`; return `<g class="lo"><g clip-path="url(#c-lo)">${i}</g></g><g class="up"><g clip-path="url(#c-up)">${i}</g></g>`; };
function pool() {
  const l = P.filter(p => !been[p.id] && !p.o.includes('nomap') && (!ga.c || topCat(p.c) === ga.c));
  if (ga.w === 'me') for (const m of [1, 2.5, 6, 20]) { const q = l.filter(p => p.p && km(ga.at, p.p) <= m); if (q.length >= 5 || m === 20) return q; }
  return ga.w.startsWith('z:') ? l.filter(p => p.z === ga.w.slice(2)) : ga.w ? l.filter(p => Z[p.z].area === ga.w) : l;
}
/* le quartier d'abord, puis le lieu : sinon les plus fournis sortiraient presque toujours */
function draw(l) {
  const free = l.filter(p => !ga.b.some(o => o.p === p) && p !== ga.p), q = free.filter(p => !ga.out.has(p.id)), by = {}; if (!q.length) ga.out.clear();
  (q.length ? q : free).forEach(p => (by[p.z] ??= []).push(p)); const zs = Object.values(by), w = x => Math.sqrt(x.length); if (!zs.length) return null;
  let r = Math.random() * zs.reduce((s, x) => s + w(x), 0); const x = zs.find(x => (r -= w(x)) < 0) || zs[0]; return x[Math.floor(Math.random() * x.length)];
}
function refill(l) { /* les nouvelles capsules tombent du haut de la vitrine */
  ga.b = ga.b.filter(o => l.includes(o.p));
  for (let i = 0; ga.b.length < Math.min(FULL, l.length); i++) { const p = draw(l); if (!p) break; const x = WIN.l + RAY + Math.random() * (WIN.r - WIN.l - 2 * RAY), y = 50 - i * 30; ga.b.push({ p, x, y, px: x + Math.random() * 2 - 1, py: y - 2, a: Math.random() * 360 }); }
}
/* un pas de physique : gravite, capsules qui se poussent, parois */
function tick() {
  const b = ga.b; let m = 0;
  for (const o of b) { const vx = (o.x - o.px) * .985, vy = (o.y - o.py) * .985 + .42; o.px = o.x; o.py = o.y; o.x += vx; o.y += vy; }
  for (let k = 0; k < 6; k++) {
    for (let i = 1; i < b.length; i++) for (let j = 0; j < i; j++) { const dx = b[i].x - b[j].x || .01, dy = b[i].y - b[j].y, d = Math.hypot(dx, dy); if (d < 2 * RAY) { const s = (2 * RAY - d) / d / 2; b[i].x += dx * s; b[i].y += dy * s; b[j].x -= dx * s; b[j].y -= dy * s; } }
    for (const o of b) { const e = RAY + Math.max(0, WIN.b - RAY - o.y) * .06; o.x = Math.min(WIN.r - e, Math.max(WIN.l + e, o.x)); /* parois un peu inclinees : pas de colonne le long du bord */ if (o.y > WIN.b - RAY) { o.y = WIN.b - RAY; o.px += (o.x - o.px) * .08; } }
  }
  for (const o of b) { const vx = o.x - o.px; o.a += vx * 2.2; m = Math.max(m, Math.abs(vx) + Math.abs(o.y - o.py)); }
  return m;
}
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function roll() {
  cancelAnimationFrame(ga.raf); const g = [...document.querySelectorAll('#ga .pile>g')], show = () => ga.b.forEach((o, i) => g[i]?.setAttribute('transform', `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${o.a.toFixed(1)})`));
  if (!g.length) return; if (calm()) { for (let i = 0; i < 500; i++) tick(); return show(); }
  let still = 0, last = performance.now(), acc = 0; show();
  const f = now => { acc = Math.min(acc + now - last, 70); last = now; for (; acc >= 16; acc -= 16) still = tick() < .06 ? still + 1 : 0; show(); if (still < 20 && S.view === 'gacha') ga.raf = requestAnimationFrame(f); }; ga.raf = requestAnimationFrame(f);
}
const kick = () => { ga.b.forEach(o => { o.px = o.x + Math.random() * 10 - 5; o.py = o.y + 2 + Math.random() * 7; }); navigator.vibrate?.(12); };
/* la machine est un dessin (518 x 862) ; vitrine, enseigne, poignee et trappe se placent dessus */
function machine() {
  const z = Z[ga.w.slice(2)], sign = z ? z.ja.split('・')[0] : ga.w ? (ga.w === 'me' ? t('gaMe') : t('areas')[ga.w]) : 'ガチャガチャ', wide = [...sign].reduce((s, c) => s + (c < '\u2e80' ? .56 : 1), 0);
  return `<button class="mach" type="button" data-mach tabindex="-1" aria-hidden="true" ${ga.b.length || ga.st === 'drop' ? '' : 'disabled'}><svg viewBox="0 0 518 862"><clipPath id="win"><rect x="66" y="172" width="386" height="352" rx="18"/></clipPath><clipPath id="c-up"><path d="M-22 -22H22V-1.500Q0 10.500 -22 -1.500Z"/></clipPath><clipPath id="c-lo"><path d="M-22 -2Q0 10 22 -2V22H-22Z"/></clipPath>
    <ellipse class="sh" cx="259" cy="856" rx="240" ry="12"/><image data-a="machine" width="518" height="862"/>
    <text x="259" y="${68 + Math.min(46, 330 / wide) * .36}" font-size="${Math.min(46, 330 / wide).toFixed(1)}">${esc(sign)}</text>
    <g clip-path="url(#win)"><g class="pile" transform="translate(-10.500 117) scale(1.790)">${ga.b.map(o => `<g>${capsule(o.p)}</g>`).join('')}</g><path class="glass" d="M66 372 266 172h70L66 442ZM300 524 452 372v64l-88 88Z"/></g>
    <path class="turn" d="M100 600a80 80 0 0 1 52-32M152 568l-15-9M152 568l-12 13"/><g class="dial"><circle class="hit" cx="163" cy="648" r="88"/><circle cx="163" cy="648" r="60"/><rect x="87" y="628" width="152" height="40" rx="20"/><path d="M116 639v18M210 639v18"/></g>
    <g class="yen"><rect x="302" y="552" width="140" height="42" rx="8"/><text x="372" y="582" font-size="26">1回 0円</text></g>
    ${ga.p && ga.st === 'drop' ? `<g class="out"><circle class="hit" cx="371" cy="700" r="84"/><g transform="translate(371 700) scale(2.500)">${capsule(ga.p)}</g></g>` : ''}</svg></button>`;
}
function prize(p) {
  store.set('g-drawn', [...new Set([p.id, ...store.get('g-drawn', [])])].slice(0, 400)); /* pour le defi « main heureuse » */
  return `${confetti(Z[p.z].color)}<div class="ta"><button class="txt back" type="button" data-machine>← ${t('gaBack')}</button></div><div class="prize" ${line(p)}>${card(p)}</div><div class="acts"><a class="btn main" href="#l-${p.id}">${t('see')}</a><button class="btn" type="button" data-turn>${ic('gacha')}${t('gaAgain')}</button></div>`;
}
function gacha() {
  const l = pool(), p = ga.p, opt = (v, n, k) => `<option value="${v}" ${ga[k] === v ? 'selected' : ''}>${esc(n)}</option>`, { '': any, ...areas } = t('areas'); if (ga.st !== 'open') refill(l);
  const tray = ga.st === 'drop' ? `<button class="btn main" type="button" data-open>${t('gaOpen')}</button><p>${esc(fill('gaFrom', { z: Z[p.z].name }))}</p>`
    : l.length ? `<button class="btn main" type="button" data-turn>${t('gaTurn')}</button><p>${plur('gaCount', l.length)}</p>` : `<p>${t('gaNone')}</p>`;
  $('#v-gacha').innerHTML = seg('gacha') + `<h2 class="vh">${t('gacha')}</h2><p class="how">${t('gaHow')}</p><div class="dates"><label>${t('where')}<select data-ga="w">${opt('', any, 'w')}${navigator.geolocation ? opt('me', t('gaMe'), 'w') : ''}${Object.entries(areas).map(([k, n]) => opt(k, n, 'w')).join('')}<optgroup label="${esc(t('zones'))}">${G.zones.map(z => opt('z:' + z.id, z.name, 'w')).join('')}</optgroup></select></label><label>${t('gaMood')}<select data-ga="c">${opt('', t('gaAny'), 'c')}${CATS.map(c => opt(c, t(c), 'c')).join('')}</select></label></div>${ga.no ? `<p class="nopos" role="alert">${t(ga.no)}</p>` : ''}`
    + `<div class="ga" id="ga" data-st="${ga.st}">${ga.st === 'open' ? prize(p) : machine() + `<div class="tray">${tray}</div>`}</div>`;
  roll(); watch($('#v-gacha')); hang($('#v-gacha'));
}
/* garde la machine et son bouton entre l'en-tete et la barre du bas */
const frame = () => { const r = $('#ga').getBoundingClientRect(); if (r.bottom > innerHeight - 70 || r.top < 60) $('#ga').scrollIntoView({ block: 'start' }); };
const next = (st, ms, then) => { const n = ga.n; setTimeout(() => { if (n !== ga.n) return; ga.st = st; if (S.view !== 'gacha') return; const y = scrollY; gacha(); jump(y); frame(); $('#ga .btn').focus({ preventScroll: true }); then?.(); }, calm() ? 0 : ms); };
function turn() {
  if (ga.st === 'spin' || ga.st === 'pop') return; if (ga.st) { ga.st = ''; ga.p = null; gacha(); } if (!ga.b.length) return;
  const far = o => Math.hypot(o.x - 150, o.y - WIN.b), o = ga.b.reduce((a, b) => far(b) < far(a) ? b : a), n = ++ga.n; /* la capsule la plus proche de la trappe */
  ga.st = $('#ga').dataset.st = 'spin'; $('#ga .tray .btn').disabled = true; frame(); if (!calm()) [0, 330, 660].forEach(ms => setTimeout(() => { if (n === ga.n && ga.st === 'spin') { kick(); roll(); } }, ms));
  setTimeout(() => { if (n === ga.n) { ga.p = o.p; ga.out.add(o.p.id); ga.b = ga.b.filter(x => x !== o); } }, calm() ? 0 : 980); next('drop', 1000);
}
/* retour a la machine, capsules en place */
function machineBack() { ga.n++; ga.st = ''; ga.p = null; gacha(); frame(); $('#ga .btn')?.focus({ preventScroll: true }); }
$('#v-gacha').addEventListener('click', e => { if (e.target.closest('.seg a[href="#gacha"]') && ga.st) { e.preventDefault(); machineBack(); } });
function openCap() { if (ga.st !== 'drop') return; ga.n++; ga.st = $('#ga').dataset.st = 'pop'; $('#ga .tray .btn').disabled = true; next('open', 820); }
$('#v-gacha').addEventListener('change', e => {
  const k = e.target.dataset.ga, v = e.target.value, set = () => { ga.no = ''; ga[k] = v; ga.n++; ga.st = ''; ga.p = null; ga.b = []; gacha(); if (!finger()) $(`[data-ga="${k}"]`).focus({ preventScroll: true }); /* au doigt, iOS rouvrirait la liste */ }; if (!k) return;
  if (v !== 'me') return set();
  toast(t('gaWait')); navigator.geolocation.getCurrentPosition(x => { ga.at = [x.coords.latitude, x.coords.longitude]; set(); }, e => { /* 1 : refus. iOS refuse d'office aux sites ouverts par une icone, quels que soient les reglages */ $('#toast').classList.remove('on'); ga.no = e.code !== 1 ? 'gaNoFix' : navigator.standalone ? 'gaNoApp' : 'gaNoPos'; gacha(); }, { maximumAge: 3e5, timeout: 12e3 });
});
/* la poignee se tourne aussi au doigt : presque un tour complet lance la machine */
let grab = null; const angle = e => Math.atan2(e.clientY - grab.y, e.clientX - grab.x) * 180 / Math.PI;
$('#v-gacha').addEventListener('pointerdown', e => { ga.skip = false; const d = e.target.closest('.dial'); if (!d || (ga.st && ga.st !== 'drop')) return; const r = d.getBoundingClientRect(); grab = { d, x: r.left + r.width / 2, y: r.top + r.height / 2, sum: 0 }; grab.a = angle(e); d.style.transition = 'none'; });
addEventListener('pointermove', e => { if (!grab) return; const a = angle(e), s = ((a - grab.a + 540) % 360) - 180; grab.a = a; grab.sum = Math.max(0, grab.sum + s); grab.d.style.transform = `rotate(${grab.sum}deg)`; if (grab.sum > 12) ga.skip = true; if (grab.sum > 300) { letGo(); turn(); } });
const letGo = () => { if (grab) { grab.d.style.transform = grab.d.style.transition = ''; grab = null; } }; for (const k of ['pointerup', 'pointercancel']) addEventListener(k, letGo);

/* ---------- evenements ---------- */
let EV, evTry; const evs = { g: new Set(), ...store.get('g-dates', { a: '', b: '' }) };
const jst = () => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Etc/GMT-9' }).format(new Date());
const loadEv = () => evTry ??= (async () => { const buf = await (await fetch('agenda.bin', { cache: 'no-cache' })).arrayBuffer(); const k = await crypto.subtle.importKey('raw', b64(G.ak), 'AES-GCM', false, ['decrypt']); EV = JSON.parse(new TextDecoder().decode(await dec(k, buf))); })().catch(e => { evTry = null; throw e; });
const D = (s, o) => new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', { timeZone: 'UTC', ...o }).format(new Date(s + 'T00:00Z'));
const full = s => D(s, { day: 'numeric', month: 'long', year: 'numeric' });
const span = x => x.s === x.e ? D(x.s, { weekday: 'short', day: 'numeric', month: 'short' }) : x.s.slice(0, 7) === x.e.slice(0, 7) ? D(x.s, { day: 'numeric' }) + '–' + D(x.e, { day: 'numeric', month: 'short' }) : D(x.s, { day: 'numeric', month: 'short' }) + ' – ' + D(x.e, { day: 'numeric', month: 'short' });
const addD = (s, n) => new Date(Date.parse(s) + n * 864e5).toISOString().slice(0, 10), wd = s => new Date(s + 'T00:00Z').getUTCDay();
const ranges = () => { const n = jst(), d = wd(n), sat = d === 0 ? addD(n, -1) : addD(n, 6 - d); return { r1: [n, n], r2: [d === 0 ? n : sat, addD(sat, 1)], r7: [n, addD(n, 6)], r30: [n, addD(n, 29)] }; };
/* marches reguliers : d = jour de semaine, n = rangs dans le mois (absent = chaque semaine) */
const nextReg = (x, from, to) => { for (let s = [from, x.from || '', jst()].sort().at(-1), i = 0; i < 62; i++, s = addD(s, 1)) { if (to && s > to) return null; if (wd(s) === x.d && (!x.n || x.n.includes(Math.ceil(+s.slice(8) / 7)))) return s; } return null; };
const evArea = x => { const p = Z.by[x.place], z = p ? p.z : x.z; return !S.area || (z && inArea(z)); };
const col = x => { const p = Z.by[x.place], z = Z[p ? p.z : x.z]; return z ? z.color : '#8a8f94'; };
/* affiche : chargee chez l'organisateur, comme les photos des lieux ; sans reponse, elle disparait et la ligne reprend toute la largeur */
const flyer = (x, i) => x.im && i >= 0 && !lost.has(x.im) ? `<button class="ph fly" type="button" data-fly="${i}" aria-label="${esc(t('photo') + ' : ' + tx(x))}"><img data-u="${esc(x.im)}" referrerpolicy="no-referrer" alt=""></button>` : '';
const evRow = (x, i, now) => { const p = Z.by[x.place], o = x.o || [];
  return `<article class="ev" style="--line:${col(x)}"><p class="when">${x.s ? (now ? `<small>${t('until')}</small> ${D(x.e, { day: 'numeric', month: 'long' })}` : span(x)) + (x.h ? `<small> ${x.h}</small>` : '') : x.next ? `<small>${t('next')}</small> ${D(x.next, { weekday: 'short', day: 'numeric', month: 'long' })}` : esc(tx(x, 'w'))}</p><div><h4>${esc(tx(x))}</h4><p class="at">${p ? `<a href="#l-${p.id}">${esc(nm(p))}</a>, ${esc(Z[p.z].name)}` : esc(x.v || '')}</p>${tx(x, 'n') ? `<p>${esc(tx(x, 'n'))}</p>` : ''}<div class="tags">${o.includes('full') ? `<span class="full">${t('full')}</span>` : ''}${o.includes('book') ? `<span>${t('tBook')}</span>` : ''}${x.g.map(g => `<span>${esc(t('tastes')[g])}</span>`).join('')}</div><div class="lk">${x.u ? `<a target="_blank" rel="noopener" href="${esc(x.u)}">${t(x.w ? 'more' : 'site')} ↗</a>` : ''}${x.s ? `<button type="button" data-ics="${i}">${t('cal')}</button>` : ''}</div></div>${flyer(x, i)}</article>`; };
async function agenda() {
  const v = $('#v-agenda');
  if (!EV) { v.innerHTML = `<h2>${t('agenda')}</h2><p>…</p>`; try { await loadEv(); } catch (e) { console.error(e); v.innerHTML = `<h2>${t('agenda')}</h2><p>${t('aErr')}</p>`; return; } if (S.view !== 'agenda') return; }
  const now = jst(), late = (Date.parse(now) - Date.parse(EV.checked)) / 864e5 > 21, tag = x => !evs.g.size || x.g.some(g => evs.g.has(g));
  const list = EV.events.map((x, i) => [x, i]).filter(([x]) => x.e >= now && tag(x) && evArea(x) && (!evs.a || x.e >= evs.a) && (!evs.b || x.s <= evs.b));
  const len = x => (Date.parse(x.e) - Date.parse(x.s)) / 864e5, brief = list.filter(([x]) => len(x) <= 14), long = list.filter(([x]) => len(x) > 14).sort((a, b) => a[0].e.localeCompare(b[0].e));
  const mo = ([x]) => (x.s < now ? now : x.s).slice(0, 7), months = [...new Set(brief.map(mo))].sort();
  const mm = () => { const out = []; let d = new Date((evs.a || now).slice(0, 7) + '-01T00:00Z'); const end = evs.b || evs.a || ''; if (!end) return null; while (d.toISOString().slice(0, 7) <= end.slice(0, 7) && out.length < 12) { out.push(d.getUTCMonth() + 1); d.setUTCMonth(d.getUTCMonth() + 1); } return out; }, ms = mm();
  const reg = EV.regular.filter(x => tag(x) && evArea(x)).map(x => ({ ...x, next: nextReg(x, evs.a, evs.b) })).filter(x => x.next).sort((a, b) => a.next.localeCompare(b.next));
  const year = EV.yearly.filter(x => tag(x) && evArea(x) && (!ms || ms.some(m => m === x.m || m === x.m % 12 + 1)));
  const sec = (id, h, rows, n = '') => rows.length ? `<section class="evs" id="${id}"><h3>${h}</h3>${n ? `<p class="note">${n}</p>` : ''}${rows.join('')}</section>` : '';
  const rg = ranges(), jump = [['e-short', 'short', brief], ['e-reg', 'regular', reg], ['e-long', 'long', long], ['e-year', 'yearly', year]].filter(x => x[2].length);
  v.innerHTML = `<h2>${t('agenda')}</h2><p>${t('aIntro')} ${t(late ? 'aOld' : 'aDate').replace('{d}', full(EV.checked))}</p>
    <div class="dates"><label>${t('where')}<select id="ev-area" data-area></select></label><label>${t('from')}<input id="d-a" type="date" value="${esc(evs.a)}"></label><label>${t('to')}<input id="d-b" type="date" value="${esc(evs.b)}"></label></div>
    <div class="taste">${Object.keys(rg).map(k => `<button type="button" data-range="${k}" aria-pressed="${evs.a === rg[k][0] && evs.b === rg[k][1]}">${t(k)}</button>`).join('')}${evs.a || evs.b ? `<button type="button" data-dclear>${t('dClear')}</button>` : ''}</div>
    <div class="taste">${Object.entries(t('tastes')).map(([k, l]) => `<button type="button" data-taste="${k}" aria-pressed="${evs.g.has(k)}">${esc(l)}</button>`).join('')}</div>
    <div class="jump">${jump.map(([id, k, l]) => `<button type="button" data-go="${id}">${t(k)} (${l.length})</button>`).join('')}</div>`
    + (brief.length ? `<div id="e-short">${months.map(m => sec('m-' + m, D(m + '-01', { month: 'long', year: 'numeric' }), brief.filter(x => mo(x) === m).map(([x, i]) => evRow(x, i, x.s < now)))).join('')}</div>` : '')
    + (jump.length ? '' : `<p class="empty">${t('aNone')}</p>`) + sec('e-reg', t('regular'), reg.map(x => evRow(x)), t('rNote')) + sec('e-long', t('long'), long.map(([x, i]) => evRow(x, i, x.s <= now))) + sec('e-year', t('yearly'), year.map(x => evRow(x)), t('yNote'));
  areaSel($('#ev-area')); watch(v);
}
/* affiche en grand : un toucher n'importe ou la referme */
const big = $('#fly');
function openFlyer(x) {
  const src = x.is || x.u;
  big.innerHTML = `<button class="x" type="button" aria-label="${t('close')}">${ic('x')}</button><img src="${esc(x.im)}" referrerpolicy="no-referrer" alt=""><p><b id="fly-title">${esc(tx(x))}</b><small>${span(x)} · ${t('photo')} : <a target="_blank" rel="noopener" href="${esc(src)}">${esc(new URL(src).hostname.replace(/^www\./, ''))}</a></small></p>`;
  big.showModal();
}
big.addEventListener('click', e => { if (!e.target.closest('a')) big.close(); });
function ics(x) {
  const p = Z.by[x.place], d = s => s.replace(/-/g, ''), e = s => String(s).replace(/[\\;,]/g, '\\$&').replace(/\n/g, '\\n'), nx = new Date(Date.parse(x.e) + 864e5).toISOString().slice(0, 10);
  const when = x.h ? 'DTSTART:' + new Date(Date.parse(x.s + 'T' + x.h + ':00+09:00')).toISOString().replace(/[-:]|\.\d+/g, '') : `DTSTART;VALUE=DATE:${d(x.s)}\r\nDTEND;VALUE=DATE:${d(nx)}`;
  const s = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//guide//FR', 'BEGIN:VEVENT', `UID:${d(x.s)}-${norm(x.fr).replace(/[^a-z0-9]+/g, '-').slice(0, 40)}@guide`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, when, 'SUMMARY:' + e(tx(x)), 'LOCATION:' + e(p ? p.n + ', ' + Z[p.z].name : x.v || ''), 'URL:' + (x.u || ''), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([s], { type: 'text/calendar' })); l.download = 'evenement.ics'; document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(l.href), 4000);
}
const hereEv = id => { if (!EV) return ''; const now = jst(), l = EV.events.filter(x => x.place === id && x.e >= now).slice(0, 3); return l.length ? `<div class="here"><b>${t('here')}</b><ul>${l.map(x => `<li>${esc(tx(x))}<small> ${x.s <= now ? t('until') + ' ' + D(x.e, { day: 'numeric', month: 'long' }) : span(x)}</small></li>`).join('')}</ul></div>` : ''; };

/* horaires releves sur le site officiel, avec leur date ; caches apres six mois sans verification. Jours : 1 lundi … 7 dimanche, f feries */
const hour = s => { const [h, m] = s.split(':').map(Number), x = h % 24; return lang === 'fr' ? `${x} h${m ? ' ' + String(m).padStart(2, '0') : ''}` : x === 0 && !m ? 'midnight' : x === 12 && !m ? 'noon' : `${x % 12 || 12}${m ? '.' + String(m).padStart(2, '0') : ''} ${x < 12 ? 'am' : 'pm'}`; };
const days = j => { const n = k => D(addD('2023-12-31', +k), { weekday: 'long' }), g = []; if (j.replace('f', '') === '1234567') return t('hAll');
  for (const k of j.replace('f', '')) { const l = g.at(-1); l && +k === +l.at(-1) + 1 ? l.push(k) : g.push([k]); }
  const l = g.flatMap(x => x.length > 2 ? [fill('hTo', { a: n(x[0]), b: n(x.at(-1)) })] : x.map(n)); if (j.includes('f')) l.push(t('hHol'));
  const s = l.length > 1 ? l.slice(0, -1).join(', ') + ' ' + t('hAnd') + ' ' + l.at(-1) : l[0]; return s[0].toUpperCase() + s.slice(1); };
const hoursBox = id => { const v = EV?.hours?.[id]; if (!v || addD(v.le, 183) < jst()) return ''; const now = String(wd(jst()) || 7);
  return `<h3>${t('hoursH')}</h3><dl>${v.h.map(([j, p]) => `<div${j.includes(now) ? ' class="on"' : ''}><dt>${esc(days(j))}</dt><dd>${p === '-' ? t('hOff') : p === '00:00-24:00' ? t('h24') : p.split(',').map(x => x.split('-').map(hour).join(' – ')).join('<br>')}</dd></div>`).join('')}</dl>${v.n || v.nfr ? `<p>${esc([...(v.n || []).map(k => t('hN_' + k)), tx(v, 'n')].filter(Boolean).join(' '))}</p>` : ''}<small>${esc(fill('hSrc', { d: full(v.le) }))}</small>`; };

/* ---------- fiche ---------- */
/* trois lieux semblables, choisis a la construction (tools/esprit.py) */
const likeBox = p => `<section class="like"><h3>${t('like')}</h3>${(p.like || []).map(i => Z.by[i]).filter(Boolean).map(q => `<a href="#l-${q.id}" ${line(q)}><span class="th">${ic(q.c)}${has1(q) ? pic(q) : ''}</span><span><b>${esc(nm(q))}</b><small>${esc(Z[q.z].name)}${p.p && q.p ? ' · ' + dist(km(p.p, q.p)) : ''}</small><span>${esc(tx(q))}</span></span></a>`).join('')}</section>`;
const dlg = $('#dlg'); let inApp = false, kept = null; /* kept : ou l'on etait avant d'ouvrir la fiche */
function openPlace(id) {
  const p = Z.by[id]; if (!p) return go('lieux');
  dlg.style.setProperty('--line', Z[p.z].color); dlg.style.setProperty('--on', onc(Z[p.z].color));
  dlg.innerHTML = `<button class="x" type="button" data-close aria-label="${t('close')}">${ic('x')}</button>${has1(p) ? pic(p) : ''}<div class="band"></div><div class="in"><div><h2 id="dlg-title" tabindex="-1">${esc(nm(p))}</h2>${p.ja ? `<p class="big-ja" lang="ja">${esc(p.ja)}</p>` : ''}<p class="where">${esc(Z[p.z].name)} · ${esc(t(p.r || p.c))}</p></div><p class="chapo">${esc(tx(p))}</p>${p.sfr ? `<p class="suite">${esc(tx(p, 's'))}</p>` : ''}${tags(p, 1)}<div id="hours">${hoursBox(p.id)}</div>${p.o.includes('nomap') && !p.p ? '' : `<div id="been">${beenBox(p)}</div><div id="avis">${avisBox(p.id)}</div>`}${p.by ? `<p class="by">${esc(fill('idBy', { n: p.by }))}</p>` : ''}${p.ig ? `<iframe class="ig" title="Instagram : ${esc(nm(p))}" src="https://www.instagram.com/${esc(p.ig)}/embed/"></iframe>` : ''}${p.fb ? `<iframe class="ig fb" title="Facebook : ${esc(nm(p))}" src="https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(p.fb)}&amp;tabs=&amp;width=340&amp;height=345&amp;show_facepile=false"></iframe>` : ''}<div id="here">${hereEv(p.id)}</div>${p.o.includes('gf') ? `<small>${t('gfnote')}</small>` : ''}
    <div class="acts">${p.o.includes('nomap') ? '' : `<a class="btn main" target="_blank" rel="noopener" href="${esc(gmaps(p))}">${ic('ext')}${t(p.ph ? 'gmaps' : 'gphotos')}</a>`}${p.u ? `<a class="btn" target="_blank" rel="noopener" href="${esc(p.u)}">${ic('ext')}${siteName(p.u)}</a>` : ''}${p.p ? `<button class="btn" type="button" data-onmap="${p.id}">${ic('carte')}${t('onmap')}</button><button class="btn" type="button" data-my="pick" data-p="${p.id}" aria-expanded="false" aria-controls="pick">${ic('itineraires')}${t('tripTo')}</button>` : ''}<button class="btn" type="button" data-fav="${p.id}" data-txt aria-pressed="${fav.has(p.id)}">${ic('heart')}<span>${t(fav.has(p.id) ? 'delfav' : 'addfav')}</span></button>${p.ja ? `<button class="btn" type="button" data-copy="${esc(p.ja)}">${ic('copy')}${t('copyja')}</button>` : ''}<button class="btn" type="button" data-copy="${esc(location.href.split('#')[0] + '#l-' + p.id)}">${ic('copy')}${t('share')}</button></div><div id="pick" class="acts" role="status" hidden></div>${p.ph ? (p.ph.src ? `<small>${t('photo')} : ${credit(p.ph)}</small>` : '') : p.im ? `<small>${t('photo')} : <a href="${esc(p.is || p.u)}" target="_blank" rel="noopener">${esc(new URL(p.is || p.u).hostname.replace(/^www\./, ''))}</a></small>` : ''}${likeBox(p)}</div>`;
  watch(dlg.querySelector('.like')); const im = dlg.querySelector('#dlg > .ph img'); if (im) im.dataset.u ? remote(im) : show(im); if ($('#been')) watch($('#been'));
  if (!EV) loadEv().then(() => { const h = $('#here'); if (h && location.hash === '#l-' + id) { h.innerHTML = hereEv(id); $('#hours').innerHTML = hoursBox(id); } }, () => {});
  if (!dlg.open) { kept = { y: scrollY, view: S.view }; dlg.showModal(); } dlg.scrollTop = 0;
}
dlg.addEventListener('cancel', e => { e.preventDefault(); closePlace(); });
dlg.addEventListener('click', e => { if (e.target === dlg) closePlace(); });
/* d'une fiche a l'autre : « retour » revient a la precedente, la croix ferme tout (d : nombre de fiches ouvertes a la suite) */
const deep = () => history.state?.d || 0, closePlace = () => { if (inApp) history.go(-1 - deep()); else { dlg.close(); go(S.view); } };
dlg.addEventListener('click', e => { const a = e.target.closest('.like a'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); history.pushState({ d: deep() + 1 }, '', a.hash); openPlace(a.hash.slice(3)); $('#dlg-title').focus({ preventScroll: true }); });

/* ---------- carte ---------- */
let map, mapReady, pop;
const VER = '4.7.1', CDN = `https://cdn.jsdelivr.net/npm/maplibre-gl@${VER}/dist/maplibre-gl`;
const lib = () => new Promise((ok, no) => { if (window.maplibregl) return ok(); const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = CDN + '.css'; c.integrity = 'sha384-MinO0mNliZ3vwppuPOUnGa+iq619pfMhLVUXfC4LHwSCvF9H+6P/KO4Q7qBOYV5V'; c.crossOrigin = 'anonymous'; document.head.append(c); const s = document.createElement('script'); s.src = CDN + '.js'; s.integrity = 'sha384-SYKAG6cglRMN0RVvhNeBY0r3FYKNOJtznwA0v7B5Vp9tr31xAHsZC0DqkQ/pZDmj'; s.crossOrigin = 'anonymous'; s.onload = ok; s.onerror = no; document.head.append(s); });
const feats = () => { const r = S.trip && tripOf(S.trip); const ps = r ? stopsOf(r) : P.filter(p => p.p && match(p));
  return { ps, pts: { type: 'FeatureCollection', features: ps.map((p, i) => ({ type: 'Feature', properties: { id: p.id, n: nm(p), c: Z[p.z].color, k: r ? String(i + 1) : '' }, geometry: { type: 'Point', coordinates: [p.p[1], p.p[0]] } })) },
    ln: { type: 'FeatureCollection', features: r && ps.length > 1 ? [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: ps.map(p => [p.p[1], p.p[0]]) } }] : [] } }; };
async function initMap() {
  if (mapReady) return mapReady;
  $('#map-msg').textContent = t('mapLoad');
  return mapReady = (async () => {
    await lib();
    map = new maplibregl.Map({ container: 'map', style: 'https://tiles.openfreemap.org/styles/positron', center: [P[0].p[1], P[0].p[0]], zoom: 10.5, attributionControl: { compact: true }, dragRotate: false, pitchWithRotate: false });
    map.touchZoomRotate.disableRotation(); map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
    await new Promise((ok, no) => { map.once('load', ok); setTimeout(() => no(new Error('delai')), 25000); });
    const f = feats(), font = ['Noto Sans Bold'];
    map.addSource('ln', { type: 'geojson', data: f.ln });
    map.addSource('cl', { type: 'geojson', data: f.pts, cluster: true, clusterRadius: 38, clusterMaxZoom: 13 });
    map.addSource('pt', { type: 'geojson', data: { type: 'FeatureCollection', features: [] } });
    map.addLayer({ id: 'ln', type: 'line', source: 'ln', paint: { 'line-color': '#111', 'line-width': 3, 'line-dasharray': [1.5, 1.5] } });
    map.addLayer({ id: 'cl', type: 'circle', source: 'cl', filter: ['has', 'point_count'], paint: { 'circle-color': '#111', 'circle-radius': ['step', ['get', 'point_count'], 16, 10, 20, 30, 25], 'circle-stroke-color': '#fff', 'circle-stroke-width': 2 } });
    map.addLayer({ id: 'cn', type: 'symbol', source: 'cl', filter: ['has', 'point_count'], layout: { 'text-field': ['get', 'point_count_abbreviated'], 'text-font': font, 'text-size': 14, 'text-allow-overlap': true }, paint: { 'text-color': '#fff' } });
    for (const [s, flt] of [['cl', ['!', ['has', 'point_count']]], ['pt', ['has', 'id']]]) {
      const trip = s === 'pt';
      map.addLayer({ id: s + '-dot', type: 'circle', source: s, filter: flt, paint: { 'circle-color': trip ? '#fff' : ['get', 'c'], 'circle-radius': trip ? 11 : ['interpolate', ['linear'], ['zoom'], 10, 7, 15, 10], 'circle-stroke-color': trip ? ['get', 'c'] : '#fff', 'circle-stroke-width': trip ? 4.5 : 2.5 } });
      map.addLayer({ id: s + '-txt', type: 'symbol', source: s, filter: flt, minzoom: trip ? 0 : 13, layout: { 'text-field': ['get', 'n'], 'text-font': font, 'text-size': 13, 'text-offset': [0, 1.300], 'text-anchor': 'top', 'text-max-width': 9 }, paint: { 'text-color': '#111', 'text-halo-color': '#fff', 'text-halo-width': 1.800 } });
      if (trip) map.addLayer({ id: 'pt-num', type: 'symbol', source: s, layout: { 'text-field': ['get', 'k'], 'text-font': font, 'text-size': 13, 'text-allow-overlap': true }, paint: { 'text-color': '#111' } });
      map.on('click', s + '-dot', e => popup(e.features[0].properties.id));
      for (const l of [s + '-dot', 'cl']) { map.on('mouseenter', l, () => map.getCanvas().style.cursor = 'pointer'); map.on('mouseleave', l, () => map.getCanvas().style.cursor = ''); }
    }
    map.on('click', 'cl', async e => { const f = e.features[0]; map.easeTo({ center: f.geometry.coordinates, zoom: await map.getSource('cl').getClusterExpansionZoom(f.properties.cluster_id) + .3 }); });
    $('#map-msg').textContent = '';
  })().catch(e => { mapReady = null; if (map) { map.remove(); map = null; } $('#map-msg').textContent = t('mapErr'); console.error(e); throw e; });
}
function popup(id) { const p = Z.by[id], same = P.filter(q => q !== p && q.p && q.p[0] === p.p[0] && q.p[1] === p.p[1]); pop?.remove(); /* same : autres lieux au meme point, sinon inaccessibles */ pop = new maplibregl.Popup({ offset: 14 }).setLngLat([p.p[1], p.p[0]]).setHTML(`<div class="pop"><h3>${esc(nm(p))}</h3><p>${esc(tx(p))}</p><a class="btn main" href="#l-${p.id}">${esc(t('see'))}</a>${same.length ? `<p class="same"><b>${t('sameAt')}</b>${same.map(q => `<a href="#l-${q.id}">${esc(nm(q))}</a>`).join('')}</p>` : ''}</div>`).addTo(map);
  const r = pop.getElement().getBoundingClientRect(), m = $('#map').getBoundingClientRect(), y = Math.max(0, r.bottom - m.bottom + 44) || Math.min(0, r.top - m.top - 8); if (y) map.panBy([0, y], { duration: calm() ? 0 : 300 }); /* une bulle haute reste entiere a l'ecran */
}
async function drawMap(fit) {
  try { await initMap(); } catch { return; }
  map.resize(); pop?.remove();
  const f = feats(), empty = { type: 'FeatureCollection', features: [] };
  map.getSource('ln').setData(f.ln); map.getSource('cl').setData(S.trip ? empty : f.pts); map.getSource('pt').setData(S.trip ? f.pts : empty);
  const r = S.trip && tripOf(S.trip);
  $('#trip-bar').hidden = !r; if (r) $('#trip-bar').innerHTML = `<b>${esc(tname(r))}</b><button class="btn" type="button" data-endtrip>${t('all')}</button>`;
  $('#map-msg').textContent = f.ps.length ? '' : t('none');
  if (fit && f.ps.length) { const b = new maplibregl.LngLatBounds(), all = !r && !S.area && !S.zone && !S.cat && !S.q && !S.quest && !S.theme && !S.marks.size;
    const l = all ? f.ps.filter(p => Z[p.z].area === 'a') : f.ps, mid = i => l.map(p => p.p[i]).sort((x, y) => x - y)[l.length >> 1], la = mid(0), lo = mid(1);
    l.filter(p => !all || (Math.abs(p.p[0] - la) < .15 && Math.abs(p.p[1] - lo) < .2)).forEach(p => b.extend([p.p[1], p.p[0]])); /* vue d'ensemble : un lieu isole au loin ne decale pas le cadre */ map.fitBounds(b, { padding: { top: 80, bottom: 50, left: 50, right: 50 }, maxZoom: 15, animate: false }); }
}

/* ---------- navigation ---------- */
const jump = y => scrollTo({ top: y, behavior: 'instant' });
const go = h => { location.hash = h; };
let focusPlace = null, first = true;
function view(v) {
  const change = S.view !== v || first; S.view = v; first = false; if (v === 'lieux') S.left = '';
  VIEWS.forEach(x => $('#v-' + x).hidden = x !== v);
  $('#filters').hidden = !['lieux', 'carte'].includes(v);
  $('#v-' + v).before($('#filters')); if (v === 'lieux') $('#list').before($('#filters'));
  chrome(); fh(); ({ lieux, itineraires: trips, agenda, carnet, gacha, defis, favoris: favs, pratique: tips }[v] || (() => {}))();
  if (change) jump(0);
  if (v === 'carte') { const id = focusPlace; focusPlace = null; drawMap(!id && (change || S.trip)).then(() => { if (id && map) { const p = Z.by[id]; map.jumpTo({ center: [p.p[1], p.p[0]], zoom: 15.500 }); popup(id); } }); }
}
function route() {
  let h = decodeURIComponent(location.hash.slice(1));
  if (h.startsWith('l-')) { if (first) view('lieux'); openPlace(h.slice(2)); return; }
  if (dlg.open) dlg.close(); inApp = false;
  if (h.startsWith('z-') && Z[h.slice(2)]) { const far = S.view !== 'lieux' || first, z = h.slice(2); if (S.zone !== z) { S.zone = z; S.area = ''; S.more = {}; if (!far) { chrome(); lieux(); } } if (far) view('lieux'); if (!back) document.getElementById(h)?.scrollIntoView(far ? { behavior: 'instant' } : undefined); back = false; return; }
  if (h.startsWith('fav=')) { S.shared = new Set(h.slice(4).split(',')); view('favoris'); return; }
  if (h === 'carnet=ok') { S.gotb = tested(); view('carnet'); return; }
  if (h.startsWith('it=')) { S.got = readTrip(h); if (!S.got) toast(t('tripBad')); view('itineraires'); return; }
  const v = VIEWS.includes(h) ? h : 'lieux'; if (v !== 'favoris') S.shared = null; if (v !== 'carnet') S.gotb = null; if (v !== 'gacha') { ga.st = ''; ga.p = null; ga.n++; }
  if (v !== 'itineraires' && v !== 'carte') { if (S.trip === 'got') S.trip = null; S.got = S.add = S.ask = null; }
  if (v === 'lieux' && S.zone) { S.zone = ''; S.more = {}; if (S.view === v && !first) { chrome(); lieux(); } }
  if (S.view !== v || first || v !== 'lieux') view(v); else if (!back) scrollTo(0, 0);
  if (toList) { toList = false; if (v === 'lieux') jump($('#rail').getBoundingClientRect().bottom + scrollY - $('#top').offsetHeight); }
  back = false;
}
let back = false;
addEventListener('hashchange', e => { if (/^#i=/.test(location.hash)) { location.reload(); return; } if (!G) return; if (big.open) big.close(); back = /#l-/.test(e.oldURL); const closed = back && !/#l-/.test(e.newURL); if (/#l-/.test(e.newURL)) inApp = true; route();
  if (closed && kept && kept.view === S.view) { const y = kept.y; jump(y); requestAnimationFrame(() => jump(y)); } });

const fh = () => document.documentElement.style.setProperty('--fh', $('#filters').offsetHeight + 'px'); /* hauteur des filtres, pour que les titres ne passent pas dessous */
new ResizeObserver(fh).observe($('#filters'));

/* retour en haut : visible apres un ecran et demi de defilement */
const upBtn = () => $('#up').classList.toggle('on', scrollY > innerHeight * 1.5);
addEventListener('scroll', upBtn, { passive: true }); addEventListener('resize', upBtn);
$('#up').addEventListener('click', () => { scrollTo({ top: 0 }); $('#brand').focus({ preventScroll: true }); });

/* ---------- actions ---------- */
let tm; const toast = m => { const x = $('#toast'); x.textContent = m; try { x.hidePopover(); x.showPopover(); } catch {} /* au-dessus de la fiche ouverte */ x.classList.add('on'); clearTimeout(tm); tm = setTimeout(() => $('#toast').classList.remove('on'), 2600); };
const copy = s => navigator.clipboard.writeText(s).then(() => toast(t('copied')), () => toast(t('nocopy')));
const refresh = () => { S.more = {}; chrome(); if (S.view === 'lieux') { const top = () => $('#q').getBoundingClientRect().top, was = top(), f = $('#filters').getBoundingClientRect().bottom; lieux(); if (S.typed && Math.abs(top() - was) > 1) scrollBy({ top: top() - was, behavior: 'instant' }); const y = $('#list').getBoundingClientRect().top + scrollY - f; if (scrollY > y) jump(y); } if (S.view === 'carte') { S.trip = null; drawMap(true); } };
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !G) return; const d = b.dataset;
  if (d.my) my(d);
  else if ('state' in d || 'level' in d) { const k = 'state' in d ? 'state' : 'level'; S.marks = marksBut(PICKS[k], ...(d[k] ? [d[k]] : [])); refresh(); $(`[data-${k}="${d[k]}"]`)?.focus({ preventScroll: true }); }
  else if ('gotodo' in d) goTodo();
  else if (d.thgo) { S.trip = null; S.area = S.zone = S.cat = S.q = S.quest = ''; store.set('g-area', ''); $('#q').value = ''; S.marks.clear(); S.more = {}; S.theme = d.thgo; toList = true; go('lieux'); }
  else if (d.thtrip) { go('itineraires'); setTimeout(() => document.getElementById('t-' + themeTrip(d.thtrip).id)?.scrollIntoView({ behavior: 'instant' }), 60); }
  else if ('noquest' in d) { S.quest = ''; refresh(); }
  else if (d.quest) goTodo(d.quest);
  else if (d.stop) stop(d.stop);
  else if (d.item) openItem(d.item, b);
  else if (d.been) stampIt(d, b);
  else if ('turn' in d) turn();
  else if ('mach' in d) { const x = !ga.skip && e.target.closest('.dial,.out'); ga.skip = false; if (x) x.matches('.out') ? openCap() : turn(); } /* skip : la poignee vient d'etre tournee au doigt */
  else if ('open' in d) openCap();
  else if ('machine' in d) machineBack();
  else if (d.cpt) cpt(d.cpt, b);
  else if (d.idee) decide(d, b);
  else if ('merge' in d) merge();
  else if ('visits' in d) { S.vn = (S.vn || 8) + 24; const y = scrollY; carnet(); jump(y); }
  else if (d.lang) { lang = d.lang; store.set('g-lang', lang); const y = scrollY; view(S.view); jump(y); if (dlg.open) openPlace(location.hash.slice(3)); }
  else if (d.cat) { const up = topCat(d.cat); S.cat = S.cat !== d.cat ? d.cat : up !== d.cat ? up : ''; refresh(); }
  else if (d.more) showMore(b, d.more);
  else if (d.mark) { S.marks.has(d.mark) ? S.marks.delete(d.mark) : S.marks.add(d.mark); refresh(); $(`[data-mark="${d.mark}"]`)?.focus({ preventScroll: true }); }
  else if (d.taste) { evs.g.has(d.taste) ? evs.g.delete(d.taste) : evs.g.add(d.taste); const y = scrollY; agenda(); jump(y); }
  else if ('dclear' in d) { evs.a = evs.b = ''; store.set('g-dates', { a: '', b: '' }); agenda(); }
  else if (d.ics) ics(EV.events[+d.ics]);
  else if (d.fly) openFlyer(EV.events[+d.fly]);
  else if (d.range) { const [x, y] = ranges()[d.range]; const same = evs.a === x && evs.b === y; evs.a = same ? '' : x; evs.b = same ? '' : y; store.set('g-dates', { a: evs.a, b: evs.b }); const k = scrollY; agenda(); jump(k); }
  else if (d.go) document.getElementById(d.go)?.scrollIntoView();
  else if (d.tozone) { S.q = $('#q').value = ''; S.marks.clear(); S.cat = S.quest = S.theme = ''; go('z-' + d.tozone); chrome(); }
  else if ('nowhere' in d) { S.area = S.zone = S.left = ''; store.set('g-area', ''); if (S.view === 'lieux') history.replaceState(null, '', '#lieux'); refresh(); if (!finger()) $('#area').focus({ preventScroll: true }); }
  else if ('reset' in d) { S.area = S.zone = S.left = ''; if (S.view === 'lieux') history.replaceState(null, '', '#lieux'); store.set('g-area', ''); S.cat = S.q = S.quest = S.theme = ''; S.marks.clear(); $('#q').value = ''; $('#chips').scrollLeft = 0; refresh(); if (!finger()) $('#chips button').focus({ preventScroll: true }); }
  else if (d.fav) { fav.has(d.fav) ? fav.delete(d.fav) : fav.add(d.fav); store.set('g-fav', [...fav]); const on = fav.has(d.fav);
    document.querySelectorAll(`[data-fav="${d.fav}"]`).forEach(x => { x.setAttribute('aria-pressed', on); const s = x.querySelector('span'); if (s) s.textContent = t(on ? 'delfav' : 'addfav'); else x.setAttribute('aria-label', t(on ? 'delfav' : 'addfav') + ' : ' + nm(Z.by[d.fav])); });
    chrome(); if (S.view === 'favoris' && !S.shared) favs(); if (on) { toast(t('favOk')); if (b.matches('.fav')) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } } }
  else if ('close' in d) closePlace();
  else if (d.copy) copy(d.copy);
  else if (d.onmap) { S.trip = null; S.area = S.zone = ''; S.cat = S.q = S.quest = S.theme = ''; S.marks.clear(); $('#q').value = ''; focusPlace = d.onmap; go('carte'); }
  else if (d.trip) { S.trip = d.trip; go('carte'); }
  else if ('endtrip' in d) { S.trip = null; drawMap(true); }
  else if ('sharefav' in d) copy(location.href.split('#')[0] + '#fav=' + [...fav].join(','));
  else if ('addshared' in d) { S.shared.forEach(i => Z.by[i] && fav.add(i)); store.set('g-fav', [...fav]); S.shared = null; toast(t('sharedDone')); go('favoris'); }
});
document.addEventListener('change', e => { if ('theme' in e.target.dataset) { S.theme = e.target.value; refresh(); if (!finger()) /* sur iPhone, remettre le curseur rouvrirait le menu */ $((S.view === 'carte' ? '#refine' : '#list') + ' [data-theme]')?.focus({ preventScroll: true }); return; } if (!('area' in e.target.dataset)) return; const v = e.target.value; S.left = ''; S.zone = v.startsWith('z:') ? v.slice(2) : ''; S.area = S.zone ? '' : v; store.set('g-area', S.area);
  if (S.view === 'agenda') return agenda(); if (S.view === 'lieux') history.replaceState(null, '', '#' + (S.zone ? 'z-' + S.zone : 'lieux')); refresh(); });
$('#nav').addEventListener('click', e => { if (!e.target.closest('a[href="#carte"]')) return; S.trip = null; if (S.view !== 'carte' && S.zone) { S.left = S.zone; S.zone = ''; } }); /* la carte s'ouvre sur tous les quartiers ; l'onglet des lieux ramene a celui qu'on a quitte */
$('#v-agenda').addEventListener('change', e => { if (!/^d-[ab]$/.test(e.target.id)) return; evs[e.target.id.slice(2)] = e.target.value; if (evs.a && evs.b && evs.b < evs.a) { if (e.target.id === 'd-a') evs.b = evs.a; else evs.a = evs.b; } store.set('g-dates', { a: evs.a, b: evs.b }); agenda(); });
$('#v-itineraires').addEventListener('input', e => { const r = tripOf(e.target.dataset.name); if (r) { r.name = e.target.value.trim() || t('tripNew'); keep(); } });
let qt; $('#q').addEventListener('input', e => { clearTimeout(qt); qt = setTimeout(() => { const q = e.target.value.trim(); if (q === S.q) return; S.q = q; S.typed = true; refresh(); S.typed = false; if (q) dock('instant'); }, 160); });
/* le champ se place une fois sous l'en-tete, resultats juste dessous, des qu'on le touche ; pendant la frappe, plus rien ne bouge */
const finger = () => matchMedia('(pointer: coarse)').matches, dock = behavior => { const y = $('#filters').getBoundingClientRect().top - $('#top').offsetHeight; if (S.view === 'lieux' && y > 1) scrollBy({ top: y, behavior: calm() ? 'instant' : behavior }); };
$('#q').addEventListener('focus', () => dock(finger() ? 'instant' : 'smooth'));

addEventListener('touchstart', () => {}, { passive: true }); /* sans cela, Safari ignore :active */

/* ---------- compte (D-28, D-33) : obligatoire pour lire le guide ; le carnet s'enregistre en ligne et l'appareil reste utilisable sans reseau ----------
   Ce fichier est insere dans app.js a la construction. Chaque element du carnet a une cle : v/lieu, f/lieu (favori), t/itineraire,
   w/defi (badge vu), d/lieu (gachapon), p/preference. ac.base : dernier etat connu du serveur ; ac.late : changements a envoyer, avec leur date. */
const API = 'https://carnet-comptes.tv106.workers.dev'; /* adresse du serveur, mise par tools/lib.mjs ; vide : pas de comptes */
const ac = { me: store.get('g-compte', null), base: store.get('g-base', {}), late: store.get('g-late', {}), seen: {}, avis: store.get('g-avis', []), busy: false, again: false, off: false, last: 0, timer: 0, mute: false, recu: [] };
let mesIdees = store.get('g-ideas', {}); /* mes suggestions : id -> { n: nom, o: ou, l: lien, m: mot, c: jour, e: 1 retenue, 2 ecartee } */
const online = () => !!(API && G?.api && G.gk), signed = () => online() && !!ac.me?.jeton;
const must = () => online() && !ac.me && !ac.skip; /* sans compte, on ne va pas plus loin, sauf si le service est en panne (ac.skip) */
const keepAc = () => { store.set('g-compte', ac.me); store.set('g-base', ac.base); store.set('g-late', ac.late); };
const utf = s => new TextEncoder().encode(s), hexa = u => [...u].map(c => c.toString(16).padStart(2, '0')).join(''), to64 = u => btoa(String.fromCharCode(...u));

async function call(route, o = {}, keepalive = false) {
  let r, j; const jeton = ac.me?.jeton;
  try { r = await fetch(API + '/' + route, { method: 'POST', headers: { 'Content-Type': 'application/json', ...(jeton && { Authorization: 'Bearer ' + jeton }) }, body: JSON.stringify(o), keepalive, signal: AbortSignal.timeout?.(20000) }); j = await r.json(); }
  catch { throw new Error('net'); }
  if (!r.ok) throw new Error(j.erreur || 'panne'); return j;
}

/* ---- mot de passe personnel : il ne quitte pas l'appareil. On en tire une preuve, envoyee, et une cle, gardee, qui chiffre celle du guide ---- */
const nameKey = s => String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim().replace(/\s+/g, ' '); /* meme regle que serveur/index.js */
async function forge(nom, mdp) {
  const k = await crypto.subtle.importKey('raw', utf(mdp.normalize('NFKC').trim()), 'PBKDF2', false, ['deriveBits']);
  const u = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-512', salt: utf('carnet|' + nameKey(nom)), iterations: 300000 }, k, 512));
  return { preuve: hexa(u.slice(0, 32)), cle: await crypto.subtle.importKey('raw', u.slice(32), 'AES-GCM', false, ['encrypt', 'decrypt']) };
}
const gid = async () => hexa(new Uint8Array(await crypto.subtle.digest('SHA-256', b64(G.gk)))).slice(0, 8);
async function wrap(cle) { const iv = crypto.getRandomValues(new Uint8Array(12)), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, cle, b64(G.gk))); return { paquet: to64(new Uint8Array([...iv, ...c])), gid: await gid() }; }
const unwrap = async (cle, paquet) => crypto.subtle.importKey('raw', await dec(cle, b64(paquet)), 'AES-GCM', false, ['decrypt']);

/* ---- carnet <-> elements ---- */
const visit = v => ({ d: v.d || '', r: v.r || 0, n: v.n || '', ...(v.k > 1 && { k: v.k }), ...(v.g && { g: 1 }), ...(v.h && { h: 1 }) }); /* h : avis garde pour soi */
const plain = (k, v) => JSON.stringify(v == null ? null : k[0] === 'v' ? visit(v) : k[0] === 't' ? { name: v.name, stops: v.stops } : k[0] === 's' ? { n: v.n, o: v.o || '', l: v.l || '', m: v.m || '', c: v.c || '', ...(v.e && { e: v.e }) } : v);
function items() {
  const o = {}, put = (k, v) => { o[k] = plain(k, v); };
  for (const i in been) put('v/' + i, been[i]); fav.forEach(i => put('f/' + i, 1)); mine.forEach(r => put('t/' + r.id, r)); for (const i in mesIdees) put('s/' + i, mesIdees[i]);
  for (const [i, n] of Object.entries(store.get('g-won', {}))) if (n) put('w/' + i, n); store.get('g-drawn', []).forEach(i => put('d/' + i, 1));
  for (const p of ['lang', 'area']) { const v = store.get('g-' + p, null); if (v) put('p/' + p, v); }
  return o;
}
/* remet dans le carnet ce que le serveur connait */
const restore = l => { quiet(() => { l.forEach(k => put(k, JSON.parse(ac.base[k][0]))); saveAll(); }); setTimeout(redraw, 0); };
/* note ce qui differe du serveur. La date avance toujours, meme si l'horloge de l'appareil retarde.
   Une suppression n'existe que si on l'a vue se faire (ac.late, ecrit aussitot) : un element connu du serveur mais absent
   ou different a l'ouverture vient de donnees abimees ou effacees, et il est remis au lieu d'etre supprime partout. */
function track() {
  let cur = items(); const lost = Object.keys(ac.base).filter(k => !(k in ac.seen) && !ac.late[k] && ac.base[k][0] !== 'null' && (cur[k] ?? 'null') !== ac.base[k][0]);
  if (lost.length) { restore(lost); cur = items(); }
  for (const k of new Set([...Object.keys(cur), ...Object.keys(ac.base)])) { const v = cur[k] ?? 'null', [b = 'null', t = 0] = ac.base[k] || [];
    if (v === b) delete ac.late[k]; else if (!ac.late[k] || (k in ac.seen && ac.seen[k] !== v)) ac.late[k] = Math.max(Date.now(), t + 1, (ac.late[k] || 0) + 1); ac.seen[k] = v; }
  return cur;
}
/* range un element venu du serveur */
function put(k, v) {
  const i = k.slice(2), c = k[0];
  if (c === 'v') { if (v) been[i] = visit(v); else delete been[i]; }
  else if (c === 'f') v ? fav.add(i) : fav.delete(i);
  else if (c === 's') v ? mesIdees[i] = v : delete mesIdees[i];
  else if (c === 't') { const r = mine.find(x => x.id === i); if (!v) mine = mine.filter(x => x !== r); else { const n = { name: String(v.name), stops: v.stops.filter(x => Z.by[x]?.p) }; r ? Object.assign(r, n) : mine.push({ id: i, ...n }); mine.sort((a, b) => parseInt(b.id.slice(1), 36) - parseInt(a.id.slice(1), 36)); } }
  else if (c === 'w') { const w = store.get('g-won', {}); v ? w[i] = Math.max(v, w[i] || 0) : delete w[i]; store.set('g-won', w); }
  else if (c === 'd') { const l = store.get('g-drawn', []).filter(x => x !== i); store.set('g-drawn', v ? [i, ...l] : l); }
  else if (k === 'p/lang' && T[v]) { lang = v; store.set('g-lang', v); } else if (k === 'p/area') store.set('g-area', v || '');
}
const saveAll = () => { store.set('g-been', been); store.set('g-ideas', mesIdees); store.set('g-fav', [...fav]); keep(); };
const quiet = f => { ac.mute = true; try { f(); } finally { ac.mute = false; } }; /* ecrit sans declencher un nouvel envoi */
/* deux versions d'une meme visite : la plus complete */
const mix = (o, v) => { const m = { ...o, d: [o.d, v.d].filter(Boolean).sort()[0] || '', r: o.r || v.r, n: o.n || v.n, ...((o.g || v.g) && { g: 1 }), ...((o.k || v.k) && { k: Math.max(o.k || 1, v.k || 1) }) }; return m; };

/* la cle du guide a change : la ranger dans le compte, mais seulement si cette page a bien le guide publie (une vieille page remettrait l'ancienne) */
async function rekey() {
  const cle = await idb('readonly', s => s.get('ck')); if (!cle) return;
  try { if ((await (await fetch('meta.json', { cache: 'no-store' })).json()).v === head.v) await call('paquet', { code: G.api, ...await wrap(cle) }); } catch (e) { if (e.message === 'session') throw e; }
}
/* ---- enregistrement : un aller-retour envoie les changements d'ici et rapporte ceux des autres appareils ---- */
async function sync(closing) {
  if (!signed() || !store.get('g-compte', null)) return; /* donnees du navigateur effacees page ouverte : ne pas envoyer ce vide */
  if (ac.busy) { ac.again = true; return; } clearTimeout(ac.timer);
  if (ac.me.fresh) { try { await join(ac.me.nom, ac.me.jeton); } catch { ac.off = true; status(); later(30000); } return; } /* la premiere connexion avait ete coupee */
  ac.busy = true;
  const was = lang; let cur = track(); const gone = Object.keys(ac.late).filter(k => k[0] === 'v' && !(k in cur) && (ac.base[k]?.[0] ?? 'null') !== 'null');
  if (gone.length > 20) { gone.forEach(k => delete ac.late[k]); restore(gone); cur = track(); } /* personne ne retire autant de visites d'un coup */
  const sent = Object.entries(ac.late).map(([k, t]) => ({ k, v: JSON.parse(cur[k] ?? 'null'), t }));
  try {
    const r = await call('sync', { depuis: ac.me.rev || 0, changements: sent }, closing && JSON.stringify(sent).length < 6e4); let n = 0;
    if (!ac.me || !store.get('g-compte', null)) { ac.busy = false; return; } /* donnees effacees pendant l'envoi : ne rien reecrire */
    for (const { k, v, t } of sent) ac.base[k] = [plain(k, v), t];
    const now = track(); /* ce qui a change pendant l'envoi prend une date plus recente et partira au suivant */
    quiet(() => { for (const { k, v, t } of r.changements) { const s = plain(k, v); ac.base[k] = [s, t]; if (s === (now[k] ?? 'null')) delete ac.late[k]; else if (!(ac.late[k] > t)) { put(k, v); delete ac.late[k]; n++; } } if (n) saveAll(); });
    Object.assign(ac.me, { rev: r.rev, at: Date.now(), chef: r.chef || 0 }); ac.off = false; ac.last = Date.now(); keepAc(); if (n) redraw(was !== lang);
    if (r.gid !== await gid()) await rekey();
  } catch (e) { ac.off = true; if (e.message === 'prudence') { const l = sent.filter(x => x.v === null && ac.base[x.k] && ac.base[x.k][0] !== 'null').map(x => x.k); l.forEach(k => delete ac.late[k]); restore(l); keepAc(); } else if (e.message === 'session') { ac.me.jeton = ''; keepAc(); toast(t('cpE_session')); if (S.view === 'carnet') redraw(); } }
  ac.busy = false; status(); if (ac.me?.chef) loadIdeas(); if (ac.again) { ac.again = false; later(200); } else if (ac.off && signed()) later(30000);
}
const later = ms => { clearTimeout(ac.timer); ac.timer = setTimeout(sync, ms); };
onStore = k => { if (ac.mute || !/^g-(been|fav|trips|ideas|won|drawn|lang|area)$/.test(k) || !online() || !ac.me) return; track(); store.set('g-late', ac.late); if (ac.busy) ac.again = true; else if (Object.keys(ac.late).length) { later(1500); status(); } };
/* le guide est ouvert dans deux onglets : reprendre ce que l'autre vient d'ecrire */
let twin; addEventListener('storage', e => { if (e.key && !/^g-(been|fav|trips|ideas|base|late|compte)$/.test(e.key)) return; clearTimeout(twin); twin = setTimeout(() => { been = store.get('g-been', {}); fav = new Set(store.get('g-fav', [])); mine = store.get('g-trips', []); mesIdees = store.get('g-ideas', {}); Object.assign(ac, { me: store.get('g-compte', null), base: store.get('g-base', {}), late: store.get('g-late', {}), seen: {} }); if (G) redraw(); }, 400); });
addEventListener('online', () => sync()); document.addEventListener('visibilitychange', () => { if (!signed()) return; if (document.hidden) { if (Object.keys(track()).length && Object.keys(ac.late).length) sync(true); } else if (Date.now() - ac.last > 20000) { sync(); loadAvis(); } });

/* premiere connexion d'un appareil : on complete des deux cotes, sans rien effacer */
async function join(nom, jeton) {
  const owner = store.get('g-owner', null), same = owner === nameKey(nom); if (owner && !same) wipe(); /* carnet d'un autre compte : il y est deja enregistre */
  if (!same) { ac.base = {}; ac.late = {}; } ac.seen = {}; ac.me = { nom, jeton, rev: 0, fresh: 1 }; keepAc();
  ac.busy = true; let r, old = 0; try { r = await call('sync', { depuis: 0 }); } finally { ac.busy = false; }
  const had = new Set(r.changements.map(x => x.k)), was = lang; if (same) for (const k in ac.base) if (!had.has(k)) delete ac.base[k]; const all = track();
  quiet(() => { for (const { k, v, t } of r.changements) {
    const s = plain(k, v), here = all[k] ?? 'null'; ac.base[k] = [s, t]; if (s === here) continue;
    if (same ? ac.late[k] > t : v === null) { ac.late[k] = Math.max(ac.late[k] || 0, t + 1); continue; } /* ce qui existe ici reste */
    if (!same && k[0] === 'v' && here !== 'null') { const i = k.slice(2), o = been[i], m = mix(o, v); delete m.h; if (v.h) m.h = 1; else if ((m.r || m.n) && (m.r !== v.r || m.n !== v.n)) { m.h = 1; old++; } been[i] = m; } else put(k, v);
  }
  if (!same) for (const i in been) { const v = been[i]; if ((v.r || v.n) && !v.h && !had.has('v/' + i)) { v.h = 1; old++; } } /* ecrits avec la promesse de rester prives */
  saveAll(); });
  ac.me.rev = r.rev; delete ac.me.fresh; store.set('g-owner', nameKey(nom)); track(); keepAc(); redraw(was !== lang); await sync(); loadAvis(true); return old;
}
function wipe() { been = {}; fav = new Set(); mine = []; mesIdees = {}; ac.recu = []; ac.base = {}; ac.late = {}; ac.seen = {}; saveAll(); for (const k of ['g-won', 'g-drawn', 'g-base', 'g-late', 'g-owner', 'g-compte']) try { localStorage.removeItem(k); } catch {} }
/* reaffiche ce qui est a l'ecran, sans deranger une saisie en cours */
function redraw(all) {
  const typing = document.activeElement?.matches?.('input,textarea') && document.activeElement, y = scrollY;
  if (all) view(S.view); else { chrome(); if (!typing || S.view !== 'itineraires') ({ lieux, itineraires: trips, carnet, favoris: favs, defis }[S.view] || (() => {}))(); } jump(y);
  const p = dlg.open && Z.by[location.hash.slice(3)], box = $('#been'); if (p && box && !box.contains(typing || null)) { box.innerHTML = beenBox(p); watch(box); }
}

/* ---- avis du groupe ---- */
async function loadAvis(now) { if (!online() || (!now && Date.now() - (ac.avisAt || 0) < 6e4)) return; ac.avisAt = Date.now(); try { ac.avis = (await call('avis', { code: G.api })).avis; store.set('g-avis', ac.avis); const b = $('#avis'); if (b) b.innerHTML = avisBox(location.hash.slice(3)); } catch {} }
const avisBox = id => { const l = ac.avis.filter(x => x[0] === id && x[1] !== ac.me?.nom); return l.length ? `<h3>${t('avH')}</h3><ul>${l.map(([, nom, r, n]) => `<li><b>${esc(nom)}</b>${r ? ` <span class="rt r${r}">${t('rate' + r)}</span>` : ''}${n ? `<p>${esc(n)}</p>` : ''}</li>`).join('')}</ul>` : ''; };
const pubBox = (p, v) => signed() ? `<label class="tick"><input type="checkbox" data-pub="${p.id}" ${v.h ? '' : 'checked'}>${t('cpPub')}</label>` : '';
$('#dlg').addEventListener('change', e => { const v = been[e.target.dataset.pub]; if (!v) return; if (e.target.checked) delete v.h; else v.h = 1; keepBeen(); toast(t(v.h ? 'cpPriv' : 'cpPubOk')); });

/* ---- suggestions de lieux : l'ami propose, la personne qui tient le guide les lit dans son carnet et repond ---- */
async function loadIdeas(now) { if (!now && Date.now() - (ac.ideasAt || 0) < 6e4) return; ac.ideasAt = Date.now(); try { const was = JSON.stringify(ac.recu); ac.recu = (await call('idees')).idees; if (was !== JSON.stringify(ac.recu) && S.view === 'carnet' && !dlg.open) { const y = scrollY; carnet(); jump(y); } chrome(); } catch {} }
const safe = u => /^https?:\/\/\S+$/i.test(u) ? u : '', ideaText = v => `<b>${esc(v.n)}</b>${v.o ? ` <small>${esc(v.o)}</small>` : ''}${v.m ? `<p>${esc(v.m)}</p>` : ''}${safe(v.l) ? `<a href="${esc(safe(v.l))}" target="_blank" rel="noopener noreferrer">${esc(new URL(v.l).hostname.replace(/^www\./, ''))}</a>` : ''}`;
const ideaTop = () => ac.recu.length ? `<div class="gotb cp"><h3>${esc(plur('idGot', ac.recu.length))}</h3><ul class="ideal">${ac.recu.map(([c, k, nom, v]) => `<li>${ideaText(v)}<p class="by">${esc(fill('idBy', { n: nom }))}</p><div class="acts"><button class="btn main" type="button" data-idee="1" data-c="${c}" data-k="${esc(k)}">${t('idYes')}</button><button class="btn" type="button" data-idee="2" data-c="${c}" data-k="${esc(k)}">${t('idNo')}</button></div></li>`).join('')}</ul></div>` : '';
const ideaBox = () => { const l = Object.entries(mesIdees).sort((a, b) => (b[1].c || '').localeCompare(a[1].c || '')); return online() ? `<div id="c-idea"><h3>${t('idGo')}</h3><p>${t('idP')}</p><div class="acts"><button class="btn main" type="button" data-cpt="idea">${ic('plus')}${t('idGo')}</button></div>${l.length ? `<h4>${t('idMine')}</h4><ul class="ideal">${l.map(([, v]) => `<li>${ideaText(v)}<p class="by">${t('idS' + (v.e || 0))}</p></li>`).join('')}</ul>` : ''}</div>` : ''; };
const ideaLink = () => online() ? `<p class="ideago"><button class="txt" type="button" data-cpt="idea">${t('idGo')}</button></p>` : '';
async function decide(d, b) { b.disabled = true; try { await call('decider', { c: +d.c, k: d.k, e: +d.idee }); ac.recu = ac.recu.filter(x => !(x[0] === +d.c && x[1] === d.k)); const y = scrollY; carnet(); chrome(); jump(y); toast(t(d.idee === '1' ? 'idOk' : 'idKo')); if (+d.c) later(300); } catch { b.disabled = false; toast(t('cpE_net')); } }

/* ---- ecrans ---- */
const hidden = () => Object.keys(been).filter(i => been[i].h && (been[i].r || been[i].n)), clock = ms => new Date(ms).toLocaleTimeString(lang === 'fr' ? 'fr-FR' : 'en-GB', { hour: '2-digit', minute: '2-digit' });
const stateText = () => { const n = Object.keys(ac.late).length; return !ac.me?.jeton ? t('cpOut') : n && ac.off ? plur('cpWait', n) : n || !ac.me.at ? t('cpSaving') : fill('cpSaved', { h: clock(ac.me.at) }); };
const status = () => { const x = $('#cp-st'); if (x && G) x.textContent = stateText(); };
const cptTop = () => !online() || ac.me ? '' : `<div class="gotb cp"><h3>${t('cpNewH')}</h3><p>${t('cpNoP')}</p><div class="acts"><button class="btn main" type="button" data-cpt="new">${t('cpGo')}</button><button class="btn" type="button" data-cpt="in">${t('cpHave')}</button></div></div>`;
const cptBox = () => { const h = hidden().length, b = (k, l, c = '') => `<button class="btn${c}" type="button" data-cpt="${k}">${t(l)}</button>`;
  return `<div id="c-cpt"><h3>${t('cpH')}</h3>` + (ac.me ? `<p class="kept">${esc(ac.me.nom)}</p><p id="cp-st" role="status">${esc(stateText())}</p>${ac.me.jeton ? '' : `<div class="acts">${b('in', 'cpIn', ' main')}</div>`}<p>${t('cpWho')}</p>${h ? `<p class="kept">${esc(plur('cpHid', h))}</p><div class="acts">${b('show', 'cpOldYes')}</div>` : ''}${ac.me.jeton ? `<div class="acts">${b('mdp', 'cpPwGo')}${b('quit', 'cpQuit')}${b('del', 'cpDel')}</div>` : ''}` : `<p>${t('cpNoP')}</p><div class="acts">${b('new', 'cpGo', ' main')}${b('in', 'cpHave')}</div>`)
    + '</div>'; };

/* inviter : seulement pour la personne qui tient le guide */
const inviteLink = () => location.origin + location.pathname + '#i=' + G.gk.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const invBox = () => ac.me?.chef && signed() ? `<div id="c-inv"><h3>${t('invH')}</h3><p>${t('invP')}</p><div class="acts"><button class="btn main" type="button" data-cpt="inv">${ic('ext')}${t('invGo')}</button></div></div>` : '';

const cp = $('#cpt'); let mode = '';
function openCpt(m, nom = '') {
  mode = m; const ferme = must() && (m === 'new' || m === 'in'), name = `<label>${t('cpName')}<input name="nom" type="text" autocomplete="username" autocapitalize="words" spellcheck="false" maxlength="24" required value="${esc(nom || (m === 'in' ? ac.me?.nom : '') || '')}"></label>`, pw = (k, n, a, hint) => `<label>${t(k)}<input name="${n}" type="password" autocomplete="${a}" autocapitalize="off" spellcheck="false" required ${a === 'new-password' ? 'minlength="8" passwordrules="minlength: 8;"' : ''}>${hint ? `<small>${t(hint)}</small>` : ''}</label>`;
  const user = `<input class="off" type="text" name="nom" autocomplete="username" value="${esc(ac.me?.nom || '')}" tabindex="-1" aria-hidden="true" readonly>`, eye = `<label class="tick"><input type="checkbox" data-eye>${t('cpShow')}</label>`, old = m === 'old' && hidden().length;
  const [h, p, f, go, rest = ''] = { new: ['cpHiH', t('cpHiP'), name + pw('cpPw', 'mdp', 'new-password', 'cpPwHint') + eye + `<p class="who">${t('cpWho')}</p>`, 'cpGo', `<button class="txt" type="button" data-cpt="in">${t('cpHave')}</button>`],
    in: ['cpIn', t('cpInP'), name + pw('cpPw', 'mdp', 'current-password') + eye, 'cpIn', `<button class="txt" type="button" data-cpt="new">${t('cpNone')}</button><details><summary>${t('cpForgot')}</summary><p>${t('cpLost')}</p></details>`],
    mdp: ['cpPwGo', '', user + pw('cpOldPw', 'vieux', 'current-password') + pw('cpNewPw', 'mdp', 'new-password', 'cpPwHint') + eye, 'cpPwGo'],
    del: ['cpDel', t('cpDelP'), user + pw('cpOldPw', 'mdp', 'current-password'), 'cpDelGo'],
    idea: ['idGo', t('idP'), `<label>${t('idName')}<input name="lieu" type="text" autocomplete="off" maxlength="80" required value="${esc(nom)}"></label><label>${t('idWhere')}<input name="ou" type="text" autocomplete="off" maxlength="60"></label><label>${t('idLink')}<input name="lien" type="text" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="500"></label><label>${t('idWhy')}<textarea name="mot" rows="3" maxlength="300"></textarea></label><p class="who">${t('idWho')}</p>`, 'idSend'],
    old: ['cpOldH', old ? esc(plur('cpOldP', old)) : '', '', 'cpOldYes', `<button class="txt" type="button" data-cpt="shut">${t('cpOldNo')}</button>`] }[m];
  cp.innerHTML = `${ferme ? '' : `<button class="x" type="button" data-cpt="shut" aria-label="${t('close')}">${ic('x')}</button>`}<form class="in" novalidate><h2 id="cp-h" tabindex="-1" autofocus>${t(h)}</h2>${p ? `<p>${p}</p>` : ''}${f}<p class="err" role="alert"></p><button class="btn main${m === 'del' ? ' red' : ''}">${t(go)}</button>${rest}</form>`;
  if (!cp.open) cp.showModal(); if (!finger()) cp.querySelector('input:not(.off)')?.focus(); else cp.querySelector('h2').scrollIntoView();
}
cp.addEventListener('click', e => { if (e.target === cp && !must()) cp.close(); });
cp.addEventListener('cancel', e => { if (must()) e.preventDefault(); });
cp.addEventListener('close', () => { if (must()) openCpt('new'); }); /* un navigateur peut fermer malgre tout */
/* un champ rempli par l'iPhone garde ses points noirs meme en « text » : on le remplace par un champ neuf */
const reveal = on => cp.querySelectorAll('input[name=mdp],input[name=vieux]').forEach(i => { const n = i.cloneNode(); n.type = on ? 'text' : 'password'; n.value = i.value; i.replaceWith(n); });
cp.addEventListener('change', e => { if ('eye' in e.target.dataset) reveal(e.target.checked); });
cp.addEventListener('submit', async e => {
  e.preventDefault(); const f = e.target, o = Object.fromEntries(new FormData(f)), err = cp.querySelector('.err'), b = f.querySelector('.btn.main'), lbl = b.textContent, nom = String(o.nom || '').trim(), mdp = o.mdp || ''; if (b.disabled) return;
  if (mode === 'old') { showAll(); return; }
  if (mode === 'idea') {
    const s = x => String(o[x] || '').trim().replace(/\s+/g, ' '), l = s('lien'); if (!s('lieu')) { err.textContent = t('idE'); return; }
    mesIdees['i' + Date.now().toString(36)] = { n: s('lieu'), o: s('ou'), l: l && !/^https?:\/\//i.test(l) && /^[\w-]+(\.[\w-]+)+/.test(l) ? 'https://' + l : l, m: s('mot'), c: jst() };
    store.set('g-ideas', mesIdees); cp.close(); toast(t('idDone')); if (S.view === 'carnet') { const y = scrollY; carnet(); jump(y); } return;
  }
  err.textContent = mode !== 'mdp' && mode !== 'del' && nameKey(nom).length < 2 ? t('cpE_nom') : (mode === 'new' || mode === 'mdp') && mdp.trim().length < 8 ? t('cpE_court') : !mdp ? t('cpE_faux') : ''; if (err.textContent) return;
  const eye = cp.querySelector('[data-eye]'); if (eye?.checked) { eye.checked = false; reveal(false); }
  b.disabled = true; b.textContent = t('cpBusy');
  try {
    if (mode === 'new' || mode === 'in') {
      const { preuve, cle } = await forge(nom, mdp), r = mode === 'new' ? await call('creer', { code: G.api, nom, preuve, ...await wrap(cle) }) : await call('entrer', { nom, preuve });
      await idb('readwrite', s => s.put(cle, 'ck')); navigator.storage?.persist?.().catch(() => {}); const made = mode === 'new' && !r.repris;
      let old = 0; try { old = await join(r.nom, r.jeton); } catch { ac.off = true; later(5000); } /* le compte existe : la suite partira au retour du reseau */
      if (old) openCpt('old'); else cp.close(); toast(made ? t('cpDone') : fill('cpBack', { n: r.nom }));
    } else if (mode === 'mdp') {
      const [a, n] = [await forge(ac.me.nom, o.vieux || ''), await forge(ac.me.nom, mdp)]; await call('motdepasse', { code: G.api, ancienne: a.preuve, preuve: n.preuve, ...await wrap(n.cle) }); await idb('readwrite', s => s.put(n.cle, 'ck')); cp.close(); toast(t('cpPwDone'));
    } else { await call('supprimer', { preuve: (await forge(ac.me.nom, mdp)).preuve }); await leave(); return; }
  } catch (x) { err.textContent = t('cpE_' + x.message) || t('cpE_panne'); if (must() && /^(net|panne)$/.test(x.message) && !f.querySelector('[data-cpt=later]')) b.insertAdjacentHTML('afterend', `<button class="txt" type="button" data-cpt="later">${t('cpLater')}</button>`); }
  b.disabled = false; b.textContent = lbl;
});
/* sortie : le guide se referme, l'appareil ne garde ni carnet ni cle */
async function leave() { clearTimeout(ac.timer); ac.skip = true; ac.me = null; wipe(); ac.me = null; for (const k of ['ck', 'key']) await idb('readwrite', s => s.delete(k)); await idb('readonly', s => s.get('key')); location.replace(location.pathname + location.search); }
function showAll() { hidden().forEach(i => delete been[i].h); keepBeen(); cp.close(); redraw(); toast(t('cpPubOk')); }
async function cpt(m, b) {
  if (m === 'idea') { if (signed()) openCpt('idea', S.view === 'lieux' && !LIST.found ? S.q : ''); else { openCpt(ac.me ? 'in' : 'new'); toast(t('idAcc')); } return; }
  if (m === 'inv') { const s = t('invMsg') + '\n' + inviteLink(); try { if (navigator.share) await navigator.share({ text: s }); else { await navigator.clipboard.writeText(s); toast(t('invOk')); } } catch (e) { if (e.name !== 'AbortError') toast(t('nocopy')); } return; }
  if (m === 'later') { ac.skip = true; cp.close(); } else if (m === 'shut') cp.close(); else if (m === 'show') showAll();
  else if (m !== 'quit') openCpt(m);
  else if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = t('cpQuitSure'); }
  else { b.disabled = true; await sync(); if (Object.keys(ac.late).length) { b.disabled = false; toast(t('cpQuitNo')); return; } try { await call('sortir'); } catch {} await leave(); }
}

/* ---- ecran d'entree : ouvrir le guide avec son compte ---- */
function lockTab(m) { $('#lock').dataset.m = m; document.querySelectorAll('#lock-tabs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); $('#lock-form').hidden = m !== 'pw'; $('#in-form').hidden = m !== 'in'; }
if (API) {
  $('#lock-tabs').hidden = false; $('#in-nom').defaultValue = ac.me?.nom || ''; /* valeur de depart : renew() ne doit pas y voir une saisie */ lockTab('in');
  $('#lock-tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { lockTab(b.dataset.m); $(b.dataset.m === 'in' ? '#in-nom' : '#lien').focus(); } });
  const say = { faux: 'Prénom ou mot de passe incorrect. / Wrong name or password.', pause: 'Trop d’essais : réessayez dans 15 minutes. / Too many tries: wait 15 minutes.', cle: 'Votre compte est bon, mais le guide a changé de clé : ouvrez ou collez ici une fois votre lien d’invitation. / Your account is fine, but the guide has a new key: open or paste your invitation link here once.' };
  $('#in-form').addEventListener('submit', async e => {
    e.preventDefault(); const m = $('#in-msg'), b = $('#in-go'), nom = $('#in-nom').value.trim(); if (b.disabled) return; b.disabled = true; m.textContent = '…';
    try {
      await load(); const { preuve, cle } = await forge(nom, $('#in-pw').value), r = await call('entrer', { nom, preuve }), k = await unwrap(cle, r.paquet); await idb('readwrite', s => s.put(cle, 'ck'));
      try { await unlock(k); } catch { ac.wait = r; lockTab('pw'); throw new Error('cle'); }
      await idb('readwrite', s => s.put(k, 'key')); $('#in-pw').value = m.textContent = ''; ac.wait = r; start();
    } catch (x) { m.textContent = ''; (x.message === 'cle' ? $('#lock-msg') : m).textContent = say[x.message] || 'Pas de connexion. Réessayez. / No connection. Please try again.'; }
    b.disabled = false;
  });
}
/* appele une fois le guide ouvert */
async function startCpt() {
  if (!online()) return; loadAvis(true);
  if (ac.wait) { const r = ac.wait; ac.wait = null; try { if (await join(r.nom, r.jeton)) openCpt('old'); toast(fill('cpBack', { n: r.nom })); } catch { ac.off = true; later(5000); } }
  else if (signed()) sync(); else if (!ac.me) openCpt('new');
}


/* ---------- demarrage ---------- */
function start() {
  T = G.ui;
  Z = Object.fromEntries(G.zones.map(z => [z.id, z])); P = G.places; Z.by = Object.fromEntries(P.map(p => [p.id, p]));
  TH = Object.fromEntries((G.themes || []).map(x => [x.id, { ...x, set: new Set(x.ids) }])); const inTh = {}; Object.values(TH).forEach(x => x.ids.forEach(i => (inTh[i] ??= []).push(x.fr, x.en, x.kw)));
  P.forEach(p => { const z = Z[p.z]; p.s = norm([...(inTh[p.id] || []), p.n, p.nen, p.ja, p.fr, p.en, p.sfr, p.sen, z.name, z.ja, T.fr[p.c], T.en[p.c], T.fr[p.r], T.en[p.r], SHOP.includes(p.c) && T.fr.shop, ...[p.c, ...p.o].map(k => T.kw[k])].filter(Boolean).join(' ')); });
  /* ordre dans une categorie : avec photo et incontournables d'abord, puis un lieu de chaque quartier a tour de role */
  const turn = {}, zi = Object.fromEntries(G.zones.map((z, i) => [z.id, i]));
  P.forEach(p => { const n = p.o.includes('new'), r = has1(p) ? (p.o.includes('top') ? 0 : n ? 2 : 1) : n ? 4 : 3, k = [p.c, r, p.z].join(); turn[k] = (turn[k] ?? -1) + 1; p.k = r * 1e6 + turn[k] * 100 + zi[p.z]; });
  mine.forEach(r => { r.stops = r.stops.filter(i => Z.by[i]?.p); }); /* un lieu a pu quitter le guide */
  document.body.classList.remove('locked', 'opening'); $('#app').hidden = false;
  let b = null; try { b = JSON.parse(sessionStorage.getItem('g-back')); sessionStorage.removeItem('g-back'); } catch {} /* page rechargee par renew() : memes filtres, meme endroit */
  if (b) { S.cat = b.cat; S.theme = TH[b.theme] ? b.theme : ''; S.marks = new Set(b.marks); }
  route(); if (b) { S.more = b.more; if (S.view === 'lieux') lieux(); jump(b.y); }
  startCpt();
}
}
