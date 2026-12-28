'use strict';
// Record archive homepage.
// Behance / App Store linki: her projede "link": { "type": "behance" | "store", "url": "" }.
// url boşsa buton gizli kalır; linki yapıştırınca proje sayfasının üstünde ve ana sayfada görünür. Content (translations, projects) carried over from portfolio.js.
const translations = {
  "tr": {
    "skip": "İşlere geç",
    "work": "İşler",
    "about": "Hakkımda",
    "contact": "İletişim",
    "edition": "PORTFOLYO",
    "intro": "Tasarımcı & Art Director",
    "selected": "Uygulamalar & görsel denemeler",
    "archive": "Projeler",
    "drag": "Sürükle",
    "note": "D’S Damat, Kolpa AI ve Lumio kapakları yapay zekâ ile üretildi.",
    "brandWork": "Marka işleri",
    "dsPosts": "Postlar",
    "dsReelsNote": "Oynatmak için kaydır; ses için hoparlöre dokun",
    "igFollow": "Takip et",
    "storeLink": "App Store’da indir",
    "behanceLink": "Behance’te gör",
    "webSliders": "Web sitesi slider’ları",
    "film": "Film",
    "banner": "Banner",
    "packaging": "Ambalaj",
    "credits": "Ekip",
    "crProd": "Prodüksiyon",
    "crDir": "Yönetmen",
    "crDop": "Görüntü yönetmeni",
    "crCd": "Kreatif direktör",
    "crEdit": "Kurgu",
    "crTalent": "Oyuncular",
    "yatsanNote": "Altavia’da Yatsan için üretildi. Bazı ürün sahneleri yapay zekâ ile üretildi.",
    "dsNote": "Altavia’da D’S Damat için üretildi. Görseller ve videolar yapay zekâ ile üretildi; 12 posttan 6’sı ve 5 reels.",
    "brandTitle": "Çalıştığım<br> markalar",
    "independentLink": "Kişisel projeler ↓",
    "apps": "Kendi uygulamam",
    "statement": "Tasarımcı &<br> Art Director",
    "bio": "Altavia Dekatlon’da Junior Art Director olarak markaların 360° kampanyalarında sanat yönetimi ve görsel üretim üstleniyorum. Kampanya fikirlerini AI destekli görsel ve hareketli içeriklerle dijital reklam ve sosyal medya kanallarına taşıyorum.",
    "bio2": "Kolpa AI ve Lumio, tasarlayıp geliştirdiğim kendi uygulamalarım.",
    "cv": "Özgeçmişi indir ↗︎",
    "experience": "Deneyim",
    "visual": "Görsel Tasarımcı",
    "digital": "Dijital Tasarımcı",
    "brand": "Freelance Marka Tasarımcısı",
    "brands": "Diğer marka işleri: Odeabank.",
    "practice": "Çalışma alanları",
    "art": "Sanat yönetimi",
    "ai": "AI görsel üretimi",
    "motion": "Hareketli grafik & kurgu",
    "products": "Uygulama tasarımı",
    "visualStudy": "Görsel deneme",
    "p1": "Kampanya ve sosyal medya tasarımı.",
    "p2": "Yapay zekâ ile görsel ve video üretimi.",
    "p3": "Hareketli grafik ve video kurgu.",
    "p4": "Arayüz tasarımı ve SwiftUI geliştirme.",
    "lab": "Lab",
    "labTitle": "Kendi<br> araçlarım",
    "labIntro": "Ajanstaki üretimi hızlandırmak için yazdığım eklentiler ve araçlar.",
    "lab1": "After Effects için yapay zekâ paneli. Türkçe yazılan isteği ExtendScript koduna çevirip seçili katmana uygular.",
    "lab1t": "Geliştiriliyor",
    "lab2": "Ajans kampanyaları için Photoshop eklentileri. Google Sheets’ten haftalık şablonlara metin ve görsel aktarır; post formatını Content-Aware Fill ile story’ye çevirir.",
    "lab2t": "Ajansta kullanımda",
    "lab3": "Kendi geliştirdiğim macOS temizlik ve bakım uygulaması.",
    "lab3t": "Kişisel uygulama",
    "lab4": "Yapay zekâ ile video ve görsel üretimi için 18 gruptan oluşan 304 komutluk prompt kütüphanesi ve komut seçerek prompt kuran araç.",
    "lab4t": "Kişisel araç",
    "wellaFeed": "Profil görünümü",
    "wellaNote": "Altavia’da Wella Professionals Türkiye için üretildi. Görseller ve videolar yapay zekâ ile üretildi.",
    "instaLink": "Instagram’da gör",
    "hello": "Bana yaz",
    "cvShort": "Özgeçmiş ↓",
    "top": "Başa dön ↑",
    "close": "Kapat ×",
    "next": "Sonraki proje →",
    "roleLabel": "Rolüm",
    "focusLabel": "Kapsam"
  },
  "en": {
    "skip": "Skip to work",
    "work": "Work",
    "about": "About",
    "contact": "Contact",
    "edition": "PORTFOLIO",
    "intro": "Designer & Art Director",
    "selected": "Apps & visual studies",
    "archive": "Projects",
    "drag": "Drag",
    "note": "The D’S Damat, Kolpa AI and Lumio covers were created with AI.",
    "brandWork": "Brand work",
    "dsPosts": "Posts",
    "dsReelsNote": "Scroll to play; tap the speaker for sound",
    "igFollow": "Follow",
    "storeLink": "Download on the App Store",
    "behanceLink": "View on Behance",
    "webSliders": "Website sliders",
    "film": "Film",
    "banner": "Banner",
    "packaging": "Packaging",
    "credits": "Credits",
    "crProd": "Production",
    "crDir": "Directors",
    "crDop": "Director of photography",
    "crCd": "Creative direction",
    "crEdit": "Editing",
    "crTalent": "Talent",
    "yatsanNote": "Made for Yatsan at Altavia. Some product scenes were created with AI.",
    "dsNote": "Made for D’S Damat at Altavia. Images and videos were created with AI; 6 of the 12 posts and 5 reels.",
    "brandTitle": "Brands I’ve<br> worked with",
    "independentLink": "Personal projects ↓",
    "apps": "My own app",
    "statement": "Designer &<br> Art Director",
    "bio": "As a Junior Art Director at Altavia Dekatlon, I work across art direction and visual production for integrated brand campaigns. I bring campaign concepts to digital advertising and social channels through AI-assisted imagery and motion.",
    "bio2": "Kolpa AI and Lumio are my own apps, which I design and develop.",
    "cv": "Download résumé ↗︎",
    "experience": "Experience",
    "visual": "Visual Designer",
    "digital": "Digital Designer",
    "brand": "Freelance Brand Designer",
    "brands": "Other brand work: Odeabank.",
    "practice": "What I do",
    "art": "Art direction",
    "ai": "AI image creation",
    "motion": "Motion & editing",
    "products": "App design",
    "visualStudy": "Visual study",
    "p1": "Campaign and social media design.",
    "p2": "Images and video created with AI.",
    "p3": "Motion graphics and video editing.",
    "p4": "Interface design and SwiftUI development.",
    "lab": "Lab",
    "labTitle": "Tools<br> I build",
    "labIntro": "Plugins and tools I write to speed up production at the agency.",
    "lab1": "An AI panel for After Effects. It turns a plain-language request into ExtendScript and applies it to the selected layer.",
    "lab1t": "In progress",
    "lab2": "Photoshop plugins for agency campaigns. They pull copy and images from Google Sheets into weekly templates and turn post formats into stories with Content-Aware Fill.",
    "lab2t": "In use at the agency",
    "lab3": "A macOS cleaning and maintenance app I develop.",
    "lab3t": "Personal app",
    "lab4": "A 304-command prompt library in 18 groups for AI video and image generation, plus a tool that builds prompts from selected commands.",
    "lab4t": "Personal tool",
    "wellaFeed": "Profile view",
    "wellaNote": "Made for Wella Professionals Turkey at Altavia. Images and videos were created with AI.",
    "instaLink": "View on Instagram",
    "hello": "Get in touch",
    "cvShort": "Résumé ↓",
    "top": "Back to top ↑",
    "close": "Close ×",
    "next": "Next project →",
    "roleLabel": "My role",
    "focusLabel": "Scope"
  }
};
// Proje verisi data/projects.js dosyasından gelir (admin paneli bu dosyayı düzenler).
const DATA = window.PORTFOLIO || { categories: [], projects: [] };
const projects = DATA.projects.filter(p => !p.hidden);
const extra = projects.map(p => ({ kind: p.kind, status: p.status, cat: p.cat }));
const featuredIds = new Set([
  'ds-damat', 'yatsan', 'koton', 'wella', 'tetra-pak', 'reality',
  'kolpa', 'lumio', 'dreamroll', 'smart-locker', 'imece', 'kakule',
  'tus-bodrum', 'kasten', 'miu-miu'
]);
const allIndices = projects.map((_, i) => i);
const featuredIndices = allIndices.filter(i => featuredIds.has(projects[i].media));
const initialIndices = featuredIndices.length ? featuredIndices : allIndices;
let galleryIndices = initialIndices;

