// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

// Observe all cards
document.querySelectorAll('.about-card, .skill-category, .project-card, .exp-card, .award-item, .contact-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
});

// Active nav link highlight
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === '#' + current) {
            link.style.color = 'var(--primary)';
            link.style.fontWeight = '600';
        } else {
            link.style.fontWeight = '';
        }
    });
});

// Navbar shadow on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 8px rgba(0,0,0,.08)';
    } else {
        navbar.style.boxShadow = '';
    }
});

// Award certificate image click to expand - support multiple images
const awardImages = document.querySelectorAll('.award-image');
if (awardImages.length > 0) {
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'award-overlay';
    document.body.appendChild(overlay);

    awardImages.forEach(img => {
        img.addEventListener('click', () => {
            const expanded = img.classList.toggle('expanded');
            overlay.classList.toggle('active', expanded);
            if (expanded) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        });
    });

    overlay.addEventListener('click', () => {
        awardImages.forEach(img => img.classList.remove('expanded'));
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    });
}
