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
  hint: '← → gez · Space veya Enter ile aç', flip: 'Çevir'
});
Object.assign(translations.en, {
  typeLabel: 'Type', yearLabel: 'Year', statusLabel: 'Status',
  summaryLabel: 'Project', nextLabel: 'Up next', selectedWork: 'Selected work', allWork: 'All work',
  hint: '← → browse · Space or Enter to open', flip: 'Flip'
});

const categories = DATA.categories.filter(c => extra.some(x => x.cat === c.id));

const RECORD = 'assets/vinyl/vinyl-record.webp';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const gs = window.gsap;
const ST = window.ScrollTrigger;
const Split = window.SplitText;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const moving = () => !!gs && !reduce.matches;
// Let the record settle gradually after the initial motion.
const recordSlide = { duration: .46, ease: '.25,.03,.22,1' };
const recordFlip = { duration: .62, ease: '.32,.02,.22,1' };
if (gs) {
  [ST, Split, window.CustomEase].filter(Boolean).forEach(p => gs.registerPlugin(p));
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
const pickupSeat = $('.pickup-seat');
const pickupDisc = $('.pickup-disc');
const pickupLabel = $('.pickup-label');
const pickupArm = $('.pickup-arm');
window.PortfolioMedia?.render(projects, $('.p-next', dialog));
let lang = 'tr', current = galleryIndices[0], lenis, busy = false, returnFocus, drag = null, blockClick = 0;
let visible = true, paused = false;
try { const s = localStorage.getItem('portfolio-language'); if (s === 'tr' || s === 'en') lang = s; } catch {}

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
        '<span class="disc-label' + (p.label ? '' : ' is-sleeve') + '"><img src="' + esc(p.label || p.image) + '" loading="lazy" alt="" draggable="false"></span><span class="disc-hole"></span></span></span>' +
      '<span class="disc-face disc-back"><img src="' + esc(p.image) + '" loading="lazy" alt="" draggable="false"></span>' +
    '</span>';
  stage.append(b);
  return b;
});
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
const clampUnit = value => Math.min(1, Math.max(0, value));
const mix = (from, to, progress) => from + (to - from) * progress;
let pickupFrame = 0;
let projectPickupSource;
const projectPickupArrival = { progress: 1 };
const easePickupSpeed = speed => gs.to(pickupSpin, { timeScale: speed, duration: .22, ease: 'power2.out', overwrite: true });
const settlePickupSpeed = gs?.delayedCall(.15, () => easePickupSpeed(1)).pause();

function renderPickup() {
  pickupFrame = 0;
  const field = stage.getBoundingClientRect();
  const travel = clampUnit((field.height * .9 - field.bottom) / (field.height * .58));
  const animate = moving();
  const show = dialog.open || (animate ? travel > 0 : field.bottom <= 0);
  const progress = animate ? (dialog.open ? projectPickupArrival.progress : travel) : 1;
  const retained = show && animate && !dialog.open ? 1 - clampUnit(progress / .28) : 1;
  stage.style.setProperty('--record-retained', retained);
  if (show && pickup.hidden && pickupSpin && animate && progress < 1) {
    const angle = Number(gs.getProperty($('.platter', discs[current]), 'rotation'));
    pickupSpin.progress(((angle % 360) + 360) % 360 / 360);
  }
  pickup.hidden = !show;
  if (!show) {
    pickupSpin?.pause();
    return;
  }

  const seat = pickupSeat.getBoundingClientRect();
  const source = progress < 1
    ? (dialog.open ? projectPickupSource : discs[current].getBoundingClientRect())
    : seat;
  // On phones the record reaches the side gutter before descending past the text.
  const narrow = mobile();
  const across = narrow ? clampUnit(progress / .6) : progress;
  const down = narrow ? clampUnit((progress - .6) / .4) : progress;
  const x = mix(source.left, seat.left, across);
  const y = mix(source.top, seat.top, down);
  const scaleX = mix(source.width / seat.width, 1, across);
  const scaleY = mix(source.height / seat.height, 1, across);
  pickupDisc.style.transform = `translate3d(${x}px,${y}px,0) scale(${scaleX},${scaleY})`;
  pickupDisc.style.opacity = clampUnit(progress / .2);
  pickupDeck.style.opacity = clampUnit((progress - .42) / .42);
  pickupArm.style.opacity = clampUnit((progress - .82) / .18);

  if (animate && !paused && !document.hidden) pickupSpin?.play();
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
    queuePickup();
  }, { passive: true });
}
watchPickupScroll(window, () => window.scrollY);
watchPickupScroll(dialog, () => dialog.scrollTop);
window.addEventListener('resize', queuePickup);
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
  current = i;
  layout(animate); fillArchive(); syncSpin();
}
function flip() {
  setFlip(discs[current], !discs[current].classList.contains('flipped'));
  $('.flip-toggle').setAttribute('aria-pressed', String(discs[current].classList.contains('flipped')));
}

