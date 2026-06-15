/* ============================================================
   M. Filipenko — Reels Editor · redesign script
   Sections: data · i18n · nav · mobile menu · reels · series · modal
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    initI18n();
    initNav();
    initMobileMenu();
    renderReels();
    renderSeries();
    initModal();
    initScrollAnimations();
});

/* ============================================================
   DATA
   ============================================================ */

const REELS = [
    { src: 'assets/reel1.mp4', author: 'Maya Lindqvist', handle: '@maya.cuts',   profileUrl: 'https://instagram.com/', subs: '125K', description: 'Fast-paced promo edit — hook in the first second, jump cuts synced to the beat. Built for maximum retention.' },
    { src: 'assets/reel2.mp4', author: 'Diego Martín',   handle: '@diego.films', profileUrl: 'https://instagram.com/', subs: '89K',  description: 'Talking-head Reel with b-roll overlays and animated captions to keep eyes glued.' },
    { src: 'assets/reel3.mp4', author: 'Sora Tanaka',    handle: '@sora.sound',  profileUrl: 'https://instagram.com/', subs: '210K', description: 'Product showcase — color graded, sound designed, every frame timed to the music.' },
    { src: 'assets/reel4.mp4', author: 'Léa Moreau',     handle: '@lea.creates', profileUrl: 'https://instagram.com/', subs: '54K',  description: 'Long-form interview cut down into a punchy vertical highlight with kinetic typography.' },
    { src: 'assets/reel5.mp4', author: 'Noah Bennett',   handle: '@noah.frames', profileUrl: 'https://instagram.com/', subs: '340K', description: 'Vlog-style Reel with smooth transitions and a strong call-to-action ending.' },
    { src: 'assets/reel6.mp4', author: 'Priya Nair',     handle: '@priya.edits', profileUrl: 'https://instagram.com/', subs: '158K', description: 'Music-driven montage. Beat-matched cuts, rhythmic flash transitions.' }
];

const SERIES = [
    { id: 's1', title: 'Nordic Hues',     subs: '125K', subsDelta: '+12K', cover: 'assets/reel1.mp4' },
    { id: 's2', title: 'Street Pulse',    subs: '89K',  subsDelta: '+8K',  cover: 'assets/reel2.mp4' },
    { id: 's3', title: 'Tokyo After Six', subs: '210K', subsDelta: '+24K', cover: 'assets/reel3.mp4' },
    { id: 's4', title: 'Slow Sundays',    subs: '54K',  subsDelta: '+5K',  cover: 'assets/reel4.mp4' },
    { id: 's5', title: 'Wild Form',       subs: '340K', subsDelta: '+31K', cover: 'assets/reel5.mp4' }
];

/* ============================================================
   i18n — system language default, full-toggle, brand switch
   ============================================================ */

const TRANSLATIONS = {
    en: {
        'brand':          'M. Filipenko',
        'nav.works':      'Work',
        'nav.series':     'Series',
        'nav.contact':    'Contact',
        'nav.cta':        "Let's talk",
        'hero.badge':     'Open for new projects',
        'hero.title1':    'Reels editor',
        'hero.title2':    'for creators',
        'hero.title3':    '& brands',
        'hero.subtitle':  'I help creators and brands grow views and retention through dynamic short-form editing.',
        'hero.ctaPrimary':'Discuss on Telegram',
        'hero.ctaSecondary':'View work',
        'works.label':    'Selected work',
        'works.title':    'Best reels',
        'works.subtitle': 'Tap to toggle sound. Only one reel plays with sound at a time.',
        'works.placeholder': 'Add your reel here',
        'series.label':   'More work',
        'series.title':   'Series',
        'series.subtitle':'Curated collections by channel. Tap a folder to open.',
        'contact.title':  "Let's make your reels stand out",
        'contact.subtitle':'Got footage that needs a hook? Tell me about your project — usually reply within a day.',
        'contact.cta':    'Message me on Telegram',
        'footer.copy':    '© 2026. All rights reserved.',
        'modal.empty':    'No reels in this series yet.'
    },
    ru: {
        'brand':          'Мышб',
        'nav.works':      'Работы',
        'nav.series':     'Серии',
        'nav.contact':    'Контакты',
        'nav.cta':        'Обсудить',
        'hero.badge':     'Открыт к новым проектам',
        'hero.title1':    'Монтаж рилсов',
        'hero.title2':    'для авторов',
        'hero.title3':    'и брендов',
        'hero.subtitle':  'Помогаю авторам и брендам увеличивать просмотры и удержание через динамичный короткий монтаж.',
        'hero.ctaPrimary':'Обсудить в Telegram',
        'hero.ctaSecondary':'Смотреть работы',
        'works.label':    'Избранное',
        'works.title':    'Лучшие рилсы',
        'works.subtitle': 'Нажми, чтобы переключить звук. Только одно видео звучит за раз.',
        'works.placeholder': 'Добавь свой рилс сюда',
        'series.label':   'Ещё работы',
        'series.title':   'Серии',
        'series.subtitle':'Подборки по каналам. Нажми на папку, чтобы открыть.',
        'contact.title':  'Сделаем так, чтобы твои рилсы выделялись',
        'contact.subtitle':'Есть материал, которому нужен хук? Расскажи о проекте — обычно отвечаю в течение дня.',
        'contact.cta':    'Написать в Telegram',
        'footer.copy':    '© 2026. Все права защищены.',
        'modal.empty':    'В этой серии пока нет рилсов.'
    }
};

