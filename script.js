// ===== Language Data =====
const translations = {
    en: {
        typewriterTexts: [
            'Web Developer',
            'Frontend Specialist',
            'Information Engineering Student',
            'UI/UX Enthusiast'
        ]
    },
    ar: {
        typewriterTexts: [
            'مطور ويب',
            'متخصص واجهات أمامية',
            'طالب هندسة معلوماتية',
            'مهتم بتصميم تجربة المستخدم'
        ]
    }
};

let currentLang = 'en';

// ===== DOM Elements =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const langToggle = document.getElementById('langToggle');
const typewriterEl = document.getElementById('typewriter');
const contactForm = document.getElementById('contactForm');
const particlesContainer = document.getElementById('particles');

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    initTypewriter();
    initScrollAnimations();
    initNavbarScroll();
    initActiveNavLink();
});

// ===== Particles =====
function createParticles() {
    if (!particlesContainer) return;
    const count = window.innerWidth < 768 ? 15 : 30;
    for (let i = 0; i < count; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (4 + Math.random() * 4) + 's';
        particle.style.width = (2 + Math.random() * 3) + 'px';
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);
    }
}

// ===== Typewriter Effect =====
let typewriterIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typewriterTimeout = null;

function initTypewriter() {
    typeText();
}

function typeText() {
    const texts = translations[currentLang].typewriterTexts;
    const currentText = texts[typewriterIndex % texts.length];

    if (!isDeleting) {
        typewriterEl.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentText.length) {
            isDeleting = true;
            typewriterTimeout = setTimeout(typeText, 2000);
            return;
        }
        typewriterTimeout = setTimeout(typeText, 80);
    } else {
        typewriterEl.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
            isDeleting = false;
            typewriterIndex++;
            typewriterTimeout = setTimeout(typeText, 400);
            return;
        }
        typewriterTimeout = setTimeout(typeText, 40);
    }
}

// ===== Navbar Scroll =====
function initNavbarScroll() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== Active Nav Link =====
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navAnchors.forEach(a => {
                    a.classList.toggle('active', a.getAttribute('href') === '#' + id);
                });
            }
        });
    }, { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' });

    sections.forEach(section => observer.observe(section));
}

// ===== Hamburger Menu =====
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
    document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
});

// Close menu on link click
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ===== Language Toggle =====
langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    applyLanguage();
});

function applyLanguage() {
    const html = document.documentElement;

    if (currentLang === 'ar') {
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
        langToggle.querySelector('.lang-text').textContent = 'EN';
        document.body.style.fontFamily = "var(--font-ar)";
    } else {
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
        langToggle.querySelector('.lang-text').textContent = 'AR';
        document.body.style.fontFamily = "var(--font-en)";
    }

    // Update all translatable elements
    document.querySelectorAll('[data-en]').forEach(el => {
        const text = el.getAttribute('data-' + currentLang);
        if (text) {
            el.textContent = text;
        }
    });

    // Restart typewriter with new language
    clearTimeout(typewriterTimeout);
    typewriterIndex = 0;
    charIndex = 0;
    isDeleting = false;
    typewriterEl.textContent = '';
    typeText();
}

// ===== Scroll Animations =====
function initScrollAnimations() {
    // Animate project cards
    const projectCards = document.querySelectorAll('.project-card');
    const skillItems = document.querySelectorAll('.skill-item');
    const skillProgressBars = document.querySelectorAll('.skill-progress');

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 150);
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    projectCards.forEach(card => cardObserver.observe(card));

    // Skill items animation
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                skillObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    skillItems.forEach(item => skillObserver.observe(item));

    // Skill progress bars
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                setTimeout(() => {
                    entry.target.style.width = width + '%';
                }, 300);
                progressObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillProgressBars.forEach(bar => progressObserver.observe(bar));
}

// ===== Contact Form =====
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const message = document.getElementById('formMessage').value.trim();

    if (!name || !email || !message) return;

    // Show toast notification
    showToast(currentLang === 'ar' ? 'تم إرسال رسالتك بنجاح! شكراً لك.' : 'Message sent successfully! Thank you.');

    contactForm.reset();
});

function showToast(message) {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ===== Smooth Scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});