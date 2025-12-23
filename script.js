/**
 * TechVision Website - Main JavaScript File
 * Handles interactivity, navigation, and animations
 */

// ============================================
// NAVIGATION & MOBILE MENU
// ============================================

class Navigation {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.menuToggle = document.getElementById('menuToggle');
        this.navMenu = document.getElementById('navMenu');
        this.navLinks = document.querySelectorAll('.nav-link');

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupScrollBehavior();
    }

    setupEventListeners() {
        // Mobile menu toggle
        this.menuToggle.addEventListener('click', () => this.toggleMenu());

        // Close menu when link is clicked
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar')) {
                this.closeMenu();
            }
        });
    }

    setupScrollBehavior() {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        });
    }

    toggleMenu() {
        this.menuToggle.classList.toggle('active');
        this.navMenu.classList.toggle('active');
    }

    closeMenu() {
        this.menuToggle.classList.remove('active');
        this.navMenu.classList.remove('active');
    }
}

// ============================================
// SMOOTH SCROLL ANCHOR LINKS
// ============================================

class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a[href^="#"]');
            if (!link) return;

            e.preventDefault();
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);

            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
}

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

class AnimationObserver {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }

    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    observer.unobserve(entry.target);
                }
            });
        }, this.observerOptions);

        // Observe all elements with animation-trigger class
        document.querySelectorAll('.service-card, .team-card, .testimonial-card, .solution-item').forEach(el => {
            observer.observe(el);
        });
    }
}

// ============================================
// CTA BUTTON INTERACTIONS
// ============================================

class CTAHandler {
    constructor() {
        this.init();
    }

    init() {
        const ctaButtons = document.querySelectorAll('.cta-button');
        ctaButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                this.handleCTAClick(e, button);
            });
        });
    }

    handleCTAClick(e, button) {
        const text = button.textContent;

        if (text.includes('Get Your Free IT Assessment')) {
            this.showAssessmentModal();
        } else if (text.includes('Schedule Consultation')) {
            this.showConsultationForm();
        } else if (text.includes('Learn More')) {
            // Scroll to services section
            const servicesSection = document.getElementById('services');
            if (servicesSection) {
                servicesSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }

    showAssessmentModal() {
        alert('Thank you for your interest! Our team will contact you soon to schedule your free IT assessment.');
        console.log('[v0] Assessment modal triggered');
    }

    showConsultationForm() {
        alert('Consultation request received! We will contact you within 24 hours.');
        console.log('[v0] Consultation form triggered');
    }
}

// ============================================
// SCROLL PROGRESS INDICATOR
// ============================================

class ScrollProgress {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
            // Can be used to update a progress bar if needed
        });
    }
}

// ============================================
// PAGE INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    const navigation = new Navigation();
    const smoothScroll = new SmoothScroll();
    const animationObserver = new AnimationObserver();
    const ctaHandler = new CTAHandler();
    const scrollProgress = new ScrollProgress();

    console.log('[v0] TechVision website initialized successfully');
});

// ============================================
// RESPONSIVE UTILITIES
// ============================================

class ResponsiveUtils {
    static isMobile() {
        return window.innerWidth < 768;
    }

    static isTablet() {
        return window.innerWidth >= 768 && window.innerWidth < 1024;
    }

    static isDesktop() {
        return window.innerWidth >= 1024;
    }
}

// Handle window resize events
window.addEventListener('resize', () => {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    // Close mobile menu on resize if going to desktop
    if (!ResponsiveUtils.isMobile()) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});