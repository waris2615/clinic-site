// Clinic Site JavaScript

document.addEventListener('DOMContentLoaded', function() {
  initMobileMenu();
  initCookieConsent();
  initAppointmentForm();
  initSmoothScroll();
});

// Mobile Menu Toggle
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenu = document.getElementById('mobileMenu');
  
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', function() {
      mobileMenu.classList.toggle('active');
    });
    
    // Close menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
      });
    });
  }
}

// Cookie Consent
function initCookieConsent() {
  const banner = document.getElementById('cookieBanner');
  const acceptBtn = document.getElementById('acceptCookies');
  
  if (!banner || !acceptBtn) return;
  
  // Check if already accepted
  if (localStorage.getItem('cookiesAccepted')) {
    banner.style.display = 'none';
    return;
  }
  
  acceptBtn.addEventListener('click', function() {
    localStorage.setItem('cookiesAccepted', 'true');
    banner.style.display = 'none';
  });
}

// Appointment Form
function initAppointmentForm() {
  const form = document.getElementById('appointmentForm');
  
  if (!form) return;
  
  // Set minimum date to today
  const dateInput = document.getElementById('appointment-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }
  
  // Form submission
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Validate form
    const name = document.getElementById('patient-name').value.trim();
    const email = document.getElementById('patient-email').value.trim();
    const phone = document.getElementById('patient-phone').value.trim();
    const date = document.getElementById('appointment-date').value;
    
    // Clear previous errors
    clearErrors();
    
    // Validate
    let hasErrors = false;
    
    if (!name) {
      showError('patient-name', 'Please enter your full name');
      hasErrors = true;
    }
    
    if (!email || !isValidEmail(email)) {
      showError('patient-email', 'Please enter a valid email address');
      hasErrors = true;
    }
    
    if (!phone) {
      showError('patient-phone', 'Please enter your phone number');
      hasErrors = true;
    }
    
    if (!date) {
      showError('appointment-date', 'Please select a date');
      hasErrors = true;
    }
    
    if (hasErrors) return;
    
    // Show success message
    alert('Thank you! Your appointment request has been submitted. We will contact you shortly to confirm.');
    form.reset();
  });
}

function showError(fieldId, message) {
  const field = document.getElementById(fieldId);
  if (!field) return;
  
  field.classList.add('error');
  
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message';
  errorDiv.textContent = message;
  
  field.parentNode.appendChild(errorDiv);
}

function clearErrors() {
  document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
  document.querySelectorAll('.error-message').forEach(el => el.remove());
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Smooth Scroll
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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
}

// Accessibility: Focus styles
document.addEventListener('keydown', function(e) {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});

document.addEventListener('mousedown', function() {
  document.body.classList.remove('keyboard-nav');
});
