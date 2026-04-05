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
const tabs = document.querySelectorAll('.menu-tab');
const panels = document.querySelectorAll('.menu-panel');
const indicator = document.querySelector('.menu-indicator');
const menuNav = document.querySelector('.menu-nav');

function moveIndicator(tab) {
    const navRect = menuNav.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    indicator.style.left = (tabRect.left - navRect.left + 16) + 'px';
    indicator.style.width = (tabRect.width - 32) + 'px';
}

// Set initial position
moveIndicator(document.querySelector('.menu-tab.active'));
window.addEventListener('resize', () => {
    moveIndicator(document.querySelector('.menu-tab.active'));
});

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('panel-' + tab.dataset.cat).classList.add('active');
        moveIndicator(tab);
    });
});

// ===== Language toggle =====
let lang = 'it';

function switchLang() {
    lang = lang === 'it' ? 'en' : 'it';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-it][data-en]').forEach(el => {
        el.textContent = el.getAttribute('data-' + lang);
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

// ===== Stagger menu rows on tab switch =====
const menuObserver = new MutationObserver(() => {
    const activePanel = document.querySelector('.menu-panel.active');
    if (!activePanel) return;
    activePanel.querySelectorAll('.menu-row').forEach((row, i) => {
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
});

panels.forEach(panel => {
    menuObserver.observe(panel, { attributes: true, attributeFilter: ['class'] });
});

// Trigger initial stagger for the first active panel
document.querySelector('.menu-panel.active')?.querySelectorAll('.menu-row').forEach((row, i) => {
    row.style.opacity = '0';
    row.style.transform = 'translateY(8px)';
    row.style.transition = `opacity 0.4s ${i * 0.03}s ease, transform 0.4s ${i * 0.03}s ease`;
    setTimeout(() => {
        row.style.opacity = '1';
        row.style.transform = 'translateY(0)';
    }, 100);
});