// Strings added for the record-archive homepage.
Object.assign(translations.tr, {
  typeLabel: 'Tür', yearLabel: 'Yıl', statusLabel: 'Durum',
  summaryLabel: 'Proje', nextLabel: 'Sıradaki', selectedWork: 'Seçili işler', allWork: 'Tüm işler',
  hint: '← → gez · Enter ile aç', flip: 'Çevir',
  introLine: 'İstanbul’da çalışan tasarımcı ve art director. Marka kampanyaları, yapay zekâ ile görsel ve video, uygulama tasarımı.',
  open: 'Projeyi aç', openShort: 'Aç', indexTitle: 'Dizin', indexJump: 'Dizin ↓', indexAll: 'Tümü', works: 'iş',
  copy: 'Kopyala', copied: 'Kopyalandı',
  pageTitle: 'Berat Erdoğan — Tasarımcı & Art Director',
  pageDesc: 'İstanbul’da çalışan tasarımcı ve art director Berat Erdoğan’ın portfolyosu: marka kampanyaları, yapay zekâ ile görsel ve video, uygulama tasarımı.'
});
Object.assign(translations.en, {
  typeLabel: 'Type', yearLabel: 'Year', statusLabel: 'Status',
  summaryLabel: 'Project', nextLabel: 'Up next', selectedWork: 'Selected work', allWork: 'All work',
  hint: '← → browse · Enter to open', flip: 'Flip',
  introLine: 'Designer and art director based in Istanbul. Brand campaigns, AI image and video, app design.',
  open: 'Open project', openShort: 'Open', indexTitle: 'Index', indexJump: 'Index ↓', indexAll: 'All', works: 'projects',
  copy: 'Copy', copied: 'Copied',
  pageTitle: 'Berat Erdoğan — Designer & Art Director',
  pageDesc: 'Portfolio of Berat Erdoğan, a designer and art director based in Istanbul: brand campaigns, AI image and video, app design.'
});

const categories = DATA.categories.filter(c => extra.some(x => x.cat === c.id));

const RECORD = 'assets/vinyl/vinyl-record.webp';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const gs = window.gsap;
const ST = window.ScrollTrigger;
const Flip = window.Flip;
const Split = window.SplitText;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const moving = () => !!gs && !reduce.matches;
// Let the record settle gradually after the initial motion.
const recordSlide = { duration: .46, ease: '.25,.03,.22,1' };
const recordFlip = { duration: .62, ease: '.32,.02,.22,1' };
if (gs) {
  [ST, Flip, Split, window.CustomEase].filter(Boolean).forEach(p => gs.registerPlugin(p));
  window.CustomEase?.create('energy', '.32,.72,0,1');
  window.CustomEase?.create('recordSlide', recordSlide.ease);
  window.CustomEase?.create('recordFlip', recordFlip.ease);
  document.documentElement.classList.add('gsap');
}
const ease = window.CustomEase ? 'energy' : 'power3.out';
const slideEase = window.CustomEase ? 'recordSlide' : 'power2.inOut';
const flipEase = window.CustomEase ? 'recordFlip' : 'power2.inOut';

const stage = $('.stage');
const dialog = $('#production');
const pickup = $('.pickup');
const pickupHome = pickup.parentElement;
const pickupDeck = $('.pickup-deck');
const pickupDisc = $('.pickup-disc');
const pickupLabel = $('.pickup-label');
const pickupArm = $('.pickup-arm');
// Project media (reels, posts, films…) is built the first time a project is opened,
// so posters and images of the other projects are not downloaded on the homepage.
const mediaAnchor = $('.p-note', dialog);
const renderedMedia = new Set();
// First visit: Turkish for visitors in Türkiye or with Turkish among their languages, English otherwise.
function detectLanguage() {
  try {
    const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'tr']).map(l => String(l).toLowerCase());
    if (list.some(l => l.startsWith('tr'))) return 'tr';
    if (Intl.DateTimeFormat().resolvedOptions().timeZone === 'Europe/Istanbul') return 'tr';
    return 'en';
  } catch { return 'tr'; }
}
let lang = 'tr', current = galleryIndices[0], lenis, busy = false, returnFocus, drag = null, blockClick = 0;
let visible = true, paused = false;
try { const s = localStorage.getItem('portfolio-language'); lang = s === 'tr' || s === 'en' ? s : detectLanguage(); } catch { lang = detectLanguage(); }
const slugify = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const slugOf = p => p.media || p.id || slugify(p.title);

