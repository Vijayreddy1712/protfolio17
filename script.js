// Toggle Sticky Header
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    header.classList.toggle('sticky', window.scrollY > 80);
});

// Toggle Mobile Menu
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
});

// Close Mobile Menu when link clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    });
});

// Theme Switcher (Dark/Light Mode)
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const body = document.body;

// Check for saved theme
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    body.className = currentTheme;
    updateIcon(currentTheme);
} else {
    // Default is dark-mode set in HTML
    updateIcon('dark-mode');
}

themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
        body.className = 'light-mode';
        localStorage.setItem('theme', 'light-mode');
        updateIcon('light-mode');
    } else {
        body.className = 'dark-mode';
        localStorage.setItem('theme', 'dark-mode');
        updateIcon('dark-mode');
    }
});

function updateIcon(theme) {
    if (theme === 'dark-mode') {
        themeIcon.classList.remove('bx-moon');
        themeIcon.classList.add('bx-sun');
    } else {
        themeIcon.classList.remove('bx-sun');
        themeIcon.classList.add('bx-moon');
    }
}

// Scroll Reveal Animations
const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

function reveal() {
    var windowHeight = window.innerHeight;
    var elementVisible = 150;

    for (var i = 0; i < reveals.length; i++) {
        var elementTop = reveals[i].getBoundingClientRect().top;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add('active');
        }
    }
}

window.addEventListener('scroll', reveal);
reveal(); // Trigger once on load

// Active Link highlighting on scroll
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Custom Trailing Dots Cursor
const numDots = 15;
const cursorDots = [];
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;

for (let i = 0; i < numDots; i++) {
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    document.body.appendChild(dot);
    cursorDots.push({ el: dot, x: cursorX, y: cursorY });
}

document.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
});

function animateDots() {
    let x = cursorX;
    let y = cursorY;
    cursorDots.forEach((dot, index) => {
        const nextDot = cursorDots[index + 1] || cursorDots[0];
        dot.x = x;
        dot.y = y;
        dot.el.style.left = x + 'px';
        dot.el.style.top = y + 'px';
        
        const scale = (numDots - index) / numDots;
        if (!dot.el.classList.contains('expand')) {
            dot.el.style.transform = `translate(-50%, -50%) scale(${scale})`;
        }

        x += (nextDot.x - x) * 0.45;
        y += (nextDot.y - y) * 0.45;
    });
    requestAnimationFrame(animateDots);
}
animateDots();

const cursorLinks = document.querySelectorAll('a, button, .bx, .tags span, input, textarea');
cursorLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursorDots[0].el.classList.add('expand');
    });
    link.addEventListener('mouseleave', () => {
        cursorDots[0].el.classList.remove('expand');
    });
});

// Initialize VanillaTilt for 3D interactions
if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll(".glass-card"), {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
        perspective: 1000,
        scale: 1.02
    });
}
