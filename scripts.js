// Initialize ScrollReveal
const sr = ScrollReveal({
    origin: 'bottom',
    distance: '60px',
    duration: 1000,
    delay: 200,
    reset: false // Animations happen only once
});

// Animate Hero Content
sr.reveal('.hero-content', { origin: 'left', delay: 300 });

// Animate Service Cards with a stagger effect
sr.reveal('.service-card', { 
    interval: 200, 
    rotate: { x: 0, y: 10, z: 0 } 
});

// Navbar Logo entrance
sr.reveal('.logo', { origin: 'top', delay: 100 });

// Button Interaction
const quoteBtn = document.getElementById('cta-button');
quoteBtn.addEventListener('click', () => {
    alert("Thank you for your interest! A construction expert will contact you shortly.");
    quoteBtn.innerText = "Request Sent!";
    quoteBtn.classList.replace('bg-orange-600', 'bg-green-600');
});