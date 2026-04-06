// ==========================================
// Theme Toggle - Dark & Light Mode
// ==========================================

// Get theme elements
const htmlElement = document.documentElement;
const darkModeToggle = document.getElementById('darkModeToggle');
const darkModeToggle2 = document.getElementById('darkModeToggle2');
const lightIcon = document.getElementById('lightIcon');
const darkIcon = document.getElementById('darkIcon');
const lightIcon2 = document.getElementById('lightIcon2');
const darkIcon2 = document.getElementById('darkIcon2');

// Load saved theme (default = light)
const currentTheme = localStorage.getItem('theme') || 'light';

if (currentTheme === 'dark') {
    htmlElement.classList.add('dark');
} else {
    htmlElement.classList.remove('dark');
}

// Update theme icons on load
function updateThemeIcons() {
    const isDark = htmlElement.classList.contains('dark');

    if (lightIcon) lightIcon.classList.toggle('hidden', isDark);
    if (darkIcon) darkIcon.classList.toggle('hidden', !isDark);
    if (lightIcon2) lightIcon2.classList.toggle('hidden', isDark);
    if (darkIcon2) darkIcon2.classList.toggle('hidden', !isDark);
}

updateThemeIcons();

// Toggle theme on click
function toggleTheme() {
    htmlElement.classList.toggle('dark');

    const theme = htmlElement.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);

    updateThemeIcons();

    // Add smooth transition effect
    document.body.style.transition = 'background-color 0.5s ease, color 0.5s ease';
    setTimeout(() => {
        document.body.style.transition = '';
    }, 500);
}

if (darkModeToggle) darkModeToggle.addEventListener('click', toggleTheme);
if (darkModeToggle2) darkModeToggle2.addEventListener('click', toggleTheme);

// ==========================================
// Scroll Progress Bar
// ==========================================
window.addEventListener('scroll', () => {
    const scrollPercentage = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    const progressBar = document.querySelector('.scroll-progress-bar');
    if (progressBar) {
        progressBar.style.width = scrollPercentage + '%';
    }
});

// ==========================================
// Animated Skill Bars on Scroll
// ==========================================
const animateSkillBars = () => {
    const skillBars = document.querySelectorAll('.skill-fill');
    skillBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight && !bar.classList.contains('animated')) {
            bar.classList.add('animated');
        }
    });
};

window.addEventListener('scroll', animateSkillBars);
animateSkillBars();

// ==========================================
// Premium DOM Ready - All Animations and Interactions
// ==========================================
document.addEventListener('DOMContentLoaded', function() {

    // Mobile Menu Animation
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
        });
    }

    const mobileMenuLinks = mobileMenu ? mobileMenu.querySelectorAll('a') : [];
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu) mobileMenu.classList.remove('open');
        });
    });

    // Resume modal viewer - REMOVED: Now opens in new tab

    // Enhanced Email Copy Animation with Confetti
    const emailBtn = document.getElementById('emailBtn');
    if (emailBtn) {
        emailBtn.addEventListener('click', () => {
            const email = emailBtn.getAttribute('data-email');
            navigator.clipboard.writeText(email).then(() => {
                createConfetti();
                showCopyTooltip(emailBtn, 'Email copied!');
                emailBtn.classList.add('pulse-glow');
                setTimeout(() => emailBtn.classList.remove('pulse-glow'), 800);
            });
        });
    }

    function showCopyTooltip(element, message) {
        const tooltip = document.createElement('span');
        tooltip.className = 'copy-tooltip';
        tooltip.textContent = message;
        element.appendChild(tooltip);

        setTimeout(() => {
            tooltip.remove();
        }, 2000);
    }

    // Premium Confetti Animation Effect
    function createConfetti() {
        const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe', '#43e97b', '#38f9d7'];
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = Math.random() * 12 + 4 + 'px';
            confetti.style.height = Math.random() * 12 + 4 + 'px';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            confetti.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 5000);
        }
    }

    // Add confetti animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            to {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
        .confetti {
            position: fixed;
            top: -10px;
            z-index: 9999;
            pointer-events: none;
        }
    `;
    document.head.appendChild(style);

    // Project Card Expansion Animation
    const projectCards = document.querySelectorAll('.project-card-expand');
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('expanded');
        });
    });

    // Smooth Scroll Animation for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
                if (mobileMenu) mobileMenu.classList.remove('open');
            }
        });
    });

    // Counter Animation on Scroll
    const animateCounters = () => {
        const counterElements = document.querySelectorAll('[data-target]');
        counterElements.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const rect = counter.getBoundingClientRect();

            if (rect.top < window.innerHeight && !counter.classList.contains('animated')) {
                counter.classList.add('animated');
                let current = 0;
                const duration = 2000;
                const increment = target / (duration / 16);

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current) + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + '+';
                    }
                };
                updateCounter();
            }
        });
    };

    window.addEventListener('scroll', animateCounters);
    animateCounters();

    // Typing Effect Animation for Hero Text
    const typingElement = document.querySelector('.typing-effect');
    if (typingElement) {
        const text = typingElement.textContent;
        typingElement.textContent = '';
        let i = 0;

        const typeWriter = () => {
            if (i < text.length) {
                typingElement.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };

        setTimeout(typeWriter, 1000);
    }

    // Premium Ripple Effect for Buttons
    const rippleButtons = document.querySelectorAll('.ripple-effect');
    rippleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 800);
        });
    });

    // Enhanced Hover Effects for Cards
    const interactiveCards = document.querySelectorAll('.card-interactive');
    interactiveCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.03)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Premium Stagger Animation for Skill Items
    const skillItems = document.querySelectorAll('.skill-item');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) scale(1)';
                }, index * 150);
            }
        });
    }, observerOptions);

    skillItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px) scale(0.95)';
        item.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        skillObserver.observe(item);
    });

    // Magnetic Cursor Effect for Interactive Elements
    const magneticElements = document.querySelectorAll('.magnetic');
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    magneticElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transition = 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });

        element.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const deltaX = (mouseX - centerX) * 0.1;
            const deltaY = (mouseY - centerY) * 0.1;

            this.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(1.05)`;
        });

        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0) scale(1)';
        });
    });

    // Parallax Effect for Floating Elements
    const parallaxElements = document.querySelectorAll('.animate-float');
    let parallaxTicking = false;

    const updateParallax = () => {
        const scrolled = window.pageYOffset;

        parallaxElements.forEach((element, index) => {
            const rate = (index + 1) * 0.5;
            const yPos = -(scrolled * rate * 0.1);
            element.style.transform = `translateY(${yPos}px)`;
        });

        parallaxTicking = false;
    };

    const requestParallaxTick = () => {
        if (!parallaxTicking) {
            requestAnimationFrame(updateParallax);
            parallaxTicking = true;
        }
    };

    window.addEventListener('scroll', requestParallaxTick);

    // Premium Loading States
    const addLoadingState = (element) => {
        element.classList.add('loading');
        setTimeout(() => {
            element.classList.remove('loading');
        }, 2000);
    };

    // Intersection Observer for Fade-in Animations
    const fadeObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fade-in-up');
            }
        });
    }, fadeObserverOptions);

    // Observe all sections for fade-in
    document.querySelectorAll('section > div, section > .animate-fade-in-up').forEach(section => {
        fadeObserver.observe(section);
    });

});

