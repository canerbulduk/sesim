'use strict';
{
/* ================= starting content =================
   label = short word, say = what the tablet says for her,
   q = what helper mode asks her, pic = name in icons.js   */
const it = (id, label, say, q, pic, more) => ({ id, label, say, q, pic, ...more });
const defaults = () => [
  { id: 'agri', label: 'Ağrım var', say: 'Ağrım var', q: 'Bir yerin mi ağrıyor?', pic: 'body:', color: '#b84a08', items: [
    it('bas', 'Başım', '', 'Başın mı ağrıyor?', 'body:bas'),
    it('gogus', 'Göğsüm', '', 'Göğsün mü ağrıyor?', 'body:gogus', { alert: 'Göğüs ağrısı yeni ya da şiddetliyse hemen 112’yi arayın.' }),
    it('karin', 'Karnım', '', 'Karnın mı ağrıyor?', 'body:karin'),
    it('sagkol', 'Sağ kolum', '', 'Sağ kolun mu ağrıyor?', 'body:sagkol'),
    it('solkol', 'Sol kolum', '', 'Sol kolun mu ağrıyor?', 'body:solkol'),
    it('sagbacak', 'Sağ bacağım', '', 'Sağ bacağın mı ağrıyor?', 'body:sagbacak'),
    it('solbacak', 'Sol bacağım', '', 'Sol bacağın mı ağrıyor?', 'body:solbacak'),
    it('boyun', 'Boynum', '', 'Boynun mu ağrıyor?', 'body:boyun'),
    it('sirt', 'Sırtım', '', 'Sırtın mı ağrıyor?', 'body:sirt'),
    it('bel', 'Belim', '', 'Belin mi ağrıyor?', 'body:bel'),
    it('dis', 'Dişim', '', 'Dişin mi ağrıyor?', 'dis'),
    it('ayak', 'Ayağım', '', 'Ayağın mı ağrıyor?', 'ayak'),
    it('goz', 'Gözüm', '', 'Gözün mü ağrıyor?', 'goz'),
    it('kulak', 'Kulağım', '', 'Kulağın mı ağrıyor?', 'kulak') ] },
  { id: 'ihtiyac', label: 'İhtiyacım var', say: 'Bir şeye ihtiyacım var', q: 'Bir şeye mi ihtiyacın var?', pic: 'su', color: '#1763b6', items: [
    it('su', 'Su', 'Su istiyorum', 'Su mu istiyorsun?', 'su'),
    it('tuvalet', 'Tuvalet', 'Tuvalete gitmem lazım', 'Tuvalete mi gitmen lazım?', 'tuvalet'),
    it('yemek', 'Yemek', 'Karnım aç, yemek istiyorum', 'Yemek mi istiyorsun?', 'yemek'),
    it('gel', 'Yanıma gel', 'Lütfen yanıma gelin', 'Yanına mı geleyim?', 'zil', { bell: true }),
    it('temizlik', 'Altım', 'Altımın değişmesi lazım', 'Altının değişmesi mi lazım?', 'kulot'),
    it('ilac', 'İlaç', 'İlacımı istiyorum', 'İlacını mı istiyorsun?', 'ilac'),
    it('cay', 'Çay', 'Çay istiyorum', 'Çay mı istiyorsun?', 'cay'),
    it('uyku', 'Uyku', 'Uyumak istiyorum', 'Uyumak mı istiyorsun?', 'uyku'),
    it('gozluk', 'Gözlük', 'Gözlüğümü istiyorum', 'Gözlüğünü mü istiyorsun?', 'gozluk') ] },
  { id: 'rahat', label: 'Rahat değilim', say: 'Rahat değilim', q: 'Seni rahatsız eden bir şey mi var?', pic: 'yatak', color: '#006f73', items: [
    it('sicak', 'Sıcak', 'Çok sıcakladım', 'Sıcakladın mı?', 'sicak'),
    it('soguk', 'Soğuk', 'Üşüyorum', 'Üşüyor musun?', 'soguk'),
    it('cevir', 'Beni çevirin', 'Beni çevirin, böyle rahat değilim', 'Seni çevirelim mi?', 'yatak'),
    it('otur', 'Oturmak', 'Oturmak istiyorum', 'Oturmak mı istiyorsun?', 'oturma'),
    it('nefes', 'Nefes', 'Nefes almakta zorlanıyorum', 'Nefes almakta zorlanıyor musun?', 'nefes', { alert: 'Nefes darlığı varsa hemen 112’yi arayın.' }),
    it('bulanti', 'Midem', 'Midem bulanıyor', 'Miden mi bulanıyor?', 'bulanti'),
    it('ort', 'Üstümü örtün', 'Üstümü örtün', 'Üstünü örtelim mi?', 'yorgan'),
    it('yastik', 'Yastık', 'Yastığımı düzeltin', 'Yastığını mı düzeltelim?', 'yastik'),
    it('gurultu', 'Gürültü', 'Ses çok fazla', 'Ses mi çok fazla?', 'gurultu'),
    it('isik', 'Işık', 'Işık beni rahatsız ediyor', 'Işık mı rahatsız ediyor?', 'isik') ] },
  { id: 'duygu', label: 'Duygularım', say: 'Nasıl hissettiğimi anlatmak istiyorum', q: 'Nasıl hissettiğini mi anlatmak istiyorsun?', pic: 'mutlu', color: '#7b3fa0', items: [
    it('mutlu', 'Mutluyum', 'Mutluyum', 'Mutlu musun?', 'mutlu'),
    it('uzgun', 'Üzgünüm', 'Üzgünüm', 'Üzgün müsün?', 'uzgun'),
    it('kizgin', 'Kızgınım', 'Kızgınım', 'Kızgın mısın?', 'kizgin'),
    it('korku', 'Korkuyorum', 'Korkuyorum', 'Korkuyor musun?', 'korku'),
    it('yalniz', 'Yalnız kalayım', 'Biraz yalnız kalmak istiyorum', 'Yalnız kalmak mı istiyorsun?', 'yalniz'),
    it('anlamadi', 'Anlamadınız', 'Beni anlamadınız', 'Seni yanlış mı anladık?', 'anlamadi'),
    it('yorgun', 'Yorgunum', 'Yorgunum', 'Yorgun musun?', 'yorgun'),
    it('sikildim', 'Sıkıldım', 'Canım sıkılıyor', 'Canın mı sıkılıyor?', 'sikildim'),
    it('saril', 'Sarılın', 'Bana sarılın', 'Sarılalım mı?', 'saril'),
    it('sag', 'Teşekkürler', 'Teşekkür ederim', 'Teşekkür mü ediyorsun?', 'sag'),
    it('sev', 'Seviyorum', 'Seni seviyorum', 'Sevdiğini mi söylüyorsun?', 'kalp') ] },
  { id: 'aile', label: 'Ailem', say: 'Ailem hakkında bir şey söylemek istiyorum', q: 'Ailenle mi ilgili?', pic: 'aile', color: '#ab2864', items: [
    it('ogul', 'Oğlum', 'Oğlumu görmek istiyorum', 'Oğlunu mu görmek istiyorsun?', 'adam'),
    it('torun', 'Torunum', 'Torunumu görmek istiyorum', 'Torununu mu görmek istiyorsun?', 'kisi'),
    it('bakici', 'Bakıcım', 'Bakıcımı istiyorum', 'Bakıcını mı istiyorsun?', 'kadin'),
    it('ara', 'Telefon', 'Ailemi telefonla arayın', 'Aileni arayalım mı?', 'telefon'),
    it('foto', 'Fotoğraflar', 'Aile fotoğraflarına bakmak istiyorum', 'Fotoğraflara mı bakmak istiyorsun?', 'foto'),
    it('ozledim', 'Özledim', 'Ailemi özledim', 'Aileni mi özledin?', 'kalp') ] },
  { id: 'yapmak', label: 'Yapmak istiyorum', say: 'Bir şey yapmak istiyorum', q: 'Bir şey mi yapmak istiyorsun?', pic: 'tv', color: '#775700', items: [
    it('tv', 'Televizyon', 'Televizyon izlemek istiyorum', 'Televizyon mu izlemek istiyorsun?', 'tv'),
    it('muzik', 'Müzik', 'Müzik dinlemek istiyorum', 'Müzik mi dinlemek istiyorsun?', 'muzik'),
    it('dua', 'Dua', 'Dua etmek istiyorum', 'Dua mı etmek istiyorsun?', 'tesbih'),
    it('disari', 'Dışarı', 'Dışarı çıkmak istiyorum', 'Dışarı mı çıkmak istiyorsun?', 'disari'),
    it('sohbet', 'Sohbet', 'Benimle konuşun', 'Seninle konuşalım mı?', 'sohbet'),
    it('banyo', 'Yıkanmak', 'Yıkanmak istiyorum', 'Yıkanmak mı istiyorsun?', 'banyo'),
    it('kitap', 'Okuyun', 'Bana bir şey okuyun', 'Sana bir şey okuyalım mı?', 'kitap'),
    it('pencere', 'Pencere', 'Pencereyi açın', 'Pencereyi açalım mı?', 'pencere') ] }
];
const LEVELS = [
  { id: 'az', label: 'Az', word: 'biraz ', q: 'Az mı ağrıyor?', pic: 'az', color: '#8a6100' },
  { id: 'orta', label: 'Orta', word: '', q: 'Orta mı ağrıyor?', pic: 'orta', color: '#b84a08' },
  { id: 'cok', label: 'Çok', word: 'çok ', q: 'Çok mu ağrıyor?', pic: 'cok', color: '#8f1414' } ];
const COLORS = ['#b84a08', '#1763b6', '#006f73', '#7b3fa0', '#ab2864', '#775700', '#4a4650'];

/* ================= storage (stays on this iPad) ================= */
const media = new Map();           // "<id>:img" / "<id>:aud" -> data URL
const fresh = () => ({ v: 1, cats: defaults(), log: [], set: { count: 6, delay: 800, hold: 800, rate: .85, voice: '', right: false, ask: true } });
let state = fresh(), db = null, storeOk = false;
const open = () => new Promise((ok, no) => {
  const r = indexedDB.open('sesim', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('kv');
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
});
function tx(fn) {
  if (!db) return Promise.resolve(false);
  return new Promise(ok => {
    try {
      const t = db.transaction('kv', 'readwrite'); fn(t.objectStore('kv'));
      t.oncomplete = () => ok(true); t.onerror = t.onabort = () => ok(false);
    } catch { ok(false); }
  });
}
const save = async () => { storeOk = await tx(s => s.put(JSON.parse(JSON.stringify(state)), 'state')); return storeOk; };
const setMedia = (k, v) => { v ? media.set(k, v) : media.delete(k); return tx(s => v ? s.put(v, k) : s.delete(k)); };
async function load() {
  try {
    db = await open();
    await new Promise((ok, no) => {
      const c = db.transaction('kv').objectStore('kv').openCursor();
      c.onerror = () => no(c.error);
      c.onsuccess = () => {
        const r = c.result; if (!r) return ok();
        if (r.key === 'state') state = clean(r.value); else media.set(r.key, r.value);
        r.continue();
      };
    });
    storeOk = true; navigator.storage?.persist?.().catch(() => {});
  } catch (e) { console.warn('storage', e); }
}
/* accept only the shape we know, for saved data and backup files */
function clean(s) {
  if (!s || !Array.isArray(s.cats) || !s.cats.length) throw new Error('shape');
  const str = (v, n = 200) => typeof v === 'string' ? v.slice(0, n) : '';
  const node = o => ({ id: str(o.id, 60) || uid(), label: str(o.label, 60), say: str(o.say), q: str(o.q), pic: str(o.pic, 30),
    hidden: !!o.hidden, custom: !!o.custom, bell: !!o.bell, alert: str(o.alert) });
  const f = fresh(), t = s.set || {};
  return { v: 1,
    cats: s.cats.map(c => ({ ...node(c), color: COLORS.includes(c.color) ? c.color : COLORS[6], items: (c.items || []).map(node) })),
    log: (Array.isArray(s.log) ? s.log : []).filter(l => Number.isFinite(l.t)).map(l => ({ t: l.t, text: str(l.text) })),
    set: { count: [2, 4, 6].includes(t.count) ? t.count : f.set.count, delay: +t.delay || f.set.delay, hold: [0, 500, 800, 1200].includes(t.hold) ? t.hold : f.set.hold, rate: +t.rate || f.set.rate, voice: str(t.voice), right: !!t.right, ask: t.ask !== false } };
}
const uid = () => 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* ================= small helpers ================= */
const $ = id => document.getElementById(id);
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'on') e.addEventListener('click', v);
    else if (k === 'tap') { e.type = 'button'; e._tap = v; e.dataset.tap = ''; }
    else if (k === 'say') e._say = v;
    else if (k === 'c') e.style.setProperty('--c', v);
    else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat().filter(x => x != null && x !== false)); return e;
}
const glyph = p => { const d = document.createElement('div');
  d.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`; return d.firstChild; };
const G = { yes: '<path d="M4 13l5 5L20 6"/>', no: '<path d="M5 5l14 14M19 5L5 19"/>',
  other: '<path d="M8 8.5a4 4 0 1 1 5.6 3.7c-1.1.5-1.6 1.2-1.6 2.6M12 20v.1"/>', home: '<path d="M3 11.5L12 4l9 7.5M6 10v10h12V10"/>', again: '<path d="M20 12a8 8 0 1 1-2.5-5.8M20 3v5h-5"/>' };

/* Body picture is a mirror: her right side is on the right of the screen. */
const PARTS = {
  solkol: '<path d="M69 92 Q48 100 42 140 L34 200" stroke-width="25"/>', sagkol: '<path d="M131 92 Q152 100 158 140 L166 200" stroke-width="25"/>',
  solbacak: '<path d="M85 212 L82 290 L80 362" stroke-width="33"/>', sagbacak: '<path d="M115 212 L118 290 L120 362" stroke-width="33"/>',
  boyun: '<path d="M100 66 V84" stroke-width="25" stroke-linecap="butt"/>',
  gogus: '<path d="M68 84 Q100 74 132 84 L132 142 H68Z" class="f"/>', karin: '<path d="M68 146 H132 L134 212 Q100 224 66 212Z" class="f"/>',
  bas: '<circle cx="100" cy="40" r="30" class="f"/>' };
const WEAR = { gogus: '#5f9ea0', karin: '#5f9ea0', solbacak: '#4b5d7a', sagbacak: '#4b5d7a' };
const HIT = { sirt: 'gogus', bel: 'karin' };
function bodySvg(mark, live) {
  const on = HIT[mark] || mark, back = mark in HIT, d = document.createElement('div');
  const parts = Object.entries(PARTS).map(([k, p]) => {
    const col = k === on ? '#d42a1a' : WEAR[k] || '#e9b48f', f = p.includes('class="f"');
    return `<g ${live ? `data-r="${k}"` : ''} fill="${f ? col : 'none'}" stroke="${col}" ${f ? 'stroke-width="6"' : ''}>${p}</g>`;
  }).join('');
  const face = back ? '<path d="M70 44a30 30 0 0 1 60 0q-2 22-30 24-28-2-30-24z" fill="#d8d4d0"/><path d="M100 90V206" stroke="#17161a" stroke-width="3" opacity=".35" stroke-dasharray="4 7"/>'
    : '<path d="M69 38a31 31 0 0 1 62 0q-10-18-31-18T69 38z" fill="#d8d4d0"/><g fill="#17161a"><circle cx="89" cy="42" r="3.5"/><circle cx="111" cy="42" r="3.5"/></g><path d="M90 58q10-8 20 0" fill="none" stroke="#17161a" stroke-width="3"/>';
  d.innerHTML = `<svg viewBox="8 4 184 380" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Vücut resmi">${parts}<g pointer-events="none">${face}</g></svg>`;
  return d.firstChild;
}
function pic(x, img) {
  const box = el('div', { className: 'pic' }), photo = img !== undefined ? img : media.get(x.id + ':img');
  if (photo) box.append(el('img', { src: photo, alt: '', className: 'photo', draggable: false }));
  else if (x.pic?.startsWith('body:')) box.append(bodySvg(x.pic.slice(5)));
  else if (Object.hasOwn(ICONS, x.pic)) box.append(el('img', { src: 'data:image/svg+xml,' + encodeURIComponent(ICONS[x.pic]), alt: '', draggable: false }));
  return box;
}
/* Turkish question ending: su -> su mu? */
function ask(x) {
  if (x.q) return x.q;
  const v = x.label.toLocaleLowerCase('tr').match(/[aıoueiöü]/g)?.pop() || 'i';
  return `${x.label} ${{ a: 'mı', ı: 'mı', o: 'mu', u: 'mu', e: 'mi', i: 'mi', ö: 'mü', ü: 'mü' }[v]}?`;
}

