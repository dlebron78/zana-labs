/* Your public page (Marketing › Your public page): the customizer's 14 cards regrouped into five tabs,
   with the live preview kept, and the two hero kinds Daniel locked on PHO-681 (Slideshow, Class tabs).
   A Labs mockup: nothing is saved, no Phoenix code. Words are the customizer's own (words.ts EN) unless marked NEW. */
(function () {
'use strict';

var IMG = '/p/gym-page/img/';
var GYM = 'Barrio Fitness';
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function ic(name, cls, bold) { return '<i class="' + (bold ? 'ph-bold' : 'ph') + ' ph-' + name + (cls ? ' ' + cls : '') + '" aria-hidden="true"></i>'; }
function copy(x) { return JSON.parse(JSON.stringify(x)); }
var NEW = function (t) { return ' <span class="new">' + (t || 'NEW') + '</span>'; };
var MOVED = function (t) { return ' <span class="moved">' + esc(t) + '</span>'; };

/* ---------- the business's facts (made up, Barrio's) ---------- */
var PHOTOS = { 'box-rig': 'Strength rig', 'gym-spin': 'Spin room', 'yoga-class': 'Yoga class', 'trainer-client': 'Coach and member', 'box-ropes': 'Battle ropes', 'box-floor': 'The floor', 'gym-floor': 'Open gym', 'yoga-room': 'Yoga room' };
var CLASS_TYPES = [
  { n: 'Strength', photo: 'box-rig', next: 'Today 6:00 PM' },
  { n: 'Spin', photo: 'gym-spin', next: 'Today 7:00 PM' },
  { n: 'Yoga', photo: 'yoga-class', next: 'Tomorrow 7:00 AM' },
  { n: 'Conditioning', photo: null, next: 'Tomorrow 6:00 AM' },
  { n: 'Boxing', photo: null, next: 'Sat 9:00 AM' }
];
var TODAY = [
  { t: '6:00 PM', n: 'Strength', c: 'Andrés · 4 spots' }, { t: '7:00 PM', n: 'Spin', c: 'Camila · 9 spots' }, { t: '8:00 PM', n: 'Conditioning', c: 'Diego · 2 spots' },
  { t: '8:30 PM', n: 'Yoga', c: 'Sofía · 11 spots' }, { t: '9:00 PM', n: 'Boxing', c: 'Paola · 6 spots' }, { t: '9:30 PM', n: 'Open gym', c: 'No coach' }
];
var STYLES = ['timetable', 'calm', 'mono'];
var STYLE_NAME = { timetable: 'Timetable', calm: 'Calm', mono: 'Mono' };
var STYLE_LINE = { timetable: 'The schedule is the page. Visitors can book from the first screen.', calm: 'Quiet, light and easy to read. A photo and a serif headline.', mono: 'Black page, black and white photos, tall capitals. One color, only on buttons.' };
var STYLE_SUITS = { timetable: 'For a class studio that lives on its timetable.', calm: 'For yoga, pilates, barre and wellness studios.', mono: 'For boxing, strength and conditioning businesses.' };
var STYLE_OWN = { timetable: { spacing: 'comfortable', size: 'm', hero: 'today' }, calm: { spacing: 'airy', size: 'm', hero: 'photo' }, mono: { spacing: 'compact', size: 'l', hero: 'photo' } };
/* Today: Timetable offers Classes of the day and Photo, the others Photo alone [draft.ts HEROES]. PROPOSED: Slideshow and Class tabs in every style. */
var HEROES = { timetable: ['today', 'photo', 'slideshow', 'classtabs'], calm: ['photo', 'slideshow', 'classtabs'], mono: ['photo', 'slideshow', 'classtabs'] };
var HERO_NAME = { today: 'Classes of the day', photo: 'Photo', slideshow: 'Slideshow', classtabs: 'Class tabs' };
var HERO_LINE = { today: 'No photo. The next classes, ready to book.', photo: 'Your cover photo beside the headline.', slideshow: 'Your cover photo, then 2 to 4 more, each slowly zooming, fading into the next.', classtabs: 'One photo per class, with tabs naming each class and its next time.' };
var HERO_ICON = { today: 'calendar-blank', photo: 'camera', slideshow: 'images', classtabs: 'tabs' };
var SPACE_NAME = { compact: 'Compact', comfortable: 'Comfortable', airy: 'Airy' };
var SIZE_NAME = { s: 'Small', m: 'Medium', l: 'Large' };
var HEADLINE_PX = { other: { s: [45, 34], m: [50, 35], l: [54, 39] }, mono: { s: [57, 34], m: [61, 35], l: [67, 40] } };
var EFFECTS = [
  { id: 'rise', n: 'Fade and rise', w: 'Sections ease in as you reach them.' },
  { id: 'book', n: 'Book button follows you', w: 'A Book button stays on screen, with a price.' },
  { id: 'bar', n: 'Menu bar change', w: 'The menu stays on top and gets slimmer as you scroll.' }
];
var SWATCHES = [['#0E8F7E', 'Your saved color'], ['#C2412D', 'From your logo'], ['#111111', 'Black'], ['#7A4DFF', 'Violet'], ['#2447F9', 'Blue']];
var HEADINGS = {
  about_tag: ['About label', 'About'], schedule_title: ['Schedule title', 'This week at Barrio'], classes_tag: ['Classes label', 'Classes'], classes_title: ['Classes title', 'Five ways to train'],
  prices_tag: ['Prices label', 'Prices'], prices_title: ['Prices title', 'Pick how you train'], find_tag: ['Location label', 'Find us'], hours_tag: ['Hours label', 'Hours'],
  contact_tag: ['Contact label', 'Contact'], affiliations_tag: ['Affiliations label', 'Affiliations']
};
var ZANA_HEADLINE = 'Strength, spin and yoga in Santurce. First class free.';
var ZANA_STATEMENT = 'Barrio Fitness runs 38 classes a week in Santurce, from 6 AM strength to late-night yoga, with five coaches and memberships from $20.';
var BUTTONS = { book: ['Book a class', 'Opens your schedule.'], prices: ['Prices', 'Opens your prices.'], join: ['Join', 'Opens the screen to join your business on Zana.'], location: ['Location', 'Opens your address on a map.'], whatsapp: ['WhatsApp', 'Opens a chat with you.'], instagram: ['Instagram', 'Opens your Instagram.'], tiktok: ['TikTok', 'Opens your TikTok.'], phone: ['Phone', 'Calls you.'] };
var CONTACTS = { whatsapp: ['WhatsApp', '787-555-0100'], instagram: ['Instagram', '@yourbusiness'], tiktok: ['TikTok', '@yourbusiness'], phone: ['Phone', '787-555-0100'] };
var LABELS = { '': 'No label', most_popular: 'Most popular', 'new': 'New', best_value: 'Best value' };

/* ---------- the draft (draft.ts Draft), what is published, and the screen's own state ---------- */
var S = {
  style: 'timetable', color: '#0E8F7E', logo: true, spacing: '', size: '', effectsOff: [],
  hero: '', cover: 'box-rig', slides: ['gym-spin', 'yoga-class', 'trainer-client'],
  headline: '', line: '',
  first: '', sectionsOff: [], statement: '', figures: true, words: {},
  scheduleRows: '4', classFilter: true, rowSize: 'default',
  products: [
    { name: 'Unlimited', price: '$129 a month', label: 'most_popular', line: 'Every class, every day.', featured: true },
    { name: 'Intro month', price: '$79', label: 'new', line: 'Your first month, unlimited.', featured: true },
    { name: '8-Class Pack', price: '$96', label: '', line: '', featured: false },
    { name: '10-Class Pack', price: '$150', label: 'best_value', line: '', featured: false },
    { name: 'Drop-in', price: '$20', label: '', line: '', featured: false }
  ],
  handle: 'barrio', contact: { whatsapp: '787-555-0100', instagram: '@barriofit', tiktok: '', phone: '' },
  linksLine: 'Strength, spin and yoga in Santurce.',
  buttons: [{ id: 'book', on: true }, { id: 'prices', on: true }, { id: 'join', on: true }, { id: 'location', on: true }, { id: 'whatsapp', on: true }, { id: 'instagram', on: true }, { id: 'tiktok', on: true }, { id: 'phone', on: false }],
  ownLinks: [{ name: 'Our playlist', url: 'https://open.spotify.com/playlist/barrio' }],
  pages: [{ key: 'open-house', title: 'Open house', body: '<h2>Saturday, January 10</h2><p>Every class is free all day. Bring a friend, <b>no sign-up</b>.</p>', side: 'Coffee and juice from 9 AM.', hero: 'gym-floor', photo: 'trainer-client' },
    { key: 'summer-camp', title: 'Summer camp', body: '<h2>Kids 8 to 14, June 15 to July 31</h2><p>Mornings of games, strength basics and swimming. <b>Spots are limited.</b></p>', side: 'Drop-off from 7:30 AM.', hero: 'box-floor', photo: 'coach-man' },
    { key: 'our-story', title: 'Our story', body: '<h2>Since 2016</h2><p>Barrio started in a garage on Calle Loíza with six friends and one barbell.</p>', side: 'Our first class, 2016.', hero: 'coach-plan', photo: 'coach-woman' }],
  docs: [{ t: 'Privacy Policy', on: true }, { t: 'Terms of Service', on: true }, { t: 'Liability waiver', on: false }]
};
var SAVED = copy(S);
/* The draft opens with one unpublished change, so the new hero is what she sees first on Top of page. */
S.hero = 'slideshow';

var U = new URLSearchParams(location.search);
var V = {
  show: U.get('show') === 'map' ? 'map' : 'proposed',
  tab: ['look', 'top', 'sections', 'links', 'pages'].indexOf(U.get('tab')) >= 0 ? U.get('tab') : 'top',
  view: U.get('view') === 'preview' ? 'preview' : 'settings',
  device: U.get('dev') === 'laptop' ? 'laptop' : 'phone',
  target: 'page', page: 0, editing: null, stopped: null, slideStop: false, slide: 0, toast: null, mark: U.get('mark') !== '0', still: false
};
if (U.get('hero') && HEROES.timetable.indexOf(U.get('hero')) >= 0) S.hero = U.get('hero');
if (V.tab === 'links') V.target = 'links'; else if (V.tab === 'pages') V.target = 'content';

/* ---------- the five tabs, and which draft keys each holds (for its count of unpublished changes) ---------- */
var TABS = [
  { id: 'look', n: 'Look', es: 'Aspecto', help: 'The style, your color and logo, spacing and motion.', keys: ['style', 'color', 'logo', 'spacing', 'size', 'effectsOff'] },
  { id: 'top', n: 'Top of page', es: 'Inicio de la página', help: 'The first screen a visitor sees: the hero, its photos and your headline.', keys: ['hero', 'cover', 'slides', 'headline', 'line'] },
  { id: 'sections', n: 'Sections', es: 'Secciones', help: 'What shows on your page, in what order, and the words over each section.', keys: ['first', 'sectionsOff', 'statement', 'figures', 'words', 'scheduleRows', 'classFilter', 'rowSize', 'products'] },
  { id: 'links', n: 'Contact & links', es: 'Contacto y enlaces', help: 'Your page’s address, how people reach you, and the links list for your bio.', keys: ['handle', 'contact', 'linksLine', 'buttons', 'ownLinks'] },
  { id: 'pages', n: 'Pages', es: 'Páginas', help: 'Pages of your own, and the Privacy Policy and Terms your footer links to.', keys: ['pages', 'docs'] }
];
function diffCount(keys) {
  var n = 0;
  keys.forEach(function (k) {
    if (k === 'words') { Object.keys(HEADINGS).forEach(function (w) { if ((S.words[w] || '') !== (SAVED.words[w] || '')) n++; }); return; }
    if (k === 'products' || k === 'contact' || k === 'buttons' || k === 'ownLinks' || k === 'pages' || k === 'docs') {
      var a = S[k], b = SAVED[k];
      if (Array.isArray(a)) { var m = Math.max(a.length, b.length); for (var i = 0; i < m; i++) if (JSON.stringify(a[i]) !== JSON.stringify(b[i])) n++; }
      else Object.keys(a).forEach(function (x) { if (a[x] !== b[x]) n++; });
      return;
    }
    if (JSON.stringify(S[k]) !== JSON.stringify(SAVED[k])) n++;
  });
  return n;
}
function own() { return STYLE_OWN[S.style]; }
function heroNow() { var h = S.hero || own().hero; return HEROES[S.style].indexOf(h) >= 0 ? h : own().hero; }
function spacingNow() { return S.spacing || own().spacing; }
function sizeNow() { return S.size || own().size; }
function styleChanges() { return (S.hero && S.hero !== own().hero ? 1 : 0) + (S.spacing && S.spacing !== own().spacing ? 1 : 0) + (S.size && S.size !== own().size ? 1 : 0) + S.effectsOff.length; }
function firstNow() { return S.first || 'schedule'; }
function middle() { var locked = S.style === 'timetable' ? ['schedule', 'statement', 'classes'] : ['statement', 'classes', 'schedule']; var lead = firstNow() === 'about' ? 'statement' : 'schedule'; return [lead].concat(locked.filter(function (x) { return x !== lead; })); }
function room(v, max) { var n = Array.from(String(v).trim()).length; return { n: n, help: n + ' of ' + max + ' characters', err: n > max ? n + ' characters. ' + max + ' characters at most, so shorten it before you publish.' : '' }; }
function tabPhotos() { return CLASS_TYPES.filter(function (c) { return c.photo; }); }

/* ---------- pieces (Groups.tsx Card, Status, Tile; kit Field, Segment, Toggle) ---------- */
function card(title, help, body, extra) { return '<section class="card"><header class="chead"><div class="ct"><h2>' + title + '</h2>' + (help ? '<p>' + help + '</p>' : '') + '</div>' + (extra || '') + '</header>' + body + '</section>'; }
function lock() { return '<span class="lock">' + ic('lock-simple', 's') + 'Always shown</span>'; }
function status(changed, name, act, arg) {
  if (!changed) return '<p class="note">Style default: ' + esc(name) + '</p>';
  return '<p class="st"><span>Changed.</span><button type="button" class="lnk" data-act="' + act + '"' + (arg ? ' data-arg="' + arg + '"' : '') + '>Reset to style default (' + esc(name) + ')</button></p>';
}
function seg(label, opts, chosen, act, full) {
  return '<div class="seg' + (full ? ' full' : '') + '" role="group" aria-label="' + esc(label) + '">' + opts.map(function (o) { return '<button type="button" aria-pressed="' + (o[0] === chosen) + '" data-act="' + act + '" data-arg="' + o[0] + '">' + esc(o[1]) + '</button>'; }).join('') + '</div>';
}
function sw(label, on, act, arg, blocked) { return '<button type="button" class="sw" role="switch" aria-label="' + esc(label) + '" aria-checked="' + !!on + '"' + (blocked ? ' aria-disabled="true"' : '') + ' data-act="' + act + '"' + (arg != null ? ' data-arg="' + arg + '"' : '') + '></button>'; }
function toggleRow(name, line, on, act, arg, blocked) { return '<div class="trow"><span class="tt"><b>' + name + '</b>' + (line ? '<small>' + line + '</small>' : '') + '</span>' + sw(name, on, act, arg, blocked) + '</div>'; }
function field(label, path, value, o) {
  o = o || {};
  var id = 'f-' + path.replace(/\./g, '-');
  var r = o.max ? room(value, o.max) : null;
  var help = [o.help, r ? r.help : ''].filter(Boolean).join(' ');
  var ctl = o.rows
    ? '<textarea class="in" id="' + id + '" rows="' + o.rows + '" data-bind="' + path + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + '>' + esc(value) + '</textarea>'
    : '<input class="in' + (o.mono ? ' mono' : '') + '" id="' + id + '" data-bind="' + path + '" value="' + esc(value) + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + ' autocomplete="off">';
  return '<div class="field"><label for="' + id + '">' + label + '</label>' + ctl + (help || (r && r.err) ? '<span class="help' + (r && r.err ? ' err' : '') + '" data-room="' + path + '" data-max="' + (o.max || '') + '" data-pre="' + esc(o.help || '') + '">' + esc(r && r.err ? r.err : help) + '</span>' : '') + '</div>';
}
function heading(w) { return field(HEADINGS[w][0], 'words.' + w, S.words[w] || '', { ph: HEADINGS[w][1], max: 60 }); }
function photoPick(id, up, clear, act, wide) {
  return '<div class="stack">' + (id ? '<img class="photo" src="' + IMG + id + '.jpg" alt="">' : '') +
    '<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><button type="button" class="btn second md" data-act="' + act + '" data-arg="up">' + ic('upload-simple', 's') + up + '</button>' +
    (id ? '<button type="button" class="lnk" data-act="' + act + '" data-arg="clear">' + clear + '</button>' : '') + '</div></div>';
}
function thumb(st) {
  var b = S.color;
  if (st === 'timetable') return '<svg class="thumb" viewBox="0 0 120 76" aria-hidden="true"><rect width="120" height="76" fill="#F7F6F2"/><rect width="120" height="6" fill="' + b + '"/><rect x="8" y="20" width="40" height="6" rx="1" fill="#141414"/><rect x="8" y="30" width="30" height="6" rx="1" fill="#141414"/><rect x="8" y="44" width="24" height="9" rx="3" fill="' + b + '"/><rect x="58" y="14" width="54" height="55" rx="5" fill="#fff" stroke="#E6E4DE"/>' + [0, 1, 2].map(function (i) { return '<circle cx="67" cy="' + (25 + i * 17) + '" r="3.5" fill="#C9C6BD"/><rect x="74" y="' + (22 + i * 17) + '" width="20" height="3" rx="1" fill="#141414"/><rect x="98" y="' + (22 + i * 17) + '" width="9" height="6" rx="2" fill="' + b + '"/>'; }).join('') + '</svg>';
  if (st === 'calm') return '<svg class="thumb" viewBox="0 0 120 76" aria-hidden="true"><rect width="120" height="76" fill="#F4EFE8"/><rect x="8" y="22" width="36" height="4" rx="2" fill="#2B2620"/><rect x="8" y="30" width="27" height="4" rx="2" fill="#2B2620"/><rect x="8" y="41" width="30" height="2.5" rx="1" fill="#9A8F80"/><rect x="8" y="50" width="26" height="10" rx="5" fill="' + b + '"/><rect x="54" y="12" width="18" height="52" rx="9" fill="#D9C8B4"/><rect x="76" y="18" width="18" height="52" rx="9" fill="#C7B59E"/><rect x="98" y="12" width="18" height="52" rx="9" fill="#E3D6C5"/></svg>';
  return '<svg class="thumb" viewBox="0 0 120 76" aria-hidden="true"><rect width="120" height="76" fill="#0B0B0B"/><rect width="120" height="50" fill="#1C1C1C"/><path d="M60 50V12l60-6v44z" fill="#2B2B2B"/>' + [0, 1, 2, 3, 4, 5].map(function (i) { return '<rect x="' + (8 + i * 7) + '" y="14" width="5" height="22" fill="#F2F2F2"/>'; }).join('') + '<rect x="8" y="41" width="20" height="6" fill="' + b + '"/>' + [0, 1, 2, 3].map(function (i) { return '<rect x="' + (6 + i * 30) + '" y="58" width="24" height="10" fill="' + (i % 2 ? 'none' : '#F2F2F2') + '" stroke="#F2F2F2" stroke-width="1.2"/>'; }).join('') + '</svg>';
}

/* ---------- tab 1 · Look: Style, Brand (color, logo), Spacing and type size, Effects ---------- */
function tabLook() {
  var o = own(), px = HEADLINE_PX[S.style === 'mono' ? 'mono' : 'other'][sizeNow()];
  var okHex = /^#[0-9A-F]{6}$/i.test(S.color);
  return card('Style', 'A style sets the whole look. Everything else starts from it.',
      '<div class="tiles">' + STYLES.map(function (st) { return '<button type="button" class="tl" aria-pressed="' + (S.style === st) + '" data-act="style" data-arg="' + st + '">' + thumb(st) + '<b>' + STYLE_NAME[st] + '</b><span>' + STYLE_LINE[st] + '</span><small>' + STYLE_SUITS[st] + '</small></button>'; }).join('') + '</div>' +
      '<p class="note">A style also decides light or dark, the corners, the heading typeface and the photo look. Those stay with the style, so the page always looks designed.</p>') +
    card('Brand', 'Your color and logo. They stay when you change style.' + MOVED('Cover photo moved to Top of page'),
      '<div class="stack"><h3 class="sub">Brand color</h3><div class="swatches" role="group" aria-label="Brand color">' + SWATCHES.map(function (s) { return '<button type="button" class="swatch" style="background:' + s[0] + '" title="' + s[1] + '" aria-label="' + s[1] + '" aria-pressed="' + (S.color.toUpperCase() === s[0]) + '" data-act="color" data-arg="' + s[0] + '"></button>'; }).join('') + '</div>' +
      '<div class="colorrow"><div class="field"><span class="fl">Any color</span><input type="color" value="' + (okHex ? S.color.toLowerCase() : '#0e8f7e') + '" data-bind="color" aria-label="Any color"></div><div class="field" style="width:8.5rem"><label for="hex">Hex code</label><input class="in mono" id="hex" data-bind="color" value="' + esc(S.color) + '"></div></div>' +
      '<p class="note">Buttons, prices and links take this color. Zana keeps the words on top of it readable.</p>' +
      (S.color.toUpperCase() !== SAVED.color ? '<p class="st"><span>Changed.</span><button type="button" class="lnk" data-act="color" data-arg="' + SAVED.color + '">Back to your saved color (' + SAVED.color + ')</button></p>' : '<p class="note">Your saved color: ' + SAVED.color + '</p>') + '</div>' +
      '<hr class="rule"><div class="stack"><h3 class="sub">Logo</h3>' + (S.logo ? '<div class="logo"><span style="background:' + S.color + '">BF</span></div>' : '') +
      '<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><button type="button" class="btn second md" data-act="logo" data-arg="up">' + ic('upload-simple', 's') + 'Upload a logo</button>' + (S.logo ? '<button type="button" class="lnk" data-act="logo" data-arg="clear">Remove logo</button>' : '') + '</div>' +
      '<p class="note">' + (S.logo ? '' : 'No logo yet, so your name is set in the typeface of the style. ') + 'A PNG or WebP with a clear background works best.</p></div>') +
    card('Spacing and type size', 'How much room the page has, and how big the headlines are. Both stay inside a safe range.',
      '<div class="stack"><h3 class="sub">Spacing</h3>' + seg('Spacing', [['compact', 'Compact'], ['comfortable', 'Comfortable'], ['airy', 'Airy']], spacingNow(), 'spacing') + status(spacingNow() !== o.spacing, SPACE_NAME[o.spacing], 'spacing', '') + '</div>' +
      '<div class="stack"><h3 class="sub">Headline size</h3>' + seg('Headline size', [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']], sizeNow(), 'size') +
      '<p class="note">Now: ' + px[0] + '&nbsp;px on a laptop, ' + px[1] + '&nbsp;px on a phone. Body text stays at 18&nbsp;px, so the two always look like a pair.</p>' + status(sizeNow() !== o.size, SIZE_NAME[o.size], 'size', '') + '</div>') +
    card('Effects', 'Motion on your page. Visitors who ask their phone for less motion get a still version of each one.',
      '<ul class="rows">' + EFFECTS.map(function (fx) { var on = S.effectsOff.indexOf(fx.id) < 0; return '<li>' + toggleRow(fx.n, fx.w, on, 'fx', fx.id) + (on ? '' : status(true, 'On', 'fx', fx.id)) + '</li>'; }).join('') + '</ul>');
}

/* ---------- tab 2 · Top of page: the hero (its kind, its photos), the headline and the line under it ---------- */
function tabTop() {
  var h = heroNow(), o = own();
  var kinds = HEROES[S.style];
  var body = '<div class="tiles" role="group" aria-label="Hero">' + kinds.map(function (k) {
    var isNew = k === 'slideshow' || k === 'classtabs';
    return '<button type="button" class="tl" aria-pressed="' + (h === k) + '" data-act="hero" data-arg="' + k + '">' + (isNew ? '<span class="new">NEW</span>' : '') + ic(HERO_ICON[k]) + '<b>' + HERO_NAME[k] + '</b><span>' + HERO_LINE[k] + '</span></button>';
  }).join('') + '</div>' + status(h !== o.hero, HERO_NAME[o.hero], 'hero', 'reset');
  var panel = '';
  if (h === 'today' || h === 'photo') {
    panel = '<hr class="rule"><div class="stack"><h3 class="sub">Cover photo' + MOVED('was in Brand') + '</h3>' + photoPick(S.cover, 'Upload a photo', 'Remove photo', 'cover') +
      '<p class="note">' + (!S.cover ? 'No cover photo yet.' : h === 'today' ? 'It shows as a wide band right under the classes of the day.' : S.style === 'mono' ? 'It fills the first screen.' : S.style === 'calm' ? 'It sits in a frame beside the headline.' : 'It sits beside the headline.') + '</p>' +
      '<p class="note">A PNG, JPEG or WebP up to 10 MB. It goes up when you publish.</p></div>';
  } else if (h === 'slideshow') {
    /* Daniel, 2026-12-11: the cover photo leads, then 2 to 4 more; the fewest is the cover and 2. */
    var n = S.slides.length, all = (S.cover ? 1 : 0) + n;
    panel = '<hr class="rule"><div class="stack"><h3 class="sub">Slideshow photos' + NEW('NEW · PHO-681') + '</h3>' +
      '<div class="meter" aria-hidden="true">' + [0, 1, 2, 3, 4].map(function (i) { return '<i class="' + (i < all ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      '<p class="note">Your cover photo leads, then 2 to 4 more, in this order, each for about 6 seconds. ' + all + ' of 5 photos.</p>' +
      '<ol class="slides">' +
      '<li>' + (S.cover ? '<img src="' + IMG + S.cover + '.jpg" alt="">' : '<span class="nophoto">' + ic('camera') + '</span>') +
        '<span class="tx"><b>1. Cover photo</b><small>' + (S.cover ? esc(PHOTOS[S.cover] || 'Photo') + ' · always first' : 'No cover photo yet. Upload one to lead your slideshow.') + '</small></span>' +
        '<button type="button" class="lnk" style="margin:0 6px" data-act="cover" data-arg="up">' + (S.cover ? 'Change' : 'Upload') + '</button>' +
        (S.cover ? '<button type="button" class="lnk" style="margin:0 6px" data-act="cover" data-arg="clear" aria-label="Remove cover photo">Remove</button>' : '') + '</li>' +
      S.slides.map(function (p, i) {
        var k = i + 2;
        return '<li><img src="' + IMG + p + '.jpg" alt=""><span class="tx"><b>' + k + '. ' + esc(PHOTOS[p] || 'Photo') + '</b><small>Then this one</small></span>' +
          '<button type="button" class="btn second icon" aria-label="Move photo ' + k + ' up" data-act="slideMove" data-arg="' + i + ':-1"' + (i === 0 ? ' disabled' : '') + '>' + ic('caret-up', 's') + '</button>' +
          '<button type="button" class="btn second icon" aria-label="Move photo ' + k + ' down" data-act="slideMove" data-arg="' + i + ':1"' + (i === n - 1 ? ' disabled' : '') + '>' + ic('caret-down', 's') + '</button>' +
          '<button type="button" class="lnk" style="margin:0 6px" data-act="slideDel" data-arg="' + i + '" aria-label="Remove photo ' + k + '">Remove</button></li>';
      }).join('') + '</ol>' +
      '<p role="status" class="' + (V.slideStop ? 'help' : 'sr') + '">' + (V.slideStop ? 'A slideshow needs 2 photos after your cover. Add one before you remove another.' : '') + '</p>' +
      (n < 4 ? '<button type="button" class="btn second md self" data-act="slideAdd">' + ic('plus', 's') + 'Add a photo</button>' : '<p class="note">Your cover and 4 more: the most a slideshow holds.</p>') +
      '<p class="note">The cover photo is the one Photo and Classes of the day use too; change it here or there. Each photo zooms in slowly and fades into the next. Visitors who ask their phone for less motion see the cover photo, still. A PNG, JPEG or WebP up to 10 MB each; they go up when you publish.</p></div>';
  } else {
    var withP = tabPhotos();
    panel = '<hr class="rule"><div class="stack"><h3 class="sub">Class photos' + NEW('NEW · PHO-681') + '</h3>' +
      '<p class="note">Each class type’s photo is set on the class type, in Schedule. Your hero shows a tab for each one that has a photo and a class in the next 7 days, with its next time.</p>' +
      '<ol class="slides">' + CLASS_TYPES.map(function (c) {
        return '<li>' + (c.photo ? '<img src="' + IMG + c.photo + '.jpg" alt="">' : '<span class="nophoto">' + ic('camera-slash') + '</span>') +
          '<span class="tx"><b>' + esc(c.n) + '</b><small>' + (c.photo ? 'On your hero · next ' + esc(c.next) : 'No photo, so not on your hero') + '</small></span>' +
          '<button type="button" class="lnk" style="margin-right:8px" data-act="toast" data-arg="Opens ' + esc(c.n) + ' in Schedule › Class types, its own screen. Not drawn here.">' + (c.photo ? 'Change' : 'Add a photo') + '</button></li>';
      }).join('') + '</ol>' +
      '<p class="note">' + withP.length + ' of ' + CLASS_TYPES.length + ' class types have a photo, so your hero has ' + withP.length + ' tabs. With fewer than 2, your page shows your cover photo instead.</p></div>';
  }
  return card('Hero', 'The first screen a visitor sees.', body + panel) +
    card('Headline and the line under it', 'Zana writes the headline from your schedule and prices. Write your own, or leave it empty.' + MOVED('from Your words'),
      field('Headline', 'headline', S.headline, { rows: 2, ph: ZANA_HEADLINE, max: 120 }) +
      field('Line under the headline', 'line', S.line, { rows: 2, ph: 'Your goals, at your pace', max: 120 }) +
      '<p class="note">Write them in the language your page is in.</p>');
}

/* ---------- tab 3 · Sections: order, then one card per section, each with its own words ---------- */
function tabSections() {
  var order = ['Menu bar', 'Hero'].concat(middle().map(function (m) { return { statement: 'About', schedule: 'Schedule', classes: 'Classes' }[m]; })).concat(['Prices', 'Location and contact']);
  var aboutOff = S.sectionsOff.indexOf('statement') >= 0, classesOff = S.sectionsOff.indexOf('classes') >= 0;
  var featured = S.products.filter(function (p) { return p.featured; }).length;
  var stmtR = room(S.statement, 600);
  return card('Order', 'Menu bar and hero always come first, and Location and contact always last.',
      '<div class="stack"><h3 class="sub">Right after the hero</h3>' + seg('Right after the hero', [['about', 'About'], ['schedule', 'Schedule']], firstNow(), 'first') +
      '<p class="note">The other sections keep their order.</p>' +
      (S.first ? '<p class="st"><span>Changed.</span><button type="button" class="lnk" data-act="first" data-arg="">Reset to default (Schedule)</button></p>' : '<p class="note">Default for your classes: Schedule</p>') + '</div>' +
      '<div class="order" aria-label="Your page, top to bottom">' + order.map(function (x, i) {
        var off = (x === 'About' && aboutOff) || (x === 'Classes' && classesOff);
        return (i ? '<span class="q">›</span>' : '') + '<span' + (off ? ' class="q" style="text-decoration:line-through"' : '') + '>' + x + '</span>';
      }).join('') + '</div>') +
    card('About', 'Your business description, or Zana’s words from your schedule and prices.' + MOVED('statement from Your words'),
      field('About label', 'words.about_tag', S.words.about_tag || '', { ph: 'About', max: 60 }) +
      field('Statement', 'statement', S.statement, { rows: 4, ph: ZANA_STATEMENT, max: 600 }) +
      toggleRow('Show the numbers', aboutOff ? 'About is hidden, so its numbers are too.' : 'The row of numbers in About.', S.figures, 'figures', null, aboutOff),
      sw('Show About', !aboutOff, 'secOff', 'statement')) +
    card('Schedule', 'The next seven days. The Book button leads here.' + MOVED('settings from Schedule'),
      heading('schedule_title') +
      '<div class="stack"><h3 class="sub">Classes before “Show more”</h3>' + seg('Classes before Show more', [['all', 'Show all'], ['3', '3'], ['4', '4'], ['5', '5'], ['10', '10']], S.scheduleRows, 'rows') +
      '<p class="note">Today starts at the next class coming up, so the list moves with the clock. Visitors tap Show more to see the rest of the day, right where the list ends.</p>' + status(S.scheduleRows !== '4', '4', 'rows', '4') + '</div>' +
      '<div class="stack"><h3 class="sub">Class filter</h3>' + seg('Class filter', [['on', 'Show'], ['off', 'Hide']], S.classFilter ? 'on' : 'off', 'chips') +
      '<p class="note">One button per activity above the list: All, Strength, Spin, Yoga, Conditioning, Boxing.</p>' + status(!S.classFilter, 'Show', 'chips', 'on') + '</div>' +
      '<div class="stack"><h3 class="sub">Row size</h3>' + seg('Row size', [['default', 'Default'], ['compact', 'Compact']], S.rowSize, 'rowSize') +
      '<p class="note">' + (S.rowSize === 'compact' ? 'One short line' : 'Roomy rows') + '</p>' + status(S.rowSize !== 'default', 'Default', 'rowSize', 'default') + '</div>' +
      '<p class="note">Days shown: the next 7, always.</p>', lock()) +
    card('Classes', 'From your class list.',
      '<div class="pair">' + heading('classes_tag') + heading('classes_title') + '</div>', sw('Show Classes', !classesOff, 'secOff', 'classes')) +
    card('Prices', 'Your products come from Zana with their names and prices. Give each one a label and what it gets you, and pick the ones featured on your page.' + MOVED('was its own card'),
      '<div class="pair">' + heading('prices_tag') + heading('prices_title') + '</div>' +
      '<p class="note">Name and price: change them in Products.</p>' +
      '<ul class="rows" style="gap:6px">' + S.products.map(function (p, i) {
        var open = V.editing === i, full = featured >= 3 && !p.featured;
        return '<li class="prow" style="padding:4px 12px"><div class="top">' + sw('Feature ' + p.name + ' on the page', p.featured, 'feat', i, full) +
          '<span class="nm"><b>' + esc(p.name) + '</b><span>' + esc(p.price) + '</span>' + (p.label ? '<span class="pill">' + LABELS[p.label] + '</span>' : '') + '</span>' +
          '<button type="button" class="lnk" aria-expanded="' + open + '" data-act="pedit" data-arg="' + i + '">Edit</button></div>' +
          (V.stopped === i ? '<p class="help" role="status">The page shows 3. Turn one off first.</p>' : '') +
          (open ? '<div class="stack" style="padding-bottom:8px"><div class="field"><label for="pl' + i + '">Label</label><select class="in" id="pl' + i + '" data-bind="products.' + i + '.label">' + Object.keys(LABELS).map(function (k) { return '<option value="' + k + '"' + (p.label === k ? ' selected' : '') + '>' + LABELS[k] + '</option>'; }).join('') + '</select></div>' +
            field('What you get', 'products.' + i + '.line', p.line, { help: 'One line.' }) + '</div>' : '') + '</li>';
      }).join('') + '</ul>' +
      '<p class="note">' + (featured === 0 ? 'None featured, so your page shows your first 3, then See all prices (5).' : 'Your page shows ' + featured + ' featured, then See all prices (5).') + '</p>', lock()) +
    card('Location and contact', 'Address, hours and contact, at the end of your page. The address and the hours come from your business settings.',
      '<div class="pair">' + heading('find_tag') + heading('hours_tag') + heading('contact_tag') + heading('affiliations_tag') + '</div>' +
      '<p class="note">Leave one empty and your page uses Zana’s words, shown here in gray.</p>', lock());
}

/* ---------- tab 4 · Contact & links: page address, contact details, the links list ---------- */
function filled(id) { if (CONTACTS[id]) return String(S.contact[id] || '').trim() !== ''; return true; }
function tabLinks() {
  var addr = 'zana.fit/' + (S.handle.trim() || 'b/4f1c9a');
  return card('Page address', 'The address people type or scan to reach your page.',
      field('Page handle', 'handle', S.handle, { help: '3 to 30 lowercase letters, numbers and single hyphens. If you change it later, the old one keeps working.', ph: 'barrio', mono: true }) +
      '<p class="mono" style="margin:0" data-live="addr">' + esc(addr) + '</p>') +
    card('Contact details', 'Each one shows in the footer and on the links list, and only when it is filled in.',
      '<div class="pair">' + Object.keys(CONTACTS).map(function (k) { return field(CONTACTS[k][0], 'contact.' + k, S.contact[k], { ph: CONTACTS[k][1] }); }).join('') + '</div>' +
      '<p class="note">The address and the hours come from your business settings.</p>') +
    card('Links list', 'A page of buttons for your Instagram or TikTok bio. Turn buttons on or off and put them in order.',
      '<p style="margin:0;font-size:14px">Its address: <b class="mono" data-live="laddr">' + esc(addr) + '/links</b></p>' +
      field('One line', 'linksLine', S.linksLine, { help: 'Under your name, on the links list and in the footer.', max: 120 }) +
      '<ol class="rows" style="gap:6px">' + S.buttons.map(function (b, i) {
        var can = filled(b.id), nm = BUTTONS[b.id][0];
        return '<li class="lrow' + (b.on && can ? '' : ' quiet') + '"><span class="tt"><b>' + nm + '<em>From Zana</em></b><small>' + (can ? BUTTONS[b.id][1] : 'Fill in ' + nm + ' under Contact details, above, to show it.') + '</small></span>' +
          '<button type="button" class="btn second icon" aria-label="Move ' + nm + ' up" data-act="bmove" data-arg="' + i + ':-1"' + (i === 0 ? ' disabled' : '') + '>' + ic('caret-up', 's') + '</button>' +
          '<button type="button" class="btn second icon" aria-label="Move ' + nm + ' down" data-act="bmove" data-arg="' + i + ':1"' + (i === S.buttons.length - 1 ? ' disabled' : '') + '>' + ic('caret-down', 's') + '</button>' +
          (can ? sw('Show ' + nm, b.on, 'bon', i) : '<span style="width:44px"></span>') + '</li>';
      }).join('') + '</ol>' +
      '<p class="note">Up to 3 links of your own: a name and a web address. They open another site, and the button is marked that way.</p>' +
      S.ownLinks.map(function (l, i) {
        return '<div class="own"><b style="font-size:15px">' + esc(l.name || 'New link') + ' <em style="font-style:normal;font-size:12px;font-weight:400;color:var(--t3)">Your link</em></b><div class="pair">' +
          field('Name', 'ownLinks.' + i + '.name', l.name) + field('Web address', 'ownLinks.' + i + '.url', l.url, { ph: 'https://example.com' }) + '</div>' +
          '<button type="button" class="lnk self" data-act="ldel" data-arg="' + i + '">Remove ' + esc(l.name || 'New link') + '</button></div>';
      }).join('') +
      (S.ownLinks.length < 3 ? '<button type="button" class="btn second md self" data-act="ladd">' + ic('plus', 's') + 'Add a link</button>' : '<p class="note">You have 3 links of your own, the most a list can hold.</p>'));
}

/* ---------- tab 5 · Pages: content pages, Privacy Policy and Terms ---------- */
function tabPages() {
  var pg = S.pages[V.page] || null;
  return card('Content pages', 'Up to 3 pages of your own, such as an event. Each has its own address, and is linked from the footer and the links list, never the menu bar.',
      /* One page: no picker. Two or three: the kit's select, Page (Página), with Add a page beside it until there are 3 [Daniel, 2026-12-11]. */
      '<div class="pgpick">' + (S.pages.length > 1 ? '<div class="field"><label for="pgsel">Page</label><select class="in" id="pgsel" data-pick="page">' + S.pages.map(function (p, i) { return '<option value="' + i + '"' + (i === V.page ? ' selected' : '') + '>' + esc(p.title.trim() || 'New page') + '</option>'; }).join('') + '</select></div>' : '') +
      (S.pages.length < 3 ? '<button type="button" class="btn second md" data-act="pgAdd">' + ic('plus', 's') + 'Add a page</button>' : '') + '</div>' +
      (S.pages.length >= 3 ? '<p class="note">You have 3 pages, the most a business can have.</p>' : '') +
      (pg ? '<div class="stack" style="gap:16px">' + field('Title', 'pages.' + V.page + '.title', pg.title) +
        '<div class="stack"><h3 class="sub">Hero photo</h3>' + photoPick(pg.hero, 'Upload a photo', 'No photo', 'pgHero') + '<p class="note">The title sits over it.</p></div>' +
        '<div class="stack"><span class="fl" style="font-size:14px;font-weight:600">Text</span><div style="display:flex;gap:4px;flex-wrap:wrap">' + ['Heading', 'Bold', 'Link', 'Plain text'].map(function (t) { return '<button type="button" class="btn second sm">' + t + '</button>'; }).join('') + '</div>' +
        '<div class="rt" contenteditable="true" data-rich="' + V.page + '">' + pg.body + '</div><p class="note">Headings, bold and links.</p></div>' +
        '<div class="stack"><h3 class="sub">One photo with text beside it</h3>' + photoPick(pg.photo, 'Upload a photo', 'No photo', 'pgPhoto') + field('Text beside the photo', 'pages.' + V.page + '.side', pg.side, { rows: 3 }) + '</div>' +
        '<p class="note">A content page has no gallery and no layout to pick: a title over a photo, your text, and one photo with text beside it.</p>' +
        '<button type="button" class="lnk risky self" data-act="pgDel">Delete this page</button></div>' : '')) +
    card('Privacy Policy and Terms', 'They come from your Documents in Zana. Your page links to the ones you pick in the footer, and each opens in a panel.',
      '<ul class="rows">' + S.docs.map(function (d, i) { return '<li>' + toggleRow('Show ' + d.t + ' in the footer', '', d.on, 'doc', i) + '</li>'; }).join('') + '</ul>' +
      '<p class="note">Change their words in Settings, under Documents.</p>');
}

/* ---------- the preview: a stand-in for the real page, drawn from the draft ---------- */
function drawPage(w) {
  var h = heroNow(), st = S.style;
  var hl = esc(S.headline.trim() || ZANA_HEADLINE), ln = S.line.trim() ? '<p class="ln">' + esc(S.line) + '</p>' : '';
  var sizeK = { s: 0.88, m: 1, l: 1.1 }[sizeNow()] * (w === 'phone' ? 0.72 : 1) * (st === 'mono' ? 1.2 : 1);
  var book = '<span class="bkb">Book a class</span>';
  var bar = '<div class="bar">' + (S.logo ? '<span class="lg">BF</span>' : '') + '<b>' + GYM + '</b>' + (w === 'laptop' ? '<span class="nav"><span>Schedule</span><span>Prices</span><span>Find us</span></span>' : '<span style="flex:1"></span>') + book + '</div>';
  var hero;
  if (h === 'today') {
    hero = '<div class="herobox' + (w === 'laptop' ? ' split' : '') + '"><div><h1 class="hl">' + hl + '</h1>' + ln + '</div><div class="today">' + TODAY.slice(0, 3).map(function (c) { return '<div class="crow"><span class="tm">' + c.t + '</span><span class="cn"><b>' + c.n + '</b><small>' + c.c + '</small></span><span class="bk">Book</span></div>'; }).join('') + '</div></div>' + (S.cover ? '<img class="band" src="' + IMG + S.cover + '.jpg" alt="">' : '');
  } else if (h === 'photo') {
    if (st === 'mono' && S.cover) hero = '<div class="film"><div class="sl on"><img src="' + IMG + S.cover + '.jpg" alt=""></div><div class="cp"><h1 class="hl">' + hl + '</h1>' + ln + book + '</div></div>';
    else hero = '<div class="herobox' + (w === 'laptop' && S.cover ? ' split' : '') + '"><div><h1 class="hl">' + hl + '</h1>' + ln + '<div style="margin-top:18px">' + book + '</div></div>' + (S.cover ? '<img src="' + IMG + S.cover + '.jpg" alt="">' : '') + '</div>';
  } else if (h === 'slideshow') {
    var show = (S.cover ? [S.cover] : []).concat(S.slides);
    hero = '<div class="film kb">' + show.map(function (p, i) { return '<div class="sl' + (i === V.slide % show.length ? ' on' : '') + '"><img src="' + IMG + p + '.jpg" alt=""></div>'; }).join('') + '<div class="cp"><h1 class="hl">' + hl + '</h1>' + ln + book + '</div></div>';
  } else {
    var tp = tabPhotos(), k = V.slide % tp.length;
    hero = '<div class="film tb">' + tp.map(function (c, i) { return '<div class="sl' + (i === k ? ' on' : '') + '"><img src="' + IMG + c.photo + '.jpg" alt=""></div>'; }).join('') +
      '<div class="cp"><h1 class="hl">' + hl + '</h1>' + ln + '<p class="when" data-when>' + esc(tp[k].n + ' · next ' + tp[k].next) + '</p></div>' +
      '<div class="ctabs">' + tp.map(function (c, i) { return '<span class="' + (i === k ? 'on' : '') + '">' + esc(c.n) + (i === k ? '<i></i>' : '') + '</span>'; }).join('') + '</div></div>';
  }
  var W = function (k2, d) { return esc((S.words[k2] || '').trim() || d); };
  var secs = {
    statement: S.sectionsOff.indexOf('statement') >= 0 ? '' : '<div class="sec"><p class="tag">' + W('about_tag', 'About') + '</p><p class="stmt">' + esc(S.statement.trim() || ZANA_STATEMENT) + '</p>' + (S.figures ? '<div class="figs"><div><b>38</b><small>classes a week</small></div><div><b>5</b><small>coaches</small></div><div><b>$20</b><small>to start</small></div></div>' : '') + '</div>',
    schedule: '<div class="sec"><p class="tag">Schedule</p><h2 class="h2">' + W('schedule_title', 'This week at Barrio') + '</h2>' + (S.classFilter ? '<div class="chips"><span class="on">All</span><span>Strength</span><span>Spin</span><span>Yoga</span></div>' : '') +
      '<div class="today' + (S.rowSize === 'compact' ? ' compact' : '') + '">' + TODAY.slice(0, S.scheduleRows === 'all' ? 6 : Math.min(6, +S.scheduleRows)).map(function (c) { return '<div class="crow"><span class="tm">' + c.t + '</span><span class="cn"><b>' + c.n + '</b>' + (S.rowSize === 'compact' ? '' : '<small>' + c.c + '</small>') + '</span><span class="bk">Book</span></div>'; }).join('') + '</div>' + (S.scheduleRows !== 'all' ? '<span class="more">Show more</span>' : '') + '</div>',
    classes: S.sectionsOff.indexOf('classes') >= 0 ? '' : '<div class="sec"><p class="tag">' + W('classes_tag', 'Classes') + '</p><h2 class="h2">' + W('classes_title', 'Five ways to train') + '</h2><div class="ctypes">' + CLASS_TYPES.map(function (c) { return '<div>' + c.n + '</div>'; }).join('') + '</div></div>'
  };
  var feat = S.products.filter(function (p) { return p.featured; });
  var cards = (feat.length ? feat : S.products).slice(0, 3);
  var prices = '<div class="sec"><p class="tag">' + W('prices_tag', 'Prices') + '</p><h2 class="h2">' + W('prices_title', 'Pick how you train') + '</h2><div class="prices">' + cards.map(function (p) { return '<div class="pc">' + (p.label ? '<span class="lb">' + LABELS[p.label] + '</span>' : '') + '<b>' + esc(p.name) + '</b><span class="pr">' + esc(p.price) + '</span>' + (p.line ? '<small>' + esc(p.line) + '</small>' : '') + '</div>'; }).join('') + '</div><span class="more">See all prices (5)</span></div>';
  var c = S.contact;
  var foot = '<div class="foot"><div><b>' + W('find_tag', 'Find us') + '</b>Calle Loíza 1820<br>San Juan, PR</div><div><b>' + W('hours_tag', 'Hours') + '</b>Mon to Fri 5 AM to 10 PM<br>Sat and Sun 8 AM to 2 PM</div><div><b>' + W('contact_tag', 'Contact') + '</b>' +
    ['whatsapp', 'instagram', 'tiktok', 'phone'].filter(function (k) { return String(c[k]).trim(); }).map(function (k) { return '<a>' + CONTACTS[k][0] + ' ' + esc(c[k]) + '</a>'; }).join('') + '</div>' +
    '<div><b>More</b>' + S.pages.map(function (p) { return '<a>' + esc(p.title || 'New page') + '</a>'; }).join('') + S.docs.filter(function (d) { return d.on; }).map(function (d) { return '<a>' + esc(d.t) + '</a>'; }).join('') + '</div></div>';
  var follow = S.effectsOff.indexOf('book') < 0 ? '<div class="follow"><span>From $20</span>' + book + '</div>' : '';
  return '<div class="bp ' + st + ' sp-' + spacingNow() + ' ' + (w === 'phone' ? 'w-l' : 'w-s') + '" style="--b:' + (/^#[0-9A-F]{6}$/i.test(S.color) ? S.color : '#111') + ';--h1:' + Math.round(50 * sizeK) + 'px">' + bar + '<div class="hero">' + hero + '</div>' +
    middle().map(function (m) { return secs[m]; }).join('') + prices + foot + follow + '</div>';
}
function drawLinks() {
  var c = S.contact;
  return '<div class="bp ' + S.style + '" style="--b:' + S.color + '"><div class="ll">' + (S.logo ? '<span class="lg">BF</span>' : '') + '<b style="font-size:20px">' + GYM + '</b><p style="margin:0 0 10px;color:var(--dim)">' + esc(S.linksLine) + '</p>' +
    S.buttons.filter(function (b) { return b.on && filled(b.id); }).map(function (b, i) { return '<a class="' + (i === 0 ? 'pri' : '') + '">' + BUTTONS[b.id][0] + '</a>'; }).join('') +
    S.ownLinks.filter(function (l) { return l.name.trim() && l.url.trim(); }).map(function (l) { return '<a>' + esc(l.name) + ' ↗</a>'; }).join('') + '</div></div>';
}
function drawContent() {
  var p = S.pages[V.page];
  if (!p) return drawPage('phone');
  return '<div class="bp ' + S.style + '" style="--b:' + S.color + '"><div class="bar">' + (S.logo ? '<span class="lg">BF</span>' : '') + '<b>' + GYM + '</b></div><div class="cpg"><div class="cover">' + (p.hero ? '<img src="' + IMG + p.hero + '.jpg" alt="">' : '') + '<h1>' + esc(p.title || 'New page') + '</h1></div><div class="body">' + p.body +
    (p.photo ? '<div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:center;margin-top:16px"><img src="' + IMG + p.photo + '.jpg" alt="" style="width:100%;border-radius:12px"><p>' + esc(p.side) + '</p></div>' : '') + '</div></div></div>';
}
function twoUp() { return window.innerWidth >= 976; }
function previewPane() {
  var dev = twoUp() ? V.device : 'phone';
  var targets = [['page', 'Page'], ['links', 'Links list']].concat(S.pages.length ? [['content', 'Content page']] : []);
  return '<div class="pvhead"><h2>Preview</h2><p>Live. Changes show at once.</p>' + (twoUp() ? '<span class="pvdev">' + seg('Preview', [['phone', 'Phone'], ['laptop', 'Laptop']], V.device, 'device') + '</span>' : '') + '</div>' +
    seg('Showing', targets, V.target, 'target', true) +
    '<div class="pane" id="pane"><div class="device ' + dev + '" id="device"><div class="scrollin" id="scrollin">' + (V.target === 'links' ? drawLinks() : V.target === 'content' ? drawContent() : drawPage(dev)) + '</div></div></div>';
}
function fit() {
  var pane = document.getElementById('pane'), d = document.getElementById('device');
  if (!pane || !d) return;
  var laptop = d.classList.contains('laptop');
  var w = laptop ? 1280 : 390, pw = pane.clientWidth - 28, ph = pane.clientHeight - 28;
  /* A laptop and the phone alone fill the pane's width and scroll inside; beside the settings the phone shows whole. */
  var alone = laptop || !twoUp();
  var s = laptop ? Math.min(pw / w, 0.9) : alone ? Math.min(pw / w, 1) : Math.min(pw / w, ph / 844, 1);
  var h = alone ? ph / s : 844;
  d.style.width = w + 'px'; d.style.height = h + 'px'; d.style.transform = 'scale(' + s + ')'; d.style.position = 'absolute'; d.style.top = '14px'; d.style.left = Math.max(14, (pane.clientWidth - w * s) / 2) + 'px'; d.style.transformOrigin = 'top left';
}

/* ---------- the screen ---------- */
function shell(inner) {
  var menu = ['today', 'occurrences', 'people', 'marketing', 'training', 'money', 'settings'];
  var WORD = { today: 'Today', occurrences: 'Schedule', people: 'People', marketing: 'Marketing', training: 'Training', money: 'Money', settings: 'Settings' };
  var ICO = { today: 'house', occurrences: 'calendar-blank', people: 'users', marketing: 'megaphone', training: 'barbell', money: 'currency-dollar', settings: 'gear-six' };
  return '<div class="shell"><div class="frame" aria-hidden="true"></div><div class="headline" aria-hidden="true"></div>' +
    '<div class="tile"><span>BF</span></div><div class="head"><span class="phone"><b>Marketing</b></span><span class="wide"><b>' + GYM + '</b><span>Owner</span></span></div>' +
    '<div class="search"><span class="tip">Search  /</span><span class="i">' + ic('magnifying-glass') + '</span></div><div class="face"><span>DL</span></div>' +
    '<nav class="band" aria-label="Sections"><ul>' + menu.map(function (id) { return '<li><span class="sect"' + (id === 'marketing' ? ' aria-current="page"' : '') + '>' + ic(ICO[id], '', id === 'marketing') + '<span>' + WORD[id] + '</span></span></li>'; }).join('') + '</ul></nav>' +
    '<div class="main" id="main">' + inner + '</div></div>';
}
/* The one Publish [Daniel, 2026-12-11]: while anything is unpublished, pinned at the foot (kit/StickyFoot): along the bottom of the
   settings column on a laptop, never over the preview; at the window's foot on a phone. ES “3 cambios sin publicar · Publicar”. */
function unpublished() { return TABS.reduce(function (n, x) { return n + diffCount(x.keys); }, 0); }
function pubRow(where) {
  var n = unpublished();
  return '<div class="pubrow ' + where + '"' + (n ? '' : ' hidden') + '><span>' + n + (n === 1 ? ' change' : ' changes') + ' not published</span><button type="button" class="btn main md" data-act="publish">Publish</button></div>';
}
function customizer() {
  var t = TABS.filter(function (x) { return x.id === V.tab; })[0];
  var body = { look: tabLook, top: tabTop, sections: tabSections, links: tabLinks, pages: tabPages }[V.tab]();
  var ch = styleChanges();
  var head = '<div class="titler"><div class="tt"><h1>Your public page</h1><p>The style sets the defaults. You change only what you need, each setting within limits, and you can always go back.</p></div></div>' +
    '<p class="sum"><span>' + GYM + ' uses the ' + STYLE_NAME[S.style] + ' style ' + (ch ? 'with ' + ch + (ch === 1 ? ' change' : ' changes') : 'as it comes') + '.</span>' + (ch ? '<button type="button" data-act="resetAll">Reset all to style defaults</button>' : '') + '</p>';
  var tabs = '<div id="tabmark" aria-hidden="true" style="margin-bottom:-14px"></div><div class="tabsbar" id="tabsbar"><div class="scrollline" aria-hidden="true"><span id="scrollfill"></span></div><div class="tabrow"><div class="tabs" role="tablist" aria-label="Your public page">' + TABS.map(function (x) {
    var n = diffCount(x.keys);
    return '<button type="button" role="tab" class="tab" aria-selected="' + (x.id === V.tab) + '" data-act="tab" data-arg="' + x.id + '" lang="en">' + x.n + (n ? '<span class="count" title="Changes not yet published">' + n + '</span>' : '') + '</button>';
  }).join('') + '</div></div></div><p class="tabhelp">' + t.help + '</p>';
  return '<div class="cz" data-view="' + V.view + '"><button type="button" class="backl" data-act="toast" data-arg="Back to Marketing › Your public page. Leaving with changes asks Publish, Keep editing or Discard, as today.">' + ic('caret-left') + 'Your public page</button>' +
    '<div class="two"><div class="scol">' + head + tabs + '<div role="tabpanel" id="tabpanel" style="display:flex;flex-direction:column;gap:14px">' + body + '</div>' + pubRow('in-col') + '</div>' +
    '<aside class="pcol" id="pcol">' + previewPane() + '</aside></div>' +
    '<nav class="czfoot" aria-label="Preview">' + pubRow('in-foot') + seg('Preview', [['settings', 'Settings'], ['preview', 'Preview']], V.view, 'view', true) + '</nav></div>';
}

/* ---------- Where it went: today's 14 cards, every control, and its tab here ---------- */
var MAP = [
  ['1', 'Page address', [['Page handle (with taken-handle suggestions, Use …)', 'Contact & links › Page address'], ['The full address, shown under it', 'Contact & links › Page address']]],
  ['2', 'Style', [['Timetable · Calm · Mono tiles', 'Look › Style'], ['“A style also decides…” note', 'Look › Style']]],
  ['3', 'Brand', [['Brand color: swatches (saved, from your logo, Black, Teal, Violet, Blue)', 'Look › Brand'], ['Any color picker and Hex code', 'Look › Brand'], ['Back to your saved color', 'Look › Brand'], ['Logo: Upload, Remove, Back to your saved logo', 'Look › Brand'], ['Cover photo: Upload, Remove, Back to your saved photo', 'Top of page › Hero (MOVED; it also leads the slideshow)']]],
  ['4', 'Hero (Timetable only)', [['Classes of the day · Photo tiles, Reset to style default', 'Top of page › Hero'], ['NEW: Slideshow: the cover photo first, then 2 to 4 more (add, reorder, remove)', 'Top of page › Hero'], ['NEW: Class tabs, which class types have a photo, links to set the rest', 'Top of page › Hero']]],
  ['5', 'Your words', [['Headline', 'Top of page › Headline and the line under it'], ['Line under the headline', 'Top of page › Headline and the line under it'], ['Statement (and “About is off… Turn on About”)', 'Sections › About (MOVED)'], ['Section headings: About label', 'Sections › About'], ['Schedule title', 'Sections › Schedule'], ['Classes label, Classes title', 'Sections › Classes'], ['Prices label, Prices title', 'Sections › Prices'], ['Location, Hours, Contact, Affiliations labels', 'Sections › Location and contact']]],
  ['6', 'Sections', [['Menu bar, Hero (locked)', 'Sections › Order (the order line)'], ['Right after the hero: About · Schedule, Reset to default', 'Sections › Order'], ['About on/off and Show the numbers', 'Sections › About'], ['Classes on/off', 'Sections › Classes'], ['Schedule, Prices, Location and contact (locked)', 'each its own card in Sections, marked Always shown']]],
  ['7', 'Schedule', [['Classes before “Show more”', 'Sections › Schedule'], ['Class filter', 'Sections › Schedule'], ['Row size', 'Sections › Schedule'], ['Days shown note', 'Sections › Schedule']]],
  ['8', 'Contact details', [['WhatsApp, Instagram, TikTok, Phone', 'Contact & links › Contact details']]],
  ['9', 'Prices', [['Featured switch per product (stops at 3)', 'Sections › Prices'], ['Edit: Label, What you get', 'Sections › Prices'], ['Behind See all prices fold; search past 8', 'Sections › Prices (unchanged, not drawn here: Barrio has 5)']]],
  ['10', 'Links list', [['Its address', 'Contact & links › Links list'], ['One line', 'Contact & links › Links list'], ['Zana’s 8 buttons: move up/down, show switch', 'Contact & links › Links list'], ['Your links (up to 3): name, web address, remove, Add a link', 'Contact & links › Links list']]],
  ['11', 'Content pages', [['Page picker (now a Page dropdown with 2 or 3 pages, none with 1), Add a page', 'Pages › Content pages'], ['Title, Hero photo, Text (Heading, Bold, Link, Plain text), side photo and its text, Delete', 'Pages › Content pages']]],
  ['12', 'Privacy Policy and Terms', [['Show each Document in the footer', 'Pages › Privacy Policy and Terms']]],
  ['13', 'Spacing and type size', [['Spacing, Headline size, each with Reset', 'Look › Spacing and type size']]],
  ['14', 'Effects', [['Fade and rise, Book button follows you, Menu bar change', 'Look › Effects']]],
  ['·', 'Around the cards', [['Title, intro, Publish', 'kept, above the tabs'], ['Summary bar and Reset all to style defaults', 'kept, above the tabs'], ['Refusal alert after Publish', 'kept, above the tabs; a refusal also opens the tab its field is on (NEW)'], ['Preview: Phone · Laptop, Showing: Page · Links list · Content page', 'kept, beside the tabs; Contact & links opens on the Links list, Pages on the content page (NEW)'], ['Phone: Settings · Preview bar at the foot', 'kept'], ['Leave dialog (Publish, Keep editing, Discard) and the kept-draft offer', 'kept, not drawn here']]]
];
/* A row's tab, as a link that opens it with its bar stuck at the top, its content right under it. */
function toLink(t) {
  var name = t.split(' › ')[0], tab = TABS.filter(function (x) { return x.n === name; })[0];
  return tab ? '<button type="button" class="lnk" style="min-height:28px;font-size:14px;text-align:left" data-act="goTab" data-arg="' + tab.id + '">' + esc(t) + '</button>' : esc(t);
}
function mapView() {
  return '<div class="map"><h1>Where every control went</h1><p>Today’s customizer draws 14 numbered cards in one column (PageCustomizer.tsx, Groups.tsx on Phoenix main). Here is each control and the tab and card it lands in. Nothing is dropped.</p>' +
    '<table class="mapt"><thead><tr><th>#</th><th>Today’s card</th><th>Control</th><th>Lands in</th></tr></thead><tbody>' +
    MAP.map(function (g) { return g[2].map(function (r, i) { return '<tr><td class="n">' + (i ? '' : g[0]) + '</td><td class="card0">' + (i ? '' : esc(g[1])) + '</td><td>' + esc(r[0]) + '</td><td class="to">' + toLink(r[1]) + '</td></tr>'; }).join(''); }).join('') + '</tbody></table>' +
    '<div class="qs"><h2>Changed from the brief, and why</h2><ul>' +
    '<li><b>Contact details sit with the Links list</b> (tab “Contact & links”), not with the page address alone: four of the links list’s buttons show only once their detail is filled in, and today that sends her to another card (“Fill in WhatsApp under Contact details”). Now the field is right above the button.</li>' +
    '<li><b>The page address joins them</b>, since the links list’s own address is built from it. That leaves a short last tab, <b>Pages</b>: content pages and the Privacy Policy and Terms, both pages linked from the footer.</li>' +
    '<li><b>The cover photo moves from Brand to Top of page</b>: it is the hero’s photo (or the band under Classes of the day), so it sits beside the hero it belongs to.</li>' +
    '<li><b>“Your words” is split</b>: headline and line under it go to Top of page; the statement and each section heading go into that section’s own card in Sections. The About switch and its statement are now in one card, so “About is off, Turn on About” is no longer needed across cards.</li>' +
    '<li><b>“What shows” is named Sections</b>, the word the card and the page already use; each section is a card in the page’s order, with Always shown where it cannot be hidden.</li>' +
    '<li><b>Switching tabs never moves the tab bar</b>: it stays stuck at the top while you scroll, a tab tapped there starts right under it, and <b>tapping the tab you are already on scrolls smoothly back to the top of its content</b>, the bar staying stuck, as iOS tab bars do.</li>' +
    '<li><b>Daniel, 2026-12-11:</b> a thin line above the stuck tab bar fills as you scroll down the tab (it shows where you are; it is not tappable), and tapping the tab you are on takes you back to its top. <b>Publish is pinned at the foot, on a laptop and a phone</b>, while anything is unpublished: “3 changes not published · Publish” (ES “3 cambios sin publicar · Publicar”), along the bottom of the settings column on a laptop (never over the preview) and at the window’s foot on a phone; gone with nothing to publish, and the only Publish on the screen. The settings end its height plus a gap lower while it shows, and a focused field scrolls above it, so nothing hides behind it. <b>The Pages tab picks the page with a Page dropdown</b> (ES “Página”) once there are 2 or 3, with Add a page beside it until there are 3. No Save button or draft versions: a later card.</li>' +
    '<li><b>Each tab carries a count</b> of its unpublished changes, so a change made on another tab is never lost from sight.</li></ul></div>' +
    '<div class="qs"><h2>Daniel’s answers, 2026-12-11: “Yes, all four”</h2><ol>' +
    '<li><b>Slideshow and Class tabs are offered in every style</b>, Calm and Mono included (today they offer only Photo).</li>' +
    '<li><b>The slideshow’s first photo is the cover photo</b>, then 2 to 4 more after it: the fewest is the cover and 2, the most the cover and 4. The cover is one photo, shared with Photo and Classes of the day.</li>' +
    '<li><b>Class tabs</b> fall back to the cover photo with fewer than 2 class types with a photo, and leave out a class type with no class in the next 7 days.</li>' +
    '<li><b>The screen opens on Top of page</b>, the hero and headline first.</li></ol>' +
    '<p style="margin:10px 0 0;font-size:14px;color:var(--t2)">Spanish tab names, for the build: Aspecto · Inicio de la página · Secciones · Contacto y enlaces · Páginas. The customizer shows one language at a time, so this page draws English only.</p></div></div>';
}

function labs() {
  return '<div class="labs" id="labs"><b>Labs · mockup</b><span class="lw">The customizer’s 14 cards in five tabs. Nothing is saved.</span><span class="sp"></span>' +
    '<span class="seg2">' + [['proposed', 'Proposed'], ['map', 'Where it went']].map(function (o) { return '<button type="button" aria-pressed="' + (V.show === o[0]) + '" data-act="show" data-arg="' + o[0] + '">' + o[1] + '</button>'; }).join('') + '</span>' +
    '<label><input type="checkbox" data-act="mark"' + (V.mark ? ' checked' : '') + '> Marks</label><label class="lw"><input type="checkbox" data-act="still"' + (V.still ? ' checked' : '') + '> Less motion</label></div>';
}

/* Where the tab bar sits in the scroll before it sticks: past it, the bar is stuck at the top. */
function barRest(main) { var m = document.getElementById('tabmark'); return m ? m.getBoundingClientRect().top - main.getBoundingClientRect().top + main.scrollTop : 0; }
function draw() {
  var main = document.getElementById('main'), top = main ? main.scrollTop : 0;
  var tabsEl = document.querySelector('.tabs'), tabsLeft = tabsEl ? tabsEl.scrollLeft : 0;
  var si = document.getElementById('scrollin'), stop = si ? si.scrollTop : 0;
  document.body.classList.toggle('nomark', !V.mark);
  document.body.classList.toggle('still', V.still);
  document.getElementById('app').innerHTML = labs() + shell(V.show === 'map' ? mapView() : customizer()) + (V.toast ? '<div class="toast" role="status">' + esc(V.toast) + '</div>' : '');
  document.documentElement.style.setProperty('--labs-h', document.getElementById('labs').offsetHeight + 'px');
  main = document.getElementById('main');
  var panel = document.getElementById('tabpanel'), bar = document.getElementById('tabsbar');
  /* The panel is never shorter than the room under the stuck bar, so the bar can always stay stuck. */
  if (panel && bar && main) panel.style.minHeight = Math.max(0, main.clientHeight - bar.offsetHeight) + 'px';
  if (main) {
    var jump = V.tabJump; V.tabJump = null;
    if (jump && bar) {
      /* A tab tapped while the bar is stuck keeps it stuck, the new tab starting right under it;
         above that, nothing moves. From Where it went, the bar lands stuck. */
      var rest = barRest(main);
      main.scrollTop = jump === 'stick' || top > rest ? rest : top;
    } else main.scrollTop = top;
  }
  tabsEl = document.querySelector('.tabs');
  if (tabsEl) {
    /* The phone's sideways row stays where it was, and shows the chosen tab whole. */
    tabsEl.scrollLeft = tabsLeft;
    var on = tabsEl.querySelector('[aria-selected=true]');
    if (on) { var l = on.offsetLeft - tabsEl.offsetLeft, r = l + on.offsetWidth; if (l < tabsEl.scrollLeft) tabsEl.scrollLeft = l; else if (r > tabsEl.scrollLeft + tabsEl.clientWidth) tabsEl.scrollLeft = r - tabsEl.clientWidth; }
  }
  fit();
  si = document.getElementById('scrollin'); if (si) si.scrollTop = stop;
}
var pvTimer;
function light() {
  document.querySelectorAll('.pubrow').forEach(function (pr) { pr.outerHTML = pubRow(pr.classList.contains('in-col') ? 'in-col' : 'in-foot'); });
  clear();
  /* While she types: the preview, the counts and the summary, never the field she is in. */
  clearTimeout(pvTimer);
  pvTimer = setTimeout(function () {
    var pcol = document.getElementById('pcol'); if (!pcol) return;
    var si = document.getElementById('scrollin'), stop = si ? si.scrollTop : 0;
    pcol.innerHTML = previewPane(); fit();
    si = document.getElementById('scrollin'); if (si) si.scrollTop = stop;
  }, 200);
  document.querySelectorAll('.tab').forEach(function (b, i) {
    var n = diffCount(TABS[i].keys), c = b.querySelector('.count');
    if (n && !c) { c = document.createElement('span'); c.className = 'count'; b.appendChild(c); }
    if (c) { if (n) c.textContent = n; else c.remove(); }
  });
  document.querySelectorAll('[data-room]').forEach(function (el) {
    var path = el.getAttribute('data-room'), max = +el.getAttribute('data-max'); if (!max) return;
    var r = room(get(path), max); el.textContent = r.err || [el.getAttribute('data-pre'), r.help].filter(Boolean).join(' '); el.classList.toggle('err', !!r.err);
  });
  var a = 'zana.fit/' + (S.handle.trim() || 'b/4f1c9a');
  document.querySelectorAll('[data-live=addr]').forEach(function (el) { el.textContent = a; });
  document.querySelectorAll('[data-live=laddr]').forEach(function (el) { el.textContent = a + '/links'; });
}
function get(path) { return path.split('.').reduce(function (o, k) { return o == null ? o : o[k]; }, S); }
function set(path, v) { var ks = path.split('.'), o = S; for (var i = 0; i < ks.length - 1; i++) { if (o[ks[i]] == null) o[ks[i]] = {}; o = o[ks[i]]; } o[ks[ks.length - 1]] = v; }
var tTimer;
function toast(t) { V.toast = t; clearTimeout(tTimer); tTimer = setTimeout(function () { V.toast = null; draw(); }, 3800); }
function swap(arr, i, by) { var j = i + by; if (j < 0 || j >= arr.length) return; var x = arr[i]; arr[i] = arr[j]; arr[j] = x; }
var LIB = ['box-ropes', 'box-floor', 'gym-floor', 'yoga-room', 'trainer-client', 'yoga-class', 'gym-spin', 'box-rig'];

var ACT = {
  tab: function (a) { V.tab = a; V.slideStop = false; V.stopped = null; if (a === 'links') V.target = 'links'; else if (a === 'pages' && S.pages.length) V.target = 'content'; else V.target = 'page'; V.tabJump = V.tabJump || 'keep'; },
  goTab: function (a) { V.show = 'proposed'; V.tabJump = 'stick'; ACT.tab(a); },
  show: function (a) { V.show = a; }, view: function (a) { V.view = a; }, device: function (a) { V.device = a; }, target: function (a) { V.target = a; },
  style: function (a) { S.style = a; }, color: function (a) { S.color = a; },
  logo: function (a) { S.logo = a === 'up'; if (a === 'up') toast('A file picker opens. Here, Barrio’s logo comes back.'); },
  spacing: function (a) { S.spacing = !a || a === own().spacing ? '' : a; }, size: function (a) { S.size = !a || a === own().size ? '' : a; },
  fx: function (a) { var i = S.effectsOff.indexOf(a); if (i >= 0) S.effectsOff.splice(i, 1); else S.effectsOff.push(a); },
  hero: function (a) { S.hero = a === 'reset' || a === own().hero ? '' : a; V.slideStop = false; },
  cover: function (a) { S.cover = a === 'up' ? (S.cover === 'box-rig' ? 'gym-floor' : 'box-rig') : null; if (a === 'up') toast('A file picker opens. Here, a sample photo is used.'); },
  slideMove: function (a) { var p = a.split(':'); swap(S.slides, +p[0], +p[1]); V.slideStop = false; },
  slideDel: function (a) { if (S.slides.length <= 2) { V.slideStop = true; return; } S.slides.splice(+a, 1); V.slideStop = false; },
  slideAdd: function () { var next = LIB.filter(function (p) { return p !== S.cover && S.slides.indexOf(p) < 0; })[0]; if (next && S.slides.length < 4) S.slides.push(next); V.slideStop = false; toast('A file picker opens. Here, a sample photo is added.'); },
  first: function (a) { S.first = a; },
  secOff: function (a) { var i = S.sectionsOff.indexOf(a); if (i >= 0) S.sectionsOff.splice(i, 1); else S.sectionsOff.push(a); },
  figures: function () { if (S.sectionsOff.indexOf('statement') >= 0) return; S.figures = !S.figures; },
  rows: function (a) { S.scheduleRows = a; }, chips: function (a) { S.classFilter = a === 'on'; }, rowSize: function (a) { S.rowSize = a; },
  feat: function (a) { var p = S.products[+a], n = S.products.filter(function (x) { return x.featured; }).length; if (!p.featured && n >= 3) { V.stopped = +a; return; } p.featured = !p.featured; V.stopped = null; },
  pedit: function (a) { V.editing = V.editing === +a ? null : +a; },
  bmove: function (a) { var p = a.split(':'); swap(S.buttons, +p[0], +p[1]); V.target = 'links'; },
  bon: function (a) { S.buttons[+a].on = !S.buttons[+a].on; V.target = 'links'; },
  ldel: function (a) { S.ownLinks.splice(+a, 1); V.target = 'links'; }, ladd: function () { S.ownLinks.push({ name: '', url: '' }); V.target = 'links'; },
  pgPick: function (a) { V.page = +a; V.target = 'content'; },
  pgAdd: function () { S.pages.push({ key: 'new' + Date.now(), title: '', body: '<p></p>', side: '', hero: null, photo: null }); V.page = S.pages.length - 1; V.target = 'content'; },
  pgDel: function () { S.pages.splice(V.page, 1); V.page = 0; V.target = S.pages.length ? 'content' : 'page'; },
  pgHero: function (a) { S.pages[V.page].hero = a === 'up' ? 'yoga-garden' : null; }, pgPhoto: function (a) { S.pages[V.page].photo = a === 'up' ? 'coach-woman' : null; },
  doc: function (a) { S.docs[+a].on = !S.docs[+a].on; },
  resetAll: function () { S.hero = ''; S.spacing = ''; S.size = ''; S.effectsOff = []; },
  publish: function () { SAVED = copy(S); toast('Published. Your page shows it now.'); },
  toast: function (a) { toast(a); },
  mark: function () { V.mark = !V.mark; }, still: function () { V.still = !V.still; }
};
document.addEventListener('click', function (e) {
  var el = e.target.closest('[data-act]'); if (!el) return;
  if (el.tagName === 'INPUT') { ACT[el.getAttribute('data-act')](); draw(); return; }
  e.preventDefault();
  /* The tab she is already on, tapped again: back up to the top of its content, the bar staying stuck (as iOS tab bars do). */
  if (el.getAttribute('data-act') === 'tab' && el.getAttribute('data-arg') === V.tab) {
    var mn = document.getElementById('main'), rest = mn ? barRest(mn) : 0;
    if (mn && mn.scrollTop > rest) mn.scrollTo({ top: rest, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    return;
  }
  var f = ACT[el.getAttribute('data-act')];
  if (f) { f(el.getAttribute('data-arg')); draw(); }
});
document.addEventListener('input', function (e) {
  var el = e.target, path = el.getAttribute('data-bind');
  if (el.hasAttribute('data-rich')) { S.pages[+el.getAttribute('data-rich')].body = el.innerHTML; light(); return; }
  if (!path) return;
  var v = el.value;
  if (path === 'color') { v = v.trim(); v = v === '' || v[0] === '#' ? v.toUpperCase() : '#' + v.toUpperCase(); S.color = v; document.querySelectorAll('[data-bind=color]').forEach(function (o) { if (o !== el) o.value = o.type === 'color' ? (/^#[0-9A-F]{6}$/i.test(v) ? v.toLowerCase() : o.value) : v; }); light(); return; }
  if (path === 'handle') { v = v.toLowerCase().replace(/\s+/g, '-'); if (v !== el.value) el.value = v; }
  set(path, v); light();
});
document.addEventListener('change', function (e) { if (e.target.getAttribute('data-pick') === 'page') { ACT.pgPick(e.target.value); draw(); return; } if (e.target.tagName === 'SELECT') { set(e.target.getAttribute('data-bind'), e.target.value); draw(); } });
window.addEventListener('resize', function () { clearTimeout(pvTimer); pvTimer = setTimeout(draw, 120); });

/* The hero's own clock: the slideshow and the class tabs move on without redrawing anything else. */
setInterval(function () {
  if (V.still) return;
  var h = heroNow(); if (h !== 'slideshow' && h !== 'classtabs') return;
  var film = document.querySelector('.bp .film'); if (!film) return;
  var sl = film.querySelectorAll('.sl'); if (sl.length < 2) return;
  V.slide++;
  var k = V.slide % sl.length;
  sl.forEach(function (s, i) { s.classList.toggle('on', i === k); });
  if (h === 'classtabs') {
    var tp = tabPhotos();
    film.querySelectorAll('.ctabs span').forEach(function (s, i) { s.classList.toggle('on', i === k); s.innerHTML = esc(tp[i].n) + (i === k ? '<i></i>' : ''); });
    var w = film.querySelector('[data-when]'); if (w) w.textContent = tp[k].n + ' · next ' + tp[k].next;
  }
}, 5500);

/* Nothing hides behind the Publish bar [Daniel: "make sure the configs can't get hidden behind the button"]: while it shows,
   the column ends its height plus a gap lower, and a focused field scrolls clear of it (and of the stuck tab bar). */
function clear() {
  var main = document.getElementById('main'), cz = document.querySelector('.cz'); if (!main || !cz) return;
  var col = document.querySelector('.pubrow.in-col'), foot = document.querySelector('.czfoot'), tb = document.getElementById('tabsbar');
  var colOn = col && !col.hidden && col.offsetHeight > 0, footOn = foot && foot.offsetHeight > 0;
  var gap = 16, bottom = colOn ? col.offsetHeight + 12 + gap : footOn ? foot.offsetHeight + gap : gap;
  cz.style.paddingBottom = (footOn ? foot.offsetHeight + gap : 40) + 'px';
  main.style.scrollPaddingBottom = bottom + 'px';
  main.style.scrollPaddingTop = (tb ? tb.offsetHeight + 8 : 0) + 'px';
}
document.addEventListener('focusin', function (e) {
  /* A field she lands on sits above the bar, never under it. */
  var el = e.target; if (!el.matches || !el.matches('input,select,textarea,[contenteditable]')) return;
  var main = document.getElementById('main'); if (!main) return;
  setTimeout(function () {
    var r = el.getBoundingClientRect(), m = main.getBoundingClientRect(), pad = parseFloat(main.style.scrollPaddingBottom) || 0;
    var over = r.bottom - (m.bottom - pad); if (over > 0) main.scrollTop += over;
  }, 0);
});
/* The line fills as she scrolls down the tab. */
function track() {
  var main = document.getElementById('main'), fill = document.getElementById('scrollfill');
  if (!main || !fill) return;
  var rest = barRest(main), down = Math.max(0, main.scrollTop - rest), room = main.scrollHeight - main.clientHeight - rest;
  fill.style.width = (room > 0 ? Math.min(100, down / room * 100) : 0) + '%';
}
document.addEventListener('scroll', track, true);
var drawOnce = draw;
draw = function () { drawOnce(); clear(); track(); };
draw();
})();
