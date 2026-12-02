document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const nav = document.querySelector('.main-nav');
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const downloadBtn = document.getElementById('downloadBtn');
    const backToTopBtn = document.getElementById('backToTop');
    const themeToggle = document.getElementById('themeToggle');
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');

    //  Mobile menu 
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isOpen);
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        links.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    menuToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                    document.body.style.overflow = '';
                }
            });
        });

        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && navLinks.classList.contains('active')) {
                if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
                    menuToggle.classList.remove('active');
                    navLinks.classList.remove('active');
                    menuToggle.setAttribute('aria-expanded', 'false');
                    document.body.style.overflow = '';
                }
            }
        });
    }

    // Smooth scroll
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                const offset = 80;
                window.scrollTo({
                    top: target.offsetTop - offset,
                    behavior: 'smooth'
                });
            }
        });
    });

    function updateNav() {
        const scrollY = window.scrollY;
        if (scrollY > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }

        let current = '';
        sections.forEach(sec => {
            const top = sec.offsetTop - 100;
            const height = sec.offsetHeight;
            if (scrollY >= top && scrollY < top + height) {
                current = sec.getAttribute('id');
            }
        });
        links.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });

        if (backToTopBtn) {
            if (scrollY > 400) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
    }

    window.addEventListener('scroll', updateNav);
    window.addEventListener('resize', updateNav);
    updateNav();

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Counters 
    function animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target')) || 0;
            const suffix = counter.getAttribute('data-suffix') || '';
            let current = 0;
            const step = Math.max(1, Math.floor(target / 60));
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    counter.textContent = target + suffix;
                    clearInterval(timer);
                } else {
                    counter.textContent = current + suffix;
                }
            }, 20);
        });
    }

    // Typewriter
    function typeHeroTitle() {
        const el = document.getElementById('typedText');
        if (!el) return;
        const phrases = [
            'توسعه‌دهنده فرانت‌اند حرفه‌ای',
            'طراح تجربه کاربری مدرن',
            'سازنده رابط‌های مقیاس‌پذیر',
            'عاشق کد تمیز و بهینه'
        ];
        let phraseIndex = 0, charIndex = 0, isDeleting = false, speed = 80;

        function type() {
            const currentPhrase = phrases[phraseIndex];
            if (isDeleting) {
                el.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                speed = 40;
            } else {
                el.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                speed = 80;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                speed = 1800;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                speed = 400;
            }
            setTimeout(type, speed);
        }
        type();
    }

    // Terminal
    function typeTerminal() {
        const terminalBody = document.getElementById('interactiveTerminal');
        if (!terminalBody) return;

        const lines = terminalBody.querySelectorAll('.terminal-line');
        lines.forEach((line, index) => {
            if (index === 0) {
                line.style.display = 'flex';
                line.style.opacity = '1';
            } else {
                line.style.display = 'none';
                line.style.opacity = '0';
            }
        });

        let lineIndex = 0;

        function showNextLine() {
            if (lineIndex >= lines.length) return;
            const line = lines[lineIndex];
            line.style.display = 'flex';

            if (line.classList.contains('output')) {
                line.style.opacity = '1';
                lineIndex++;
                setTimeout(showNextLine, 400);
                return;
            }

            const text = line.textContent.trim();
            line.textContent = '';
            let charIndex = 0;
            const interval = setInterval(() => {
                if (charIndex < text.length) {
                    line.textContent += text.charAt(charIndex);
                    charIndex++;
                } else {
                    clearInterval(interval);
                    line.style.opacity = '1';
                    lineIndex++;
                    setTimeout(showNextLine, 400);
                }
            }, 40);
        }
        setTimeout(showNextLine, 600);
    }

    // Skills 
    let skillsAnimated = false;

    function animateSkills() {
        if (skillsAnimated) return;
        const fills = document.querySelectorAll('.skill-fill');
        fills.forEach(fill => {
            const width = fill.style.width;
            fill.style.width = '0%';
            setTimeout(() => {
                fill.style.width = width;
            }, 300);
        });
        skillsAnimated = true;
    }

    // Particles 
    function createParticles() {
        const containers = document.querySelectorAll('.particles-container');
        const isMobile = window.innerWidth < 768;
        const colors = ['#2c3e50', '#5d7a9a', '#b8956a', '#3d566e'];

        containers.forEach(container => {
            container.innerHTML = '';
            const count = isMobile ? 10 : 35;
            for (let i = 0; i < count; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                const size = Math.random() * 5 + 2;
                const x = Math.random() * 100;
                const y = Math.random() * 100;
                const duration = Math.random() * 18 + 12;
                const delay = Math.random() * 10;
                particle.style.cssText = `
                    width: ${size}px;
                    height: ${size}px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    left: ${x}%;
                    top: ${y}%;
                    animation-duration: ${duration}s;
                    animation-delay: ${delay}s;
                    opacity: ${Math.random() * 0.06 + 0.02};
                `;
                container.appendChild(particle);
            }
        });
    }

    // Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                if (entry.target.closest('.hero-section')) {
                    animateCounters();
                }
                if (entry.target.closest('.skills-section')) {
                    animateSkills();
                }
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.stat-item, .skill-card, .project-card, .timeline-item, .contact-item')
        .forEach(el => observer.observe(el));

    // Timeline
    const timelineItems = document.querySelectorAll('.timeline-item');
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.2 });

    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `all 0.6s ease ${index * 0.12}s`;
        timelineObserver.observe(item);
    });

    // Shapes
    const allShapes = document.querySelectorAll('.shape');
    if (allShapes.length) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            allShapes.forEach((shape, index) => {
                const speed = 0.015 + (index * 0.008);
                shape.style.transform = `translateY(${scrollY * speed}px) rotate(${scrollY * 0.008}deg)`;
            });
        });
    }

    // Logo
    const brandSymbol = document.querySelector('.brand-symbol');
    if (brandSymbol) {
        let hue = 210;
        setInterval(() => {
            hue = (hue + 1) % 30 + 200;
            brandSymbol.style.background = `linear-gradient(135deg, var(--primary), hsl(${hue}, 40%, 60%))`;
            brandSymbol.style.webkitBackgroundClip = 'text';
            brandSymbol.style.webkitTextFillColor = 'transparent';
        }, 3000);
    }

    // Download
    if (downloadBtn) {
        downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const originalText = downloadBtn.innerHTML;
            downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال آماده‌سازی...';
            downloadBtn.style.opacity = '0.7';

            setTimeout(() => {
                const link = document.createElement('a');
                link.href = '/assets/Reza-Keyvanpour-Resume.pdf';
                link.download = 'Reza-Keyvanpour-Resume.pdf';
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);

                downloadBtn.innerHTML = '<i class="fas fa-check"></i> دریافت شد!';
                downloadBtn.style.background = '#10b981';
                setTimeout(() => {
                    downloadBtn.innerHTML = originalText;
                    downloadBtn.style.background = '';
                    downloadBtn.style.opacity = '1';
                }, 2500);
            }, 1500);
        });
    }

    // Dark Mode 
    if (themeToggle) {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }

        themeToggle.addEventListener('click', () => {
            const isDark = document.body.classList.toggle('dark-mode');
            themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
        });
    }
    //  CONTACT FORM
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // 1. Honeypot
            const honeypot = document.getElementById('hp');
            if (honeypot && honeypot.value.trim() !== '') {
                formFeedback.className = 'form-feedback error';
                formFeedback.textContent = '🚫 درخواست شما به عنوان ربات شناسایی شد.';
                return;
            }

            // 2. Rate limiting
            if (typeof window.canSubmitForm === 'function') {
                const submitCheck = window.canSubmitForm();
                if (!submitCheck.allowed) {
                    if (submitCheck.reason === 'daily_limit') {
                        formFeedback.className = 'form-feedback error';
                        formFeedback.textContent = '⚠️ شما امروز بیش از حد مجاز پیام ارسال کرده‌اید. لطفاً فردا تلاش کنید.';
                    } else if (submitCheck.reason === 'cooldown') {
                        formFeedback.className = 'form-feedback error';
                        formFeedback.textContent = `⏳ لطفاً ${submitCheck.remaining} ثانیه صبر کنید و دوباره تلاش کنید.`;
                    }
                    setTimeout(() => {
                        formFeedback.className = 'form-feedback';
                        formFeedback.textContent = '';
                    }, 6000);
                    return;
                }
            }

            // 3. Sanitize
            const nameField = document.getElementById('name');
            const emailField = document.getElementById('email');
            const messageField = document.getElementById('message');

            if (typeof window.sanitizeText === 'function') {
                nameField.value = window.sanitizeText(nameField.value);
                emailField.value = window.sanitizeText(emailField.value);
                messageField.value = window.sanitizeText(messageField.value);
            }

            const name = nameField.value.trim();
            const email = emailField.value.trim();
            const message = messageField.value.trim();

            if (!name || !email || !message) {
                formFeedback.className = 'form-feedback error';
                formFeedback.textContent = '❌ لطفاً تمام فیلدها را پر کنید.';
                return;
            }

            if (!email.includes('@') || !email.includes('.')) {
                formFeedback.className = 'form-feedback error';
                formFeedback.textContent = '❌ لطفاً یک ایمیل معتبر وارد کنید.';
                return;
            }

            // 4. Submit
            const submitBtn = document.getElementById('formSubmitBtn');
            const originalText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> در حال ارسال...';

            const formData = new FormData(contactForm);

            fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                redirect: 'manual' 
            })
            .then(response => {
            
                if (response.status === 0 || response.status === 302 || response.status === 200) {
                    return { success: true };
                } else {
                    throw new Error('Server error: ' + response.status);
                }
            })
            .then(() => {
                if (typeof window.recordSubmission === 'function') {
                    window.recordSubmission();
                }

                formFeedback.className = 'form-feedback success';
                formFeedback.textContent = '✅ پیام شما با موفقیت ارسال شد!';
                contactForm.reset();

                const contactSection = document.getElementById('contact');
                if (contactSection) {
                    setTimeout(() => {
                        contactSection.scrollIntoView({ 
                            behavior: 'smooth', 
                            block: 'center' 
                        });
                    }, 300);
                }
            })
            .catch(error => {
                console.error('Submit error:', error);
                formFeedback.className = 'form-feedback error';
                formFeedback.textContent = '❌ خطا در ارسال پیام. لطفاً دوباره تلاش کنید یا مستقیماً ایمیل بزنید.';
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                setTimeout(() => {
                    formFeedback.className = 'form-feedback';
                    formFeedback.textContent = '';
                }, 6000);
            });
        });
    }

    // Focus
    document.querySelectorAll('input, textarea').forEach(inp => {
        inp.addEventListener('focus', () => {
            if (window.innerWidth <= 768) {
                document.body.style.zoom = '1';
            }
        });
        inp.addEventListener('blur', () => {
            document.body.style.zoom = '';
        });
    });

    // Init
    setTimeout(animateCounters, 500);
    setTimeout(typeHeroTitle, 400);
    setTimeout(typeTerminal, 800);
    createParticles();

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(createParticles, 400);
    });

    console.log('✅ رزومه رضا کیوان‌پور با موفقیت بارگذاری شد!');
});