/* ================= voice =================
   1. a family recording, 2. the built-in Turkish clip (voice.js),
   3. the tablet's own voice, for sentences the family wrote.
   One <audio> element does all the playing: once a touch has started it,
   iPads let it go on playing by itself. */
const synth = window.speechSynthesis, player = new Audio(), clips = new Map();
let turn = 0, spoken = null;
const trVoices = () => (synth?.getVoices() || []).filter(v => /^tr/i.test(v.lang));
function clip(text) {
  if (state.set.voice || !Object.hasOwn(window.CLIPS || {}, text)) return null;
  if (!clips.has(text)) clips.set(text, URL.createObjectURL(new Blob([Uint8Array.from(atob(CLIPS[text]), c => c.charCodeAt(0))], { type: 'audio/mpeg' })));
  return clips.get(text);
}
function hush() { turn++; player.pause(); if (synth && (synth.speaking || synth.pending)) synth.cancel(); }
let blocked = null;   // a sound the browser refused because no touch had finished yet
/* list: [{ url, text }], played one after another */
function playAll(list) {
  hush(); blocked = null; const mine = turn, all = [...list];
  const next = () => {
    if (mine !== turn || !list.length) return;
    const { url, text } = list.shift();
    if (!url) return utter(text, next);
    let failed = false; const fail = e => { if (failed || mine !== turn) return; failed = true; if (e?.name === 'NotAllowedError') { blocked = all; return; } console.warn('sound', e); utter(text, next); };
    player.onended = next; player.onerror = fail; player.src = url;
    player.playbackRate = player.defaultPlaybackRate = state.set.rate / .85;
    player.play().catch(fail);
  };
  next();
}
function utter(text, next) {
  if (!text || !synth) return next();
  const u = spoken = new SpeechSynthesisUtterance(text), v = trVoices(); let over = false;   // "spoken" keeps it alive until it ends
  const end = () => { if (!over) { over = true; clearTimeout(t); next(); } }, t = setTimeout(end, 9000);
  u.lang = 'tr-TR'; u.rate = state.set.rate; u.voice = v.find(o => o.voiceURI === state.set.voice) || v[0] || null;
  u.onend = u.onerror = end; synth.speak(u);
}
function speak(text, id, after, ring) {
  playAll([ring && { url: clip('#zil') || null, text: '' }, { url: (id && media.get(id + ':aud')) || clip(text), text }, after && { url: clip(after), text: after }].filter(Boolean));
}
/* a short touch: only the word on the button */
function sayLabel(x) {
  const own = x.items || (!Object.hasOwn(window.CLIPS || {}, x.label) && media.has(x.id + ':aud'));
  speak(x.label, own ? x.id : null);
}
/* play even when the iPad is on silent, where the browser allows it */
const session = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch {} };
session('playback');

