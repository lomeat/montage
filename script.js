/* ============================================================
   Reels editor portfolio — script
   Sections: i18n · reels · nav · mobile menu · video player · animations
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    initI18n();
    initNav();
    initMobileMenu();
    initReels();
    initVideoPlayers();
    initScrollAnimations();
});

/* ============================================================
   i18n — RU / EN toggle, saved in localStorage
   ============================================================ */

const TRANSLATIONS = {
    en: {
        'nav.works': 'Work',
        'nav.about': 'About',
        'nav.contact': 'Contact',
        'nav.cta': "Let's talk",
        'hero.badge': 'Open for new projects',
        'hero.title1': 'Reels editor',
        'hero.title2': 'for creators',
        'hero.title3': '& brands',
        'hero.subtitle': 'I help creators and brands grow views and retention through dynamic short-form editing.',
        'hero.ctaPrimary': 'Discuss on Telegram',
        'hero.ctaSecondary': 'View work',
        'works.label': 'Portfolio',
        'works.title': 'Selected work',
        'works.subtitle': 'Tap a reel to play with sound, tap again to pause.',
        'works.placeholder': 'Add your reel here',
        'about.label': 'About',
        'about.title': "Who's editing",
        'about.p1': "I'm Michael Filipenko, a short-form video editor focused on Reels, Shorts and TikTok. I turn raw footage into fast-paced, story-driven clips built to stop the scroll.",
        'about.p2': "Over the past few years I've worked with creators and brands to sharpen their hooks, tighten pacing and lift retention — so every reel earns its place in the feed.",
        'about.p3': '(This is a draft — replace it with your own story, numbers and clients.)',
        'contact.title': "Let's make your reels stand out",
        'contact.subtitle': 'Got footage that needs a hook? Tell me about your project — usually reply within a day.',
        'contact.cta': 'Message me on Telegram',
        'footer.copy': '© 2026. All rights reserved.'
    },
    ru: {
        'nav.works': 'Работы',
        'nav.about': 'Обо мне',
        'nav.contact': 'Контакты',
        'nav.cta': 'Обсудить',
        'hero.badge': 'Открыт к новым проектам',
        'hero.title1': 'Монтаж рилсов',
        'hero.title2': 'для авторов',
        'hero.title3': 'и брендов',
        'hero.subtitle': 'Помогаю авторам и брендам увеличивать просмотры и удержание через динамичный короткий монтаж.',
        'hero.ctaPrimary': 'Обсудить в Telegram',
        'hero.ctaSecondary': 'Смотреть работы',
        'works.label': 'Портфолио',
        'works.title': 'Избранные работы',
        'works.subtitle': 'Нажми на рилс, чтобы включить звук, нажми ещё раз — пауза.',
        'works.placeholder': 'Добавь свой рилс сюда',
        'about.label': 'Обо мне',
        'about.title': 'Кто монтирует',
        'about.p1': 'Я Михаил Филипенко, видеомонтажёр коротких форматов — Reels, Shorts и TikTok. Превращаю сырые исходники в динамичные, сюжетные ролики, которые цепляют с первой секунды.',
        'about.p2': 'За последние несколько лет работал с авторами и брендами: усиливал хуки, уплотнял темп и поднимал удержание — чтобы каждый рилс отрабатывал своё место в ленте.',
        'about.p3': '(Это черновик — замени на свою историю, цифры и клиентов.)',
        'contact.title': 'Сделаем так, чтобы твои рилсы выделялись',
        'contact.subtitle': 'Есть материал, которому нужен хук? Расскажи о проекте — обычно отвечаю в течение дня.',
        'contact.cta': 'Написать в Telegram',
        'footer.copy': '© 2026. Все права защищены.'
    }
};

const REEL_SOURCES = [
    'assets/reel1.mp4',
    'assets/reel2.mp4',
    'assets/reel3.mp4',
    'assets/reel4.mp4',
    'assets/reel5.mp4',
    'assets/reel6.mp4',
    'assets/reel7.mp4'
];

function getLang() {
    return localStorage.getItem('lang') || 'en';
}
function setLang(lang) {
    localStorage.setItem('lang', lang);
}

function applyLang(lang) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key] !== undefined) el.textContent = dict[key];
    });

    // update lang toggle active states
    document.querySelectorAll('.lang-toggle__opt').forEach(opt => {
        opt.classList.toggle('is-active', opt.dataset.lang === lang);
    });

    // re-render reels so the placeholder label updates
    renderReels();
}