/* ---------- Production view ---------- */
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
  $('.p-image').src = p.image;
  $('.p-image').alt = p.title + (lang === 'tr' ? ' — plak kapağı' : ' — record cover');
  $('.p-desc').textContent = d.description;
  $$('.p-media').forEach(m => { m.hidden = m.dataset.project !== p.media; if (m.hidden) $$('video', m).forEach(v => v.pause()); });
  setUp($('.p-next-title'), n.title);
  $('.p-next-label-art').classList.toggle('is-sleeve', !n.label);
  $('.p-next-label-art img').src = n.label || n.image;
  $('.p-next').setAttribute('aria-label', (lang === 'tr' ? 'Sıradaki proje: ' : 'Next project: ') + n.title);
}
function revealProduction() {
  if (!moving()) return;
  gs.fromTo('.p-title .line > span', { yPercent: 110 }, { yPercent: 0, duration: 1.05, stagger: .08, ease, overwrite: true });
  gs.fromTo(['.p-credit', '.p-rows > div'], { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .05, delay: .25, ease, overwrite: true });
  gs.fromTo('.p-rows > div', { scaleX: .96 }, { scaleX: 1, duration: .9, stagger: .05, delay: .25, ease });
  gs.fromTo('.p-figure', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, delay: .35, ease, overwrite: true });
  gs.fromTo('.p-figure .plus', { scale: 0, rotation: -90 }, { scale: 1, rotation: 0, duration: .8, stagger: .06, delay: .7, ease });
}
function openProduction() {
  if (busy || dialog.open) return;
  busy = true; returnFocus = document.activeElement;
  projectPickupSource = discs[current].getBoundingClientRect();
  const canFly = moving() && projectPickupSource.bottom > 0 && projectPickupSource.top < innerHeight;
  projectPickupArrival.progress = canFly ? 0 : 1;
  pickup.hidden = true;
  dialog.append(pickup);
  fillProduction(); lenis?.stop(); document.documentElement.style.overflow = 'hidden';
  dialog.showModal(); dialog.scrollTop = 0; syncSpin();
  if (canFly) gs.to(projectPickupArrival, {
    progress: 1, delay: .24, duration: .62, ease: slideEase, onUpdate: queuePickup
  });
  $('.p-close').focus({ preventScroll: true });
  try { history.replaceState(null, '', '#' + projects[current].title.toLowerCase().replace(/[^a-z0-9]+/g, '-')); } catch {}
  if (moving()) {
    gs.fromTo(dialog, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: .9, ease, onComplete: () => { dialog.style.clipPath = ''; busy = false; } });
    revealProduction();
  } else busy = false;
}
function closeProduction() {
  if (!dialog.open || busy) return;
  busy = true;
  const done = () => {
    pickup.hidden = true;
    pickupHome.insertBefore(pickup, dialog);
    dialog.close(); dialog.style.clipPath = ''; stopReels(); document.documentElement.style.overflow = '';
    lenis?.start(); returnFocus?.focus({ preventScroll: true }); busy = false; syncSpin();
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  };
  if (moving()) gs.to(dialog, { clipPath: 'inset(0 0 100% 0)', duration: .7, ease, onComplete: done });
  else done();
}
$('.p-close').addEventListener('click', closeProduction);
$$('[data-open]').forEach(b => b.addEventListener('click', () => {
  const i = projects.findIndex(p => p.media === b.dataset.open);
  if (i < 0 || dialog.open) return;
  if (!galleryIndices.includes(i)) galleryIndices = allIndices;
  select(i, false); openProduction();
}));
dialog.addEventListener('cancel', e => { e.preventDefault(); closeProduction(); });
$('.p-next').addEventListener('click', () => {
  if (busy) return; busy = true;
  const swap = () => {
    select(projectAtOffset(1), false); fillProduction(); dialog.scrollTop = 0; revealProduction(); busy = false;
  };
  if (moving()) {
    gs.timeline({ onComplete: swap })
      .to('.p-next-disc', { yPercent: -60, rotation: 120, duration: .6, ease })
      .to(['.p-head', '.p-figure', '.p-body'], { opacity: 0, duration: .25 }, 0)
      .set(['.p-head', '.p-figure', '.p-body', '.p-next-disc'], { clearProps: 'all' });
  } else swap();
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

/* ---------- Language ---------- */
function setLanguage(next) {
  lang = next; document.documentElement.lang = next;
  $$('[data-t]').forEach(el => { const v = translations[next][el.dataset.t]; if (v) el.innerHTML = v; });
  $$('[data-tr]').forEach(el => { el.textContent = next === 'en' ? el.dataset.en : el.dataset.tr; });
  if (typeof musicLabel === 'function') musicLabel();
  $$('[data-cv]').forEach(a => { a.href = next === 'en' ? 'Berat-Erdogan-CV-EN.pdf' : 'Berat-Erdogan-CV.pdf'; a.setAttribute('download', next === 'en' ? 'Berat-Erdogan-CV-EN.pdf' : 'Berat-Erdogan-CV.pdf'); });
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === next)));
  $('.prev').setAttribute('aria-label', next === 'tr' ? 'Önceki proje' : 'Previous project');
  $('.next').setAttribute('aria-label', next === 'tr' ? 'Sonraki proje' : 'Next project');
  $('.topbar-nav').setAttribute('aria-label', next === 'tr' ? 'Ana menü' : 'Main navigation');
  const labels = next === 'tr' ? ['01 / PROFİL', '02 / DENEYİM', '03 / ÜRETİM', '04 / LAB', '05 / İLETİŞİM'] : ['01 / PROFILE', '02 / EXPERIENCE', '03 / PRACTICE', '04 / LAB', '05 / CONTACT'];
  $$('.section .section-heading > span:last-child').forEach((el, i) => (el.textContent = labels[i]));
  fillArchive(); layout(false); syncSpin();
  if (dialog.open) fillProduction();
  try { localStorage.setItem('portfolio-language', next); } catch {}
  if (ST) requestAnimationFrame(() => ST.refresh());
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => setLanguage(b.dataset.lang)));

