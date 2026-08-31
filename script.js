/* ============================================
   BRICK #3 - COMPLETE JAVASCRIPT
   For: Joi Williams | Quantitative Analyst
   Features: Mobile menu, smooth scroll, animations
   ============================================ */

// ==========================================
// 1. MOBILE HAMBURGER MENU
// ==========================================

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Toggle menu when hamburger is clicked
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animate hamburger to X (optional extra flair)
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked (on mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Close menu when clicking outside (on mobile)
document.addEventListener('click', (e) => {
    if (!e.target.closest('nav')) {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    }
});


// ==========================================
// 2. SMOOTH SCROLL FOR "VIEW MY WORK" BUTTON
// ==========================================

// Target the "View My Work" button in the hero section
const heroBtn = document.querySelector('.hero-content .btn');

if (heroBtn) {
    heroBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Stop default jump
        
        const targetId = heroBtn.getAttribute('href'); // "#experience"
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerHeight = document.querySelector('header').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
}


// ==========================================
// 3. SCROLL ANIMATIONS (Fade In On Scroll)
// ==========================================

// Select all sections we want to animate
const animatedSections = document.querySelectorAll('section');

// Create an Intersection Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add a staggered delay so they pop in one by one
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100); // 100ms delay between each section
        }
    });
}, {
    threshold: 0.15 // Trigger when 15% of the section is visible
});

// Observe each section
animatedSections.forEach((section) => {
    observer.observe(section);
});


// ==========================================
// 4. ADD CSS FOR ANIMATIONS DYNAMICALLY
// ==========================================

// We inject the animation styles via JavaScript
// so you don't have to add them to your CSS file manually

const animationStyles = document.createElement('style');
animationStyles.textContent = `
    /* Fade-up animation for sections */
    section {
        opacity: 0;
        transform: translateY(40px);
        transition: opacity 0.7s ease, transform 0.7s ease;
    }
    
    section.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    /* Hamburger animation to X */
    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(5px, -5px);
    }
    
    /* Mobile menu active state */
    .nav-links.active {
        display: flex !important;
        animation: slideDown 0.3s ease forwards;
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

document.head.appendChild(animationStyles);


// ==========================================
// 5. BONUS: ACTIVE NAV LINK HIGHLIGHT
// ==========================================

// Highlight the nav link for the section currently in view
const navLinksAll = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    // Check which section is in view
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    
    // Add/remove active class on nav links
    navLinksAll.forEach(link => {
        link.classList.remove('active-link');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active-link');
        }
    });
});

// Add styles for active nav link
const activeLinkStyles = document.createElement('style');
activeLinkStyles.textContent = `
    .nav-links a.active-link {
        color: #d4a843 !important;
    }
    
    .nav-links a.active-link::after {
        width: 100% !important;
    }
`;
document.head.appendChild(activeLinkStyles);


// ==========================================
// 6. CONSOLE WELCOME (Just for fun!)
// ==========================================

console.log('%c Joi Williams Portfolio ', 'background: #0f1a2f; color: #d4a843; font-size: 20px; font-weight: bold; padding: 10px; border-radius: 5px;');
console.log('%c Built with precision, powered by data. ', 'color: #64748b; font-size: 14px;');