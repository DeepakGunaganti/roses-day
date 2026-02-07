// ===== PASSWORD PROTECTION =====
const PASSWORDS = {
    1: 'prasannapottiodhajannubangarampandhi',
    2: 'prasanna0625'
};

function checkPassword(level) {
    const input = document.getElementById(`passwordInput${level}`);
    const password = input.value.trim().toLowerCase();
    
    if (password === PASSWORDS[level]) {
        if (level === 1) {
            unlockFirstPassword();
        } else if (level === 2) {
            unlockWebsite();
        }
    } else {
        showPasswordError(level);
    }
}

function handlePasswordKeypress(event, level) {
    if (event.key === 'Enter') {
        checkPassword(level);
    }
}

function togglePasswordVisibility(level) {
    const input = document.getElementById(`passwordInput${level}`);
    const btn = input.parentElement.querySelector('.toggle-password');
    
    if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = '👁️‍🗨️';
    } else {
        input.type = 'password';
        btn.textContent = '👁️';
    }
}

function showPasswordError(level) {
    const input = document.getElementById(`passwordInput${level}`);
    const errorDiv = input.parentElement.parentElement.querySelector('.error-message');
    
    // Remove existing error if any
    if (errorDiv) errorDiv.remove();
    
    // Add error message
    const error = document.createElement('p');
    error.className = 'error-message';
    error.textContent = '❌ Oops! That\'s not quite right. Try again!';
    input.parentElement.parentElement.appendChild(error);
    
    // Clear input
    input.value = '';
    input.focus();
    
    // Remove error after 3 seconds
    setTimeout(() => {
        if (error.parentElement) error.remove();
    }, 3000);
}

function unlockFirstPassword() {
    const lockScreen1 = document.getElementById('passwordLock1');
    const lockScreen2 = document.getElementById('passwordLock2');
    
    // Fade out first lock screen
    lockScreen1.style.animation = 'fadeOut 0.6s ease-out forwards';
    
    setTimeout(() => {
        lockScreen1.style.display = 'none';
        lockScreen2.style.display = 'flex';
        lockScreen2.style.animation = 'fadeIn 0.6s ease-out';
        
        // Focus on second password input
        document.getElementById('passwordInput2').focus();
    }, 600);
}

function unlockWebsite() {
    const lockScreen2 = document.getElementById('passwordLock2');
    const mainContent = document.getElementById('mainContent');
    
    // Fade out lock screen
    lockScreen2.style.animation = 'fadeOut 0.6s ease-out forwards';
    
    setTimeout(() => {
        lockScreen2.style.display = 'none';
        mainContent.style.display = 'block';
        mainContent.style.animation = 'fadeIn 0.8s ease-out';
        
        // Initialize main content
        loadTheme();
        createFloatingHearts();
        showSlide(0);
        observeScrollElements();
        updateCountdown();
        
        // Start typewriter effect
        const mainMessage = document.getElementById('mainMessage');
        const messageText = "Every moment with you feels like a beautiful dream. Your smile brightens my darkest days, and your presence makes my heart skip a beat.";
        typeWriter(mainMessage, messageText, 40);
    }, 600);
}

// ===== TYPEWRITER EFFECT =====
function typeWriter(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    type();
}

// ===== THEME TOGGLE =====
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const themeToggle = document.querySelector('.theme-toggle');
    themeToggle.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
}

// Load saved theme
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        document.querySelector('.theme-toggle').textContent = '☀️';
    }
}

// ===== MUSIC PLAYER =====
let musicPlaying = false;

function toggleMusic() {
    const audio = document.getElementById('bgMusic');
    const btn = document.querySelector('.music-btn');
    
    if (musicPlaying) {
        audio.pause();
        btn.classList.remove('playing');
        musicPlaying = false;
    } else {
        audio.play().catch(e => console.log('Audio play failed:', e));
        btn.classList.add('playing');
        musicPlaying = true;
    }
}

// ===== FLOATING HEARTS =====
function createFloatingHearts() {
    const container = document.querySelector('.hearts-container');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💝'];
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heart.style.animationDuration = (Math.random() * 3 + 6) + 's';
        container.appendChild(heart);
    }
}

// ===== SLIDESHOW =====
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');

function showSlide(n) {
    slides[currentSlide].classList.remove('fade');
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add('fade');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

// Auto-advance slides every 4 seconds
setInterval(nextSlide, 4000);

// ===== SCROLL ANIMATIONS =====
function observeScrollElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// ===== COUNTDOWN TIMER =====
function updateCountdown() {
    // Set target date to Valentine's Day 2026 (or customize as needed)
    const targetDate = new Date('2026-02-14T23:59:59').getTime();
    
    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance < 0) {
            clearInterval(timer);
            document.getElementById('days').textContent = '0';
            document.getElementById('hours').textContent = '0';
            document.getElementById('minutes').textContent = '0';
            document.getElementById('seconds').textContent = '0';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
    }, 1000);
}

// ===== CONFETTI ANIMATION =====
function createConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#e91e63', '#667eea', '#764ba2', '#ffd700', '#ff69b4'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `fall ${Math.random() * 2 + 2}s linear forwards`;
        container.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

const confettiStyle = document.createElement('style');
confettiStyle.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
    
    @keyframes bounce {
        0%, 100% {
            transform: translateY(0);
        }
        50% {
            transform: translateY(-10px);
        }
    }
    
    @keyframes fadeInSlide {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
    
    @keyframes float {
        0% {
            transform: translateY(100vh) translateX(0);
            opacity: 0;
        }
        10% {
            opacity: 0.8;
        }
        90% {
            opacity: 0.8;
        }
        100% {
            transform: translateY(-100vh) translateX(100px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(confettiStyle);

// ===== PROPOSAL HANDLERS =====
function handleYes() {
    const responseDiv = document.getElementById('responseMessage');
    responseDiv.innerHTML = '💕 I love you! Forever yours! 💕<br><br>I love you Ammulu 💕';
    responseDiv.style.color = '#e91e63';
    responseDiv.style.fontSize = '1.2rem';
    
    // Trigger celebration
    celebrateYes();
}

function celebrateYes() {
    createConfetti();
    
    // Create extra floating hearts
    const container = document.querySelector('.hearts-container');
    for (let i = 0; i < 30; i++) {
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.position = 'absolute';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = '50%';
        heart.style.fontSize = '2rem';
        heart.style.animation = `celebrateFloat ${Math.random() * 2 + 2}s ease-out forwards`;
        heart.style.pointerEvents = 'none';
        container.appendChild(heart);
        
        setTimeout(() => heart.remove(), 3000);
    }
}

const celebrateStyle = document.createElement('style');
celebrateStyle.textContent = `
    @keyframes celebrateFloat {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-300px) scale(0.5);
        }
    }
`;
document.head.appendChild(celebrateStyle);

function handleNo() {
    const noBtn = document.querySelector('.no-btn');
    const randomX = (Math.random() - 0.5) * 200;
    const randomY = (Math.random() - 0.5) * 200;
    
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
}

// ===== SMOOTH SCROLL NAVIGATION =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    // Password lock is shown by default
    // Main content will be initialized after password is entered
});
