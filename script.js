document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobile = document.getElementById('mobileMenu');
    const hero = document.getElementById('hero');
    const cursorGlow = document.getElementById('cursorGlow');
    const particles = document.getElementById('heroParticles');
    const racket = document.getElementById('racketHit');

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;

    if (cursorGlow) {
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
            cursorGlow.style.top = glowY + 'px';
            requestAnimationFrame(animateCursor);
        }

        animateCursor();
    }

    function createParticles() {
        if (!particles) return;

        const count = 20;
        for (let i = 0; i < count; i++) {
            const p = document.createElement('div');
            p.classList.add('hero-particle');

            const size = Math.random() * 4 + 2;
            p.style.width = size + 'px';
            p.style.height = size + 'px';
            p.style.left = Math.random() * 100 + '%';
            p.style.bottom = -(Math.random() * 40) + 'px';
            p.style.animationDuration = (Math.random() * 8 + 6) + 's';
            p.style.animationDelay = (Math.random() * 10) + 's';
            p.style.opacity = '0';

            particles.appendChild(p);
        }
    }
    createParticles();

    let navWasFixed = false;

    function handleScroll() {
        if (!navbar || !hero) return;

        const heroBottom = hero.offsetTop + hero.offsetHeight;
        const shouldFix = window.scrollY > heroBottom - navbar.offsetHeight;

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

    if (hamburger && mobile) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobile.classList.toggle('open');

            /* ===== Racket swing animation ===== */
            if (racket) {
                racket.classList.remove('swing-down', 'swing-up');
                void racket.offsetWidth; /* force reflow to restart animation */

                if (mobile.classList.contains('open')) {
                    racket.classList.add('swing-down');
                } else {
                    racket.classList.add('swing-up');
                }
            }
        });

        document.querySelectorAll('.mobile-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobile.classList.remove('open');

                if (racket) {
                    racket.classList.remove('swing-down', 'swing-up');
                    void racket.offsetWidth;
                    racket.classList.add('swing-up');
                }
            });
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetSelector = this.getAttribute('href');
            const target = document.querySelector(targetSelector);

            if (!target) return;

            e.preventDefault();

            const offset = navbar ? navbar.offsetHeight : 0;
            window.scrollTo({
                top: target.getBoundingClientRect().top + window.scrollY - offset,
                behavior: 'smooth'
            });
        });
    });

    const revealConfig = [
        { el: '.about .section-title', cls: 'reveal' },
        { el: '.about-balls', cls: 'reveal-left' },
        { el: '.about-text', cls: 'reveal-right' },
        { el: '.training .section-title', cls: 'reveal' },
        { el: '.training-left', cls: 'reveal-left' },
        { el: '.training-right', cls: 'reveal-scale' },
        { el: '.footer-content', cls: 'reveal' }
    ];

    revealConfig.forEach(item => {
        const el = document.querySelector(item.el);
        if (el) el.classList.add(item.cls);
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add('show');

            if (
                entry.target.classList.contains('reveal-left') &&
                entry.target.classList.contains('about-balls')
            ) {
                entry.target.querySelectorAll('.ball').forEach((ball, index) => {
                    setTimeout(() => {
                        ball.classList.add('ball-animate-in');
                    }, index * 150);
                });
            }

            observer.unobserve(entry.target);
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px'
    });

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
        observer.observe(el);
    });

    const aboutP = document.querySelector('.about-text p');

    if (aboutP) {
        const originalHTML = aboutP.innerHTML.trim();
        const temp = document.createElement('div');
        temp.innerHTML = originalHTML;

        const text = temp.textContent.trim();
        const words = text.split(/\s+/);

        aboutP.innerHTML = words.map(word => `<span class="word-animate">${word}</span>`).join(' ');

        const wordObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                const spans = aboutP.querySelectorAll('.word-animate');
                spans.forEach((span, i) => {
                    setTimeout(() => {
                        span.classList.add('visible');
                    }, i * 18);
                });

                wordObserver.unobserve(entry.target);
            });
        }, { threshold: 0.2 });

        wordObserver.observe(aboutP);
    }

    if (hero) {
        window.addEventListener('scroll', () => {
            if (window.scrollY < hero.offsetHeight) {
                const rate = window.scrollY * 0.35;
                hero.style.backgroundPosition = `center calc(0px + ${rate}px)`;
            }
        }, { passive: true });
    }

    const clubCard = document.querySelector('.hero-club-info');

    if (clubCard && hero && window.innerWidth > 900) {
        clubCard.style.transition = 'transform 0.15s ease-out';
        clubCard.style.transformStyle = 'preserve-3d';

        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            clubCard.style.transform =
                `perspective(600px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
        });

        hero.addEventListener('mouseleave', () => {
            clubCard.style.transform = 'perspective(600px) rotateX(0deg) rotateY(0deg)';
        });
    }

    if (window.innerWidth > 900) {
        document.querySelectorAll('.btn').forEach(btn => {
            btn.classList.add('btn-magnetic');

            btn.addEventListener('mousemove', function (e) {
                const rect = this.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const deltaX = (e.clientX - centerX) * 0.2;
                const deltaY = (e.clientY - centerY) * 0.2;

                this.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
            });

            btn.addEventListener('mouseleave', function () {
                this.style.transform = '';
            });
        });
    }

    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            const circle = document.createElement('span');
            const size = Math.max(this.clientWidth, this.clientHeight);
            const rect = this.getBoundingClientRect();

            Object.assign(circle.style, {
                position: 'absolute',
                width: size + 'px',
                height: size + 'px',
                left: (e.clientX - rect.left - size / 2) + 'px',
                top: (e.clientY - rect.top - size / 2) + 'px',
                background: 'rgba(255,255,255,0.4)',
                borderRadius: '50%',
                transform: 'scale(0)',
                animation: 'btn-ripple 0.6s ease-out',
                pointerEvents: 'none'
            });

            this.appendChild(circle);

            setTimeout(() => {
                circle.remove();
            }, 650);
        });
    });

    function animateNumber(el, target, duration) {
        const startTime = performance.now();

        function update(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);

            el.textContent = current;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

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

    const aboutSection = document.querySelector('.about');

    if (aboutSection) {
        aboutSection.style.borderBottom = 'none';
        aboutSection.style.position = 'relative';

        const divider = document.createElement('div');
        Object.assign(divider.style, {
            position: 'absolute',
            bottom: '0',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '0',
            height: '1px',
            background: '#ddd',
            transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
        });

        aboutSection.appendChild(divider);

        const dividerObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                divider.style.width = '100%';
                dividerObs.unobserve(entry.target);
            });
        }, { threshold: 0.8 });

        dividerObs.observe(aboutSection);
    }

    const mapContainer = document.querySelector('.map-container');

    if (mapContainer) {
        mapContainer.addEventListener('mouseenter', () => {
            mapContainer.style.boxShadow = '0 8px 30px rgba(46, 204, 64, 0.25)';
        });

        mapContainer.addEventListener('mouseleave', () => {
            mapContainer.style.boxShadow = '0 2px 12px rgba(0, 0, 0, 0.1)';
        });
    }

    const footer = document.querySelector('.footer');

    if (footer) {
        const footerObs = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;

                footer.classList.add('footer-visible');
                footerObs.unobserve(entry.target);
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -20px 0px'
        });

        footerObs.observe(footer);
    }

    const progressBar = document.createElement('div');
    Object.assign(progressBar.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        height: '3px',
        width: '0%',
        background: 'linear-gradient(90deg, #2ecc40, #a8e063)',
        zIndex: '10001',
        transition: 'width 0.05s linear',
        borderRadius: '0 2px 2px 0'
    });
    document.body.appendChild(progressBar);

    function updateProgressBar() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        progressBar.style.width = scrollPercent + '%';
    }

    window.addEventListener('scroll', updateProgressBar, { passive: true });
    updateProgressBar();

    const sections = document.querySelectorAll('section[id], footer[id]');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-links a');

    function updateActiveNav() {
        let currentId = '';

        sections.forEach(section => {
            const top = section.offsetTop - (navbar ? navbar.offsetHeight + 60 : 60);
            const bottom = top + section.offsetHeight;

            if (window.scrollY >= top && window.scrollY < bottom) {
                currentId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active-link');
            const href = link.getAttribute('href');
            if (href === `#${currentId}`) {
                link.classList.add('active-link');
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    const heroButton = document.querySelector('.hero-btn');
    if (heroButton) {
        let floatStart = null;

        function floatHeroButton(timestamp) {
            if (!floatStart) floatStart = timestamp;
            const elapsed = timestamp - floatStart;
            const offset = Math.sin(elapsed / 700) * 2;

            if (!heroButton.matches(':hover')) {
                heroButton.style.translate = `0 ${offset}px`;
            }

            requestAnimationFrame(floatHeroButton);
        }

        requestAnimationFrame(floatHeroButton);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
        document.querySelectorAll('*').forEach(el => {
            el.style.scrollBehavior = 'auto';
        });
    }

    document.body.classList.add('page-loaded');
});