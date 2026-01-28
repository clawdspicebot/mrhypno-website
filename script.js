// JavaScript for MrHypno.dk

// Mobile Menu Toggle
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navUl = document.querySelector('nav ul');

if (mobileMenuToggle && navUl) {
    mobileMenuToggle.addEventListener('click', () => {
        navUl.classList.toggle('active');
    });
}

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // Close mobile menu if open
            if (navUl.classList.contains('active')) {
                navUl.classList.remove('active');
            }
        }
    });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    item.addEventListener('click', () => {
        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });

        // Toggle current item
        item.classList.toggle('active');
    });
});

// Contact Form Validation
const contactForm = document.querySelector('.contact-form form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const message = document.getElementById('message').value;

        // Basic validation
        if (!name || !email || !message) {
            alert('Udfyld venligst alle obligatoriske felter');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Indtast venligst en gyldig emailadresse');
            return;
        }

        // Show success message
        alert('Tak for din besked! Vi vender tilbage hurtigst muligt.');

        // Reset form
        contactForm.reset();
    });
}

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll('.service-card, .pricing-card, .testimonial-card, .about-content');
animateElements.forEach(element => {
    observer.observe(element);
});

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const email = emailInput.value;

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Indtast venligst en gyldig emailadresse');
            return;
        }

        // Show success message
        alert('Tak for tilmeldingen til vores nyhedsbrev!');

        // Reset form
        newsletterForm.reset();
    });
}

// Dynamic Year in Footer
const currentYear = new Date().getFullYear();
const yearElements = document.querySelectorAll('footer .year');

yearElements.forEach(element => {
    element.textContent = currentYear;
});

// Add year to copyright if not present
const copyrightElement = document.querySelector('footer p:first-of-type');
if (copyrightElement && !copyrightElement.textContent.includes(currentYear)) {
    copyrightElement.textContent = `© ${currentYear} Mr. Hypno. Alle rettigheder forbeholdes.`;
}

// Loading State for Forms
const forms = document.querySelectorAll('form');

forms.forEach(form => {
    form.addEventListener('submit', (e) => {
        const submitButton = form.querySelector('button[type="submit"]');

        if (submitButton) {
            // Show loading state
            const originalText = submitButton.textContent;
            submitButton.disabled = true;
            submitButton.innerHTML = '<span class="loading"></span>';

            // Simulate form submission (replace with actual form submission)
            setTimeout(() => {
                submitButton.disabled = false;
                submitButton.textContent = originalText;
            }, 2000);
        }
    });
});

// Phone Number Link Fix
const phoneLink = document.querySelector('a[href="tel:+4524453534"]');

if (phoneLink) {
    phoneLink.setAttribute('href', 'tel:+4524453534');
}

// Email Link Fix
const emailLink = document.querySelector('a[href="mailto:morthen.jensen@gmail.com"]');

if (emailLink) {
    emailLink.setAttribute('href', 'mailto:morthen.jensen@gmail.com');
    emailLink.textContent = 'morthen.jensen@gmail.com';
}

// Console Welcome Message
console.log('%c🌙 Mr. Hypno Website', 'font-size: 24px; font-weight: bold; color: #f97316;');
console.log('%cDin rejse mod forandring starter her!', 'font-size: 14px; color: #1a365d;');
