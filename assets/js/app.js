// Color data with image paths
const colorData = {
    'meia-noite': {
        name: 'Meia-Noite',
        images: [
            './assets/imagens/imagem-1.jpeg',
            './assets/imagens/imagem-0.jpeg',
            './assets/imagens/imagem-2.jpeg'
        ]
    },
    'estelar': {
        name: 'Estelar',
        images: [
            './assets/imagens/imagem-1.jpeg',
            './assets/imagens/imagem-0.jpeg',
            './assets/imagens/imagem-2.jpeg'
        ]
    },
    'rosa-claro': {
        name: 'Rosa Claro',
        images: [
            './assets/imagens/imagem-1.jpeg',
            './assets/imagens/imagem-0.jpeg',
            './assets/imagens/imagem-2.jpeg'
        ]
    },
    'verde-cipreste': {
        name: 'Verde Cipreste',
        images: [
            './assets/imagens/imagem-1.jpeg',
            './assets/imagens/imagem-0.jpeg',
            './assets/imagens/imagem-2.jpeg'
        ]
    },
    'azul-inverno': {
        name: 'Azul Inverno',
        images: [
            './assets/imagens/imagem-1.jpeg',
            './assets/imagens/imagem-0.jpeg',
            './assets/imagens/imagem-2.jpeg'
        ]
    }
};

// State management
let currentColor = 'meia-noite';
let currentImageIndex = 0;

// DOM Elements
const colorButtons = document.querySelectorAll('.color-btn');
const colorWatch = document.getElementById('colorWatch');
const colorName = document.getElementById('colorName');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const mainWatch = document.getElementById('mainWatch');

// Color selection functionality
function selectColor(color) {
    currentColor = color;
    currentImageIndex = 0;
    
    // Update active button
    colorButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.color === color) {
            btn.classList.add('active');
        }
    });
    
    // Update color name
    colorName.textContent = colorData[color].name;
    
    // Update image with fade effect
    updateImage();
}

// Update image with animation
function updateImage() {
    const images = colorData[currentColor].images;
    const newImage = images[currentImageIndex];
    
    // Add fade out effect
    colorWatch.style.opacity = '0';
    
    // Change image after fade out
    setTimeout(() => {
        colorWatch.src = newImage;
        // Fade in
        colorWatch.style.opacity = '1';
    }, 300);
}

// Carousel navigation
function nextImage() {
    const images = colorData[currentColor].images;
    currentImageIndex = (currentImageIndex + 1) % images.length;
    updateImage();
}

function prevImage() {
    const images = colorData[currentColor].images;
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
    updateImage();
}

// Event listeners for color buttons
colorButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const color = btn.dataset.color;
        selectColor(color);
    });
});

// Event listeners for carousel buttons
if (prevBtn) {
    prevBtn.addEventListener('click', prevImage);
}

if (nextBtn) {
    nextBtn.addEventListener('click', nextImage);
}

// Smooth scroll for navigation links
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards
const featureCards = document.querySelectorAll('.feature-card');
featureCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observe spec details
const specDetails = document.querySelectorAll('.spec-detail');
specDetails.forEach((detail, index) => {
    detail.style.opacity = '0';
    detail.style.transform = 'translateX(-30px)';
    detail.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(detail);
});

// Header scroll effect
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
    
    lastScroll = currentScroll;
});

// Auto-play carousel (optional)
let autoPlayInterval;

function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        nextImage();
    }, 4000);
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

// Start auto-play on page load
startAutoPlay();

// Stop auto-play when user interacts with carousel
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        stopAutoPlay();
        setTimeout(startAutoPlay, 10000); // Resume after 10 seconds
    });
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        stopAutoPlay();
        setTimeout(startAutoPlay, 10000); // Resume after 10 seconds
    });
}

// Stop auto-play when color is changed
colorButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        stopAutoPlay();
        setTimeout(startAutoPlay, 10000); // Resume after 10 seconds
    });
});

// Keyboard navigation for carousel
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevImage();
        stopAutoPlay();
        setTimeout(startAutoPlay, 10000);
    } else if (e.key === 'ArrowRight') {
        nextImage();
        stopAutoPlay();
        setTimeout(startAutoPlay, 10000);
    }
});

// Button click animations
const allButtons = document.querySelectorAll('button');
allButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect styles dynamically
const style = document.createElement('style');
style.textContent = `
    button {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax effect for hero image
if (mainWatch) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallax = scrolled * 0.3;
        mainWatch.style.transform = `translateY(${parallax}px)`;
    });
}

// Console welcome message
console.log('%c🍎 Apple Watch Landing Page', 'font-size: 20px; font-weight: bold; color: #0071e3;');
console.log('%cBuilt with ❤️ using HTML, CSS, and JavaScript', 'font-size: 12px; color: #6e6e73;');

// Initialize
console.log('✅ Page loaded successfully!');
console.log(`📱 Current color: ${colorData[currentColor].name}`);
