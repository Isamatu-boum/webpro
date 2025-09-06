// Mobile Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Animate hamburger
        const spans = hamburger.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'rotate(0) translate(0, 0)';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'rotate(0) translate(0, 0)';
        }
    });
    
    // Close menu when clicking on links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'rotate(0) translate(0, 0)';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'rotate(0) translate(0, 0)';
        });
    });
});

// Smooth Scrolling for Internal Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Header Background on Scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Form Validation and WhatsApp Integration
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Clear previous errors
    clearErrors();
    
    // Get form data
    const formData = {
        companyName: document.getElementById('companyName').value.trim(),
        responsibleName: document.getElementById('responsibleName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        sector: document.getElementById('sector').value
    };
    
    // Validation
    let isValid = true;
    
    // Company name validation
    if (!formData.companyName) {
        showError('companyName', 'Le nom de l\'entreprise est requis');
        isValid = false;
    } else if (formData.companyName.length < 2) {
        showError('companyName', 'Le nom de l\'entreprise doit contenir au moins 2 caractères');
        isValid = false;
    }
    
    // Responsible name validation
    if (!formData.responsibleName) {
        showError('responsibleName', 'Le nom du responsable est requis');
        isValid = false;
    } else if (formData.responsibleName.length < 2) {
        showError('responsibleName', 'Le nom du responsable doit contenir au moins 2 caractères');
        isValid = false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
        showError('email', 'L\'email est requis');
        isValid = false;
    } else if (!emailRegex.test(formData.email)) {
        showError('email', 'Format d\'email invalide');
        isValid = false;
    }
    
    // Phone validation
    const phoneRegex = /^[\+]?[\d\s\-\(\)]{8,15}$/;
    if (!formData.phone) {
        showError('phone', 'Le numéro de téléphone est requis');
        isValid = false;
    } else if (!phoneRegex.test(formData.phone)) {
        showError('phone', 'Format de téléphone invalide');
        isValid = false;
    }
    
    // Sector validation
    if (!formData.sector) {
        showError('sector', 'Le secteur d\'activité est requis');
        isValid = false;
    }
    
    if (isValid) {
        // Create WhatsApp message
        const message = createWhatsAppMessage(formData);
        
        // Add loading state
        const submitButton = document.querySelector('button[type="submit"]');
        submitButton.classList.add('loading');
        submitButton.textContent = 'Redirection en cours...';
        
        // Redirect to WhatsApp after a short delay
        setTimeout(() => {
            const whatsappUrl = `https://wa.me/0594138891?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
            
            // Reset form and button
            document.getElementById('contactForm').reset();
            submitButton.classList.remove('loading');
            submitButton.textContent = 'Envoyer ma demande';
            
            // Show success message
            showSuccessMessage();
        }, 1000);
    }
});

// Helper functions
function showError(fieldName, message) {
    const field = document.getElementById(fieldName);
    const errorElement = field.parentNode.querySelector('.error-message');
    
    field.style.borderColor = '#ef4444';
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    const inputs = document.querySelectorAll('input, select');
    
    errorMessages.forEach(error => {
        error.style.display = 'none';
        error.textContent = '';
    });
    
    inputs.forEach(input => {
        input.style.borderColor = 'rgba(255, 255, 255, 0.3)';
    });
}

function createWhatsAppMessage(data) {
    return `Bonjour, je veux créer mon site web avec vous.

📋 INFORMATIONS DE MON ENTREPRISE :
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🏢 Entreprise : ${data.companyName}
👤 Responsable : ${data.responsibleName}
📧 Email : ${data.email}
📱 Téléphone : ${data.phone}
🏗️ Secteur : ${data.sector}

✨ Je suis intéressé(e) par votre offre :
- Création GRATUITE du site web
- Abonnement mensuel à partir de 20.000 FCFA
- Livraison en 48h maximum

Pouvez-vous me contacter pour discuter de mon projet ? Merci !`;
}

function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(16, 185, 129, 0.3);
        z-index: 10000;
        font-weight: 600;
        animation: slideInRight 0.5s ease-out;
    `;
    
    successDiv.innerHTML = `
        <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 1.2rem;">✅</span>
            Redirection vers WhatsApp en cours...
        </div>
    `;
    
    document.body.appendChild(successDiv);
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Remove after 5 seconds
    setTimeout(() => {
        successDiv.remove();
        style.remove();
    }, 5000);
}

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all animated elements
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.offer-card, .benefit-card, .advantage-card, .testimonial-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
});

// Phone Number Formatting
document.getElementById('phone').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    // Format for French overseas territories / international
    if (value.startsWith('594') || value.startsWith('596') || value.startsWith('590')) {
        // Format: +594 XX XX XX XX
        if (value.length > 3) {
            value = value.substring(0, 3) + ' ' + value.substring(3);
        }
        if (value.length > 7) {
            value = value.substring(0, 7) + ' ' + value.substring(7);
        }
        if (value.length > 10) {
            value = value.substring(0, 10) + ' ' + value.substring(10);
        }
        if (value.length > 13) {
            value = value.substring(0, 13) + ' ' + value.substring(13);
        }
        value = '+' + value;
    }
    
    e.target.value = value;
});

// CTA Button Click Tracking
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function(e) {
        // Add click effect
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// Smooth reveal animation for sections
const revealSections = () => {
    const sections = document.querySelectorAll('section');
    const windowHeight = window.innerHeight;
    
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (sectionTop < windowHeight - revealPoint) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
};

// Initialize section animations
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        if (index > 0) { // Skip hero section
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'all 0.8s ease-out';
        }
    });
    
    revealSections();
    window.addEventListener('scroll', revealSections);
});