/* Uppercase text in Turkish pages: English words would get a dotted İ ("DİRECTİON").
   Wrap known English words and brand names in lang="en" so text-transform uses English rules. */
const EN_WORD = /^(art|direction|directing|director|motion|ui|ux|ai|designer|identity|kinetic|campaign|production|creative|visual|visuals|fashion|print|social|media|instagram|editorial|illustration|animation|lumio|miu|studio|mobile|ios|liquid|interface|typography|collection|concept|film|digital|minimal|limited|edition|initiated|self|white|light|vision|i|it|is|in|with|this|identity,|direction,|motion,)$/i;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const upHTML = s => String(s).split(/(\s+|[\/,·()]+)/).map(w => EN_WORD.test(w.replace(/[.:;!?’']+$/, '')) ? '<span lang="en">' + esc(w) + '</span>' : esc(w)).join('');
const setUp = (el, s) => { el.innerHTML = upHTML(s); };

/* ---------- Build discs ---------- */
const discs = projects.map((p, i) => {
  const b = document.createElement('button');
  b.className = 'disc';
  b.type = 'button';
  b.dataset.index = i;
  b.innerHTML =
    '<span class="disc-body">' +
      '<span class="disc-face disc-front"><span class="platter"><img src="' + RECORD + '" alt="" draggable="false">' +
        '<span class="disc-label' + (p.label ? '' : ' is-sleeve') + '"><img data-src="' + esc(p.label || p.image) + '" alt="" draggable="false" decoding="async"></span><span class="disc-hole"></span></span></span>' +
      '<span class="disc-face disc-back"><img data-src="' + esc(p.image) + '" alt="" draggable="false" decoding="async"></span>' +
    '</span>';
  stage.append(b);
  return b;
});
function hydrate(i, back) {
  const d = discs[i];
  if (!d) return;
  $$(back ? 'img[data-src]' : '.disc-label img[data-src]', d).forEach(img => { img.src = img.dataset.src; img.removeAttribute('data-src'); });
}
/* ---------- Category chips ---------- */
const catNav = $('.cat-nav');
const archiveToggle = $('.archive-toggle');
const catButtons = categories.map(c => {
  const first = extra.findIndex(x => x.cat === c.id);
  const count = extra.filter(x => x.cat === c.id).length;
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'cat'; b.dataset.cat = c.id;
  b.innerHTML = '<span class="cat-name"></span><sup>' + String(count).padStart(2, '0') + '</sup>';
  b.addEventListener('click', () => { if (first > -1 && first !== current) select(first); });
  catNav.append(b);
  return b;
});
function syncCats() {
  const showingAll = galleryIndices === allIndices && initialIndices !== allIndices;
  archiveToggle.hidden = initialIndices.length === allIndices.length;
  archiveToggle.setAttribute('aria-expanded', String(showingAll));
  archiveToggle.textContent = translations[lang][showingAll ? 'selectedWork' : 'allWork'];
  catNav.hidden = !showingAll;
  catNav.setAttribute('aria-label', lang === 'tr' ? 'Kategoriler' : 'Categories');
  catButtons.forEach((b, k) => {
    $('.cat-name', b).textContent = categories[k][lang];
    b.setAttribute('aria-pressed', String(extra[current].cat === categories[k].id));
  });
}
archiveToggle.addEventListener('click', () => {
  galleryIndices = galleryIndices === allIndices ? initialIndices : allIndices;
  select(galleryIndices.includes(current) ? current : galleryIndices[0], false);
});
const spins = gs ? discs.map(d => gs.to($('.platter', d), { rotation: '+=360', duration: 48, repeat: -1, ease: 'none', paused: true })) : [];
const pickupSpin = gs?.to($('.pickup-platter'), { rotation: 360, duration: 4.2, repeat: -1, ease: 'none', paused: true });

function syncSpin() {
  const run = moving() && visible && !paused && !document.hidden && !dialog.open && !drag?.active;
  spins.forEach((t, i) => (run && i === current ? t.play() : t.pause()));
  const btn = $('.motion-toggle');
  btn.disabled = reduce.matches || !gs;
  btn.setAttribute('aria-pressed', String(paused));
  btn.textContent = paused ? '▷' : 'Ⅱ';
  const label = reduce.matches ? (lang === 'tr' ? 'Azaltılmış hareket açık' : 'Reduced motion is on')
    : paused ? (lang === 'tr' ? 'Plak hareketini başlat' : 'Resume record motion')
    : (lang === 'tr' ? 'Plak hareketini durdur' : 'Pause record motion');
  btn.setAttribute('aria-label', label); btn.title = label;
  syncMusic();
  queuePickup();
}
$('.motion-toggle').addEventListener('click', () => { paused = !paused; syncSpin(); });

/* ---------- Spotify: plak dönerken projenin şarkısını çal ---------- */
// Spotify iFrame API: https://developer.spotify.com/documentation/embeds/references/iframe-api
const musicBtn = $('.music-toggle');
const dock = $('.spotify-dock');
let musicOn = false, spotify = null, spotifyReady = false, loadedUrl = '', musicPlaying = false;
const hasMusic = projects.some(p => p.spotify);
if (musicBtn) musicBtn.hidden = !hasMusic;
function musicLabel() {
  if (!musicBtn) return;
  const l = musicOn ? (lang === 'tr' ? 'Müziği kapat' : 'Turn music off') : (lang === 'tr' ? 'Müziği aç' : 'Turn music on');
  musicBtn.setAttribute('aria-pressed', String(musicOn)); musicBtn.setAttribute('aria-label', l); musicBtn.title = l;
}
function loadSpotify(cb) {
  if (spotify) return cb();
  window.onSpotifyIframeApiReady = api => {
    const el = document.createElement('div'); $('.spotify-slot', dock).append(el);
    api.createController(el, { url: projects[current].spotify || projects.find(p => p.spotify).spotify, width: '100%', height: 80 }, c => {
      spotify = c;
      c.addListener('ready', () => { spotifyReady = true; cb(); });
      c.addListener('playback_update', e => { musicPlaying = !e.data.isPaused; });
    });
  };
  const s = document.createElement('script'); s.src = 'https://open.spotify.com/embed/iframe-api/v1'; s.async = true;
  s.onerror = () => { musicOn = false; dock.hidden = true; musicLabel(); };
  document.head.append(s);
}
function syncMusic() {
  if (!musicOn || !spotifyReady) return;
  const url = projects[current].spotify;
  const shouldPlay = !!url && visible && !paused && !document.hidden && !dialog.open;
  if (!shouldPlay) { if (musicPlaying) { spotify.pause(); musicPlaying = false; } return; }
  if (url !== loadedUrl) { loadedUrl = url; spotify.loadEntity(url); musicPlaying = true; setTimeout(() => { if (loadedUrl === url && musicPlaying) spotify.play(); }, 700); }
  else if (!musicPlaying) { spotify.resume(); musicPlaying = true; }
}
if (musicBtn) musicBtn.addEventListener('click', () => {
  musicOn = !musicOn; musicLabel();
  if (musicOn) {
    dock.hidden = false;
    loadSpotify(() => { loadedUrl = ''; syncMusic(); });
  } else {
    if (spotify) spotify.pause();
    musicPlaying = false;
    dock.hidden = true;
  }
});
musicLabel();
new IntersectionObserver(e => { visible = e[0].isIntersecting; syncSpin(); }, { threshold: .05 }).observe(stage);
document.addEventListener('visibilitychange', syncSpin);

/* ---------- Scroll handoff from gallery to pickup ---------- */
let pickupFrame = 0;
let pickupEntrance;
let projectPickupSource;
const easePickupSpeed = speed => gs.to(pickupSpin, { timeScale: speed, duration: .22, ease: 'power2.out', overwrite: true });
const settlePickupSpeed = gs?.delayedCall(.15, () => easePickupSpeed(1)).pause();

// The docked record sits in the top bar beside the BE© mark (on phones it takes the mark's place),
// so it never covers page content. Its seat is measured from the mark.
const root = document.documentElement;
function placePickup() {
  const bar = $('.topbar'), mark = $('.topbar-mark', bar);
  const m = mark.getBoundingClientRect(), b = bar.getBoundingClientRect();
  const size = parseFloat(getComputedStyle(root).getPropertyValue('--pickup-size')) || 36;
  const x = innerWidth <= 600 ? m.left : m.right + 20;
  root.style.setProperty('--pickup-x', Math.round(x) + 'px');
  root.style.setProperty('--pickup-y', Math.round((b.height - size) / 2) + 'px');
}
function hidePickup() {
  root.classList.remove('pickup-on');
  if (pickupEntrance) {
    pickupEntrance.kill();
    Flip.killFlipsOf(pickupDisc);
    gs.set([pickupDisc, pickupDeck, pickupArm], { clearProps: 'transform,opacity,visibility' });
    pickupEntrance = null;
  }
  pickupSpin?.pause();
  pickup.hidden = true;
}

function animatePickupArrival(source) {
  const seat = pickupDisc.getBoundingClientRect();
  const platter = $('.platter', discs[current]);
  const angle = Number(gs.getProperty(platter, 'rotation'));
  pickupSpin.progress(((angle % 360) + 360) % 360 / 360).pause();

  gs.set(pickupDisc, {
    x: source.left - seat.left,
    y: source.top - seat.top,
    scaleX: source.width / seat.width,
    scaleY: source.height / seat.height
  });
  const sourceState = Flip.getState(pickupDisc, { simple: true });
  gs.set(pickupDisc, { clearProps: 'transform' });
  const travelTime = .56;
  const flight = Flip.from(sourceState, { duration: travelTime, ease: slideEase, scale: true, simple: true });
  pickupEntrance = gs.timeline({ onComplete: queuePickup })
    .add(flight, 0)
    .from(pickupDeck, { opacity: 0, duration: .28, ease: 'power2.out', clearProps: 'opacity' }, .12)
    .fromTo(pickupArm, { rotation: -28, opacity: 0 },
      { rotation: 34, opacity: 1, duration: .23, ease: 'power2.out', clearProps: 'transform,opacity' }, travelTime);
}

function renderPickup() {
  pickupFrame = 0;
  const field = stage.getBoundingClientRect();
  const animate = moving();
  // The record stays on stage while it is fully visible and hops into the top bar
  // at the moment it would start sliding under it.
  const front = discs[current].getBoundingClientRect();
  const barBottom = $('.topbar').getBoundingClientRect().bottom;
  const show = dialog.open || (animate ? front.top <= barBottom + 4 : field.bottom <= 0);
  stage.style.setProperty('--record-retained', show && animate && Flip && !dialog.open ? 0 : 1);
  if (!show) {
    if (!pickup.hidden) hidePickup();
    return;
  }
  if (pickup.hidden) {
    const source = dialog.open ? projectPickupSource : discs[current].getBoundingClientRect();
    placePickup();
    pickup.hidden = false;
    root.classList.add('pickup-on');
    if (animate && Flip && source && source.bottom > 0 && source.top < innerHeight) animatePickupArrival(source);
  }
  if (!animate && pickupEntrance?.isActive()) pickupEntrance.progress(1);
  if (animate && !paused && !document.hidden && !pickupEntrance?.isActive()) pickupSpin?.play();
  else pickupSpin?.pause();
}

function queuePickup() {
  if (!pickupFrame) pickupFrame = requestAnimationFrame(renderPickup);
}

function watchPickupScroll(scroller, getPosition) {
  let lastPosition = getPosition();
  let lastTime = performance.now();
  scroller.addEventListener('scroll', () => {
    const position = getPosition();
    const now = performance.now();
    const distance = position - lastPosition;
    if ((scroller === dialog) === dialog.open && pickupSpin && !pickup.hidden && moving() && !paused && distance > 0) {
      const velocity = distance / Math.max(16, now - lastTime);
      easePickupSpeed(1 + Math.min(4, velocity * 2));
      settlePickupSpeed.restart(true);
    }
    lastPosition = position;
    lastTime = now;
    (scroller === dialog ? dialog : root).classList.toggle('scrolled', position > 4);
    queuePickup();
  }, { passive: true });
}
watchPickupScroll(window, () => window.scrollY);
watchPickupScroll(dialog, () => dialog.scrollTop);
window.addEventListener('resize', () => { placePickup(); queuePickup(); });
window.addEventListener('pageshow', queuePickup);

/* ---------- Layout ---------- */
const mobile = () => innerWidth <= 600;
function offsetOf(i) {
  let o = galleryIndices.indexOf(i) - galleryIndices.indexOf(current);
  const n = galleryIndices.length;
  if (o > n / 2) o -= n;
  if (o < -n / 2) o += n;
  return o;
}
function projectAtOffset(offset) {
  const position = galleryIndices.indexOf(current);
  return galleryIndices[(position + offset + galleryIndices.length) % galleryIndices.length];
}
function layout(animate = true, dx = 0) {
  discs[current].hidden = false;
  const size = discs[current].offsetWidth || 400;
  const compact = mobile();
  const gap = size * (compact ? .98 : .84);
  const duration = animate && moving() ? recordSlide.duration : 0;
  discs.forEach((d, i) => {
    const inGallery = galleryIndices.includes(i);
    d.hidden = !inGallery;
    if (!inGallery) return;
    const o = offsetOf(i), active = o === 0;
    const onStage = Math.abs(o) <= 1;
    if (Math.abs(o) <= 2) hydrate(i, active);
    d.inert = !onStage;
    const lane = Math.max(-2, Math.min(2, o));
    const x = lane * gap + dx;
    const y = -lane * size * .035;
    const rotationX = (compact ? 19 : 29) + (active ? 0 : 5);
    const rotationZ = (compact ? -8 : -12) + (active ? 0 : lane * 2);
    const scale = active ? 1 : .82;
    const opacity = active ? 1 : onStage ? .38 : 0;
    d.setAttribute('aria-current', String(active));
    d.tabIndex = active ? 0 : -1;
    d.setAttribute('aria-label', projects[i].title + (active ? '' : (lang === 'tr' ? ' — seç' : ' — select')));
    d.style.zIndex = active ? 3 : 2 - Math.abs(o);
    if (gs) {
      gs.to(d, { x, y, rotationX, rotationZ, scale, opacity, duration, ease: slideEase, overwrite: true });
    } else {
      d.style.transform = `translate3d(${x}px, ${y}px, 0) rotateZ(${rotationZ}deg) rotateX(${rotationX}deg) scale(${scale})`;
      d.style.opacity = opacity;
    }
  });
}

/* ---------- Content ---------- */
function setLink(el, p) {
  const l = p.link || {};
  el.hidden = !l.url;
  if (!l.url) { el.removeAttribute('href'); return; }
  el.href = l.url;
  $('span', el).textContent = translations[lang][l.type === 'store' ? 'storeLink' : l.type === 'instagram' ? 'instaLink' : 'behanceLink'];
}
function fillArchive() {
  const p = projects[current], d = p[lang], x = extra[current];
  const label = p.label || p.image;
  if (pickupLabel.getAttribute('src') !== label) pickupLabel.src = label;
  pickupLabel.classList.toggle('is-sleeve', !p.label);
  setUp($('.credits-title'), p.title);
  $('.c-type').textContent = x.kind[lang];
  setLink($('.c-link'), p);
  syncCats();
  $('.c-year').textContent = p.year || '—';
  $('.c-role').textContent = d.role;
  $('.c-focus').textContent = d.focus;
  setUp($('.n-summary'), d.summary);
  const position = galleryIndices.indexOf(current) + 1;
  const total = galleryIndices.length;
  $('.archive-count [data-t]').textContent = translations[lang][galleryIndices === allIndices ? 'allWork' : 'selectedWork'];
  $('.count-now').textContent = String(position).padStart(2, '0');
  $('.count-all').textContent = String(total).padStart(2, '0');
  const flipped = discs[current].classList.contains('flipped');
  $('.flip-toggle').setAttribute('aria-pressed', String(flipped));
  stage.setAttribute('aria-label', (lang === 'tr' ? 'Proje galerisi: ' : 'Project gallery: ') + p.title + ', ' + position + ' / ' + total);
  $('.pickup-open').setAttribute('aria-label', p.title + (lang === 'tr' ? ' — projeyi aç' : ' — open project'));
  $$('.index-row').forEach(r => r.toggleAttribute('data-current', +r.dataset.index === current));
}
function setFlip(d, on, animate = true) {
  d.classList.toggle('flipped', on);
  if (gs) gs.to($('.disc-body', d), {
    rotationY: on ? 180 : 0,
    duration: animate && moving() ? recordFlip.duration : 0,
    ease: flipEase,
    overwrite: true
  });
}
function select(i, animate = true) {
  setFlip(discs[current], false, animate);
  const changed = i !== current;
  current = i;
  layout(animate); fillArchive(); syncSpin();
  // The credits and summary settle in with the record instead of snapping.
  if (changed && animate && moving()) gs.fromTo(['.credits-title', '.credits-rows dd', '.note-text'], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .5, stagger: .03, ease, overwrite: true, clearProps: 'transform,opacity' });
}
function flip() {
  setFlip(discs[current], !discs[current].classList.contains('flipped'));
  $('.flip-toggle').setAttribute('aria-pressed', String(discs[current].classList.contains('flipped')));
}

/* ---------- Production view ---------- */
// Applies the current language to a freshly inserted block.
function translate(scope) {
  $$('[data-t]', scope).forEach(el => { const v = translations[lang][el.dataset.t]; if (v) el.innerHTML = v; });
  $$('[data-tr]', scope).forEach(el => { el.textContent = lang === 'en' ? el.dataset.en : el.dataset.tr; });
}
function ensureMedia(p) {
  if (renderedMedia.has(p.media) || !window.PortfolioMedia) return;
  renderedMedia.add(p.media);
  mediaAnchor.insertAdjacentHTML('beforebegin', window.PortfolioMedia.renderProject(p));
  const block = mediaAnchor.previousElementSibling;
  translate(block);
  wireReels(block);
}
function fillProduction() {
  const p = projects[current], d = p[lang], x = extra[current], n = projects[projectAtOffset(1)];
  const title = $('.p-title');
  title.innerHTML = '';
  const words = p.title.split(' ');
  const lines = p.title.length <= 9 || words.length < 2 ? [p.title] : [words.slice(0, -1).join(' '), words.at(-1)];
  lines.forEach((l, k) => { const o = document.createElement('span'), i = document.createElement('span'); o.className = 'line'; i.innerHTML = upHTML(l + (k < lines.length - 1 ? ' ' : '')); o.append(i); title.append(o); });
  $('.p-role').textContent = d.role;
  $('.p-focus').textContent = d.focus;
  $('.p-type').textContent = x.kind[lang];
  $('.p-year').textContent = p.year || '—';
  $('.p-status').textContent = x.status[lang];
  setLink($('.p-cta'), p);
  $('.p-desc').textContent = d.description;
  $('.p-now').textContent = String(galleryIndices.indexOf(current) + 1).padStart(2, '0');
  $('.p-all').textContent = String(galleryIndices.length).padStart(2, '0');
  $('.p-prev').setAttribute('aria-label', lang === 'tr' ? 'Önceki proje' : 'Previous project');
  $('.p-fwd').setAttribute('aria-label', lang === 'tr' ? 'Sonraki proje' : 'Next project');
  ensureMedia(p);
  $$('.p-media', dialog).forEach(m => { m.hidden = m.dataset.project !== p.media; if (m.hidden) $$('video', m).forEach(v => v.pause()); });
  setUp($('.p-next-title'), n.title);
  $('.p-next-label-art').classList.toggle('is-sleeve', !n.label);
  $('.p-next-label-art img').src = n.label || n.image;
  $('.p-next').setAttribute('aria-label', (lang === 'tr' ? 'Sıradaki proje: ' : 'Next project: ') + n.title);
  document.title = p.title + ' — Berat Erdoğan';
}
function revealProduction() {
  if (!moving()) return;
  gs.fromTo('.p-title .line > span', { yPercent: 110 }, { yPercent: 0, duration: 1.05, stagger: .08, ease, overwrite: true });
  gs.fromTo(['.p-lead', '.p-rows > div'], { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .05, delay: .25, ease, overwrite: true });
  gs.fromTo('.p-media:not([hidden])', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .9, delay: .45, ease, overwrite: true, clearProps: 'transform' });
}

/* History: an open project is one step in the browser history, so Back closes it
   and a link such as beraterdogan.studio/#kolpa opens that project directly. */
const projectFromHash = () => {
  let h = '';
  try { h = decodeURIComponent(location.hash.slice(1)); } catch {}
  return h ? projects.findIndex(p => slugOf(p) === h || p.id === h || slugify(p.title) === h) : -1;
};
let pushedProject = false;
function setProjectUrl(push) {
  const url = '#' + slugOf(projects[current]);
  try {
    if (push) { history.pushState({ project: true }, '', url); pushedProject = true; }
    else history.replaceState(history.state, '', url);
  } catch {}
}
function openProduction(opts = {}) {
  if (busy || dialog.open) return;
  busy = true; returnFocus = document.activeElement;
  const source = discs[current].getBoundingClientRect();
  projectPickupSource = pickup.hidden && source.bottom > 0 && source.top < innerHeight ? source : null;
  hidePickup();
  dialog.append(pickup);
  hideCursorLabel();
  fillProduction(); lenis?.stop(); root.style.overflow = 'hidden';
  dialog.showModal(); dialog.scrollTop = 0; syncSpin();
  $('.p-close').focus({ preventScroll: true });
  if (opts.history !== false) setProjectUrl(true);
  if (moving() && !opts.instant) {
    gs.fromTo(dialog, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .9, ease, onComplete: () => { dialog.style.clipPath = ''; busy = false; syncRoute(); } });
    revealProduction();
  } else busy = false;
}
function closeProduction(opts = {}) {
  if (!dialog.open || busy) return;
  // Leave through the history entry we added; popstate then runs the real close.
  if (opts.history !== false && pushedProject) { history.back(); return; }
  busy = true;
  const done = () => {
    hidePickup();
    pickupHome.insertBefore(pickup, dialog);
    dialog.close(); dialog.style.clipPath = ''; stopReels(); root.style.overflow = '';
    lenis?.start(); returnFocus?.focus({ preventScroll: true }); busy = false; syncSpin();
    document.title = translations[lang].pageTitle;
    if (opts.history !== false) { try { history.replaceState(null, '', location.pathname + location.search); } catch {} }
    syncRoute();
  };
  if (moving()) gs.to(dialog, { clipPath: 'inset(0 0 100% 0)', duration: .7, ease, onComplete: done });
  else done();
}
// Keeps the view in step with the address bar (Back / Forward, edited hash).
function syncRoute() {
  if (busy) return;
  const i = projectFromHash();
  if (i > -1) {
    if (!dialog.open) { showProject(i); openProduction({ history: false }); }
    else if (i !== current) swapProject(i, false);
  } else if (dialog.open) { pushedProject = false; closeProduction({ history: false }); }
}
window.addEventListener('popstate', () => { pushedProject = projectFromHash() > -1 && !!history.state?.project; syncRoute(); });
function showProject(i) {
  if (!galleryIndices.includes(i)) galleryIndices = allIndices;
  select(i, false);
}
// Swap the open project (arrows, "up next", Back/Forward) without closing the view.
function swapProject(i, updateUrl = true) {
  if (busy || !dialog.open || i === current) return;
  busy = true;
  const swap = () => {
    stopReels();
    showProject(i); fillProduction(); dialog.scrollTop = 0;
    if (updateUrl) setProjectUrl(false);
    gs?.set(['.p-head', '.p-info', '.p-next-disc'], { clearProps: 'all' });
    gs?.set($$('.p-media', dialog), { clearProps: 'opacity,transform' });
    revealProduction(); busy = false; syncRoute();
  };
  if (moving()) gs.to(['.p-head', '.p-info', '.p-media:not([hidden])'], { opacity: 0, duration: .22, overwrite: true, onComplete: swap });
  else swap();
}
$('.p-close').addEventListener('click', () => closeProduction());
$('.p-prev').addEventListener('click', () => swapProject(projectAtOffset(-1)));
$('.p-fwd').addEventListener('click', () => swapProject(projectAtOffset(1)));
document.addEventListener('click', e => {
  const opener = e.target.closest?.('[data-open]');
  if (opener) {
    const i = projects.findIndex(p => p.media === opener.dataset.open);
    if (i < 0 || dialog.open) return;
    e.preventDefault(); showProject(i); openProduction();
    return;
  }
  if (e.target.closest?.('[data-open-current]')) openProduction();
});
dialog.addEventListener('cancel', e => { e.preventDefault(); closeProduction(); });
dialog.addEventListener('keydown', e => {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  if (e.target.closest?.('video,input,textarea,select')) return;
  e.preventDefault();
  swapProject(projectAtOffset(e.key === 'ArrowRight' ? 1 : -1));
});
$('.p-next').addEventListener('click', () => {
  if (busy) return;
  const next = projectAtOffset(1);
  if (moving()) gs.to('.p-next-disc', { yPercent: -60, rotation: 120, duration: .45, ease, onComplete: () => swapProject(next) });
  else swapProject(next);
});
$('.pickup-open').addEventListener('click', () => {
  if (dialog.open) dialog.scrollTo({ top: 0, behavior: moving() ? 'smooth' : 'auto' });
  else openProduction();
});

/* ---------- Input ---------- */
function browseFromArrow(event, offset) {
  select(projectAtOffset(offset));
  if (event.detail > 0) stage.focus({ preventScroll: true });
}
$('.prev').addEventListener('click', e => browseFromArrow(e, -1));
$('.next').addEventListener('click', e => browseFromArrow(e, 1));
$('.flip-toggle').addEventListener('click', flip);
document.addEventListener('keydown', e => {
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || dialog.open) return;
  const browse = e.key === 'ArrowLeft' || e.key === 'ArrowRight';
  const open = e.key === ' ' || e.key === 'Spacebar' || e.key === 'Enter';
  if (!browse && !open) return;
  if (e.target.isContentEditable || e.target.closest?.('input,textarea,select')) return;
  const field = stage.getBoundingClientRect();
  if (field.top >= innerHeight * .75 || field.bottom <= 70) return;
  if (open) {
    if (e.target.closest?.('a,button:not(.disc),[role="button"],summary')) return;
    e.preventDefault();
    if (!e.repeat) openProduction();
    return;
  }
  e.preventDefault();
  if (e.target.closest?.('.disc')) stage.focus({ preventScroll: true });
  select(projectAtOffset(e.key === 'ArrowRight' ? 1 : -1));
});
discs.forEach((d, i) => d.addEventListener('click', () => {
  if (performance.now() < blockClick) return;
  if (i !== current) select(i); else openProduction();
}));
stage.addEventListener('pointerdown', e => {
  if (e.button === 0 && !e.target.closest('.gallery-arrows')) drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, active: false, frame: 0 };
});
stage.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
  if (!drag.active && Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }
  if (!drag.active && Math.abs(dx) > 9) { drag.active = true; stage.setPointerCapture(e.pointerId); stage.classList.add('dragging'); syncSpin(); }
  if (!drag.active) return;
  drag.dx = dx; blockClick = performance.now() + 450;
  if (!drag.frame) drag.frame = requestAnimationFrame(() => { if (drag) { drag.frame = 0; layout(false, drag.dx * .8); } });
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const f = drag; cancelAnimationFrame(f.frame); drag = null; stage.classList.remove('dragging');
  if (stage.hasPointerCapture(e.pointerId)) stage.releasePointerCapture(e.pointerId);
  if (!f.active) return;
  if (e.type !== 'pointercancel' && Math.abs(f.dx) > Math.min(70, stage.clientWidth * .1)) select(projectAtOffset(f.dx < 0 ? 1 : -1));
  else { layout(); syncSpin(); }
}
stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);
let wheelLock = 0;
stage.addEventListener('wheel', e => {
  if (Math.abs(e.deltaX) < Math.abs(e.deltaY) || Math.abs(e.deltaX) < 10) return;
  e.preventDefault(); if (performance.now() < wheelLock) return;
  wheelLock = performance.now() + 750; select(projectAtOffset(e.deltaX > 0 ? 1 : -1));
}, { passive: false });
new ResizeObserver(() => {
  layout(false);
  queuePickup();
}).observe(stage);