/* ================= her screen ================= */
const start = () => ({ stage: 'list', cat: null, item: null, level: null, page: 0, idx: 0 });
let ui = start(), helper = false;
const shown = a => a.filter(x => !x.hidden);
const options = () => ui.stage === 'level' ? LEVELS : ui.cat ? shown(ui.cat.items) : shown(state.cats).filter(c => shown(c.items).length);
const colorOf = x => x.color || ui.cat?.color || COLORS[6];
const sentence = () => ui.cat.id === 'agri' ? `${ui.item.label} ${ui.level.word}ağrıyor` : ui.item.say || ui.item.label;

function home() { ui = start(); render(); if (helper) askNow(); else hush(); }
function askNow() { const x = options()[ui.idx]; if (x) speak(ask(x)); }
function choose(x) {
  if (ui.stage === 'level') { ui.level = x; return finish(); }
  ui.idx = ui.page = 0;
  if (!ui.cat) { ui.cat = x; if (helper) { render(); return askNow(); } sayLabel(x); return render(); }
  ui.item = x;
  if (ui.cat.id === 'agri') {
    ui.stage = 'level';
    if (helper) { render(); return askNow(); }
    speak('Ne kadar ağrıyor?'); return render();
  }
  finish();
}
function finish() {
  if (helper) return done();
  ui.stage = 'confirm'; render();
  speak(sentence(), ui.item.id, state.set.ask ? 'Doğru mu?' : '');
}
function done() {
  ui.stage = 'done'; render();
  speak(sentence(), ui.item.id, '', ui.item.bell);
  state.log.unshift({ t: Date.now(), text: sentence() }); state.log.length = Math.min(state.log.length, 1000); save();
}
function none() { ui.stage = 'none'; render(); speak('Söylemek istediğim şey burada yok'); }
const asking = () => helper && (ui.stage === 'list' || ui.stage === 'level');
function yes() { if (asking()) return choose(options()[ui.idx]); if (ui.stage === 'confirm') return done(); flash('yes', 'Evet'); }
function no() {
  if (asking()) { if (++ui.idx >= options().length) return none(); render(); return askNow(); }
  if (ui.stage === 'confirm') { hush(); Object.assign(ui, { stage: 'list', item: null, level: null, page: 0 }); return render(); }
  flash('no', 'Hayır');
}
function other() {
  if (asking()) return askNow();
  if (ui.stage === 'list' && ui.page + 1 < pages()) { ui.page++; hush(); return render(); }
  none();
}
const isBody = () => ui.cat?.id === 'agri' && ui.stage === 'list';
const per = () => isBody() ? 4 : ui.stage === 'level' ? 3 : state.set.count;
const listed = () => isBody() ? options().filter(x => !(x.id in PARTS)) : options();
const pages = () => Math.max(1, Math.ceil(listed().length / per()));
let flashT;
function flash(k, word) {
  speak(word); const f = $('flash'); f.className = k; f.replaceChildren(glyph(G[k]), word); f.hidden = false;
  clearTimeout(flashT); flashT = setTimeout(() => f.hidden = true, 1700);
}
const tile = x => el('button', { className: 'tile', c: colorOf(x), tap: () => choose(x), say: () => sayLabel(x) }, pic(x), el('b', {}, x.label));

