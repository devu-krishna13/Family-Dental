document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('.wireframe-header .mobile-menu-toggle, .brand-header .mobile-menu-toggle');
    const nav = document.getElementById('site-navigation');
    if (button && nav) {
        const close = () => {
            nav.classList.remove('active');
            button.setAttribute('aria-expanded', 'false');
            const icon = button.querySelector('i');
            if (icon) icon.className = 'fas fa-bars';
        };
        button.addEventListener('click', () => {
            const open = nav.classList.toggle('active');
            button.setAttribute('aria-expanded', String(open));
            const icon = button.querySelector('i');
            if (icon) icon.className = open ? 'fas fa-times' : 'fas fa-bars';
        });
        nav.querySelectorAll('a').forEach(link => link.addEventListener('click', close));
        document.addEventListener('click', event => {
            if (!nav.contains(event.target) && !button.contains(event.target)) close();
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape' && nav.classList.contains('active')) {
                close();
                button.focus();
            }
        });
    }

    const form = document.getElementById('smile-booking-form');
    if (form) {
        const date = document.getElementById('booking-date');
        if (date) {
            const now = new Date();
            date.min = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
        }
        form.addEventListener('submit', event => {
            event.preventDefault();
            if (!form.reportValidity()) return;
            const data = new FormData(form);
            const town = data.get('town') ? `\nTown / Country: ${data.get('town').trim()}` : '';
            const phone = data.get('phone') ? `\nPhone: ${data.get('phone').trim()}` : '';
            const preferredDate = data.get('date') ? `\nPreferred date: ${data.get('date')}` : '';
            const notes = data.get('message') ? `\nMessage: ${data.get('message').trim()}` : '';
            const message = `Hello Dr. Farhana, I would like to book a consultation for ${data.get('treatment')}.\nName: ${data.get('name').trim()}${phone}${town}${preferredDate}${notes}\nPlease confirm availability.`;
            window.location.assign(`https://wa.me/917012761098?text=${encodeURIComponent(message)}`);
        });
    }

    document.querySelectorAll('[data-service-url]').forEach(btn => {
        btn.addEventListener('click', () => window.location.assign(btn.dataset.serviceUrl));
    });

    const slides = document.querySelectorAll('.utility-bar .utility-slide');
    if (slides.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        let index = 0;
        setInterval(() => {
            if (!window.matchMedia('(max-width: 768px)').matches) return;
            slides[index].classList.remove('is-active');
            index = (index + 1) % slides.length;
            slides[index].classList.add('is-active');
        }, 3200);
    }

    const alignerSlider = document.getElementById('aligner-progress-slider');
    const alignerLabel = document.getElementById('aligner-months-label');
    const alignerNote = document.getElementById('aligner-status-note');
    const alignerReplay = document.getElementById('aligner-replay-btn');
    const alignerTeeth = document.querySelectorAll('.aligner-tooth[data-offset-x]');

    if (alignerSlider && alignerTeeth.length) {
        let animFrame = null;
        let hasAutoPlayed = false;

        const updateArch = (val) => {
            const progress = Math.max(0, Math.min(100, Number(val))) / 100;
            const remaining = 1 - progress;
            alignerTeeth.forEach(tooth => {
                const ox = parseFloat(tooth.dataset.offsetX || '0') * remaining;
                const oy = parseFloat(tooth.dataset.offsetY || '0') * remaining;
                const rot = parseFloat(tooth.dataset.offsetRot || '0') * remaining;
                tooth.style.transform = `translate(${ox.toFixed(1)}px, ${oy.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`;
            });
            if (alignerLabel) {
                if (progress < 0.05) {
                    alignerLabel.textContent = '1 week';
                } else {
                    const months = Math.max(1, Math.round(progress * 9));
                    alignerLabel.textContent = `${months} month${months === 1 ? '' : 's'}`;
                }
            }
            if (alignerNote) {
                if (progress < 0.05) {
                    alignerNote.textContent = 'Starting position. Teeth begin gentle movement.';
                } else if (progress >= 0.95) {
                    alignerNote.textContent = 'The planned position. A retainer now holds it.';
                } else {
                    alignerNote.textContent = 'Gentle, steady movement across each set of clear trays.';
                }
            }
        };

        const playSlowly = () => {
            if (animFrame) cancelAnimationFrame(animFrame);
            const duration = 5600;
            const start = performance.now();
            alignerSlider.value = '0';
            updateArch(0);

            const step = (now) => {
                const t = Math.min(1, (now - start) / duration);
                const val = t * 100;
                alignerSlider.value = String(Math.round(val));
                updateArch(val);
                if (t < 1) {
                    animFrame = requestAnimationFrame(step);
                } else {
                    animFrame = null;
                }
            };
            animFrame = requestAnimationFrame(step);
        };

        alignerSlider.addEventListener('input', () => {
            if (animFrame) {
                cancelAnimationFrame(animFrame);
                animFrame = null;
            }
            updateArch(alignerSlider.value);
        });

        if (alignerReplay) {
            alignerReplay.addEventListener('click', playSlowly);
        }

        updateArch(0);
        const planSection = document.getElementById('aligners');
        if (planSection && 'IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                if (entries.some(e => e.isIntersecting) && !hasAutoPlayed) {
                    hasAutoPlayed = true;
                    playSlowly();
                    observer.disconnect();
                }
            }, { threshold: 0.25 });
            observer.observe(planSection);
        } else {
            playSlowly();
        }
    }
});
