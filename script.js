document.addEventListener('DOMContentLoaded', () => {
    // 1. Cinematic Typing Effect
    const textElement = document.getElementById('typing-text');
    const textToType = "Sana Gull Princess\n& Maryamo Queen";
    let index = 0;
    const typingSpeed = 100; // ms per character

    function typeWriter() {
        if (index < textToType.length) {
            if (textToType.charAt(index) === '\n') {
                textElement.innerHTML += '<br>';
            } else {
                textElement.innerHTML += textToType.charAt(index);
            }
            index++;
            setTimeout(typeWriter, typingSpeed);
        } else {
            // Typing finished, cursor can keep blinking
            document.querySelector('.cursor').style.animation = 'blink 1s step-end infinite';
        }
    }

    // Start typing after a short delay for dramatic effect
    setTimeout(typeWriter, 500);

    // 2. Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Unobserve so animation plays only once for a cinematic feel
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    // 3. Cinematic Particle Background Engine
    const particlesContainer = document.getElementById('particles-container');

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');

        // Random properties for organic look
        const startX = Math.random() * 100;
        const duration = 15 + Math.random() * 20; // 15-35s
        const size = 2 + Math.random() * 6; // 2px to 8px
        const blur = Math.random() * 3;

        particle.style.left = `${startX}vw`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.filter = `blur(${blur}px)`;

        // Randomize color slightly between deep pink and gold
        const isGold = Math.random() > 0.8;
        if (isGold) {
            particle.style.background = 'radial-gradient(circle, rgba(212, 175, 55, 0.8) 0%, transparent 70%)';
        }

        particlesContainer.appendChild(particle);

        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }

    // Spacing out particles
    setInterval(createParticle, 300);

    // Initial burst
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const p = document.createElement('div');
            p.classList.add('particle');
            p.style.left = `${Math.random() * 100}vw`;
            p.style.bottom = `${Math.random() * 100}vh`; // Start all over the screen
            p.style.width = `${2 + Math.random() * 6}px`;
            p.style.height = p.style.width;
            p.style.animationDuration = `${15 + Math.random() * 20}s`;
            particlesContainer.appendChild(p);
            setTimeout(() => p.remove(), 25000);
        }, i * 50);
    }
});
