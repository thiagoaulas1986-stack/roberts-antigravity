// ========== HERO CAROUSEL ==========
const heroSlides = document.querySelectorAll('.hero-slide');
let currentSlide = 0;

function showSlide(index) {
    heroSlides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
            slide.classList.add('active');
        }
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    showSlide(currentSlide);
}

// Initialize first slide
if (heroSlides.length > 0) {
    showSlide(0);
    // Change slide every 8 seconds (slow, minimalist)
    setInterval(nextSlide, 8000);
}

// ========== PARALLAX EFFECT (OPTIMIZED) ==========
let ticking = false;
let lastScrollY = 0;

function updateParallax() {
    const scrolled = lastScrollY;
    // Only apply parallax to active slide
    const activeSlide = document.querySelector('.hero-slide.active img');

    if (activeSlide && scrolled < window.innerHeight) {
        activeSlide.style.transform = `translateY(${scrolled * 0.3}px)`;
    }

    ticking = false;
}

window.addEventListener('scroll', () => {
    lastScrollY = window.pageYOffset;

    if (!ticking && lastScrollY < window.innerHeight) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
    }
}, { passive: true });

// ========== NAVBAR SCROLL EFFECT (OPTIMIZED) ==========
const navbar = document.getElementById('navbar');
let navbarTicking = false;
let lastNavbarScroll = 0;

function updateNavbar() {
    if (lastNavbarScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    navbarTicking = false;
}

window.addEventListener('scroll', () => {
    lastNavbarScroll = window.pageYOffset;

    if (!navbarTicking) {
        window.requestAnimationFrame(updateNavbar);
        navbarTicking = true;
    }
}, { passive: true });

// ========== MOBILE MENU TOGGLE ==========
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });
}

// ========== SMOOTH SCROLLING ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Close mobile menu if open
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        }
    });
});

// ========== PORTFOLIO FILTER (OPTIMIZED) ==========
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
            const categories = item.getAttribute('data-category');
            const shouldShow = filterValue === 'all' || categories.includes(filterValue);

            if (shouldShow) {
                item.style.display = 'block';
                // Use requestAnimationFrame for smooth animation
                requestAnimationFrame(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                });
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 200);
            }
        });
    });
});

// ========== FORM SUBMISSION ==========
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Here you would typically send the data to a server
        // For now, we'll just show a success message
        console.log('Form submitted:', data);

        // Show success message
        alert('Thank you for your message! We will contact you soon.');

        // Reset form
        contactForm.reset();

        // In production, you would integrate with:
        // - EmailJS: https://www.emailjs.com/
        // - Formspree: https://formspree.io/
        // - Your own backend API
    });
}

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .portfolio-item, .testimonial-card').forEach(el => {
    observer.observe(el);
});

// Reveal animations on scroll
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});

// ========== STATS COUNTER ANIMATION ==========
const stats = document.querySelectorAll('.stat-number');
let hasAnimated = false;

const animateStats = () => {
    if (hasAnimated) return;

    stats.forEach(stat => {
        const target = stat.textContent;
        const isNumber = /^\d+/.test(target);

        if (isNumber) {
            const value = parseInt(target);
            const duration = 2000;
            const increment = value / (duration / 16);
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < value) {
                    stat.textContent = Math.floor(current) + target.replace(/^\d+/, '');
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = target;
                }
            };

            updateCounter();
        }
    });

    hasAnimated = true;
};

// Trigger stats animation when stats bar is visible
const statsBar = document.querySelector('.stats-bar');
if (statsBar) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsBar);
}

// ========== PHONE CLICK TRACKING ==========
document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', () => {
        // Send to Google Analytics when configured:
        // gtag('event', 'phone_click', { 'event_category': 'contact' });
    });
});

// ========== LAZY LOADING IMAGES ==========
// Native lazy loading is now supported by modern browsers
// Images with loading="lazy" will be lazy loaded automatically