/* ---------- Cursor label over the front record ---------- */
const cursorLabel = $('.cursor-label');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const cursorX = gs && cursorLabel ? gs.quickTo(cursorLabel, 'x', { duration: .3, ease: 'power3' }) : null;
const cursorY = gs && cursorLabel ? gs.quickTo(cursorLabel, 'y', { duration: .3, ease: 'power3' }) : null;
function hideCursorLabel() { cursorLabel?.classList.remove('on'); }
stage.addEventListener('pointermove', e => {
  if (!cursorX || !finePointer.matches || e.pointerType !== 'mouse') return;
  if (drag?.active || !e.target.closest?.('.disc[aria-current="true"]')) { hideCursorLabel(); return; }
  const fresh = !cursorLabel.classList.contains('on');
  cursorX(e.clientX, fresh ? e.clientX : undefined); cursorY(e.clientY, fresh ? e.clientY : undefined);
  cursorLabel.firstElementChild.textContent = translations[lang].openShort;
  cursorLabel.classList.add('on');
});
stage.addEventListener('pointerleave', hideCursorLabel);
stage.addEventListener('pointerdown', hideCursorLabel);
window.addEventListener('scroll', hideCursorLabel, { passive: true });

/* ---------- Index: every project in one list ---------- */
const indexList = $('.index-list'), indexFilter = $('.index-filter'), indexPreview = $('.index-preview');
let indexCat = 'all';
const indexRows = projects.map((p, i) => {
  const li = document.createElement('li');
  li.innerHTML = '<a class="index-row" href="#' + esc(slugOf(p)) + '" data-index="' + i + '">' +
    '<span class="index-no">' + String(i + 1).padStart(2, '0') + '</span><span class="index-title"></span>' +
    '<span class="index-kind"></span><span class="index-role"></span><span class="index-year">' + esc(p.year || '—') + '</span></a>';
  indexList.append(li);
  return li;
});
const indexChips = [{ id: 'all' }, ...categories].map(c => {
  const b = document.createElement('button');
  const count = c.id === 'all' ? projects.length : extra.filter(x => x.cat === c.id).length;
  b.type = 'button'; b.className = 'cat'; b.dataset.cat = c.id;
  b.innerHTML = '<span class="cat-name"></span><sup>' + String(count).padStart(2, '0') + '</sup>';
  b.addEventListener('click', () => { indexCat = c.id; fillIndex(); if (ST) requestAnimationFrame(() => ST.refresh()); });
  indexFilter.append(b);
  return b;
});
function fillIndex() {
  indexRows.forEach((li, i) => {
    const p = projects[i], row = li.firstElementChild;
    $('.index-title', row).textContent = p.title;
    $('.index-kind', row).textContent = extra[i].kind[lang];
    $('.index-role', row).textContent = p[lang].role;
    li.hidden = indexCat !== 'all' && extra[i].cat !== indexCat;
  });
  indexChips.forEach(b => {
    const c = categories.find(c => c.id === b.dataset.cat);
    $('.cat-name', b).textContent = c ? c[lang] : translations[lang].indexAll;
    b.setAttribute('aria-pressed', String(b.dataset.cat === indexCat));
  });
  $('.index-total').textContent = projects.length + ' ' + translations[lang].works;
  indexFilter.setAttribute('aria-label', lang === 'tr' ? 'Kategoriler' : 'Categories');
}
indexList.addEventListener('click', e => {
  const row = e.target.closest('.index-row');
  if (!row || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  if (dialog.open) return;
  showProject(+row.dataset.index); openProduction();
});
// The cover of the hovered row follows the cursor (mouse only).
if (gs && indexPreview) {
  const cover = $('img', indexPreview);
  const moveX = gs.quickTo(indexPreview, 'x', { duration: .45, ease: 'power3' });
  const moveY = gs.quickTo(indexPreview, 'y', { duration: .45, ease: 'power3' });
  const hidePreview = () => indexPreview.classList.remove('on');
  let shown = -1;
  indexList.addEventListener('pointermove', e => {
    if (!finePointer.matches || e.pointerType !== 'mouse') return;
    const row = e.target.closest('.index-row');
    if (!row) { hidePreview(); return; }
    const i = +row.dataset.index, size = indexPreview.offsetWidth;
    if (i !== shown) { cover.src = projects[i].image; shown = i; }
    const x = Math.min(e.clientX + 36, innerWidth - size - 16), y = Math.max(84, Math.min(e.clientY - size / 2, innerHeight - size - 16));
    const fresh = !indexPreview.classList.contains('on');
    moveX(x, fresh ? x : undefined); moveY(y, fresh ? y : undefined);
    indexPreview.classList.add('on');
  });
  indexList.addEventListener('pointerleave', hidePreview);
  window.addEventListener('scroll', hidePreview, { passive: true });
  new IntersectionObserver((entries, o) => {
    if (!entries[0].isIntersecting) return;
    o.disconnect();
    if (finePointer.matches) projects.forEach(p => { const im = new Image(); im.decoding = 'async'; im.src = p.image; });
  }).observe(indexList);
}

$$('[data-year]').forEach(el => (el.textContent = new Date().getFullYear()));

/* ---------- Contact: copy the e-mail address ---------- */
$$('.copy-mail').forEach(b => b.addEventListener('click', async () => {
  let ok = false;
  try { await navigator.clipboard.writeText(b.dataset.copy); ok = true; } catch {
    const t = document.createElement('textarea');
    t.value = b.dataset.copy; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0';
    document.body.append(t); t.select();
    try { ok = document.execCommand('copy'); } catch {}
    t.remove();
  }
  if (!ok) { location.href = 'mailto:' + b.dataset.copy; return; }
  b.textContent = translations[lang].copied; b.classList.add('done');
  clearTimeout(b.timer);
  b.timer = setTimeout(() => { b.textContent = translations[lang].copy; b.classList.remove('done'); }, 1800);
}));

/* ---------- Language ---------- */
function setLanguage(next) {
  lang = next; root.lang = next;
  translate(document);
  if (typeof musicLabel === 'function') musicLabel();
  $$('[data-cv]').forEach(a => { a.href = next === 'en' ? 'Berat-Erdogan-CV-EN.pdf' : 'Berat-Erdogan-CV.pdf'; a.setAttribute('download', next === 'en' ? 'Berat-Erdogan-CV-EN.pdf' : 'Berat-Erdogan-CV.pdf'); });
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === next)));
  $('.prev').setAttribute('aria-label', next === 'tr' ? 'Önceki proje' : 'Previous project');
  $('.next').setAttribute('aria-label', next === 'tr' ? 'Sonraki proje' : 'Next project');
  $('.topbar-nav').setAttribute('aria-label', next === 'tr' ? 'Ana menü' : 'Main navigation');
  const labels = next === 'tr' ? ['01 / PROFİL', '02 / DENEYİM', '03 / ÜRETİM', '04 / LAB', '05 / İLETİŞİM'] : ['01 / PROFILE', '02 / EXPERIENCE', '03 / PRACTICE', '04 / LAB', '05 / CONTACT'];
  $$('[data-sec]').forEach(el => (el.textContent = labels[+el.dataset.sec] || ''));
  $('meta[name="description"]')?.setAttribute('content', translations[next].pageDesc);
  if (!dialog.open) document.title = translations[next].pageTitle;
  fillArchive(); fillIndex(); layout(false); syncSpin();
  if (dialog.open) fillProduction();
  try { localStorage.setItem('portfolio-language', next); } catch {}
  if (ST) requestAnimationFrame(() => ST.refresh());
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => setLanguage(b.dataset.lang)));

