// ===== Helper: get localized text =====
function t(val) {
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val;
    return val[lang] || val.it || '';
}

// ===== Render site from CONFIG =====
let lang = 'it';

function renderSite() {
    const C = CONFIG;

    // Page title & meta
    document.title = `${C.name} — ${C.subtitle}`;
    document.querySelector('meta[name="description"]').content = t(C.description);

    // Nav
    document.getElementById('nav-brand').textContent = C.name;

    // Hero
    document.getElementById('hero-type').textContent = t(C.type);
    document.getElementById('hero-type').setAttribute('data-it', t(C.type));
    document.getElementById('hero-type').setAttribute('data-en', C.type.en || '');
    const locTag = document.getElementById('hero-location-tag');
    if (C.locationTag) {
        locTag.textContent = t(C.locationTag);
        locTag.setAttribute('data-it', C.locationTag.it || '');
        locTag.setAttribute('data-en', C.locationTag.en || '');
    }
    document.getElementById('hero-name').textContent = C.name;
    document.getElementById('hero-subtitle').textContent = C.subtitle;
    const heroDesc = document.getElementById('hero-desc');
    heroDesc.textContent = t(C.description);
    heroDesc.setAttribute('data-it', C.description.it || '');
    heroDesc.setAttribute('data-en', C.description.en || '');

    // Marquee
    const marqueeTrack = document.getElementById('marquee-track');
    const marqueeText = (typeof C.marquee === 'string' ? C.marquee : C.marquee.join(' · ')) + ' · \u00A0';
    marqueeTrack.innerHTML = `<span>${marqueeText}</span><span>${marqueeText}</span>`;

    // About
    document.getElementById('about-heading').innerHTML = t(C.aboutHeading);
    if (C.aboutHeading.it) {
        document.getElementById('about-heading').setAttribute('data-it', C.aboutHeading.it);
        document.getElementById('about-heading').setAttribute('data-en', C.aboutHeading.en || '');
    }

    const aboutTextEl = document.getElementById('about-text');
    aboutTextEl.innerHTML = C.aboutText.map(p =>
        `<p data-it="${p.it || ''}" data-en="${p.en || ''}">${t(p)}</p>`
    ).join('');

    // Stats
    const statsEl = document.getElementById('about-stats');
    statsEl.innerHTML = C.stats.map(s => {
        const labelIt = typeof s.label === 'string' ? s.label : s.label.it;
        const labelEn = typeof s.label === 'string' ? s.label : s.label.en;
        return `<div class="stat">
            <span class="stat-num">${s.value}</span>
            <span class="stat-label" data-it="${labelIt}" data-en="${labelEn}">${labelIt}</span>
        </div>`;
    }).join('');

    // Reviews
    const reviewsEl = document.getElementById('reviews-scroll');
    reviewsEl.innerHTML = C.reviews.map(r =>
        `<blockquote class="review"><p>"${r.text}"</p><cite>${r.cite}</cite></blockquote>`
    ).join('');

    // Menu tabs
    const tabsEl = document.getElementById('menu-tabs');
    tabsEl.innerHTML = C.menu.map((cat, i) =>
        `<button class="menu-tab${i === 0 ? ' active' : ''}" data-cat="${cat.id}" data-it="${t(cat.label)}" data-en="${cat.label.en || t(cat.label)}">${t(cat.label)}</button>`
    ).join('');

    // Menu panels
    const panelsEl = document.getElementById('menu-panels');
    panelsEl.innerHTML = C.menu.map((cat, i) => {
        const useColumns = cat.groups.length > 1;
        let noteHtml = '';
        if (cat.note) {
            noteHtml = `<p class="menu-panel-note handwritten" data-it="${cat.note.it || ''}" data-en="${cat.note.en || ''}">${t(cat.note)}</p>`;
        }

        let groupsHtml;
        if (useColumns) {
            // Split groups into 2 columns: first half left, second half right
            const mid = Math.ceil(cat.groups.length / 2);
            const left = cat.groups.slice(0, mid);
            const right = cat.groups.slice(mid);
            groupsHtml = `<div class="menu-columns"><div>${renderGroups(left)}</div><div>${renderGroups(right)}</div></div>`;
        } else {
            groupsHtml = renderGroups(cat.groups);
        }

        return `<div class="menu-panel${i === 0 ? ' active' : ''}" id="panel-${cat.id}">${noteHtml}${groupsHtml}</div>`;
    }).join('');

    // Contact
    const doveInfo = document.getElementById('dove-info');
    const c = C.contact;
    let detailsHtml = `
        <address class="dove-address"><p>${c.address}</p></address>
    `;
    if (c.phone) {
        detailsHtml += `<div class="dove-detail">
            <span class="dove-label" data-it="Telefono" data-en="Phone">Telefono</span>
            <span><a href="tel:${c.phone.number}" style="color:inherit">${c.phone.display}</a></span>
        </div>`;
    }
    detailsHtml += `<div class="dove-detail">
        <span class="dove-label" data-it="Orario" data-en="Hours">Orario</span>
        <span data-it="${c.hours.it}" data-en="${c.hours.en}">${t(c.hours)}</span>
    </div>`;
    if (c.payments) {
        detailsHtml += `<div class="dove-detail">
            <span class="dove-label" data-it="Pagamenti" data-en="Payments">Pagamenti</span>
            <span>${c.payments}</span>
        </div>`;
    }
    if (c.wifi) {
        detailsHtml += `<div class="dove-detail">
            <span class="dove-label">Wi-Fi</span>
            <span data-it="${c.wifi.it || ''}" data-en="${c.wifi.en || ''}">${t(c.wifi)}</span>
        </div>`;
    }
    if (c.accessibility) {
        detailsHtml += `<div class="dove-detail">
            <span class="dove-label" data-it="Accessibilita" data-en="Accessibility">Accessibilita</span>
            <span data-it="${c.accessibility.it || ''}" data-en="${c.accessibility.en || ''}">${t(c.accessibility)}</span>
        </div>`;
    }
    if (c.links && c.links.length) {
        detailsHtml += `<div class="dove-links">${c.links.map(l =>
            `<a href="${l.url}" target="_blank" rel="noopener">${l.label} &nearr;</a>`
        ).join('')}</div>`;
    }
    // Keep existing heading, append details after it
    const headingHtml = doveInfo.innerHTML;
    doveInfo.innerHTML = headingHtml + detailsHtml;

    // Map
    if (c.mapEmbed) {
        document.getElementById('dove-map').innerHTML = `<iframe src="${c.mapEmbed}" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Map"></iframe>`;
    }

    // Footer
    document.getElementById('footer-name').textContent = `${C.name} — ${C.subtitle}`;
    document.getElementById('footer-addr').textContent = c.addressShort || '';

    // Apply theme overrides
    if (C.theme) {
        const root = document.documentElement;
        for (const [key, val] of Object.entries(C.theme)) {
            root.style.setProperty(key, val);
        }
    }
}

