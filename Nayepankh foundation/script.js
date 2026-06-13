document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.header-main');
  const hamburger = document.querySelector('.hamburger');
  const mobileOverlay = document.querySelector('.mobile-overlay');
  const mobileMenuClose = document.querySelector('.mobile-menu-close');
  const backdrop = document.querySelector('.backdrop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  if (hamburger && mobileOverlay && backdrop) {
    hamburger.addEventListener('click', () => {
      mobileOverlay.classList.add('active');
      backdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    });

    const closeMenu = () => {
      mobileOverlay.classList.remove('active');
      backdrop.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (mobileMenuClose) {
      mobileMenuClose.addEventListener('click', closeMenu);
    }
    backdrop.addEventListener('click', closeMenu);

    const mobileLinks = mobileOverlay.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  const revealElements = document.querySelectorAll('.reveal-fade-up');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  }

  const counters = document.querySelectorAll('.counter-number');
  if (counters.length > 0) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = parseInt(counter.getAttribute('data-target'), 10);
          const suffix = counter.getAttribute('data-suffix') || '';
          let count = 0;
          const speed = 2000;
          const increment = Math.ceil(target / (speed / 16));
          
          const updateCount = () => {
            count += increment;
            if (count >= target) {
              counter.textContent = target.toLocaleString('en-IN') + suffix;
            } else {
              counter.textContent = count.toLocaleString('en-IN') + suffix;
              requestAnimationFrame(updateCount);
            }
          };
          updateCount();
          observer.unobserve(counter);
        }
      });
    }, {
      threshold: 0.5
    });

    counters.forEach(counter => {
      counterObserver.observe(counter);
    });
  }

  const galleryItems = document.querySelectorAll('.gallery-grid-item');
  if (galleryItems.length > 0) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    
    const lightboxContent = document.createElement('div');
    lightboxContent.className = 'lightbox-content';
    
    const closeBtn = document.createElement('button');
    closeBtn.className = 'lightbox-close';
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    
    const prevBtn = document.createElement('button');
    prevBtn.className = 'lightbox-prev';
    prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
    
    const nextBtn = document.createElement('button');
    nextBtn.className = 'lightbox-next';
    nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
    
    const lightboxImg = document.createElement('img');
    lightboxImg.alt = 'Gallery lightbox image';
    
    lightboxContent.appendChild(closeBtn);
    lightboxContent.appendChild(prevBtn);
    lightboxContent.appendChild(lightboxImg);
    lightboxContent.appendChild(nextBtn);
    lightbox.appendChild(lightboxContent);
    document.body.appendChild(lightbox);

    let currentIndex = 0;
    const images = Array.from(galleryItems).map(item => item.querySelector('img').src);

    const showImage = (index) => {
      currentIndex = index;
      lightboxImg.src = images[currentIndex];
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    };

    galleryItems.forEach((item, index) => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        showImage(index);
      });
    });

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    prevBtn.addEventListener('click', () => {
      let index = currentIndex - 1;
      if (index < 0) {
        index = images.length - 1;
      }
      showImage(index);
    });

    nextBtn.addEventListener('click', () => {
      let index = currentIndex + 1;
      if (index >= images.length) {
        index = 0;
      }
      showImage(index);
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') prevBtn.click();
      if (e.key === 'ArrowRight') nextBtn.click();
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const subject = document.getElementById('subject');
      const message = document.getElementById('message');
      
      let isValid = true;
      
      if (!name.value.trim()) {
        showError(name, 'Name is required');
        isValid = false;
      } else {
        clearError(name);
      }
      
      if (!email.value.trim()) {
        showError(email, 'Email is required');
        isValid = false;
      } else if (!validateEmail(email.value)) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
      } else {
        clearError(email);
      }
      
      if (!subject.value.trim()) {
        showError(subject, 'Subject is required');
        isValid = false;
      } else {
        clearError(subject);
      }
      
      if (!message.value.trim()) {
        showError(message, 'Message is required');
        isValid = false;
      } else {
        clearError(message);
      }
      
      if (isValid) {
        const toast = document.createElement('div');
        toast.className = 'toast-success';
        toast.innerHTML = '<i class="fas fa-check-circle"></i> Message sent successfully! We will get back to you soon.';
        document.body.appendChild(toast);
        
        contactForm.reset();
        
        setTimeout(() => {
          toast.classList.add('show');
        }, 100);
        
        setTimeout(() => {
          toast.classList.remove('show');
          setTimeout(() => {
            toast.remove();
          }, 300);
        }, 4000);
      }
    });

    const showError = (input, message) => {
      const formControl = input.parentElement;
      let errorMsg = formControl.querySelector('.error-msg');
      if (!errorMsg) {
        errorMsg = document.createElement('small');
        errorMsg.className = 'error-msg';
        formControl.appendChild(errorMsg);
      }
      errorMsg.textContent = message;
      input.classList.add('error');
    };

    const clearError = (input) => {
      const formControl = input.parentElement;
      const errorMsg = formControl.querySelector('.error-msg');
      if (errorMsg) {
        errorMsg.remove();
      }
      input.classList.remove('error');
    };

    const validateEmail = (email) => {
      const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      return re.test(String(email).toLowerCase());
    };
  }
});