/* ---------- Initialize gallery and scroll effects ---------- */
setLanguage(lang);
placePickup();
document.fonts.ready.then(() => {
  placePickup();
  if (!gs || !ST) return;
  const scrollEffects = gs.matchMedia();
  scrollEffects.add('(prefers-reduced-motion: no-preference) and (min-width: 601px)', () => {
    // Explicit start values: the tween must not pick up the half-faded state of the CSS entrance.
    gs.fromTo('.credits, .notes, .archive-intro', { y: 0, opacity: 1 }, { y: -60, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.archive', start: 'top top', end: '60% top', scrub: true } });
  });
  scrollEffects.add('(prefers-reduced-motion: no-preference)', () => {
    // One entrance on load: the three records on stage rise into place.
    if (!dialog.open && scrollY < 40) {
      const onStage = discs.filter((d, i) => galleryIndices.includes(i) && Math.abs(offsetOf(i)) <= 1);
      gs.from(onStage, { y: '+=64', opacity: 0, duration: 1.1, stagger: .09, ease });
    }
    gs.utils.toArray('.reveal').forEach(el => gs.from(el, { y: 35, opacity: 0, duration: .8, ease, scrollTrigger: { trigger: el, start: 'top 93%', once: true } }));
    gs.fromTo('.reading-progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true } });
    const splits = [];
    if (Split) $$('.statement, .contact h2, .brand-intro h2').forEach(el => {
      splits.push(Split.create(el, { type: 'lines,words', mask: 'lines', autoSplit: true,
        onSplit: s => gs.from(s.words, { yPercent: 115, duration: 1, stagger: .06, ease, scrollTrigger: { trigger: el, start: 'top 92%', once: true } }) }));
    });
    let tick;
    if (window.Lenis) {
      lenis = new window.Lenis({ lerp: .1, smoothWheel: true, syncTouch: false, anchors: true });
      lenis.on('scroll', ST.update); tick = t => lenis?.raf(t * 1000);
      gs.ticker.add(tick); gs.ticker.lagSmoothing(0);
    }
    return () => { splits.forEach(s => s.revert()); if (tick) gs.ticker.remove(tick); lenis?.destroy(); lenis = undefined; };
  });
  ST.refresh();
});
reduce.addEventListener('change', () => {
  layout(false);
  discs.forEach(disc => setFlip(disc, disc.classList.contains('flipped'), false));
  syncSpin();
});

// Keep the nav's active dot in step with the section in view.
const navLinks = $$('.topbar-nav a');
['archive', 'about', 'lab', 'contact'].forEach(id => {
  const el = document.getElementById(id);
  if (!el) return;
  new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) navLinks.forEach(a => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + id)));
  }), { rootMargin: '-45% 0px -50% 0px' }).observe(el);
});