function render() {
  const s = state.set, tall = innerHeight > innerWidth, main = $('main');
  $('board').classList.toggle('right', s.right);
  let title = 'Ne söylemek istersin?', body = [], cls = 'grid';
  if (ui.stage === 'level') title = `${ui.item.label}: ne kadar ağrıyor?`; else if (ui.cat) title = ui.cat.label;

  if (asking()) {
    const o = options(), x = o[ui.idx]; cls = '';
    title = `Tek tek soruluyor: ${ui.idx + 1} / ${o.length}`;
    body = [el('div', { className: 'one', c: colorOf(x) }, pic(x), el('p', {}, ask(x)))];
  } else if (ui.stage === 'confirm' || ui.stage === 'done') {
    const ok = ui.stage === 'done'; cls = ''; title = ok ? 'Söylediği şey' : 'Doğru mu?';
    body = [el('div', { className: 'one' + (ok ? ' ok' : ''), c: ui.cat.color }, pic(ui.item), el('p', {}, sentence(),
      ui.item.alert && el('small', { className: 'warn' }, ui.item.alert), !ok && el('small', {}, 'Doğru mu?')))];
  } else if (ui.stage === 'none') {
    cls = ''; title = 'Bulamadı';
    body = [el('div', { className: 'one', c: COLORS[6] }, pic({ id: '', pic: 'anlamadi' }), el('div', {}, el('p', {}, 'Burada yok'),
      el('div', { className: 'go' },
        el('button', { tap: () => { helper = true; home(); } }, 'Tek tek sor'),
        el('button', { tap: () => { helper = false; home(); } }, 'Resimlere dön'))))];
  } else {
    const n = per(), list = listed().slice(ui.page * n, ui.page * n + n);
    if (isBody()) {
      cls = 'body'; const fig = el('div', { className: 'fig', c: ui.cat.color }), svg = bodySvg('', true);
      svg.querySelectorAll('[data-r]').forEach(g => {
        const x = options().find(o => o.id === g.dataset.r);
        if (x) { g._tap = () => choose(x); g._say = () => sayLabel(x); g.dataset.tap = ''; g.setAttribute('role', 'button'); g.setAttribute('aria-label', x.label); } else g.setAttribute('opacity', '.35');
      });
      fig.append(svg, el('span', { className: 'l' }, 'Sol'), el('span', { className: 'r' }, 'Sağ'));
      body = [fig, el('div', { className: 'side' }, list.map(tile))];
    } else {
      const k = n === 2 ? (tall ? 1 : 2) : n === 3 ? (tall ? 1 : 3) : n === 4 ? 2 : tall ? 2 : 3;
      main.style.setProperty('--k', k); main.style.setProperty('--r', n / k); body = list.map(tile);
    }
  }
  main.className = cls; main.replaceChildren(...body);

  const hold = el('button', { className: 'hold', type: 'button', title: 'Açmak için basılı tutun' }, 'Aile (basılı tut)');
  holdToOpen(hold);
  $('top').replaceChildren(hold,
    el('button', { 'aria-pressed': String(helper), tap: () => { helper = !helper; home(); } }, 'Tek tek sor'),
    el('button', { 'aria-pressed': String(s.count === 2), tap: () => { s.count = s.count === 2 ? (s.prev || 6) : (s.prev = s.count, 2); ui.page = 0; save(); render(); } }, 'Kolay mod'),
    el('h1', {}, title));

  const atHome = ui.stage === 'list' && !ui.cat && !ui.page && !(helper && ui.idx);
  const b = (k, g, t, f, off) => el('button', { className: k + (off ? ' off' : ''), tap: f }, glyph(G[g]), t);
  $('rail').replaceChildren(b('yes', 'yes', 'Evet', yes), b('no', 'no', 'Hayır', no),
    asking() ? b('', 'again', 'Tekrar sor', other) : b('', 'other', 'Başka bir şey', other, ui.stage === 'none'),
    b('', 'home', 'Başa dön', home, atHome));
}

