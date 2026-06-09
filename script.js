/**
 * ═══════════════════════════════════════════════════════════════
 * Ashan Jayasuriya — Portfolio JavaScript
 * Handles: Navbar scroll, mobile menu, scroll reveal animations,
 * active link highlighting, smooth scrolling, footer year, back-to-top.
 * ═══════════════════════════════════════════════════════════════
 */

document.addEventListener('DOMContentLoaded', () => {

    // ── Cache DOM Elements ──
    const navbar         = document.getElementById('navbar');
    const hamburgerBtn   = document.getElementById('hamburgerBtn');
    const navMenu        = document.getElementById('navMenu');
    const navLinks       = document.querySelectorAll('.navbar__link');
    const backToTopBtn   = document.getElementById('backToTop');
    const footerYear     = document.getElementById('footerYear');
    const revealElements = document.querySelectorAll('.reveal');
    const sections       = document.querySelectorAll('section[id]');


    // ═══════════════════════════════════════════════════════════
    // 1. NAVBAR — Scroll Effect (adds shadow/border on scroll)
    // ═══════════════════════════════════════════════════════════
    const handleNavbarScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar--scrolled');
        } else {
            navbar.classList.remove('navbar--scrolled');
        }
    };

    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll(); // Run on load in case page is scrolled


    // ═══════════════════════════════════════════════════════════
    // 2. MOBILE HAMBURGER MENU — Toggle open/close
    // ═══════════════════════════════════════════════════════════
    const toggleMobileMenu = () => {
        const isOpen = navMenu.classList.toggle('open');
        hamburgerBtn.classList.toggle('active');
        hamburgerBtn.setAttribute('aria-expanded', isOpen);

        // Prevent body scroll when menu is open
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    const closeMobileMenu = () => {
        navMenu.classList.remove('open');
        hamburgerBtn.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    };

    hamburgerBtn.addEventListener('click', toggleMobileMenu);

    // Close menu when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    // Close menu when clicking on the overlay area (the ::before pseudo-element)
    navMenu.addEventListener('click', (e) => {
        if (e.target === navMenu) {
            closeMobileMenu();
        }
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('open')) {
            closeMobileMenu();
        }
    });


    // ═══════════════════════════════════════════════════════════
    // 3. ACTIVE NAVIGATION LINK HIGHLIGHTING
    //    Uses IntersectionObserver to detect which section is
    //    currently in view and highlights the corresponding link.
    // ═══════════════════════════════════════════════════════════
    const activeLinkObserverOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };

    const activeLinkObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');

                // Remove active class from all nav links
                navLinks.forEach(link => link.classList.remove('navbar__link--active'));

                // Add active class to the matching link
                const activeLink = document.querySelector(`.navbar__link[href="#${id}"]`);
                if (activeLink) {
                    activeLink.classList.add('navbar__link--active');
                }
            }
        });
    }, activeLinkObserverOptions);

    sections.forEach(section => activeLinkObserver.observe(section));


    // ═══════════════════════════════════════════════════════════
    // 4. SCROLL REVEAL ANIMATIONS
    //    Elements with class 'reveal' fade in and slide up when
    //    they enter the viewport.
    // ═══════════════════════════════════════════════════════════
    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Stop observing once revealed (performance optimization)
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(el => revealObserver.observe(el));


    // ═══════════════════════════════════════════════════════════
    // 5. SMOOTH SCROLL for CTA Buttons
    //    Ensures all anchor links with '#' smooth scroll.
    // ═══════════════════════════════════════════════════════════
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });


    // ═══════════════════════════════════════════════════════════
    // 6. BACK-TO-TOP BUTTON
    // ═══════════════════════════════════════════════════════════
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // ═══════════════════════════════════════════════════════════
    // 7. FOOTER YEAR — Auto-update to current year
    // ═══════════════════════════════════════════════════════════
    footerYear.textContent = new Date().getFullYear();


    // ═══════════════════════════════════════════════════════════
    // 8. TYPING EFFECT for Hero Tagline (subtle enhancement)
    //    Cycles through descriptors after the initial load.
    // ═══════════════════════════════════════════════════════════
    const taglineEl = document.querySelector('.hero__tagline');
    const taglines = [
        'B.Sc. Undergraduate | ICT & Biological Sciences',
        'Full-Stack Developer | Machine Learning Enthusiast',
        'Data-Driven Researcher | Problem Solver'
    ];

    let taglineIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingTimeout;

    const typeEffect = () => {
        const currentText = taglines[taglineIndex];

        if (isDeleting) {
            taglineEl.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            taglineEl.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 30 : 60;

        if (!isDeleting && charIndex === currentText.length) {
            // Pause at end of word
            speed = 2500;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            taglineIndex = (taglineIndex + 1) % taglines.length;
            speed = 500;
        }

        typingTimeout = setTimeout(typeEffect, speed);
    };

    // Start typing effect after a short delay
    setTimeout(() => {
        taglineEl.textContent = '';
        typeEffect();
    }, 2000);

});
