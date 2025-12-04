// Success Card Functions
function showSuccessCard(message = 'We will contact you soon.') {
    const successCard = document.getElementById('successCard');
    const successMessage = successCard.querySelector('.success-message');
    successMessage.textContent = message;
    successCard.classList.add('show');
    
    // Auto close after 5 seconds
    setTimeout(() => {
        closeSuccessCard();
    }, 5000);
}

function closeSuccessCard() {
    const successCard = document.getElementById('successCard');
    successCard.classList.remove('show');
}

// Close success card when clicking outside
document.addEventListener('DOMContentLoaded', function() {
    const successCard = document.getElementById('successCard');
    successCard.addEventListener('click', function(e) {
        if (e.target === successCard) {
            closeSuccessCard();
        }
    });
});

// Modal Functions
function openCallbackModal() {
    document.getElementById('callbackModal').style.display = 'block';
}

function openWhatsApp() {
    // Open WhatsApp directly with clinic number
    const whatsappUrl = `https://wa.me/919266623737`;
    window.open(whatsappUrl, '_blank');
}

function openCallModal() {
    // Open call modal or directly call
    document.getElementById('callModal').style.display = 'block';
}

function openCallDirect() {
    // Open phone dialer with clinic number
    const callUrl = `tel:+919266623737`;
    window.location.href = callUrl;
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modals = ['callbackModal', 'whatsappModal', 'callModal', 'popupModal'];
    modals.forEach(modalId => {
        const modal = document.getElementById(modalId);
        if (event.target === modal) {
            if (modalId === 'popupModal') {
                closePopupModal();
            } else {
                modal.style.display = 'none';
            }
        }
    });
}

// Google Sheets Configuration
// Replace this URL with your Google Apps Script Web App URL after deployment
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwL1YV5ma6SXIYhbxQ7Eua2WtQ20hgqN-NSYMpenRDpv2VjA6UYzRY4GWZHjlD9_vdPNA/exec';

// Function to send data to Google Sheets
async function sendToGoogleSheets(data) {
    if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL === 'YOUR_GOOGLE_SCRIPT_URL_HERE') {
        console.log('Google Sheets URL not configured. Data:', data);
        return false;
    }

    try {
        const payload = {
            name: data.name || '',
            phone: data.phone || '',
            city: data.city || '',
            timestamp: new Date().toISOString()
        };

        console.log('Sending to Google Sheets:', payload);

        // Use form data approach for better compatibility
        const formData = new URLSearchParams();
        formData.append('data', JSON.stringify(payload));

        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            body: JSON.stringify(payload)
        });

        console.log('Data sent successfully');
        return true;
    } catch (error) {
        console.error('Error sending to Google Sheets:', error);
        console.error('Payload was:', data);
        return false;
    }
}

// Hero Form Handler
function handleHeroFormSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('heroName').value;
    const phone = document.getElementById('heroPhone').value;
    const city = document.getElementById('heroCity').value;
    
    if (phone.length !== 10) {
        alert('Please enter a valid 10-digit mobile number');
        return;
    }
    
    const formData = {
        name: name,
        phone: phone,
        city: city
    };
    
    // Send to Google Sheets
    sendToGoogleSheets(formData);
    
    // Show success card
    showSuccessCard('Thank you! We will contact you soon.');
    
    // Reset form
    event.target.reset();
}

// Form Submission Handlers
function handleFormSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const city = document.getElementById('city').value;
    
    const formData = {
        name: name,
        phone: phone,
        city: city
    };
    
    // Send to Google Sheets
    sendToGoogleSheets(formData);
    
    // Show success card
    showSuccessCard('Thank you for contacting us! We will get back to you soon.');
    
    // Reset form
    event.target.reset();
}

function handleCallbackSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('callbackName').value;
    const phone = document.getElementById('callbackPhone').value;
    const city = document.getElementById('callbackCity').value;
    
    if (phone.length !== 10) {
        alert('Please enter a valid 10-digit mobile number');
        return;
    }
    
    const formData = {
        name: name,
        phone: phone,
        city: city
    };
    
    // Send to Google Sheets
    sendToGoogleSheets(formData);
    
    // Show success card
    showSuccessCard('We will call you shortly at +91 ' + phone);
    closeModal('callbackModal');
    event.target.reset();
}

function handleWhatsAppSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('whatsappName').value;
    const phone = document.getElementById('whatsappPhone').value;
    const city = document.getElementById('whatsappCity').value;
    
    if (phone.length !== 10) {
        alert('Please enter a valid 10-digit mobile number');
        return;
    }
    
    const formData = {
        name: name,
        phone: phone,
        city: city
    };
    
    // Send to Google Sheets
    sendToGoogleSheets(formData);
    
    // Open WhatsApp with the number
    const whatsappUrl = `https://wa.me/91${phone}`;
    window.open(whatsappUrl, '_blank');
    
    closeModal('whatsappModal');
    event.target.reset();
}

function handleCallSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('callName').value;
    const phone = document.getElementById('callPhone').value;
    const city = document.getElementById('callCity').value;
    
    if (phone.length !== 10) {
        alert('Please enter a valid 10-digit mobile number');
        return;
    }
    
    const formData = {
        name: name,
        phone: phone,
        city: city
    };
    
    // Send to Google Sheets
    sendToGoogleSheets(formData);
    
    // Show success card
    showSuccessCard('We will call you shortly at +91 ' + phone);
    closeModal('callModal');
    event.target.reset();
}

