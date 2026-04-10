---
name: luxury-design
description: Design principles and guidelines for luxury brand websites like ELEGANTE
---

# Luxury Design Skill

Design principles for high-end luxury brand websites.

## Brand: ELEGANTE

A luxury clothing brand website with elegant, sophisticated aesthetics.

## Color Palette

```css
:root {
  --ivory: #F5F0E8;
  --champagne: #D4AF37;
  --charcoal: #2C2C2C;
  --cream: #FAF8F5;
  --gold: #C9A961;
  --black: #1A1A1A;
  --soft-gray: #8A8A8A;
}
```

## Typography

```css
:root {
  --font-display: 'Playfair Display', Georgia, serif;
  --font-body: 'Cormorant Garamond', 'Times New Roman', serif;
  --font-accent: 'Montserrat', Arial, sans-serif;
}

/* Headings - Elegant Serif */
h1, h2, h3 {
  font-family: var(--font-display);
  font-weight: 400;
  letter-spacing: 0.15em;
  text-transform: uppercase;
}

/* Body - Classic Serif */
body {
  font-family: var(--font-body);
  font-weight: 300;
  letter-spacing: 0.02em;
  line-height: 1.8;
}

/* Accents - Modern Sans */
.nav-links, .buttons, .labels {
  font-family: var(--font-accent);
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  font-size: 0.75rem;
}
```

## Design Principles

### 1. Generous Whitespace
- Maintain ample margins and padding
- Let content breathe
- Premium feel through space

### 2. Subtle Animations
```css
/* Fade in on load */
.fade-in {
  opacity: 0;
  animation: fadeIn 1s ease forwards;
}

/* Hover transitions */
.hover-lift {
  transition: transform 0.4s ease, box-shadow 0.4s ease;
}
.hover-lift:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
}
```

### 3. High-Quality Imagery
- Full-width hero images
- Minimal image compression
- Consistent aspect ratios
- Soft shadows and vignettes

### 4. Minimal Navigation
- Clean horizontal nav
- Hidden mobile menus (slide-in panels)
- Logo centered or left-aligned
- Minimal footer with essential links

### 5. Premium Micro-interactions
```css
/* Button hover effect */
.btn-luxury {
  position: relative;
  overflow: hidden;
  border: 1px solid var(--gold);
  transition: all 0.3s ease;
}

.btn-luxury:hover {
  background: var(--gold);
  color: var(--black);
}

/* Underline animation */
.link-luxury {
  position: relative;
}
.link-luxury::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--gold);
  transition: width 0.3s ease;
}
.link-luxury:hover::after {
  width: 100%;
}
```

## Layout Guidelines

### Hero Section
- Full viewport height or 80vh
- Centered text overlay
- Subtle parallax or Ken Burns effect
- Minimal text, impactful imagery

### Product Grid
- 2-4 columns max
- Large product images
- Minimal product info (name, price only)
- Hover reveals quick-view

### Footer
- Dark background
- Newsletter signup
- Social links with hover effects
- Copyright in muted text

## Avoid

- Clutter and busy layouts
- Bright, saturated colors
- Comic/decorative fonts
- Excessive animations
- Pop-ups and interruptions
