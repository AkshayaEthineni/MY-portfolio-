// ===== Smooth Scrolling & Active Nav Link =====
document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    // Smooth scroll and update active nav link
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Smooth scroll on nav click
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// ===== Mobile Menu Toggle =====
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ===== Form Handling =====
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const message = contactForm.querySelector('textarea').value;

        // Basic validation
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Show success message
        alert('Thank you for your message! I will get back to you soon.');

        // Reset form
        contactForm.reset();

        // Optional: Send to a backend service (uncomment if you have a backend)
        // sendFormToBackend(name, email, message);
    });
}

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and items for scroll animations
document.querySelectorAll('.skill-card, .project-card, .experience-card, .learning-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// ===== Scroll to Top Button =====
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.className = 'scroll-to-top';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #00d4ff, #0099cc);
        color: #0f1419;
        border: none;
        cursor: pointer;
        font-size: 1.2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 15px rgba(0, 212, 255, 0.3);
        opacity: 0;
        transform: translateY(100px);
        transition: all 0.3s ease;
        z-index: 999;
    `;

    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.opacity = '1';
            button.style.transform = 'translateY(0)';
        } else {
            button.style.opacity = '0';
            button.style.transform = 'translateY(100px)';
        }
    });

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    button.addEventListener('mouseover', () => {
        button.style.transform = 'translateY(0) scale(1.1)';
    });

    button.addEventListener('mouseout', () => {
        if (window.pageYOffset > 300) {
            button.style.transform = 'translateY(0)';
        }
    });
}

// Initialize scroll to top button
createScrollToTopButton();

// ===== Mobile Responsive Menu Styles =====
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            left: -100%;
            top: 70px;
            flex-direction: column;
            background-color: rgba(15, 20, 25, 0.98);
            width: 100%;
            text-align: center;
            transition: 0.3s;
            padding: 2rem 0;
            gap: 0;
            list-style: none;
        }

        .nav-menu.active {
            left: 0;
        }

        .nav-item {
            margin: 1rem 0;
        }

        .hamburger.active span:nth-child(1) {
            transform: rotate(-45deg) translate(-5px, 6px);
        }

        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }

        .hamburger.active span:nth-child(3) {
            transform: rotate(45deg) translate(-5px, -6px);
        }
    }
`;
document.head.appendChild(style);

// ===== Active Nav Link Styling =====
const navLinkStyle = document.createElement('style');
navLinkStyle.textContent = `
    .nav-link.active {
        color: #00d4ff;
    }

    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(navLinkStyle);

// ===== Smooth Page Load Animation =====
window.addEventListener('load', () => {
    document.body.style.animation = 'fadeIn 0.5s ease';
});

const fadeInStyle = document.createElement('style');
fadeInStyle.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
`;
document.head.appendChild(fadeInStyle);

// ===== Typing Animation for Hero Title =====
function typewriterEffect() {
    const title = document.querySelector('.hero-title');
    if (!title) return;

    const text = title.textContent;
    title.textContent = '';
    let index = 0;

    function type() {
        if (index < text.length) {
            title.textContent += text.charAt(index);
            index++;
            setTimeout(type, 50);
        }
    }

    // Only run if page just loaded
    if (window.pageYOffset < 100) {
        setTimeout(type, 300);
    }
}

typewriterEffect();

// ===== Project Card Hover Effects =====
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const image = card.querySelector('.project-image');
        if (image) {
            image.style.transform = 'scale(1.05)';
        }
    });

    card.addEventListener('mouseleave', () => {
        const image = card.querySelector('.project-image');
        if (image) {
            image.style.transform = 'scale(1)';
        }
    });
});

// Add transition to project images
document.querySelectorAll('.project-image').forEach(img => {
    img.style.transition = 'transform 0.3s ease';
});

// ===== Skill Card Counter Animation =====
function animateStats() {
    const stats = document.querySelectorAll('.about-stat h3');
    const hasAnimated = new Set();

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated.has(entry.target)) {
                const target = entry.target;
                const finalValue = parseInt(target.textContent);
                let currentValue = 0;

                const increment = Math.ceil(finalValue / 20);
                const counter = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= finalValue) {
                        target.textContent = finalValue;
                        clearInterval(counter);
                    } else {
                        target.textContent = currentValue;
                    }
                }, 30);

                hasAnimated.add(target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => statsObserver.observe(stat));
}

animateStats();

// ===== Console Welcome Message =====
console.log(
    '%cWelcome to Akshaya Ethineni\'s Portfolio! 👋',
    'font-size: 20px; font-weight: bold; color: #00d4ff;'
);
console.log(
    '%cFeel free to explore and get in touch!',
    'font-size: 14px; color: #b0b8c4;'
);

// ===== Page Visibility Change Handler =====
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
        document.title = 'Come back soon! 👋 - Akshaya Ethineni';
    } else {
        document.title = 'Akshaya Ethineni - Software Developer Portfolio';
    }
});

// ===== Prevent Right-Click on Images (Optional) =====
// Uncomment if you want to protect images from being downloaded
/*
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        alert('Images are protected.');
    });
});
*/

// ===== Add Loading State to Buttons =====
document.querySelectorAll('.project-btn, .btn-primary').forEach(btn => {
    btn.addEventListener('click', function() {
        if (!this.classList.contains('loading')) {
            this.classList.add('loading');
            setTimeout(() => {
                this.classList.remove('loading');
            }, 1000);
        }
    });
});

// ===== Parallax Effect on Hero Section =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.pageYOffset;
        hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});

// ===== Add Active State to Skills on Hover =====
document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        document.querySelectorAll('.skill-card').forEach(c => {
            c.style.opacity = '0.6';
        });
        card.style.opacity = '1';
    });

    card.addEventListener('mouseleave', () => {
        document.querySelectorAll('.skill-card').forEach(c => {
            c.style.opacity = '1';
        });
    });
});

// ===== Keyboard Navigation =====
document.addEventListener('keydown', (e) => {
    // Press 'h' to scroll to home
    if (e.key === 'h' || e.key === 'H') {
        document.querySelector('#home').scrollIntoView({ behavior: 'smooth' });
    }
    // Press 'p' to scroll to projects
    if (e.key === 'p' || e.key === 'P') {
        document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
    }
    // Press 'c' to scroll to contact
    if (e.key === 'c' || e.key === 'C') {
        document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
    }
});

// ===== Initialize AOS-like animations on page load =====
function initializeAnimations() {
    const elements = document.querySelectorAll('[class*="card"], [class*="item"], h2, h3');
    elements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
}

document.addEventListener('DOMContentLoaded', initializeAnimations);

// ===== Performance: Lazy Load Heavy Content =====
if ('IntersectionObserver' in window) {
    const lazyElements = document.querySelectorAll('[data-lazy]');
    const lazyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                if (el.dataset.src) {
                    el.src = el.dataset.src;
                }
                el.classList.add('loaded');
                lazyObserver.unobserve(el);
            }
        });
    });
    lazyElements.forEach(el => lazyObserver.observe(el));
}

console.log('Portfolio loaded successfully! 🚀');
