// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeApp();
});

// Initialize all app functionality
function initializeApp() {
  setupSmoothScroll();
  setupScrollAnimations();
  setupThemeToggle();
  setupCustomCursor();
  setupProjectFilters();
  setupContactForm();
  setupVisitorMessages();
  setupTypingAnimation();
  setupParallaxEffect();
  setupMusicToggle();
  setupMobileMenu();
}

// Smooth Scroll Navigation
function setupSmoothScroll() {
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

// Scroll Animations with Intersection Observer
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-up');
        // Add stagger effect for grid items
        if (entry.target.classList.contains('project-card') || 
            entry.target.classList.contains('skill-category') ||
            entry.target.classList.contains('insight-card')) {
          const siblings = Array.from(entry.target.parentNode.children);
          const index = siblings.indexOf(entry.target);
          entry.target.style.animationDelay = `${index * 0.1}s`;
        }
      }
    });
  }, observerOptions);

  // Observe all sections and cards
  document.querySelectorAll('section, .project-card, .skill-category, .insight-card, .value-item').forEach(element => {
    observer.observe(element);
  });
}

// Dark/Light Mode Toggle
function setupThemeToggle() {
  const themeToggle = document.querySelector('.theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'light';
  
  // Apply saved theme
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Add transition effect
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    setTimeout(() => {
      document.body.style.transition = '';
    }, 300);
  });
}

function updateThemeIcon(theme) {
  const themeToggle = document.querySelector('.theme-toggle');
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Custom Cursor Effect
function setupCustomCursor() {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  document.body.appendChild(cursor);

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth cursor following
  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.1;
    cursorY += (mouseY - cursorY) * 0.1;
    
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Cursor interactions
  const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-category');
  
  interactiveElements.forEach(element => {
    element.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
      cursor.style.background = 'radial-gradient(circle, rgba(166, 149, 191, 0.6), transparent)';
    });
    
    element.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.background = 'radial-gradient(circle, rgba(166, 149, 191, 0.3), transparent)';
    });
  });
}

// Project Filtering
function setupProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filter = button.getAttribute('data-filter');
      
      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category').split(' ');
        
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'block';
          card.style.animation = 'fadeInUp 0.5s ease-out';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// Contact Form Handling
function setupContactForm() {
  const contactForm = document.getElementById('contactForm');
  
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Basic validation
    if (!data.name || !data.email || !data.message) {
      showNotification('모든 필드를 입력해주세요.', 'error');
      return;
    }
    
    if (!isValidEmail(data.email)) {
      showNotification('올바른 이메일 주소를 입력해주세요.', 'error');
      return;
    }
    
    // Simulate form submission
    showNotification('메시지가 전송되었습니다!', 'success');
    contactForm.reset();
    
    // In a real implementation, you would send the data to a server
    console.log('Form data:', data);
  });
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 1rem 2rem;
    background: ${type === 'success' ? 'var(--secondary-color)' : type === 'error' ? '#e74c3c' : 'var(--primary-color)'};
    color: white;
    border-radius: var(--border-radius);
    box-shadow: var(--shadow-lg);
    z-index: 10000;
    animation: slideInRight 0.3s ease-out;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease-out';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Visitor Messages (LocalStorage)
function setupVisitorMessages() {
  const messageInput = document.getElementById('visitorMessage');
  const saveButton = document.getElementById('saveMessage');
  const savedMessagesContainer = document.getElementById('savedMessages');
  
  // Load saved messages
  loadSavedMessages();
  
  saveButton.addEventListener('click', () => {
    const message = messageInput.value.trim();
    if (message) {
      saveMessage(message);
      messageInput.value = '';
      loadSavedMessages();
      showNotification('메시지가 저장되었습니다!', 'success');
    }
  });
  
  messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      saveButton.click();
    }
  });
}

function saveMessage(text) {
  const messages = JSON.parse(localStorage.getItem('visitorMessages')) || [];
  messages.push({
    text: text,
    timestamp: new Date().toISOString(),
    id: Date.now()
  });
  localStorage.setItem('visitorMessages', JSON.stringify(messages));
}

function loadSavedMessages() {
  const messages = JSON.parse(localStorage.getItem('visitorMessages')) || [];
  const container = document.getElementById('savedMessages');
  
  container.innerHTML = '';
  
  if (messages.length === 0) {
    container.innerHTML = '<p style="color: var(--text-light); font-style: italic;">아직 메시지가 없습니다.</p>';
    return;
  }
  
  messages.slice(-5).reverse().forEach(message => {
    const messageElement = document.createElement('div');
    messageElement.className = 'saved-message';
    messageElement.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <span>${message.text}</span>
        <button onclick="deleteMessage(${message.id})" style="background: none; border: none; color: var(--text-light); cursor: pointer;">×</button>
      </div>
    `;
    container.appendChild(messageElement);
  });
}

function deleteMessage(id) {
  const messages = JSON.parse(localStorage.getItem('visitorMessages')) || [];
  const filteredMessages = messages.filter(msg => msg.id !== id);
  localStorage.setItem('visitorMessages', JSON.stringify(filteredMessages));
  loadSavedMessages();
}

// Typing Animation
function setupTypingAnimation() {
  const typingElement = document.querySelector('.typing-text');
  if (!typingElement) return;
  
  const text = typingElement.textContent;
  typingElement.textContent = '';
  
  let i = 0;
  const typeWriter = () => {
    if (i < text.length) {
      typingElement.textContent += text.charAt(i);
      i++;
      setTimeout(typeWriter, 100);
    } else {
      // Remove cursor after typing is complete
      setTimeout(() => {
        typingElement.style.borderRight = 'none';
      }, 1000);
    }
  };
  
  // Start typing after a short delay
  setTimeout(typeWriter, 500);
}

// Parallax Effect
function setupParallaxEffect() {
  const heroBackground = document.querySelector('.hero-background');
  
  if (!heroBackground) return;
  
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    heroBackground.style.transform = `translateY(${rate}px)`;
  });
}

// Music Toggle (Placeholder)
function setupMusicToggle() {
  const musicToggle = document.querySelector('.music-toggle');
  let isPlaying = false;
  
  musicToggle.addEventListener('click', () => {
    isPlaying = !isPlaying;
    musicToggle.textContent = isPlaying ? '🔊' : '🎵';
    
    if (isPlaying) {
      showNotification('음악이 재생되었습니다', 'success');
      // In a real implementation, you would play background music
    } else {
      showNotification('음악이 정지되었습니다', 'info');
      // In a real implementation, you would pause background music
    }
  });
}

// Mobile Menu Toggle
function setupMobileMenu() {
  const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (!mobileMenuToggle || !navMenu) return;
  
  mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileMenuToggle.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
  });
  
  // Close menu when clicking on a link
  navMenu.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      navMenu.classList.remove('active');
      mobileMenuToggle.textContent = '☰';
    }
  });
}

// Utility Functions
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
  
  .nav-menu.active {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--bg-card);
    box-shadow: var(--shadow-lg);
    padding: 1rem;
  }
  
  @media (max-width: 768px) {
    .nav-menu {
      display: none;
    }
    
    .nav-menu.active {
      display: flex;
    }
  }
`;
document.head.appendChild(style);

// Performance optimization: Lazy loading for images
function setupLazyLoading() {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  });
  
  images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
setupLazyLoading();

// Add scroll progress indicator
function setupScrollProgress() {
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    z-index: 10000;
    transition: width 0.1s ease;
  `;
  document.body.appendChild(progressBar);
  
  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.offsetHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPercent + '%';
  });
}

setupScrollProgress();