function renderGroups(groups) {
    return groups.map((g, i) => {
        const titleIt = g.title ? (typeof g.title === 'string' ? g.title : g.title.it) : '';
        const titleEn = g.title ? (typeof g.title === 'string' ? g.title : (g.title.en || titleIt)) : '';
        const titleHtml = g.title
            ? `<h3 class="menu-group-title" ${i > 0 ? 'style="margin-top:36px"' : ''} data-it="${titleIt}" data-en="${titleEn}">${titleIt}</h3>`
            : '';
        const itemsHtml = `<div class="menu-list">${g.items.map(item =>
            `<div class="menu-row"><span class="dish">${item.name}</span><span class="dots"></span><span class="price">${item.price}</span></div>`
        ).join('')}</div>`;
        return titleHtml + itemsHtml;
    }).join('');
}

// ===== Init =====
renderSite();

// ===== Navbar scroll =====
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ===== Mobile menu =====
const hamburger = document.querySelector('.nav-hamburger');
const mobileMenu = document.getElementById('mobile-menu');

hamburger.addEventListener('click', () => {
    const open = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
});

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    });
});

// ===== Menu tabs =====
const indicator = document.querySelector('.menu-indicator');
const menuNav = document.querySelector('.menu-nav');

function moveIndicator(tab) {
    const navRect = menuNav.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    indicator.style.left = (tabRect.left - navRect.left + 16) + 'px';
    indicator.style.width = (tabRect.width - 32) + 'px';
}

function initMenuTabs() {
    const tabs = document.querySelectorAll('.menu-tab');
    const panels = document.querySelectorAll('.menu-panel');

    moveIndicator(document.querySelector('.menu-tab.active'));
    window.addEventListener('resize', () => {
        const active = document.querySelector('.menu-tab.active');
        if (active) moveIndicator(active);
    });

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            panels.forEach(p => p.classList.remove('active'));
            tab.classList.add('active');
            document.getElementById('panel-' + tab.dataset.cat).classList.add('active');
            moveIndicator(tab);
            staggerRows(document.getElementById('panel-' + tab.dataset.cat));
        });
    });

    // Stagger initial rows
    staggerRows(document.querySelector('.menu-panel.active'));
}

function staggerRows(panel) {
    if (!panel) return;
    panel.querySelectorAll('.menu-row').forEach((row, i) => {
        row.style.opacity = '0';
        row.style.transform = 'translateY(8px)';
        row.style.transition = `opacity 0.4s ${i * 0.025}s ease, transform 0.4s ${i * 0.025}s ease`;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                row.style.opacity = '1';
                row.style.transform = 'translateY(0)';
            });
        });
    });
}

initMenuTabs();

// ===== Language toggle =====
function switchLang() {
    lang = lang === 'it' ? 'en' : 'it';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-it][data-en]').forEach(el => {
        if (el.tagName === 'H2' || el.tagName === 'H1') {
            el.innerHTML = el.getAttribute('data-' + lang);
        } else {
            el.textContent = el.getAttribute('data-' + lang);
        }
    });
    document.querySelectorAll('#lang-toggle, #lang-toggle-mobile').forEach(btn => {
        btn.textContent = lang === 'it' ? 'EN' : 'IT';
    });
}

document.getElementById('lang-toggle').addEventListener('click', switchLang);
document.getElementById('lang-toggle-mobile').addEventListener('click', switchLang);

// ===== Smooth scroll =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== Scroll reveal =====
const revealEls = document.querySelectorAll('.about-left, .about-right, .dove-info, .dove-map, .menu-header');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity 0.7s ${i * 0.1}s cubic-bezier(0.22,1,0.36,1), transform 0.7s ${i * 0.1}s cubic-bezier(0.22,1,0.36,1)`;
    revealObserver.observe(el);
});
