---
name: clinic-site
description: Guidelines for healthcare/clinic website development
---

# Clinic Site Skill

Design and development guidelines for healthcare/clinic websites.

## Key Principles

1. **Trust & Professionalism** - Clean, reliable design
2. **Accessibility (A11y)** - WCAG 2.1 AA compliance
3. **Privacy** - HIPAA-conscious data handling
4. **Clarity** - Easy navigation for all ages

## Color Palette

```css
:root {
  /* Medical/Trust colors */
  --primary: #2563EB;      /* Blue - trust, calm */
  --secondary: #059669;    /* Green - health, success */
  --accent: #0891B2;       /* Teal - modern medical */
  
  /* Neutral */
  --white: #FFFFFF;
  --gray-50: #F9FAFB;
  --gray-100: #F3F4F6;
  --gray-600: #4B5563;
  --gray-900: #111827;
  
  /* Alerts */
  --emergency: #DC2626;
  --success: #059669;
  --warning: #D97706;
}
```

## Typography

```css
:root {
  --font-main: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-heading: 'Plus Jakarta Sans', 'Inter', sans-serif;
}

/* Readable sizes for medical content */
body {
  font-size: 16px; /* Minimum for accessibility */
  line-height: 1.6;
}

h1 { font-size: 2.5rem; }
h2 { font-size: 2rem; }
h3 { font-size: 1.5rem; }
```

## Essential Sections

### 1. Hero/Header
- Clinic name and logo
- Emergency contact (visible)
- Quick contact buttons
- Language selector (if applicable)

### 2. Services
- List of medical services
- Icons for each specialty
- Brief descriptions
- Link to detailed pages

### 3. Doctors/Team
- Photos with credentials
- Specializations
- Appointment booking option

### 4. Appointment Booking
```html
<form class="appointment-form">
  <label for="patient-name">Full Name *</label>
  <input type="text" id="patient-name" required>
  
  <label for="patient-email">Email *</label>
  <input type="email" id="patient-email" required>
  
  <label for="appointment-date">Preferred Date *</label>
  <input type="date" id="appointment-date" required>
  
  <label for="department">Department</label>
  <select id="department">
    <option>General Medicine</option>
    <option>Cardiology</option>
    <option>Dermatology</option>
    <option>Pediatrics</option>
  </select>
  
  <button type="submit">Book Appointment</button>
</form>
```

### 5. Contact Information
- Address with map embed
- Phone numbers (clickable)
- Email
- Operating hours
- Emergency line

### 6. Footer
- Quick links
- Privacy policy
- Terms of service
- Social media
- Copyright

## Accessibility Requirements

### WCAG 2.1 AA
- Color contrast ratio: 4.5:1 minimum
- Focus indicators on all interactive elements
- Alt text for all images
- Keyboard navigable
- Screen reader friendly

### Forms
```css
/* Focus styles for accessibility */
input:focus, select:focus, button:focus {
  outline: 3px solid var(--primary);
  outline-offset: 2px;
}

/* Error states */
input.error {
  border-color: var(--emergency);
}
.error-message {
  color: var(--emergency);
  font-size: 0.875rem;
}
```

## Privacy Considerations

- No patient data stored locally
- Secure form submission (HTTPS)
- Cookie consent banner
- Privacy policy link visible
- GDPR/CCPA compliance

## Mobile Responsiveness

```css
/* Breakpoints */
@media (max-width: 768px) {
  .nav-menu {
    flex-direction: column;
    gap: 1rem;
  }
  
  .hero {
    padding: 2rem 1rem;
  }
  
  .services-grid {
    grid-template-columns: 1fr;
  }
}
```

## Performance

- Optimize medical images (WebP format)
- Lazy load below-fold content
- Fast First Contentful Paint
- Accessible PDFs for forms

## Emergency Banner

Always include emergency contact in header:
```html
<div class="emergency-banner">
  <span>Emergency: Call 911</span>
  <span>Clinic: (555) 123-4567</span>
</div>
```
