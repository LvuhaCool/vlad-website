document.addEventListener('DOMContentLoaded', () => {

    /* ========================================================
       ELEMENTS
    ======================================================== */
    const navbar      = document.getElementById('navbar');
    const hamburger   = document.getElementById('hamburger');
    const mobile      = document.getElementById('mobileMenu');
    const hero        = document.getElementById('hero');
    const cursorGlow  = document.getElementById('cursorGlow');
    const particles   = document.getElementById('heroParticles');

    /* ========================================================
       1. CURSOR GLOW — soft green light follows mouse
    ======================================================== */
    let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorGlow.classList.add('visible');
    });

    document.addEventListener('mouseleave', () => {
        cursorGlow.classList.remove('visible');
    });

    function animateCursor() {
        glowX += (mouseX - glowX) * 0.12;
        glowY += (mouseY - glowY) * 0.12;
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top  = glowY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    /* ========================================================
       2. HERO PARTICLES — floating dots
    ======================================================== */
    function createParticles() {
        const count = 20;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.classList.add('hero-particle');
            const size = Math.random() * 4 + 2;
            p.style.width  = size + 'px';
            p.style.height = size + 'px';
            p.style.left   = Math.random() * 100 + '%';
            p.style.bottom = -(Math.random() * 40) + 'px';
            p.style.animationDuration = (Math.random() * 8 + 6) + 's';
            p.style.animationDelay    = (Math.random() * 10) + 's';
            p.style.opacity = 0;
            particles.appendChild(p);
        }
    }
    createParticles();

    /* ========================================================
       3. NAVBAR — fixed after scrolling past hero
    ======================================================== */
    let navWasFixed = false;

    function handleScroll() {
        const heroBottom = hero.offsetTop + hero.offsetHeight;
        const shouldFix  = window.scrollY > heroBottom - navbar.offsetHeight;

        if (shouldFix && !navWasFixed) {
            navbar.classList.add('fixed');
            navWasFixed = true;
        } else if (!shouldFix && navWasFixed) {
            navbar.classList.remove('fixed');
            navWasFixed = false;
        }
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    /* ========================================================
       4. MOBILE MENU
    ======================================================== */
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobile.classList.toggle('open');
    });

    document.querySelectorAll('.mobile-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            mobile.classList.remove('open');
        });
    });

    /* ========================================================
       5. SMOOTH SCROLL
    ======================================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (!target) return;
            const offset = navbar.offsetHeight;
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - offset,
                behavior: 'smooth'
            });
        });
    });

    /* ========================================================
       6. SCROLL REVEAL — IntersectionObserver
    ======================================================== */
    const revealConfig = [
        { el: '.about .section-title',    cls: 'reveal'       },
        { el: '.about-balls',             cls: 'reveal-left'  },
        { el: '.about-text',              cls: 'reveal-right' },
        { el: '.training .section-title', cls: 'reveal'       },
        { el: '.training-left',           cls: 'reveal-left'  },
        { el: '.training-right',          cls: 'reveal-scale'  },
        { el: '.footer-content',          cls: 'reveal'       },
    ];

    revealConfig.forEach(item => {
        const el = document.querySelector(item.el);
        if (el) el.classList.add(item.cls);
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');

                // Trigger ball bounce
                if (entry.target.classList.contains('reveal-left') &&
                    entry.target.classList.contains('about-balls')) {
                    entry.target.querySelectorAll('.ball').forEach(b => {
                        b.classList.add('ball-animate-in');
                    });
                }

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
        observer.observe(el);
    });

    /* ========================================================
       7. TEXT WORD ANIMATION — staggered word fade-in for about
    ======================================================== */
    const aboutP = document.querySelector('.about-text p');
    if (aboutP) {
        const originalText = aboutP.textContent.trim();
        const words = originalText.split(/\s+/);
        aboutP.innerHTML = words.map(word =>
            `<span class="word-animate">${word}</span>`
        ).join(' ');

        const wordObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const spans = aboutP.querySelectorAll('.word-animate');
                    spans.forEach((span, i) => {
                        setTimeout(() => {
                            span.classList.add('visible');
                        }, i * 18);
                    });
                    wordObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        wordObserver.observe(aboutP);
    }

    /* ========================================================
       8. HERO PARALLAX
    ======================================================== */
    window.addEventListener('scroll', () => {
        if (window.scrollY < hero.offsetHeight) {
            const rate = window.scrollY * 0.35;
            hero.style.backgroundPositionY = rate + 'px';
        }
    }, { passive: true });

    /* ========================================================
       9. TILT EFFECT — 3D tilt on hero-club-info
    ======================================================== */
    const clubCard = document.querySelector('.hero-club-info');
    if (clubCard) {
        clubCard.style.transition = 'transform 0.15s ease-out';
        clubCard.style.transformStyle = 'preserve-3d';

        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width  - 0.5;
            const y = (e.clientY - rect.top)  / rect.height - 0.5;
            clubCard.style.transform =
                `perspective(600px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
        });

        hero.addEventListener('mouseleave', () => {
            clubCard.style.transform = 'perspective(600px) rotateX(0) rotateY(0)';
        });
    }

    /* ========================================================
       10. MAGNETIC BUTTONS — buttons pull toward cursor
    ======================================================== */
    document.querySelectorAll('.btn').forEach(btn => {
        btn.classList.add('btn-magnetic');

        btn.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const bx   = rect.left + rect.width / 2;
            const by   = rect.top  + rect.height / 2;
            const dx   = (e.clientX - bx) * 0.25;
            const dy   = (e.clientY - by) * 0.25;
            this.style.transform = `translate(${dx}px, ${dy}px)`;
        });

        btn.addEventListener('mouseleave', function () {
            this.style.transform = '';
        });
    });

    /* ========================================================
       11. BUTTON RIPPLE
    ======================================================== */
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            const circle = document.createElement('span');
            const d = Math.max(this.clientWidth, this.clientHeight);
            const r = this.getBoundingClientRect();
            Object.assign(circle.style, {
                position:      'absolute',
                width:         d + 'px',
                height:        d + 'px',
                left:          (e.clientX - r.left - d / 2) + 'px',
                top:           (e.clientY - r.top  - d / 2) + 'px',
                background:    'rgba(255,255,255,0.4)',
                borderRadius:  '50%',
                transform:     'scale(0)',
                animation:     'btn-ripple .6s ease-out',
                pointerEvents: 'none',
            });
            this.appendChild(circle);
            setTimeout(() => circle.remove(), 650);
        });
    });

    /* ========================================================
       12. COUNTER ANIMATION — for "99 лет" number
    ======================================================== */
    function animateNumber(el, target, duration) {
        let start = 0;
        const startTime = performance.now();

        function update(now) {
            const elapsed  = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased    = 1 - Math.pow(1 - progress, 3);
            const current  = Math.round(eased * target);
            el.textContent = current;
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    // Find "99" in hero description and wrap it
    const heroDesc = document.querySelector('.hero-description');
    if (heroDesc) {
        heroDesc.innerHTML = heroDesc.innerHTML.replace(
            /(\d+)\s*(лет)/,
            '<span class="count-number" data-target="$1">0</span> $2'
        );
        const countEl = heroDesc.querySelector('.count-number');
        if (countEl) {
            const target = parseInt(countEl.dataset.target, 10);
            setTimeout(() => animateNumber(countEl, target, 1800), 1000);
        }
    }

    /* ========================================================
       13. SECTION DIVIDER ANIMATION — about border grows
    ======================================================== */
    const aboutSection = document.querySelector('.about');
    if (aboutSection) {
        aboutSection.style.borderBottom = 'none';
        aboutSection.style.position = 'relative';

        const divider = document.createElement('div');
        Object.assign(divider.style, {
            position:    'absolute',
            bottom:      '0',
            left:        '50%',
            transform:   'translateX(-50%)',
            width:       '0',
            height:      '1px',
            background:  '#ddd',
            transition:  'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
        });
        aboutSection.appendChild(divider);

        const dividerObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    divider.style.width = '100%';
                    dividerObs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.9 });

        dividerObs.observe(aboutSection);
    }

    /* ========================================================
       14. MAP HOVER GLOW
    ======================================================== */
    const mapContainer = document.querySelector('.map-container');
    if (mapContainer) {
        mapContainer.addEventListener('mouseenter', () => {
            mapContainer.style.boxShadow = '0 8px 30px rgba(46, 204, 64, 0.25)';
        });
        mapContainer.addEventListener('mouseleave', () => {
            mapContainer.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.1)';
        });
    }

    /* ========================================================
       15. FOOTER SLIDE-UP
    ======================================================== */
    const footer = document.querySelector('.footer');
    if (footer) {
        footer.style.opacity = '0';
        footer.style.transform = 'translateY(30px)';
        footer.style.transition = 'opacity 0.8s ease, transform 0.8s ease';

        const footerObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    footer.style.opacity = '1';
                    footer.style.transform = 'translateY(0)';
                    footerObs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        footerObs.observe(footer);
    }

    /* ========================================================
       16. SCROLL PROGRESS BAR
    ======================================================== */
    const progressBar = document.createElement('div');
    Object.assign(progressBar.style, {
        position:   'fixed',
        top:        '0',
        left:       '0',
        height:     '3px',
        width:      '0%',
        background: 'linear-gradient(90deg, #2ecc40, #a8e063)',
        zIndex:     '10001',
        transition: 'width 0.05s linear',
        borderRadius: '0 2px 2px 0',
    });
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop    = window.scrollY;
        const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = scrollPercent + '%';
    }, { passive: true });

    /* ========================================================
       17. SMOOTH APPEAR ON LOAD — fade in body
    ======================================================== */
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.6s ease';
    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            document.body.style.opacity = '1';
        });
    });

});