/* ---------- Initialize gallery and scroll effects ---------- */
setLanguage(lang);
document.fonts.ready.then(() => {
  if (!gs || !ST) return;
  const scrollEffects = gs.matchMedia();
  scrollEffects.add('(prefers-reduced-motion: no-preference) and (min-width: 601px)', () => {
    gs.to('.credits, .notes', { y: -60, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.archive', start: 'top top', end: '60% top', scrub: true } });
  });
  scrollEffects.add('(prefers-reduced-motion: no-preference)', () => {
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
const reels = $$('.ig-reel video');
const soundLabel = on => on ? (lang === 'tr' ? 'Sesi kapat' : 'Mute') : (lang === 'tr' ? 'Sesi aç' : 'Unmute');
function setSound(btn, on) {
  btn.setAttribute('aria-pressed', String(on));
  btn.setAttribute('aria-label', soundLabel(on));
  btn.querySelector('use').setAttribute('href', on ? '#ig-sound' : '#ig-muted');
}
reels.forEach(v => {
  const btn = v.parentElement.querySelector('.ig-sound');
  setSound(btn, false);
  btn.addEventListener('click', () => {
    const on = v.muted;
    reels.forEach(o => { if (o !== v) { o.muted = true; setSound(o.parentElement.querySelector('.ig-sound'), false); } });
    v.muted = !on; setSound(btn, on);
    if (on) v.play().catch(() => {});
  });
  v.addEventListener('click', () => v.paused ? v.play().catch(() => {}) : v.pause());
});
$$('[data-lang]').forEach(b => b.addEventListener('click', () => reels.forEach(v => { const btn = v.parentElement.querySelector('.ig-sound'); setSound(btn, btn.getAttribute('aria-pressed') === 'true'); })));
function stopReels() {
  reels.forEach(v => { v.pause(); v.muted = true; setSound(v.parentElement.querySelector('.ig-sound'), false); });
  $$('.case-film video').forEach(v => v.pause());
}
const reelsObserver = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting }) => {
  if (isIntersecting && !reduce.matches) v.play().catch(() => {});
  else if (!isIntersecting) v.pause();
}), { threshold: .6 });
reels.forEach(v => reelsObserver.observe(v));
