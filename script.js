// --- Mobile Menu Toggle ---
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuLinks = mobileMenu.querySelectorAll('a');

// toggle menu + animate icon
mobileMenuButton.addEventListener('click', () => {
    const icon = mobileMenuButton.querySelector('i');
    const expanded = mobileMenuButton.getAttribute('aria-expanded') === 'true';
    if (expanded) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        mobileMenuButton.setAttribute('aria-expanded', 'false');
    } else {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        mobileMenuButton.setAttribute('aria-expanded', 'true');
    }
    mobileMenu.classList.toggle('hidden');
});

// Close menu when a link is clicked and set active
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        mobileMenu.classList.add('hidden');
        const icon = mobileMenuButton.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        mobileMenuButton.setAttribute('aria-expanded', 'false');
    });
});

// --- Active link on scroll (desktop) ---
const navLinks = Array.from(document.querySelectorAll('nav .nav-link'));

function onScrollActive() {
    const sections = ['home','projects','about','certificates','resume','contact'];
    let current = 'home';
    for (let id of sections) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= 120) current = id;
    }
    navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
}

window.addEventListener('scroll', onScrollActive);
document.addEventListener('DOMContentLoaded', onScrollActive);

// --- Typing Animation ---
const typedTextSpan = document.getElementById('typed-text');
const textArray = ["I love AI & Machine Learning", "I turn ideas into reality","Problem Solver & Tech Enthusiast"];
const typingDelay = 100;
const erasingDelay = 50;
const newTextDelay = 2000; // Delay between current and next text
let textArrayIndex = 0;
let charIndex = 0;

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", function() { 
    if(textArray.length) setTimeout(type, newTextDelay + 250);
});

// --- Scroll Reveal Animation ---
const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) { // 100px buffer
            el.classList.add('visible');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
// Initial check
revealOnScroll();
