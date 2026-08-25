/**
 * Powerline Infotech — Premium JavaScript
 * God-level interactions: counters, tilt, magnetic buttons, typed text, enhanced reveals
 */

document.addEventListener('DOMContentLoaded', () => {

    // =========================================================================
    // Tab Functionality
    // =========================================================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            btn.classList.add('active');

            const targetId = `tab-${btn.dataset.tab}`;
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    // =========================================================================
    // Contact Form Validation & Mailto
    // =========================================================================
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            document.querySelectorAll('.error-msg').forEach(msg => msg.textContent = '');
            document.querySelectorAll('.input-error').forEach(input => input.classList.remove('input-error'));
            document.getElementById('form-success').style.display = 'none';

            let isValid = true;

            const name = document.getElementById('name');
            if (!name.value.trim()) {
                document.getElementById('name-error').textContent = 'Name is required';
                name.classList.add('input-error');
                isValid = false;
            }

            const email = document.getElementById('email');
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim()) {
                document.getElementById('email-error').textContent = 'Email is required';
                email.classList.add('input-error');
                isValid = false;
            } else if (!emailPattern.test(email.value.trim())) {
                document.getElementById('email-error').textContent = 'Please enter a valid email address';
                email.classList.add('input-error');
                isValid = false;
            }

            const phone = document.getElementById('phone');
            if (!phone.value.trim()) {
                document.getElementById('phone-error').textContent = 'Phone number is required';
                phone.classList.add('input-error');
                isValid = false;
            }

            const message = document.getElementById('message');
            if (!message.value.trim()) {
                document.getElementById('message-error').textContent = 'Message is required';
                message.classList.add('input-error');
                isValid = false;
            }

            if (isValid) {
                const mailTo = 'sales@powerlineinfotech.com,support@powerlineinfotech.com';
                const subject = encodeURIComponent(`New Inquiry from ${name.value.trim()}`);
                
                let bodyText = `Name: ${name.value.trim()}\n`;
                bodyText += `Email: ${email.value.trim()}\n`;
                bodyText += `Phone: ${phone.value.trim()}\n`;
                bodyText += `\nMessage:\n${message.value.trim()}`;
                
                const body = encodeURIComponent(bodyText);

                window.location.href = `mailto:${mailTo}?subject=${subject}&body=${body}`;

                document.getElementById('form-success').style.display = 'block';
                contactForm.reset();
                
                setTimeout(() => {
                    document.getElementById('form-success').style.display = 'none';
                }, 5000);
            }
        });
    }

    // =========================================================================
    // Mobile Menu Toggle
    // =========================================================================
    const mobileToggle = document.querySelector('.mobile-toggle');
    const mobileNav = document.querySelector('.mobile-nav');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a, .mobile-btn');

    if (mobileToggle && mobileNav) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileToggle.classList.toggle('active');
            mobileNav.classList.toggle('open');
            document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                mobileNav.classList.remove('open');
                document.body.style.overflow = '';
            });
        });

        document.addEventListener('click', (e) => {
            if (mobileNav.classList.contains('open') && !mobileNav.contains(e.target) && !mobileToggle.contains(e.target)) {
                mobileToggle.classList.remove('active');
                mobileNav.classList.remove('open');
                document.body.style.overflow = '';
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
                mobileToggle.classList.remove('active');
                mobileNav.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }

    // =========================================================================
    // Smooth Scrolling
    // =========================================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // =========================================================================
    // Scroll Events: Header, Back to Top, Progress Bar
    // =========================================================================
    const header = document.querySelector('.header');
    const backToTopBtn = document.getElementById('back-to-top');
    const scrollProgress = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;

        if (scrollProgress) {
            scrollProgress.style.width = scrollPercent + '%';
        }

        // Glassmorphism header state
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to top
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // =========================================================================
    // Active Navigation Highlighting
    // =========================================================================
    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a, .mobile-nav-links a');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${currentId}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }, {
        root: null,
        rootMargin: '-20% 0px -80% 0px',
        threshold: 0
    });

    sections.forEach(section => sectionObserver.observe(section));

    // =========================================================================
    // Enhanced Scroll Reveal with Directional Animations
    // =========================================================================
    const revealElements = document.querySelectorAll(
        '.section-title, .section-description, .service-card, .feature-card, ' +
        '.process-step, .contact-grid, .footer-col, .cta-title, .cta-text, ' +
        '.cta-buttons, .stat-card, .tabs-container, .section-header'
    );

    revealElements.forEach((el, index) => {
        // Add variety to reveal directions
        if (el.classList.contains('stat-card')) {
            el.classList.add('reveal-scale');
        } else {
            el.classList.add('reveal');
        }
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));



    // =========================================================================
    // Animated Number Counters
    // =========================================================================
    function animateCounter(element) {
        const text = element.textContent.trim();

        // Check if it's a pure number with optional + suffix
        const match = text.match(/^(\d+)(\+?)$/);
        if (!match) return; // Skip non-numeric like "24/7" or "Enterprise"

        const target = parseInt(match[1]);
        const suffix = match[2];
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);

            element.textContent = current + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    const statNumbers = document.querySelectorAll('.stat-number');
    let countersAnimated = false;

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !countersAnimated) {
                countersAnimated = true;
                statNumbers.forEach(num => animateCounter(num));
                counterObserver.disconnect();
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(num => counterObserver.observe(num));

    // =========================================================================
    // Process Line Animation
    // =========================================================================
    const processLine = document.querySelector('.process-line');
    if (processLine) {
        const lineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    processLine.classList.add('animated');
                    lineObserver.unobserve(processLine);
                }
            });
        }, { threshold: 0.3 });
        lineObserver.observe(processLine);
    }

    // =========================================================================
    // 3D Tilt Effect on Service Cards
    // =========================================================================
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (!isTouchDevice) {
        const tiltCards = document.querySelectorAll('.service-card, .feature-card');

        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = (y - centerY) / centerY * -5;
                const rotateY = (x - centerX) / centerX * 5;

                card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }

    // =========================================================================
    // Magnetic Button Effect
    // =========================================================================
    if (!isTouchDevice) {
        const magneticBtns = document.querySelectorAll('.btn-primary, .btn-secondary-hero');

        magneticBtns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    }



    // =========================================================================
    // Smooth Parallax on CTA Background (subtle)
    // =========================================================================
    const ctaBanner = document.querySelector('.cta-banner');
    if (ctaBanner && !isTouchDevice) {
        window.addEventListener('scroll', () => {
            const rect = ctaBanner.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const speed = 0.05;
                const yPos = -(rect.top * speed);
                ctaBanner.style.backgroundPositionY = `${yPos}px`;
            }
        });
    }
});

