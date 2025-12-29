/**
 * Pedro Roveri Scatimburgo - Personal Site
 * Main JavaScript - Minimal interactions and animations
 */

(function() {
    'use strict';

    // ==========================================================================
    // DOM Elements
    // ==========================================================================
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav__link');
    const sections = document.querySelectorAll('.section');
    const revealElements = document.querySelectorAll('.timeline__item, .education__card, .research__card, .publication, .interests__theme, .interests__source, .skills__category');

    // ==========================================================================
    // Navigation - Scroll Effect
    // ==========================================================================
    function handleNavScroll() {
        const scrollY = window.scrollY;
        
        if (scrollY > 50) {
            nav.classList.add('nav--scrolled');
        } else {
            nav.classList.remove('nav--scrolled');
        }
    }

    // ==========================================================================
    // Mobile Navigation Toggle
    // ==========================================================================
    function toggleMobileNav() {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    }

    function closeMobileNav() {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    // ==========================================================================
    // Smooth Scroll for Navigation Links
    // ==========================================================================
    function handleNavClick(e) {
        const href = e.currentTarget.getAttribute('href');
        
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const navHeight = nav.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile nav if open
                closeMobileNav();
            }
        }
    }

    // ==========================================================================
    // Active Section Highlighting
    // ==========================================================================
    function highlightActiveSection() {
        const scrollY = window.scrollY;
        const navHeight = nav.offsetHeight;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - navHeight - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollY >= sectionTop && scrollY < sectionBottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // ==========================================================================
    // Scroll Reveal Animation
    // ==========================================================================
    function initScrollReveal() {
        // Add reveal class to elements
        revealElements.forEach(el => {
            el.classList.add('reveal');
        });

        // Create intersection observer
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -50px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Add staggered delay based on index within parent
                    const siblings = Array.from(entry.target.parentElement.children);
                    const index = siblings.indexOf(entry.target);
                    const delay = index * 100; // 100ms stagger
                    
                    setTimeout(() => {
                        entry.target.classList.add('revealed');
                    }, delay);
                    
                    // Unobserve after revealing
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(el => {
            observer.observe(el);
        });
    }

    // ==========================================================================
    // Section Headers Reveal
    // ==========================================================================
    function initSectionReveal() {
        const sectionHeaders = document.querySelectorAll('.section__header');
        
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -100px 0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        sectionHeaders.forEach(header => {
            header.style.opacity = '0';
            header.style.transform = 'translateY(20px)';
            header.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(header);
        });
    }

    // ==========================================================================
    // Typing Effect for Hero (Optional - subtle)
    // ==========================================================================
    function initHeroEffect() {
        const heroTitle = document.querySelector('.hero__title');
        if (!heroTitle) return;

        // Add a subtle cursor blink effect after animation completes
        setTimeout(() => {
            heroTitle.style.borderRight = 'none';
        }, 2000);
    }

    // ==========================================================================
    // Parallax Effect for Hero (Subtle)
    // ==========================================================================
    function initParallax() {
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero__container');
        
        if (!hero || !heroContent) return;

        function handleParallax() {
            const scrollY = window.scrollY;
            const heroHeight = hero.offsetHeight;
            
            if (scrollY < heroHeight) {
                const opacity = 1 - (scrollY / heroHeight) * 0.5;
                const translateY = scrollY * 0.3;
                
                heroContent.style.opacity = opacity;
                heroContent.style.transform = `translateY(${translateY}px)`;
            }
        }

        window.addEventListener('scroll', handleParallax, { passive: true });
    }

    // ==========================================================================
    // Current Year for Footer
    // ==========================================================================
    function updateFooterYear() {
        const yearElement = document.querySelector('.footer__copyright');
        if (yearElement) {
            const currentYear = new Date().getFullYear();
            yearElement.textContent = yearElement.textContent.replace('2024', currentYear);
        }
    }

    // ==========================================================================
    // Keyboard Navigation
    // ==========================================================================
    function handleKeyboard(e) {
        // Close mobile nav on Escape
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileNav();
        }
    }

    // ==========================================================================
    // Throttle Function for Performance
    // ==========================================================================
    function throttle(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // ==========================================================================
    // Initialize
    // ==========================================================================
    function init() {
        // Event Listeners
        window.addEventListener('scroll', throttle(handleNavScroll, 100), { passive: true });
        window.addEventListener('scroll', throttle(highlightActiveSection, 100), { passive: true });
        
        if (navToggle) {
            navToggle.addEventListener('click', toggleMobileNav);
        }
        
        navLinks.forEach(link => {
            link.addEventListener('click', handleNavClick);
        });

        // Logo click handler
        const navLogo = document.querySelector('.nav__logo');
        if (navLogo) {
            navLogo.addEventListener('click', handleNavClick);
        }

        document.addEventListener('keydown', handleKeyboard);

        // Initialize features
        handleNavScroll(); // Set initial state
        initScrollReveal();
        initSectionReveal();
        initHeroEffect();
        initParallax();
        updateFooterYear();

        // Log initialization
        console.log('%c👋 Hello! Welcome to my site.', 'font-size: 14px; color: #09504B;');
        console.log('%cBuilt with vanilla HTML, CSS, and JS.', 'font-size: 12px; color: #606E61;');
    }

    // ==========================================================================
    // Run on DOM Ready
    // ==========================================================================
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
