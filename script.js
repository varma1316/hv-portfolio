/* ========================================
   Portfolio JavaScript
   Datla Sri Harshith Varma
   ======================================== */

(function() {
    'use strict';

    // ========================================
    // Particle System Background
    // ========================================
    class ParticleSystem {
        constructor(canvas) {
            this.canvas = canvas;
            this.ctx = canvas.getContext('2d');
            this.particles = [];
            this.connections = [];
            this.mouse = { x: null, y: null, radius: 150 };
            this.resize();
            this.init();
            this.animate();

            window.addEventListener('resize', () => this.resize());
            window.addEventListener('mousemove', (e) => {
                this.mouse.x = e.clientX;
                this.mouse.y = e.clientY;
            });
            window.addEventListener('mouseout', () => {
                this.mouse.x = null;
                this.mouse.y = null;
            });
        }

        resize() {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        }

        init() {
            this.particles = [];
            const numberOfParticles = Math.min(Math.floor((this.canvas.width * this.canvas.height) / 15000), 80);
            for (let i = 0; i < numberOfParticles; i++) {
                this.particles.push({
                    x: Math.random() * this.canvas.width,
                    y: Math.random() * this.canvas.height,
                    size: Math.random() * 2 + 0.5,
                    speedX: (Math.random() - 0.5) * 0.5,
                    speedY: (Math.random() - 0.5) * 0.5,
                    opacity: Math.random() * 0.5 + 0.1
                });
            }
        }

        animate() {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            
            this.particles.forEach((p, i) => {
                p.x += p.speedX;
                p.y += p.speedY;

                if (p.x < 0 || p.x > this.canvas.width) p.speedX *= -1;
                if (p.y < 0 || p.y > this.canvas.height) p.speedY *= -1;

                // Mouse interaction
                if (this.mouse.x !== null) {
                    const dx = p.x - this.mouse.x;
                    const dy = p.y - this.mouse.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < this.mouse.radius) {
                        const force = (this.mouse.radius - dist) / this.mouse.radius;
                        p.x += dx * force * 0.02;
                        p.y += dy * force * 0.02;
                    }
                }

                // Draw particle
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fillStyle = `rgba(0, 229, 160, ${p.opacity})`;
                this.ctx.fill();

                // Connect nearby particles
                for (let j = i + 1; j < this.particles.length; j++) {
                    const p2 = this.particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < 120) {
                        this.ctx.beginPath();
                        this.ctx.moveTo(p.x, p.y);
                        this.ctx.lineTo(p2.x, p2.y);
                        this.ctx.strokeStyle = `rgba(0, 229, 160, ${0.08 * (1 - dist / 120)})`;
                        this.ctx.lineWidth = 0.5;
                        this.ctx.stroke();
                    }
                }
            });

            requestAnimationFrame(() => this.animate());
        }
    }

    // ========================================
    // Custom Cursor
    // ========================================
    class CustomCursor {
        constructor() {
            this.dot = document.querySelector('.cursor-dot');
            this.ring = document.querySelector('.cursor-ring');
            if (!this.dot || !this.ring) return;
            
            this.pos = { x: 0, y: 0 };
            this.ringPos = { x: 0, y: 0 };
            this.visible = false;

            document.addEventListener('mousemove', (e) => {
                this.pos.x = e.clientX;
                this.pos.y = e.clientY;
                if (!this.visible) {
                    this.dot.style.opacity = '1';
                    this.ring.style.opacity = '1';
                    this.visible = true;
                }
            });

            document.addEventListener('mousedown', () => {
                this.ring.style.width = '28px';
                this.ring.style.height = '28px';
                this.ring.style.borderColor = 'rgba(0, 229, 160, 0.8)';
            });

            document.addEventListener('mouseup', () => {
                this.ring.style.width = '36px';
                this.ring.style.height = '36px';
                this.ring.style.borderColor = 'rgba(0, 229, 160, 0.5)';
            });

            // Hover effect on interactive elements
            const interactiveEls = document.querySelectorAll('a, button, .skill-pill, .btn, .contact-card, .project-card');
            interactiveEls.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    this.ring.style.width = '50px';
                    this.ring.style.height = '50px';
                    this.ring.style.borderColor = 'rgba(0, 229, 160, 0.8)';
                    this.dot.style.transform = 'scale(2)';
                });
                el.addEventListener('mouseleave', () => {
                    this.ring.style.width = '36px';
                    this.ring.style.height = '36px';
                    this.ring.style.borderColor = 'rgba(0, 229, 160, 0.5)';
                    this.dot.style.transform = 'scale(1)';
                });
            });

            this.animate();
        }

        animate() {
            this.dot.style.left = this.pos.x + 'px';
            this.dot.style.top = this.pos.y + 'px';
            this.dot.style.transform = `translate(-50%, -50%) ${this.dot.style.transform.includes('scale') ? this.dot.style.transform.split(')')[1] : ''}`;

            // Smooth follow for ring
            this.ringPos.x += (this.pos.x - this.ringPos.x) * 0.15;
            this.ringPos.y += (this.pos.y - this.ringPos.y) * 0.15;
            this.ring.style.left = this.ringPos.x + 'px';
            this.ring.style.top = this.ringPos.y + 'px';

            requestAnimationFrame(() => this.animate());
        }
    }

    // ========================================
    // Typing Effect
    // ========================================
    class TypingEffect {
        constructor(element) {
            this.element = element;
            this.commands = [
                'whoami → DevOps Engineer & Cloud Architect',
                'kubectl get pods → All systems running ✓',
                'docker build -t harshith:latest .',
                'terraform apply → Infrastructure deployed 🚀',
                'ansible-playbook deploy.yml → Done!',
                'helm upgrade --install monitoring .',
                'git push origin main → CI/CD triggered ⚡',
                'aws cloudwatch get-metric → $9K saved 💰'
            ];
            this.commandIndex = 0;
            this.charIndex = 0;
            this.isDeleting = false;
            this.typeSpeed = 50;
            this.deleteSpeed = 30;
            this.pauseTime = 2000;
            this.type();
        }

        type() {
            const currentCommand = this.commands[this.commandIndex];

            if (this.isDeleting) {
                this.element.textContent = currentCommand.substring(0, this.charIndex - 1);
                this.charIndex--;
            } else {
                this.element.textContent = currentCommand.substring(0, this.charIndex + 1);
                this.charIndex++;
            }

            let timeout = this.isDeleting ? this.deleteSpeed : this.typeSpeed;

            if (!this.isDeleting && this.charIndex === currentCommand.length) {
                timeout = this.pauseTime;
                this.isDeleting = true;
            } else if (this.isDeleting && this.charIndex === 0) {
                this.isDeleting = false;
                this.commandIndex = (this.commandIndex + 1) % this.commands.length;
                timeout = 500;
            }

            setTimeout(() => this.type(), timeout);
        }
    }

    // ========================================
    // Scroll Animations (AOS-like)
    // ========================================
    class ScrollAnimator {
        constructor() {
            this.elements = document.querySelectorAll('[data-aos]');
            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const delay = entry.target.getAttribute('data-delay') || 0;
                        setTimeout(() => {
                            entry.target.classList.add('visible');
                        }, parseInt(delay));
                    }
                });
            }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

            this.elements.forEach(el => this.observer.observe(el));
        }
    }

    // ========================================
    // Navbar
    // ========================================
    class Navbar {
        constructor() {
            this.navbar = document.getElementById('navbar');
            this.navToggle = document.getElementById('navToggle');
            this.navLinks = document.getElementById('navLinks');
            this.links = document.querySelectorAll('.nav-link');
            this.sections = document.querySelectorAll('section');

            window.addEventListener('scroll', () => this.onScroll());
            this.navToggle.addEventListener('click', () => this.toggleMobile());
            this.links.forEach(link => {
                link.addEventListener('click', () => this.closeMobile());
            });
        }

        onScroll() {
            // Navbar background
            if (window.scrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }

            // Active section highlighting
            let current = '';
            this.sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                if (window.scrollY >= sectionTop) {
                    current = section.getAttribute('id');
                }
            });

            this.links.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === current) {
                    link.classList.add('active');
                }
            });
        }

        toggleMobile() {
            this.navToggle.classList.toggle('active');
            this.navLinks.classList.toggle('active');
        }

        closeMobile() {
            this.navToggle.classList.remove('active');
            this.navLinks.classList.remove('active');
        }
    }

    // ========================================
    // Counter Animation
    // ========================================
    class CounterAnimator {
        constructor() {
            this.counters = document.querySelectorAll('.stat-number');
            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.animateCounter(entry.target);
                        this.observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            this.counters.forEach(counter => this.observer.observe(counter));
        }

        animateCounter(el) {
            const target = parseInt(el.getAttribute('data-target'));
            const isPercent = el.textContent.includes('%');
            const isDollar = el.textContent.includes('$');
            const duration = 2000;
            const startTime = performance.now();

            const easeOutCubic = t => 1 - Math.pow(1 - t, 3);

            const update = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = easeOutCubic(progress);
                const current = Math.round(easedProgress * target);

                if (isDollar) {
                    el.textContent = '$' + current.toLocaleString() + '+';
                } else if (isPercent) {
                    el.textContent = current + '%';
                } else {
                    el.textContent = current;
                }

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            };

            requestAnimationFrame(update);
        }
    }

    // ========================================
    // Smooth Reveal Sections
    // ========================================
    class SectionRevealer {
        constructor() {
            const sections = document.querySelectorAll('.section');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.05 });

            sections.forEach(section => {
                section.style.opacity = '0';
                section.style.transform = 'translateY(40px)';
                section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                observer.observe(section);
            });
        }
    }

    // ========================================
    // Profile Image Fallback
    // ========================================
    function setupProfileImage() {
        const img = document.getElementById('profileImage');
        if (!img) return;
        
        img.onerror = function() {
            // Create a beautiful SVG avatar fallback
            const wrapper = this.parentElement;
            this.style.display = 'none';
            
            const fallback = document.createElement('div');
            fallback.style.cssText = `
                width: 100%;
                height: 100%;
                border-radius: 50%;
                background: linear-gradient(135deg, #0f1520, #151d2e);
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 5rem;
                font-weight: 900;
                background-image: linear-gradient(135deg, rgba(0,229,160,0.1), rgba(0,180,216,0.1));
                color: #00e5a0;
                font-family: 'Outfit', sans-serif;
                letter-spacing: -2px;
            `;
            fallback.textContent = 'HV';
            wrapper.appendChild(fallback);
        };
    }

    // ========================================
    // Parallax on mouse move for hero
    // ========================================
    function setupParallax() {
        const wrapper = document.querySelector('.hero-image-wrapper');
        const hero = document.querySelector('.hero');
        if (!wrapper || !hero) return;

        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;

            wrapper.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;

            const badges = document.querySelectorAll('.floating-badge');
            badges.forEach((badge, i) => {
                const factor = (i + 1) * 8;
                badge.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
            });
        });

        hero.addEventListener('mouseleave', () => {
            wrapper.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)';
            wrapper.style.transition = 'transform 0.6s ease';
            setTimeout(() => { wrapper.style.transition = ''; }, 600);
        });
    }

    // ========================================
    // Initialize Everything
    // ========================================
    document.addEventListener('DOMContentLoaded', () => {
        // Particle background
        const canvas = document.getElementById('particles');
        if (canvas) new ParticleSystem(canvas);

        // Custom cursor (desktop only)
        if (window.innerWidth > 768) {
            new CustomCursor();
        }

        // Typing effect
        const typingEl = document.getElementById('typingText');
        if (typingEl) new TypingEffect(typingEl);

        // Scroll animations
        new ScrollAnimator();

        // Navbar
        new Navbar();

        // Counter animation
        new CounterAnimator();

        // Section reveal
        new SectionRevealer();

        // Profile image fallback
        setupProfileImage();

        // Parallax
        setupParallax();

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
    });

})();
