/* ===================================================
   TECHVISION — script.js
   feature/js-interactions
=================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ---- 1. MENU BURGER ---- */
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('navLinks');

    burger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        burger.classList.toggle('open');
    });

    // Fermer le menu en cliquant un lien
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            burger.classList.remove('open');
        });
    });


    /* ---- 2. NAVBAR SCROLL ---- */
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.background = 'rgba(26, 26, 46, 1)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
        } else {
            header.style.background = 'rgba(26, 26, 46, 0.95)';
            header.style.boxShadow = 'none';
        }
    });


    /* ---- 3. CARROUSEL D'IMAGES ---- */
    const track = document.getElementById('carouselTrack');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentSlide = 0;
    let autoSlide;

    const goToSlide = (index) => {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        currentSlide = index;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
    };

    nextBtn.addEventListener('click', () => { goToSlide(currentSlide + 1); resetAuto(); });
    prevBtn.addEventListener('click', () => { goToSlide(currentSlide - 1); resetAuto(); });

    const startAuto = () => { autoSlide = setInterval(() => goToSlide(currentSlide + 1), 3500); };
    const resetAuto = () => { clearInterval(autoSlide); startAuto(); };
    startAuto();


    /* ---- 4. EFFETS DE SCROLL ANIMÉS ---- */
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    // Ajouter les classes d'animation CSS dynamiquement
    const style = document.createElement('style');
    style.textContent = `
        .animate {
            opacity: 0;
            transform: translateY(40px);
            transition: opacity 0.7s ease, transform 0.7s ease;
        }
        .animate.visible {
            opacity: 1;
            transform: translateY(0);
        }
        .card { transition: opacity 0.7s ease, transform 0.7s ease, box-shadow 0.3s ease; }
    `;
    document.head.appendChild(style);

    document.querySelectorAll('.card, .section-title, .contact-info, .contact-form')
        .forEach((el, i) => {
            el.classList.add('animate');
            el.style.transitionDelay = `${i * 0.1}s`;
            observer.observe(el);
        });


    /* ---- 5. BOUTON ENVOYER ---- */
    const sendBtn = document.getElementById('sendBtn');
    sendBtn.addEventListener('click', () => {
        const inputs = document.querySelectorAll('.form-input, .form-textarea');
        let valid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.style.borderColor = '#e74c3c';
                valid = false;
            } else {
                input.style.borderColor = '#2ecc71';
            }
        });

        if (valid) {
            sendBtn.textContent = '✅ Message envoyé !';
            sendBtn.style.background = '#2ecc71';
            inputs.forEach(i => { i.value = ''; i.style.borderColor = '#e0e0e0'; });
            setTimeout(() => {
                sendBtn.textContent = 'Envoyer';
                sendBtn.style.background = '';
            }, 3000);
        }
    });

});