function detectLang() {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'ru') return saved;
    const sys = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    return sys.startsWith('ru') ? 'ru' : 'en';
}
function setLang(lang) { localStorage.setItem('lang', lang); }
function getLang() { return localStorage.getItem('lang') || detectLang(); }
function t(key) {
    return (TRANSLATIONS[getLang()] || TRANSLATIONS.en)[key] ?? key;
}

function applyLang(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) el.textContent = dict[key];
    });
    document.querySelectorAll('.lang-toggle__opt').forEach(opt => {
        opt.classList.toggle('is-active', opt.dataset.lang === lang);
    });
}

function initI18n() {
    const lang = getLang();
    applyLang(lang);
    // Whole toggle is clickable — always flips to the OTHER language
    document.querySelectorAll('.lang-toggle').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const next = getLang() === 'en' ? 'ru' : 'en';
            applyLang(next);
            setLang(next);
        });
    });
}

/* ============================================================
   Navigation — scrolled state
   ============================================================ */

function initNav() {
    const nav = document.getElementById('nav');
    const onScroll = () => nav.classList.toggle('nav--scrolled', window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
}

/* ============================================================
   Mobile menu
   ============================================================ */

function initMobileMenu() {
    const burger = document.getElementById('nav-burger');
    const menu = document.getElementById('mobile-menu');
    if (!burger || !menu) return;
    const close = () => { burger.classList.remove('active'); menu.classList.remove('active'); document.body.style.overflow = ''; };
    const open  = () => { burger.classList.add('active'); menu.classList.add('active'); document.body.style.overflow = 'hidden'; };
    burger.addEventListener('click', () => menu.classList.contains('active') ? close() : open());
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

/* ============================================================
   Reels — always play + sound toggle + overlay
   ============================================================ */

let reelsObserver;

const ICON_MUTED  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>';
const ICON_SOUND  = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>';

function renderReels() {
    const grid = document.getElementById('works-grid');
    if (!grid) return;
    grid.innerHTML = REELS.map((r, i) => reelCardHTML(r, i, 'works__item')).join('');
    hydrateReelCards(grid);
}

function reelCardHTML(reel, index, itemClass) {
    const profileLink = reel.profileUrl
        ? `<a class="works__handle" href="${reel.profileUrl}" target="_blank" rel="noopener" onclick="event.stopPropagation()">${reel.handle}<svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M3 8H11M11 8L7.5 4.5M11 8L7.5 11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>`
        : '';
    return `
    <div class="${itemClass}" data-reel-index="${index}" data-src="${reel.src}">
        <div class="works__video-wrap"></div>
        <div class="works__placeholder">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
            </svg>
            <span>${t('works.placeholder')}</span>
        </div>
        <div class="works__sound" aria-hidden="true">${ICON_MUTED}</div>
        <div class="works__overlay">
            <div class="works__overlay-top">
                <div class="works__overlay-id">
                    <div class="works__overlay-author">${reel.author}</div>
                    <div class="works__overlay-subs">${reel.subs} subscribers</div>
                </div>
                ${profileLink}
            </div>
        </div>
    </div>`;
}

function hydrateReelCards(container) {
    container.querySelectorAll('[data-reel-index]').forEach(item => {
        const src = item.dataset.src;
        if (!src) return; // blank placeholder card (no video)
        const wrap = item.querySelector('.works__video-wrap');
        const placeholder = item.querySelector('.works__placeholder');
        const soundEl = item.querySelector('.works__sound');

        const video = document.createElement('video');
        video.src = src; video.muted = true; video.loop = true;
        video.playsInline = true; video.autoplay = true; video.preload = 'metadata';

        const onReady = () => {
            wrap.appendChild(video);
            placeholder.style.display = 'none';
            item.classList.add('works__item--ready');
            video.play().catch(() => {});
        };
        video.addEventListener('loadeddata', onReady, { once: true });
        video.addEventListener('error', () => { video.remove(); }, { once: true });
        setTimeout(() => { if (!video.videoWidth && !item.classList.contains('works__item--ready')) video.remove(); }, 2500);

        item.addEventListener('click', () => toggleSound(item, video, soundEl));
    });

    if (!reelsObserver) {
        reelsObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                const v = entry.target.querySelector('video');
                if (!v) return;
                if (entry.isIntersecting) {
                    if (v.paused) v.play().catch(() => {});
                } else {
                    v.pause();
                    v.muted = true;
                    entry.target.classList.remove('is-sounding');
                    const s = entry.target.querySelector('.works__sound');
                    if (s) s.innerHTML = ICON_MUTED;
                }
            });
        }, { threshold: 0.2 });
    }
    container.querySelectorAll('.works__item').forEach(item => reelsObserver.observe(item));
}