/* ==========================================
   LOKI-STYLE CINEMATIC TYPOGRAPHY ANIMATION
   ========================================== */

(function lokiMAnimation() {
    const lokiMElement = document.querySelector('.loki-m');
    if (!lokiMElement) return;

    // Font families for random switching
    const fonts = [
        { name: 'Pacifico', size: '1.35em' },
        { name: 'Orbitron', size: '1.32em', weight: '700' },
        { name: 'Playfair Display', size: '1.38em', weight: '700' },
        { name: 'Monoton', size: '1.30em' },
        { name: 'Bebas Neue', size: '1.28em' },
        { name: 'Inter', size: '1.35em', weight: '900' }
    ];

    // Color combinations for neon glow effect
    const glowColors = [
        { shadow: '0 0 10px rgba(139, 92, 246, 0.5), 0 0 20px rgba(6, 182, 212, 0.3)', filter: 'drop-shadow(0 0 8px rgba(139, 92, 246, 0.4))' },
        { shadow: '0 0 12px rgba(0, 255, 100, 0.6), 0 0 25px rgba(0, 200, 255, 0.4)', filter: 'drop-shadow(0 0 12px rgba(0, 255, 100, 0.5))' },
        { shadow: '0 0 10px rgba(200, 50, 255, 0.5), 0 0 22px rgba(139, 92, 246, 0.3)', filter: 'drop-shadow(0 0 10px rgba(200, 50, 255, 0.45))' },
        { shadow: '0 0 14px rgba(255, 100, 200, 0.5), 0 0 28px rgba(100, 150, 255, 0.3)', filter: 'drop-shadow(0 0 12px rgba(255, 100, 200, 0.4))' },
        { shadow: '0 0 11px rgba(100, 255, 100, 0.5), 0 0 22px rgba(255, 200, 0, 0.3)', filter: 'drop-shadow(0 0 9px rgba(100, 255, 100, 0.4))' }
    ];

    // Animation types
    const animations = [
        'loki-glitch-1 0.6s infinite',
        'loki-glitch-2 0.6s infinite',
        'loki-blur-glitch 0.7s infinite',
        'loki-flicker 0.8s infinite'
    ];

    let currentFontIndex = 0;
    let currentColorIndex = 0;
    let animationIndex = 0;

    function updateLokiM() {
        const font = fonts[currentFontIndex];
        const color = glowColors[currentColorIndex];
        const animation = animations[animationIndex];

        // Apply random font
        lokiMElement.style.fontFamily = `'${font.name}', sans-serif`;
        lokiMElement.style.fontSize = font.size;
        if (font.weight) {
            lokiMElement.style.fontWeight = font.weight;
        }

        // Apply glow color
        lokiMElement.style.textShadow = color.shadow;
        lokiMElement.style.filter = color.filter;

        // Apply animation
        lokiMElement.style.animation = animation;

        // Random indices for next update
        currentFontIndex = Math.floor(Math.random() * fonts.length);
        currentColorIndex = Math.floor(Math.random() * glowColors.length);
        animationIndex = Math.floor(Math.random() * animations.length);
    }

    // Initial update
    updateLokiM();

    // Update every 300-700ms for chaotic feel
    setInterval(() => {
        updateLokiM();
    }, Math.random() * 400 + 300);

    // Extra intense flicker on hover
    lokiMElement.addEventListener('mouseenter', () => {
        lokiMElement.style.animation = 'loki-glitch-2 0.3s infinite, loki-flicker 0.4s infinite';
    });

    lokiMElement.addEventListener('mouseleave', () => {
        const font = fonts[Math.floor(Math.random() * fonts.length)];
        const color = glowColors[Math.floor(Math.random() * glowColors.length)];
        const animation = animations[Math.floor(Math.random() * animations.length)];

        lokiMElement.style.fontFamily = `'${font.name}', sans-serif`;
        lokiMElement.style.animation = animation;
        lokiMElement.style.textShadow = color.shadow;
    });
})();