/* Pictures: a short touch reads the word, holding opens it.
   Other buttons act on a short touch.
   Forgiving: a sliding finger still counts, repeats are ignored,
   and a resting palm elsewhere does not block the touch. */
const held = new Map(); let quietUntil = 0, lifted = null;
const target = n => n?.closest?.('[data-tap]');
function fire(t) { quietUntil = performance.now() + state.set.delay; t._tap(); }
function short(t) { if (!t?._tap || performance.now() < quietUntil) return; t._say && state.set.hold ? t._say() : fire(t); }
function release(id) { const h = held.get(id); if (h) { held.delete(id); clearTimeout(h.timer); h.t.classList.remove('down', 'holding'); } return h; }
/* Safari lets sound start only when a touch ends: retry what it refused */
const retry = () => { if (blocked) playAll(blocked); };
$('board').addEventListener('pointerdown', e => {
  const t = target(e.target); if (!t || (e.pointerType === 'mouse' && e.button)) return;
  release(e.pointerId);
  const h = { t, x: e.clientX, y: e.clientY }, wait = t._say && state.set.hold; held.set(e.pointerId, h); t.classList.add('down');
  if (wait) {
    t.style.setProperty('--hold', wait + 'ms'); t.classList.add('holding');
    h.timer = setTimeout(() => { release(e.pointerId); if (t.isConnected) fire(t); }, wait);
    e.target.addEventListener('touchend', retry, { once: true });   // the screen has changed by then, so listen on the picture itself
  }
});
const astray = (h, e) => Math.hypot(e.clientX - h.x, e.clientY - h.y) >= 70 && target(document.elementFromPoint(e.clientX, e.clientY)) !== h.t;
addEventListener('pointermove', e => { const h = held.get(e.pointerId); if (h && astray(h, e)) release(e.pointerId); });
addEventListener('pointerup', e => {
  const h = release(e.pointerId); if (!h || !h.t.isConnected || astray(h, e)) return;
  if (e.pointerType === 'touch' && 'ontouchend' in window) lifted = h.t; else short(h.t);
});
addEventListener('touchend', () => { const t = lifted; lifted = null; if (t?.isConnected) short(t); });
addEventListener('pointercancel', e => release(e.pointerId));
$('board').addEventListener('click', e => { const t = target(e.target); if (e.detail === 0 && t) fire(t); });   // keyboard, VoiceOver, Switch Control
$('board').addEventListener('contextmenu', e => e.preventDefault());
function holdToOpen(b) {
  let t; const stop = () => { clearTimeout(t); b.classList.remove('going'); };
  b.addEventListener('pointerdown', () => { b.classList.add('going'); t = setTimeout(() => { stop(); openFamily(); }, 1500); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(n => b.addEventListener(n, stop));
  b.addEventListener('click', e => { if (e.detail === 0) openFamily(); });
}

/* ================= family area ================= */
let tab = 'secenek', catId = null, recorder = null, message = '';
function openFamily() { hush(); $('flash').hidden = true; $('family').hidden = false; $('board').inert = true; message = ''; family(); }
function closeFamily() { stopRec(); hush(); $('family').hidden = true; $('board').inert = false; helper = false; home(); }
function stopRec() { if (recorder?.state === 'recording') recorder.stop(); }
const btn = (t, on, cls = '', more = {}) => el('button', { type: 'button', className: 'btn ' + cls, on, ...more }, t);
/* deleting needs a second press */
const sure = (t, f) => { let a = false; const b = btn(t, () => { if (a) return f(); a = true; b.textContent = 'Emin misin? Tekrar bas'; setTimeout(() => { a = false; b.textContent = t; }, 4000); }, 'bad'); return b; };
async function keep() { const ok = await save(); if (!ok) message = 'Kaydedilemedi. Sayfa kapanınca değişiklikler kaybolur; “Yedek” bölümünden dosya alın.'; return ok; }
function page(...kids) { $('family').replaceChildren(el('div', { className: 'wrap' }, ...kids)); }
function family() {
  const tabs = { secenek: 'Resimler', ayar: 'Ayarlar', kayit: 'Söyledikleri', yedek: 'Yedek', nasil: 'Nasıl kullanılır' };
  page(el('div', { className: 'bar' }, el('h1', {}, 'Aile bölümü'), btn('Bitti', closeFamily, 'main')),
    el('div', { className: 'bar tabs' }, Object.entries(tabs).map(([k, t]) => btn(t, () => { tab = k; catId = null; message = ''; family(); }, tab === k ? 'on' : ''))),
    !storeOk && el('p', { className: 'note' }, 'Bu tarayıcı kayıt tutmuyor. Yaptığınız değişiklikler sayfa kapanınca silinir.'),
    message && el('p', { className: 'note', role: 'status' }, message), ...{ secenek: tabItems, ayar: tabSettings, kayit: tabLog, yedek: tabBackup, nasil: tabHow }[tab]());
}
function tabItems() {
  const cat = state.cats.find(c => c.id === catId), list = cat ? cat.items : state.cats;
  const move = (i, d) => { [list[i], list[i + d]] = [list[i + d], list[i]]; keep().then(family); };
  return [
    el('h2', {}, cat ? cat.label : 'Ana ekran'),
    el('p', {}, cat ? 'İlk sıradakiler ilk sayfada çıkar. En çok istediklerini üste alın.' : 'Bir başlığın içindekileri görmek için “Aç”a basın.'),
    el('div', { className: 'bar' }, cat && btn('‹ Ana ekran', () => { catId = null; family(); }), btn(cat ? 'Yeni resim ekle' : 'Yeni başlık ekle', () => editor(null, cat), 'main')),
    list.map((x, i) => el('div', { className: 'row' + (x.hidden ? ' hid' : ''), c: x.color || cat?.color }, pic(x),
      el('div', { className: 'txt' }, el('b', {}, x.label), el('span', {}, (x.hidden ? 'Gizli. ' : '') + (cat ? (cat.id === 'agri' ? `${x.label} ağrıyor` : x.say) : `${x.items.length} resim`) + (media.has(x.id + ':aud') ? ' (ses kaydı var)' : ''))),
      el('div', { className: 'bar' }, !cat && btn('Aç', () => { catId = x.id; family(); }), btn('Düzenle', () => editor(x, cat)),
        btn(x.hidden ? 'Göster' : 'Gizle', () => { x.hidden = !x.hidden; keep().then(family); }),
        btn('↑', () => move(i, -1), '', { disabled: !i, 'aria-label': x.label + ' yukarı' }), btn('↓', () => move(i, 1), '', { disabled: i === list.length - 1, 'aria-label': x.label + ' aşağı' })))) ];
}
function field(t, input, help) { return el('label', { className: 'field' }, el('b', {}, t), input, help && el('small', {}, help)); }
function editor(x, cat) {
  const isNew = !x, d = x ? { ...x } : { id: uid(), label: '', say: '', q: '', pic: cat ? 'cicek' : 'hediye', custom: true, color: cat ? undefined : COLORS[6], items: cat ? undefined : [] };
  let img = media.get(d.id + ':img') || null, aud = media.get(d.id + ':aud') || null, live = true;
  const pain = cat?.id === 'agri', color = () => d.color || cat?.color;
  const inp = (id, v, ph) => el('input', { type: 'text', id, value: v || '', placeholder: ph, maxLength: id === 'f-label' ? 40 : 160, autocomplete: 'off' });
  const label = inp('f-label', d.label, pain ? 'Dizim' : 'Karpuz'), say = inp('f-say', d.say, 'Karpuz istiyorum'), q = inp('f-q', d.q, 'Karpuz mu istiyorsun?');
  const box = el('div'), status = el('p', { role: 'status' }), voice = el('div', { className: 'bar' }), icons = el('div', { className: 'icons' }), cols = el('div', { className: 'bar cols' });
  const file = el('input', { type: 'file', accept: 'image/*', id: 'f-photo' });
  file.addEventListener('change', async () => {
    if (!file.files[0]) return;
    try { img = await shrink(file.files[0]); status.textContent = ''; draw(); } catch { status.textContent = 'Bu fotoğraf açılamadı. Başka bir fotoğraf deneyin.'; }
    file.value = '';
  });
  const leave = () => { live = false; stopRec(); hush(); family(); scroll0(); };
  async function record() {
    if (recorder?.state === 'recording') return recorder.stop();
    hush(); session('play-and-record');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!live) return stream.getTracks().forEach(t => t.stop());
      const parts = [], r = recorder = new MediaRecorder(stream);
      const limit = setTimeout(() => r.state === 'recording' && r.stop(), 15000);
      r.ondataavailable = e => parts.push(e.data);
      r.onstop = () => { clearTimeout(limit); session('playback'); stream.getTracks().forEach(t => t.stop());
        const f = new FileReader(); f.onload = () => { if (!live) return; aud = f.result; status.textContent = 'Ses alındı. Dinleyip Kaydet’e basın.'; draw(); };
        f.readAsDataURL(new Blob(parts, { type: (r.mimeType || 'audio/mp4') })); };
      r.start(); status.textContent = 'Kayıt sürüyor. Cümleyi söyleyin, sonra durdurun.'; draw();
    } catch { session('playback'); status.textContent = 'Mikrofon kullanılamıyor. Tarayıcıda mikrofona izin verin ya da kayıtsız devam edin; cümleyi iPad okur.'; }
  }
  function draw() {
    const p = pic(d, img); p.classList.add('big'); p.style.setProperty('--c', color()); box.replaceChildren(p);
    const rec = recorder?.state === 'recording';
    voice.replaceChildren(btn(rec ? 'Kaydı durdur' : aud ? 'Yeniden kaydet' : 'Ses kaydet', record, rec ? 'on' : ''),
      ...(aud && !rec ? [btn('Dinle', () => { playAll([{ url: aud, text: '' }]); }), btn('Kaydı sil', () => { aud = null; draw(); }, 'bad')] : []));
    const names = Object.keys(ICONS); if (d.pic.startsWith('body:')) names.unshift(d.pic);
    icons.replaceChildren(...names.map(n => { const b = el('button', { type: 'button', 'aria-label': n, 'aria-pressed': String(!img && d.pic === n), on: () => { d.pic = n; img = null; draw(); } });
      b.append(pic({ pic: n }, null).firstChild); if (n.startsWith('body:')) b.firstChild.style.height = '100%'; return b; }));
    if (!cat) cols.replaceChildren(...COLORS.map((c, i) => el('button', { type: 'button', style: 'background:' + c, 'aria-label': 'Renk ' + (i + 1), 'aria-pressed': String(d.color === c), on: () => { d.color = c; draw(); } })));
  }
  async function store() {
    stopRec();
    if (!label.value.trim()) { status.textContent = 'Önce kısa bir ad yazın.'; label.focus(); return; }
    d.label = label.value.trim(); d.say = pain ? '' : say.value.trim() || d.label; d.q = q.value.trim();
    if (x) Object.assign(x, d); else (cat ? cat.items : state.cats).push(d);
    const a = await setMedia(d.id + ':img', img), b = await setMedia(d.id + ':aud', aud), c = await keep();
    if (a && b && c) message = isNew && !cat ? 'Başlık eklendi. İçine resim ekleyince ana ekranda görünür.' : 'Kaydedildi.';
    else message = 'Kaydedilemedi. iPad’de yer kalmamış olabilir.';
    if (isNew && !cat) catId = d.id; leave();
  }
  async function remove() {
    const list = cat ? cat.items : state.cats; list.splice(list.indexOf(x), 1);
    for (const o of [x, ...(x.items || [])]) { await setMedia(o.id + ':img'); await setMedia(o.id + ':aud'); }
    message = 'Silindi.'; await keep(); leave();
  }
  const foot = () => el('div', { className: 'bar' }, btn('Kaydet', store, 'main'), btn('Vazgeç', leave));
  page(el('div', { className: 'bar' }, el('h1', {}, isNew ? (cat ? 'Yeni resim' : 'Yeni başlık') : 'Düzenle'), foot()), status,
    field('Kısa ad', label, 'Resmin altında yazar.'),
    cat && !pain && field('iPad’in söyleyeceği cümle', say, 'Onun ağzından yazın.'),
    field('Tek tek sorarken', q, 'Evet ya da hayır denebilen bir soru yazın. Boş kalırsa addan oluşturulur.'),
    !cat && el('div', { className: 'field' }, el('b', {}, 'Renk'), cols),
    el('div', { className: 'field' }, el('b', {}, 'Resim'), box,
      el('div', { className: 'bar', style: 'margin-top:12px' }, el('label', { className: 'btn main' }, file, el('span', {}, 'Fotoğraf çek ya da seç'))),
      el('p', {}, 'En iyisi onun kendi bardağının, yatağının, yakınlarının fotoğrafıdır. İsterseniz çizimlerden seçin:'), icons),
    !pain && el('div', { className: 'field' }, el('b', {}, 'Ses kaydı (isteğe bağlı)'), voice, el('small', {}, (cat ? 'Cümleyi okuyun.' : 'Başlığın adını okuyun.') + ' Uygulamanın sesi yerine çalar. En fazla 15 saniye.')),
    el('div', { className: 'bar' }, btn('Kaydet', store, 'main'), btn('Vazgeç', leave), x?.custom && sure('Sil', remove)));
  draw(); scroll0();
}
const scroll0 = () => $('family').scrollTop = 0;
async function shrink(f) {
  const url = URL.createObjectURL(f);
  try {
    const i = new Image(); i.src = url; await i.decode();
    const k = Math.min(1, 900 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas');
    c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k);
    c.getContext('2d').drawImage(i, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .82);
  } finally { URL.revokeObjectURL(url); }
}
function tabSettings() {
  const s = state.set, vs = trVoices();
  const pick = (t, key, opts, help) => el('div', { className: 'field' }, el('b', {}, t), el('div', { className: 'bar' }, opts.map(([v, n]) => btn(n, () => { s[key] = v; keep().then(family); }, s[key] === v ? 'on' : '', { 'aria-pressed': String(s[key] === v) }))), help && el('small', {}, help));
  const sel = el('select', { id: 's-voice' }, el('option', { value: '' }, 'Uygulamanın sesi (önerilen)'), vs.map(v => el('option', { value: v.voiceURI, selected: v.voiceURI === s.voice }, 'iPad: ' + v.name)));
  sel.addEventListener('change', () => { s.voice = sel.value; keep(); speak('Su istiyorum'); });
  return [
    pick('Ekrandaki resim sayısı', 'count', [[2, '2'], [4, '4'], [6, '6']], 'Zorlanıyorsa azaltın. “Kolay mod” düğmesi hemen 2’ye indirir.'),
    pick('Sol taraf boş kalsın', 'right', [[false, 'Hayır'], [true, 'Evet']], 'Soldaki resimleri fark etmiyorsa her şeyi sağa toplar.'),
    pick('Üst üste dokunma koruması', 'delay', [[400, 'Kısa'], [800, 'Orta'], [1500, 'Uzun']], 'Eli titriyorsa ya da art arda dokunuyorsa uzatın.'),
    pick('Resmi açmak için', 'hold', [[500, 'Kısa basılı tut'], [800, 'Orta'], [1200, 'Uzun'], [0, 'Dokunmak yeter']], 'Kısa dokunuş yalnızca resmin adını okur, basılı tutmak açar. Basılı tutmakta zorlanıyorsa “Dokunmak yeter”i seçin.'),
    pick('“Doğru mu?” diye sesli sorsun', 'ask', [[true, 'Evet'], [false, 'Hayır']]),
    pick('Konuşma hızı', 'rate', [[.7, 'Yavaş'], [.85, 'Orta'], [1, 'Normal']]),
    field('Ses', sel, 'Sizin yazdığınız yeni cümleleri iPad’in kendi sesi okur.'),
    !vs.length && el('p', { className: 'note' }, 'Bu cihazda Türkçe ses görünmüyor. Hazır cümleler yine çalar; kendi eklediğiniz cümleler için ses kaydı yapın.'),
    btn('Sesi dene', () => speak('Su istiyorum')), el('p', {}, 'Ses gelmiyorsa iPad’in sesini açın ve Denetim Merkezi’nden sessiz modu kapatın.') ];
}
function tabLog() {
  const f = t => new Date(t).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  return [el('h2', {}, 'Söyledikleri'), el('p', {}, 'Onaylanan her cümle saatiyle burada durur. Doktora göstermek için de işe yarar.'),
    state.log.length ? state.log.slice(0, 200).map(l => el('div', { className: 'log' }, el('span', {}, f(l.t)), el('b', {}, l.text))) : el('p', {}, 'Henüz bir şey yok. İlk “Evet” ile onayladığı cümle burada görünecek.'),
    state.log.length > 0 && el('p', {}, sure('Listeyi temizle', () => { state.log = []; keep().then(family); }))];
}
function tabBackup() {
  const file = el('input', { type: 'file', accept: '.json,application/json', id: 'b-file' });
  file.addEventListener('change', async () => {
    try {
      const j = JSON.parse(await file.files[0].text()), s = clean(j.state), ok = /^data:(image\/(jpeg|png|webp)|audio\/[\w.+-]+)[;,]/;
      const m = Object.entries(j.media || {}).filter(([, v]) => typeof v === 'string' && ok.test(v));
      state = s; media.clear(); m.forEach(([k, v]) => media.set(k, v));
      const done = await tx(o => { o.clear(); o.put(state, 'state'); m.forEach(([k, v]) => o.put(v, k)); });
      message = done ? 'Yedek yüklendi.' : 'Yedek açıldı ama iPad’e kaydedilemedi.';
    } catch { message = 'Bu dosya bir yedek dosyası değil. Hiçbir şey değişmedi.'; }
    family();
  });
  return [el('h2', {}, 'Yedek'), el('p', {}, 'Fotoğraflar, sesler ve ayarlar yalnızca bu iPad’de durur. Değişiklik yaptıkça bir yedek alın. Aynı dosyayla başka bir iPad’i de hazırlayabilirsiniz.'),
    el('div', { className: 'bar' }, btn('Yedek al', exportAll, 'main'), el('label', { className: 'btn' }, file, el('span', {}, 'Yedek yükle'))),
    el('p', {}, 'Yedek yüklemek bu iPad’deki her şeyin yerine geçer.'),
    el('h2', {}, 'Baştan başla'), sure('İlk haline döndür', async () => { state = fresh(); media.clear(); await tx(o => o.clear()); await keep(); message = 'İlk haline döndü.'; family(); })];
}
async function exportAll() {
  const n = new Date(), name = `sesim-yedek-${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}.json`;
  const blob = new Blob([JSON.stringify({ state, media: Object.fromEntries(media) })], { type: 'application/json' });
  try {
    if (window.claude?.use) { const d = await claude.use('downloads'); if (!d) throw 0; await d.save({ filename: name, data: blob }); return; }
    const f = new File([blob], name, { type: blob.type });
    if (navigator.canShare?.({ files: [f] })) return await navigator.share({ files: [f] });
    const a = el('a', { href: URL.createObjectURL(blob), download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9e3);
  } catch (e) { if (e?.name !== 'AbortError') { message = 'Yedek alınamadı.'; family(); } }
}
function tabHow() {
  const p = (h, ...t) => [el('h2', {}, h), ...t.map(x => el('p', {}, x))];
  return [
    ...p('Resimlerle', 'iPad’i ortadan biraz sağa, rahat uzanacağı yere koyun. Kısa dokunuş yalnızca resmin adını okur. Basılı tutunca başlık açılır ya da cümle söylenir ve “Doğru mu?” diye sorulur. Evet derse ekran yeşil olur; hayır derse listeye döner.', 'Aradığı şey yoksa “Başka bir şey”e basar. Varsa sonraki sayfa açılır, yoksa burada olmadığını söyler.'),
    ...p('Tek tek sorarak', 'Kafası karışık ya da yorgunsa “Tek tek sor”a basın. iPad seçenekleri birer birer sorar. Başıyla ya da eliyle cevap verirse Evet veya Hayır’a siz basın.'),
    ...p('Alışması için', 'Önce siz kullanın: “Ben su istiyorum” deyip suyu basılı tutun ve su için. Günde birkaç kez, kısa ve sakin denemeler yapın.', 'Cevap için en az on saniye bekleyin. Yanlış dokunursa düzeltmeyin; dokunduğu şeyi yerine getirin ya da “Doğru mu?” diye sorun.', 'Resimlerin yerini sık değiştirmeyin; yerlerini ezberler.'),
    ...p('Acil durum', 'Birden artan güçsüzlük, yüzde kayma, ani kafa karışıklığı, nefes darlığı ya da göğüs ağrısında uygulamayla uğraşmayın, 112’yi arayın.'),
    el('p', {}, el('small', {}, 'Çizimler: OpenMoji, CC BY-SA 4.0'))];
}

/* ================= start ================= */
let lock; const awake = async () => { try { if (document.visibilityState === 'visible') lock = await navigator.wakeLock?.request('screen'); } catch {} };
document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' ? awake() : hush());
addEventListener('pointerup', () => { if (!lock || lock.released) awake(); });
addEventListener('resize', () => { if ($('family').hidden) render(); });
render(); load().then(() => render());
if ('serviceWorker' in navigator && window.top === window && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
}
