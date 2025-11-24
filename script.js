// Preloader
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').style.opacity = '0';
    setTimeout(() => {
      document.getElementById('preloader').style.display = 'none';
    }, 500);
  }, 2000);
});

// AOS
AOS.init({
  duration: 1200,
  once: true,
  offset: 100
});

// Particles
particlesJS.load('particles-js', 'assets/particles.json', () => {
  console.log('Particles loaded');
});

// Dark Mode
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;
const themeIcon = document.getElementById('theme-icon');

themeToggle.addEventListener('click', () => {
  body.classList.toggle('dark-mode');
  if (body.classList.contains('dark-mode')) {
    themeIcon.classList.remove('bi-moon-fill');
    themeIcon.classList.add('bi-sun-fill');
  } else {
    themeIcon.classList.remove('bi-sun-fill');
    themeIcon.classList.add('bi-moon-fill');
  }
});

// Sound Effect Hover
const hoverSound = new Audio('audio/hover.mp3');
hoverSound.volume = 0.3;

document.querySelectorAll('.nav-link, .btn, .sosmed-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    hoverSound.currentTime = 0;
    hoverSound.play();
  });
});

// Navbar Scroll
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 100) {
    navbar.style.background = 'rgba(0, 0, 0, 0.9)';
    navbar.style.boxShadow = '0 5px 30px rgba(255, 215, 0, 0.3)';
  } else {
    navbar.style.background = '';
    navbar.style.boxShadow = '';
  }
});

// Smooth Scroll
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

// Gallery Lightbox
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const modal = document.createElement('div');
    modal.className = 'lightbox';
    modal.innerHTML = `
      <div class="lightbox-content">
        <img src="${img.src}" class="img-fluid">
        <button class="lightbox-close">&times;</button>
      </div>
    `;
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.classList.contains('lightbox-close')) {
        modal.remove();
      }
    });
  });
});

// Add lightbox styles dynamically
const lightboxCSS = `
<style>
.lightbox {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  backdrop-filter: blur(10px);
}

.lightbox-content {
  position: relative;
  max-width: 90%;
  max-height: 90%;
}

.lightbox-content img {
  border: 3px solid var(--gold);
  box-shadow: 0 0 50px rgba(255, 215, 0, 0.5);
}

.lightbox-close {
  position: absolute;
  top: -50px;
  right: 0;
  background: none;
  border: none;
  color: var(--gold);
  font-size: 3rem;
  cursor: pointer;
}
</style>
`;
document.head.insertAdjacentHTML('beforeend', lightboxCSS);