// FAQ Toggle Function
function toggleFaq(element) {
    const faqItem = element.parentElement;
    const isActive = faqItem.classList.contains('active');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            item.classList.remove('active');
        }
    });
    
    // Toggle current FAQ item
    if (isActive) {
        faqItem.classList.remove('active');
    } else {
        faqItem.classList.add('active');
    }
}

// Smooth Scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Phone number validation
document.addEventListener('DOMContentLoaded', function() {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    
    phoneInputs.forEach(input => {
        input.addEventListener('input', function(e) {
            // Only allow numbers
            this.value = this.value.replace(/[^0-9]/g, '');
        });
    });
});

// Popup Modal Functions
function showPopupModal() {
    // Check if user has already closed the popup in this session
    const popupClosed = sessionStorage.getItem('popupClosed');
    if (popupClosed === 'true') {
        return;
    }
    
    const popupModal = document.getElementById('popupModal');
    if (popupModal) {
        popupModal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
        // Prevent body scroll on mobile
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
        
        // Auto-close popup after 10 seconds
        setTimeout(() => {
            if (popupModal.style.display === 'block') {
                closePopupModal();
            }
        }, 10000); // 10 seconds
    }
}

function closePopupModal() {
    const popupModal = document.getElementById('popupModal');
    if (popupModal) {
        popupModal.style.display = 'none';
        document.body.style.overflow = ''; // Restore scrolling
        // Restore body position on mobile
        document.body.style.position = '';
        document.body.style.width = '';
        // Remember that user closed the popup
        sessionStorage.setItem('popupClosed', 'true');
    }
}

// Show popup after 10 seconds
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(function() {
        showPopupModal();
    }, 10000); // 10 seconds = 10000 milliseconds
});

// Close popup when clicking outside
window.addEventListener('click', function(event) {
    const popupModal = document.getElementById('popupModal');
    if (event.target === popupModal) {
        closePopupModal();
    }
});

// Popup Form Handler
function handlePopupFormSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('popupName').value;
    const phone = document.getElementById('popupPhone').value;
    const city = document.getElementById('popupCity').value;
    
    if (phone.length !== 10) {
        alert('Please enter a valid 10-digit mobile number');
        return;
    }
    
    const formData = {
        name: name,
        phone: phone,
        city: city,
        source: 'popup'
    };
    
    // Send to Google Sheets
    sendToGoogleSheets(formData);
    
    // Show success card
    showSuccessCard('Thank you! We will contact you soon for your FREE consultation.');
    
    // Close popup
    closePopupModal();
    
    // Reset form
    event.target.reset();
}

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Counter Animation Function
function animateCounter(element, target, suffix = '') {
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            if (suffix === '%') {
                element.textContent = Math.floor(current) + suffix;
            } else if (suffix === '+') {
                element.textContent = Math.floor(current) + suffix;
            } else {
                element.textContent = Math.floor(current).toLocaleString() + suffix;
            }
            requestAnimationFrame(updateCounter);
        } else {
            if (suffix === '%') {
                element.textContent = target + suffix;
            } else if (suffix === '+') {
                element.textContent = target + suffix;
            } else {
                element.textContent = target.toLocaleString() + suffix;
            }
        }
    };
    
    updateCounter();
}

// Counter Observer
const counterObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
            entry.target.classList.add('counted');
            const statItem = entry.target;
            const numberElement = statItem.querySelector('h3');
            const text = numberElement.textContent.trim();
            
            // Extract number and suffix
            let target, suffix = '';
            if (text.includes('+')) {
                target = parseInt(text.replace('+', ''));
                suffix = '+';
            } else if (text.includes('%')) {
                target = parseInt(text.replace('%', ''));
                suffix = '%';
            } else {
                target = parseInt(text.replace(/,/g, ''));
                suffix = '';
            }
            
            // Start animation from 1
            numberElement.textContent = '1' + suffix;
            setTimeout(() => {
                animateCounter(numberElement, target, suffix);
            }, 100);
        }
    });
}, { threshold: 0.5 });

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.stat-item, .offer-card, .feature-card, .specialist-card, .why-choose-item, .treatment-card, .centre-card, .feedback-card');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Observe stat items for counter animation
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => {
        counterObserver.observe(item);
    });

    // Initialize Swiper for mobile feedback
    let feedbackSwiperInstance = null;
    
    function initFeedbackSwiper() {
        if (window.innerWidth <= 768 && !feedbackSwiperInstance) {
            const swiperElement = document.querySelector('.feedback-swiper');
            if (swiperElement) {
                feedbackSwiperInstance = new Swiper('.feedback-swiper', {
                    slidesPerView: 1,
                    spaceBetween: 20,
                    pagination: {
                        el: '.swiper-pagination',
                        clickable: true,
                    },
                    autoplay: {
                        delay: 3000,
                        disableOnInteraction: false,
                    },
                    loop: true,
                });
            }
        } else if (window.innerWidth > 768 && feedbackSwiperInstance) {
            feedbackSwiperInstance.destroy(true, true);
            feedbackSwiperInstance = null;
        }
    }

    // Initialize on load
    initFeedbackSwiper();

    // Reinitialize swiper on resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            initFeedbackSwiper();
        }, 250);
    });
});

