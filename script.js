// Interactivity for CodeGenius AI Clone

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Message input handling
    const messageInput = document.querySelector('input[type="text"]');
    const sendButton = document.querySelector('.flex button'); // Assuming the arrow button

    function handleMessage() {
        const message = messageInput.value.trim();
        if (message) {
            alert(`CodeGenius AI: Thanks for your message "${message}"! Building something amazing...`); // Simulate response
            messageInput.value = ''; // Clear input
        }
    }

    if (messageInput) {
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleMessage();
            }
        });
    }

    if (sendButton) {
        sendButton.addEventListener('click', handleMessage);
    }

    // Form submission handling (if contact form added later)
    const contactForm = document.querySelector('form'); // Placeholder
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Form submitted! (Simulated)');
        });
    }
});