function toggleSound(item, video, soundEl) {
    const isSounding = item.classList.contains('is-sounding');
    if (isSounding) {
        // mute only — do NOT reset playback
        video.muted = true;
        item.classList.remove('is-sounding');
        soundEl.innerHTML = ICON_MUTED;
    } else {
        // mute ALL others first (no rewind for them)
        document.querySelectorAll('.works__item.is-sounding').forEach(other => {
            const ov = other.querySelector('video');
            if (ov) ov.muted = true;
            other.classList.remove('is-sounding');
            const os = other.querySelector('.works__sound');
            if (os) os.innerHTML = ICON_MUTED;
        });
        // rewind this one to the start so the context isn't lost
        video.muted = false;
        video.currentTime = 0;
        video.play().catch(() => {});
        item.classList.add('is-sounding');
        soundEl.innerHTML = ICON_SOUND;
    }
}

/* ============================================================
   Series — slider + folder cards
   ============================================================ */

function renderSeries() {
    const slider = document.getElementById('series-slider');
    if (!slider) return;
    slider.innerHTML = SERIES.map(s => `
        <button class="series__card" data-series-id="${s.id}">
            <div class="series__card-inner">
                <div class="series__card-cover" data-cover="${s.cover}"></div>
                <div class="series__card-overlay">
                    <div class="series__card-subs-delta">▲ ${s.subsDelta}</div>
                    <div class="series__card-title">${s.title}</div>
                    <div class="series__card-subs">${s.subs} subscribers</div>
                </div>
            </div>
        </button>
    `).join('');

    slider.querySelectorAll('.series__card-cover').forEach(coverEl => {
        const src = coverEl.dataset.cover;
        const video = document.createElement('video');
        video.src = src; video.muted = true; video.loop = true; video.playsInline = true; video.preload = 'none';
        const onReady = () => { coverEl.appendChild(video); video.play().catch(() => {}); };
        video.addEventListener('loadeddata', onReady, { once: true });
        video.addEventListener('error', () => { video.remove(); }, { once: true });
    });

    slider.querySelectorAll('.series__card').forEach(card => {
        card.addEventListener('click', () => openSeriesModal(card.dataset.seriesId));
    });

    const prev = document.getElementById('series-prev');
    const next = document.getElementById('series-next');
    if (prev) prev.addEventListener('click', () => slider.scrollBy({ left: -320, behavior: 'smooth' }));
    if (next) next.addEventListener('click', () => slider.scrollBy({ left: 320, behavior: 'smooth' }));
}

/* ============================================================
   Series modal — full screen
   ============================================================ */

function initModal() {
    const modal = document.getElementById('series-modal');
    const closeBtn = document.getElementById('modal-close');
    if (!modal) return;
    const close = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        modal.setAttribute('aria-hidden', 'true');
        modal.querySelectorAll('video').forEach(v => { v.pause(); v.muted = true; });
    };
    closeBtn.addEventListener('click', close);
    modal.querySelectorAll('[data-modal-close]').forEach(el => el.addEventListener('click', close));
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && modal.classList.contains('active')) close();
    });
}

function openSeriesModal(seriesId) {
    const modal = document.getElementById('series-modal');
    const titleEl = document.getElementById('modal-title');
    const metaEl = document.getElementById('modal-meta');
    const body = document.getElementById('modal-body');
    if (!modal) return;

    const s = SERIES.find(x => x.id === seriesId);
    if (!s) return;
    titleEl.textContent = s.title;
    metaEl.textContent = `${s.subs} subscribers · ${s.subsDelta} growth`;

    // Blank reels for this series — replace with real per-series data later.
    const blankReels = Array.from({ length: 4 }, () => ({
        src: '', channel: s.title, author: 'Creator Name',
        subs: s.subs, description: t('works.placeholder')
    }));

    body.innerHTML = blankReels.map((r, i) => reelCardHTML(r, i, 'works__item')).join('');
    hydrateReelCards(body);

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    // ensure scroll animations re-run for cards just added inside modal
    initScrollAnimations();
}

/* ============================================================
   Scroll animations — fade-up on enter
   ============================================================ */

let animationObserver;
function initScrollAnimations() {
    if (animationObserver) animationObserver.disconnect();
    animationObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                animationObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-animate]:not(.is-visible)').forEach(el => animationObserver.observe(el));
}
