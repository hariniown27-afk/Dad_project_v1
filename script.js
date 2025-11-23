document.addEventListener('DOMContentLoaded', function() {
  
  // Mobile Menu Toggle
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mainNav = document.getElementById('mainNav');
  
  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
      this.classList.toggle('active');
      mainNav.classList.toggle('active');
    });
  }

  // Close mobile menu when clicking on a link
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      if (mobileMenuToggle.classList.contains('active')) {
        mobileMenuToggle.classList.remove('active');
        mainNav.classList.remove('active');
      }
    });
  });

  // Header scroll effect
  const header = document.getElementById('header');
  let lastScroll = 0;

  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });

  // Active navigation link based on scroll
  const sections = document.querySelectorAll('section[id]');
  
  window.addEventListener('scroll', function() {
    const scrollPos = window.pageYOffset + 200;
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  // Hero Slider
  const slides = document.querySelectorAll('.hero-slide');
  const sliderDots = document.querySelector('.slider-dots');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  let currentSlide = 0;
  let slideInterval;

  // Create dots
  slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(index));
    sliderDots.appendChild(dot);
  });

  const dots = document.querySelectorAll('.dot');

  function showSlide(n) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = (n + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function goToSlide(n) {
    showSlide(n);
    resetInterval();
  }

  function startSlideShow() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function resetInterval() {
    clearInterval(slideInterval);
    startSlideShow();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => {
    prevSlide();
    resetInterval();
  });

  if (nextBtn) nextBtn.addEventListener('click', () => {
    nextSlide();
    resetInterval();
  });

  startSlideShow();

  // Counter Animation for Stats
  const statNumbers = document.querySelectorAll('.stat-number');
  let hasAnimated = false;

  function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;

    const updateCounter = () => {
      current += increment;
      if (current < target) {
        element.textContent = Math.floor(current);
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = target;
        if (element.textContent === '100') {
          element.textContent = '100%';
        } else {
          element.textContent = target + '+';
        }
      }
    };

    updateCounter();
  }

  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -100px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Animate counters when stats section is visible
        if (entry.target.classList.contains('about-stats') && !hasAnimated) {
          hasAnimated = true;
          statNumbers.forEach(stat => animateCounter(stat));
        }
      }
    });
  }, observerOptions);

  // Observe all elements with reveal class
  const revealElements = document.querySelectorAll('.section-header, .service-card, .gallery-item, .mv-item, .about-stats, .contact-wrapper');
  revealElements.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Gallery Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      this.classList.add('active');
      
      const filter = this.getAttribute('data-filter');
      
      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 10);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
      
      setTimeout(() => {
        updateVisibleItems();
      }, 350);
    });
  });

  // Lightbox functionality
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.querySelector('.lightbox-image');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxPrev = document.querySelector('.lightbox-prev');
  const lightboxNext = document.querySelector('.lightbox-next');
  const expandBtns = document.querySelectorAll('.gallery-expand');
  
  let currentLightboxIndex = 0;
  let visibleGalleryItems = [];

  function updateVisibleItems() {
    visibleGalleryItems = Array.from(galleryItems).filter(item => 
      item.style.display !== 'none' && item.offsetParent !== null
    );
  }

  function openLightbox(itemElement) {
    updateVisibleItems();
    
    const index = visibleGalleryItems.indexOf(itemElement);
    
    if (index < 0 || index >= visibleGalleryItems.length) {
      console.error('Invalid lightbox index:', index);
      return;
    }
    
    currentLightboxIndex = index;
    const item = visibleGalleryItems[index];
    
    if (!item) {
      console.error('No item found at index:', index);
      return;
    }
    
    const img = item.querySelector('img');
    const title = item.querySelector('h3').textContent;
    const subtitle = item.querySelector('p').textContent;
    
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = `${title} - ${subtitle}`;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function showNextImage() {
    updateVisibleItems();
    currentLightboxIndex = (currentLightboxIndex + 1) % visibleGalleryItems.length;
    const item = visibleGalleryItems[currentLightboxIndex];
    const img = item.querySelector('img');
    const title = item.querySelector('h3').textContent;
    const subtitle = item.querySelector('p').textContent;
    
    lightboxImage.src = img.src;
    lightboxCaption.textContent = `${title} - ${subtitle}`;
  }

  function showPrevImage() {
    updateVisibleItems();
    currentLightboxIndex = (currentLightboxIndex - 1 + visibleGalleryItems.length) % visibleGalleryItems.length;
    const item = visibleGalleryItems[currentLightboxIndex];
    const img = item.querySelector('img');
    const title = item.querySelector('h3').textContent;
    const subtitle = item.querySelector('p').textContent;
    
    lightboxImage.src = img.src;
    lightboxCaption.textContent = `${title} - ${subtitle}`;
  }

  expandBtns.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const galleryItem = btn.closest('.gallery-item');
      if (galleryItem && galleryItem.style.display !== 'none') {
        openLightbox(galleryItem);
      }
    });
  });

  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      if (item.style.display !== 'none') {
        openLightbox(item);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', showNextImage);
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrevImage);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Keyboard navigation for lightbox
  document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') showNextImage();
      if (e.key === 'ArrowLeft') showPrevImage();
    }
  });

  // Flowchart animation
  const flowSteps = document.querySelectorAll('.flow-step');
  let stepIndex = 0;

  function animateFlowchart() {
    flowSteps.forEach((step, index) => {
      setTimeout(() => {
        step.style.opacity = '0';
        step.style.transform = 'translateY(20px)';
      }, 0);
    });

    flowSteps.forEach((step, index) => {
      setTimeout(() => {
        step.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        step.style.opacity = '1';
        step.style.transform = 'translateY(0)';
      }, index * 200);
    });
  }

  const flowchartObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.target.querySelector('.flow-step')) {
        animateFlowchart();
        flowchartObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const flowchartContainer = document.querySelector('.flowchart-container');
  if (flowchartContainer) {
    flowchartObserver.observe(flowchartContainer);
  }

  // Add hover effect to flowchart steps
  flowSteps.forEach(step => {
    step.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.05)';
    });
    
    step.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });

  // Contact Form Validation and Submission
  const contactForm = document.getElementById('contact-form');
  
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  function validatePhone(phone) {
    const re = /^[\d\s\+\-\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
  }

  function showError(input, message) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.add('error');
    const errorMessage = formGroup.querySelector('.error-message');
    if (errorMessage) {
      errorMessage.textContent = message;
    }
  }

  function clearError(input) {
    const formGroup = input.closest('.form-group');
    formGroup.classList.remove('error');
  }

  function validateForm() {
    let isValid = true;
    
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    // Clear all errors
    [name, email, phone, subject, message].forEach(input => clearError(input));

    // Validate name
    if (name.value.trim() === '') {
      showError(name, 'Please enter your name');
      isValid = false;
    } else if (name.value.trim().length < 3) {
      showError(name, 'Name must be at least 3 characters');
      isValid = false;
    }

    // Validate email
    if (email.value.trim() === '') {
      showError(email, 'Please enter your email');
      isValid = false;
    } else if (!validateEmail(email.value.trim())) {
      showError(email, 'Please enter a valid email address');
      isValid = false;
    }

    // Validate phone
    if (phone.value.trim() === '') {
      showError(phone, 'Please enter your phone number');
      isValid = false;
    } else if (!validatePhone(phone.value.trim())) {
      showError(phone, 'Please enter a valid phone number');
      isValid = false;
    }

    // Validate subject
    if (subject.value === '') {
      showError(subject, 'Please select a subject');
      isValid = false;
    }

    // Validate message
    if (message.value.trim() === '') {
      showError(message, 'Please enter your message');
      isValid = false;
    } else if (message.value.trim().length < 10) {
      showError(message, 'Message must be at least 10 characters');
      isValid = false;
    }

    return isValid;
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      if (validateForm()) {
        // Create success message
        const formData = {
          name: document.getElementById('name').value,
          email: document.getElementById('email').value,
          phone: document.getElementById('phone').value,
          subject: document.getElementById('subject').value,
          message: document.getElementById('message').value
        };

        // Show success message
        const successMessage = document.createElement('div');
        successMessage.style.cssText = `
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: linear-gradient(135deg, #28a745, #20c997);
          color: white;
          padding: 40px 60px;
          border-radius: 15px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          z-index: 10000;
          text-align: center;
          animation: slideIn 0.5s ease-out;
        `;
        
        successMessage.innerHTML = `
          <i class="fas fa-check-circle" style="font-size: 3em; margin-bottom: 20px; display: block;"></i>
          <h3 style="margin-bottom: 10px; font-size: 1.8em;">Thank You!</h3>
          <p style="margin: 0; font-size: 1.1em;">We've received your message and will get back to you soon.</p>
        `;
        
        document.body.appendChild(successMessage);
        
        // Add overlay
        const overlay = document.createElement('div');
        overlay.style.cssText = `
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.7);
          z-index: 9999;
        `;
        document.body.appendChild(overlay);

        // Reset form
        contactForm.reset();

        // Remove message after 3 seconds
        setTimeout(() => {
          successMessage.style.animation = 'slideOut 0.5s ease-out';
          setTimeout(() => {
            document.body.removeChild(successMessage);
            document.body.removeChild(overlay);
          }, 500);
        }, 3000);

        console.log('Form submitted:', formData);
      }
    });

    // Real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('blur', function() {
        if (this.value.trim() !== '') {
          if (this.id === 'email' && !validateEmail(this.value.trim())) {
            showError(this, 'Please enter a valid email address');
          } else if (this.id === 'phone' && !validatePhone(this.value.trim())) {
            showError(this, 'Please enter a valid phone number');
          } else {
            clearError(this);
          }
        }
      });

      input.addEventListener('input', function() {
        if (this.closest('.form-group').classList.contains('error')) {
          clearError(this);
        }
      });
    });
  }

  // Scroll to Top Button
  const scrollToTopBtn = document.getElementById('scrollToTop');
  
  window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
      scrollToTopBtn.classList.add('visible');
    } else {
      scrollToTopBtn.classList.remove('visible');
    }
  });

  if (scrollToTopBtn) {
    scrollToTopBtn.addEventListener('click', function() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href !== '') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const headerHeight = header.offsetHeight;
          const targetPosition = target.offsetTop - headerHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Add animation styles dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translate(-50%, -60%);
      }
      to {
        opacity: 1;
        transform: translate(-50%, -50%);
      }
    }
    
    @keyframes slideOut {
      from {
        opacity: 1;
        transform: translate(-50%, -50%);
      }
      to {
        opacity: 0;
        transform: translate(-50%, -40%);
      }
    }
  `;
  document.head.appendChild(style);

  // Initialize animations on page load
  setTimeout(() => {
    updateVisibleItems();
  }, 100);
});