// Reels mockups: play muted while in view, speaker button toggles sound.
const allReels = () => $$('.ig-reel video', dialog);
const soundLabel = on => on ? (lang === 'tr' ? 'Sesi kapat' : 'Mute') : (lang === 'tr' ? 'Sesi aç' : 'Unmute');
function setSound(btn, on) {
  btn.setAttribute('aria-pressed', String(on));
  btn.setAttribute('aria-label', soundLabel(on));
  btn.querySelector('use').setAttribute('href', on ? '#ig-sound' : '#ig-muted');
}
const reelsObserver = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => {
  if (isIntersecting && !reduce.matches && dialog.open) v.play().catch(() => {});
  else if (!isIntersecting) v.pause();
}), { threshold: .6 });
function wireReels(scope) {
  $$('.ig-reel video', scope).forEach(v => {
    const btn = v.parentElement.querySelector('.ig-sound');
    setSound(btn, false);
    btn.addEventListener('click', () => {
      const on = v.muted;
      allReels().forEach(o => { if (o !== v) { o.muted = true; setSound(o.parentElement.querySelector('.ig-sound'), false); } });
      v.muted = !on; setSound(btn, on);
      if (on) v.play().catch(() => {});
    });
    v.addEventListener('click', () => v.paused ? v.play().catch(() => {}) : v.pause());
    reelsObserver.observe(v);
  });
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => allReels().forEach(v => { const btn = v.parentElement.querySelector('.ig-sound'); setSound(btn, btn.getAttribute('aria-pressed') === 'true'); })));
function stopReels() {
  allReels().forEach(v => { v.pause(); v.muted = true; setSound(v.parentElement.querySelector('.ig-sound'), false); });
  $$('.case-film video', dialog).forEach(v => v.pause());
}

// A link such as /#kolpa opens that project straight away.
{
  const linked = projectFromHash();
  if (linked > -1) { showProject(linked); openProduction({ history: false, instant: true }); }
}