function initI18n() {
    const lang = getLang();
    applyLang(lang);

    document.querySelectorAll('.lang-toggle').forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            const target = e.target.closest('.lang-toggle__opt');
            if (!target) {
                // clicking the separator or container — flip to the other language
                const next = getLang() === 'en' ? 'ru' : 'en';
                applyLang(next);
                setLang(next);
                return;
            }
            const newLang = target.dataset.lang;
            if (newLang !== getLang()) {
                applyLang(newLang);
                setLang(newLang);
            }
        });
    });
}

/* ============================================================
   Reels — render grid (real video OR placeholder if missing)
   ============================================================ */

function initReels() {
    renderReels();
}

function renderReels() {
    const grid = document.getElementById('works-grid');
    if (!grid) return;
    const dict = TRANSLATIONS[getLang()] || TRANSLATIONS.en;
    const placeholderLabel = dict['works.placeholder'] || 'Add your reel here';

    grid.innerHTML = REEL_SOURCES.map((src, i) => `
        <div class="works__item" data-animate data-reel-index="${i}">
            <div class="works__video-wrap"></div>
            <div class="works__play-overlay">
                <div class="works__play-btn">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M8 5V19L19 12L8 5Z" fill="white"/>
                    </svg>
                </div>
            </div>
            <div class="works__sound-hint" data-i18n-default>Tap for sound</div>
            <div class="works__placeholder">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
                <span>${placeholderLabel}</span>
            </div>
        </div>
    `).join('');

    // try to load each video; if it fails, keep the placeholder visible
    document.querySelectorAll('.works__item').forEach(item => {
        const index = parseInt(item.dataset.reelIndex, 10);
        const src = REEL_SOURCES[index];
        const wrap = item.querySelector('.works__video-wrap');
        const placeholder = item.querySelector('.works__placeholder');
        const overlay = item.querySelector('.works__play-overlay');
        const hint = item.querySelector('.works__sound-hint');

        const video = document.createElement('video');
        video.src = src;
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = 'metadata';

        const onReady = () => {
            wrap.appendChild(video);
            placeholder.style.display = 'none';
            item.classList.add('works__item--ready');
            // wire interaction
            item.addEventListener('click', () => toggleVideo(item, video));
            // autoplay silently when scrolled into view (muted)
        };
        const onFail = () => {
            // keep placeholder, video stays hidden
            video.remove();
        };

        // 'loadeddata' fires once a frame is available; 'error' if missing
        video.addEventListener('loadeddata', onReady, { once: true });
        video.addEventListener('error', onFail, { once: true });
        // safety: if nothing fires in 2.5s and no video dimensions, treat as missing
        setTimeout(() => {
            if (!video.videoWidth && !item.classList.contains('works__item--ready')) {
                onFail();
            }
        }, 2500);
    });

    // re-observe animation targets that were just added
    initScrollAnimations();
}

function toggleVideo(item, video) {
    const isPlaying = item.classList.contains('is-playing');
    if (isPlaying) {
        video.pause();
        video.muted = true;
        item.classList.remove('is-playing');
    } else {
        // pause every other reel first
        document.querySelectorAll('.works__item.is-playing').forEach(other => {
            const v = other.querySelector('video');
            if (v && v !== video) { v.pause(); v.muted = true; }
            other.classList.remove('is-playing');
        });
        video.muted = false;
        video.play().catch(() => {
            // autoplay with sound can be blocked — fall back to muted play
            video.muted = true;
            video.play();
        });
        item.classList.add('is-playing');
    }
}

/* ============================================================
   Video players — pause anything scrolled out of view
   ============================================================ */

function initVideoPlayers() {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const item = entry.target;
            const video = item.querySelector('video');
            if (!video) return;
            if (!entry.isIntersecting) {
                video.pause();
                video.muted = true;
                item.classList.remove('is-playing');
            } else if (video.paused && !item.classList.contains('is-playing')) {
                // silent preview autoplay while in view
                video.play().catch(() => {});
            }
        });
    }, { threshold: 0.35 });

    document.querySelectorAll('.works__item').forEach(item => io.observe(item));
}

/* ============================================================
   Navigation — scrolled state
   ============================================================ */

function initNav() {
    const nav = document.getElementById('nav');
    const onScroll = () => {
        nav.classList.toggle('nav--scrolled', window.scrollY > 24);
    };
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

    const close = () => {
        burger.classList.remove('active');
        menu.classList.remove('active');
        document.body.style.overflow = '';
    };
    const open = () => {
        burger.classList.add('active');
        menu.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    burger.addEventListener('click', () => {
        menu.classList.contains('active') ? close() : open();
    });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* ============================================================
   Scroll animations — fade-up on enter
   ============================================================ */

let animationObserver;
function initScrollAnimations() {
    if (animationObserver) animationObserver.disconnect();
    animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                animationObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('[data-animate]:not(.is-visible)').forEach(el => {
        animationObserver.observe(el);
    });
}
