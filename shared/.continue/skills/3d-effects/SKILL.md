---
name: 3d-effects
description: Create stunning 3D effects for websites using CSS transforms, WebGL, Three.js, and parallax techniques
---

# 3D Effects Skill

Create immersive 3D experiences for web projects.

## CSS 3D Transforms

```css
.container {
  perspective: 1000px;
}

.card {
  transform-style: preserve-3d;
  transition: transform 0.5s;
}

.card:hover {
  transform: rotateY(15deg) rotateX(5deg);
}
```

## Key Techniques

### 1. 3D Card Flip
```html
<div class="flip-card">
  <div class="flip-card-inner">
    <div class="flip-card-front">Front</div>
    <div class="flip-card-back">Back</div>
  </div>
</div>
```

### 2. Floating Animation
```css
@keyframes float {
  0%, 100% { transform: translateY(0) rotateZ(-2deg); }
  50% { transform: translateY(-20px) rotateZ(2deg); }
}
.floating { animation: float 4s ease-in-out infinite; }
```

### 3. Mouse Parallax
```javascript
document.addEventListener('mousemove', (e) => {
  const x = (window.innerWidth - e.pageX) / 50;
  const y = (window.innerHeight - e.pageY) / 50;
  element.style.transform = `translateX(${x}px) translateY(${y}px)`;
});
```

### 4. Three.js Scene
```javascript
import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();

const geometry = new THREE.BoxGeometry();
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);

scene.add(cube);
camera.position.z = 5;

function animate() {
  requestAnimationFrame(animate);
  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
}
animate();
```

## Best Practices

- Use `will-change` for smooth animations
- Limit simultaneous 3D objects for performance
- Use `requestAnimationFrame` for animations
- Implement fallbacks for older browsers
- Test on mobile devices

## When to Use

- Hero sections with product showcases
- Interactive product cards
- Floating elements for visual interest
- Scroll-based 3D reveals
- Mouse-tracking parallax effects
