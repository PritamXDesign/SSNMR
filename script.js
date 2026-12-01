const prefersReducedMotion = window.matchMedia
  ? window.matchMedia('(prefers-reduced-motion: reduce)')
  : { matches: false };
const motionForced = document.documentElement.dataset.motion === 'force';
const reduceMotion = prefersReducedMotion.matches && !motionForced;

// Mobile Navigation Toggle
const burgerMenu = document.getElementById('burgerMenu');
const navLinks = document.getElementById('navLinks');

if (burgerMenu && navLinks) {
    burgerMenu.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('show'); // Use 'show' to match your CSS
        burgerMenu.classList.toggle('active'); // Optional: for animating the burger icon
        burgerMenu.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking on a link (mobile)
    const navItems = navLinks.querySelectorAll('a');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('show');
            burgerMenu.classList.remove('active');
            burgerMenu.setAttribute('aria-expanded', 'false');
        });
    });
}

// Smooth Scrolling for anchor links (within page)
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

// Add active state to the current page in navigation
window.addEventListener('DOMContentLoaded', () => {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            item.classList.add('active');
        }
    });
});

const setHomeHeroMetrics = () => {
  const homeHero = document.querySelector('.home-hero');
  if (!homeHero) return;
  const header = document.querySelector('.header');
  const nav = document.querySelector('.nav');
  const banner = document.querySelector('.admission-banner');
  const chromeHeight = (header?.offsetHeight || 0) + (nav?.offsetHeight || 0);
  document.documentElement.style.setProperty('--page-chrome-height', `${chromeHeight}px`);
  if (banner) {
    const bannerHeight = banner.offsetHeight;
    document.documentElement.style.setProperty('--admission-banner-height', `${bannerHeight}px`);
  }
};

window.addEventListener('load', setHomeHeroMetrics);
window.addEventListener('resize', setHomeHeroMetrics);

document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.leaders-carousel .message-content');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const nextBtn = document.querySelector('.carousel-btn.next');
  let current = 0;
  let interval;

  function showMessage(idx) {
    cards.forEach((c, i) => c.classList.toggle('active', i === idx));
  }
  function nextMessage() {
    current = (current + 1) % cards.length;
    showMessage(current);
  }
  function prevMessage() {
    current = (current - 1 + cards.length) % cards.length;
    showMessage(current);
  }
  function resetInterval() {
    clearInterval(interval);
    if (cards.length > 1 && !reduceMotion) {
      interval = setInterval(nextMessage, 12000);
    }
  }
  showMessage(current);
  if (cards.length > 1 && !reduceMotion) {
    interval = setInterval(nextMessage, 12000);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      prevMessage();
      resetInterval();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      nextMessage();
      resetInterval();
    });
  }
});

// Partners marquee auto-scroll (About page)
window.addEventListener('load', () => {
  const marquee = document.querySelector('.partners-marquee');
  const track = marquee ? marquee.querySelector('.marquee-track') : null;
  if (!marquee || !track) return;

  track.style.animation = 'none';
  if (reduceMotion) {
    marquee.scrollLeft = 0;
    return;
  }

  let paused = false;
  let scrollPos = 0;
  let loopPoint = track.scrollWidth / 2;

  const updateLoopPoint = () => {
    loopPoint = track.scrollWidth / 2;
  };

  const step = () => {
    if (!paused) {
      scrollPos += 0.7;
      if (scrollPos >= loopPoint) {
        scrollPos = 0;
      }
      marquee.scrollLeft = scrollPos;
    }
    requestAnimationFrame(step);
  };

  marquee.addEventListener('mouseenter', () => { paused = true; });
  marquee.addEventListener('mouseleave', () => { paused = false; });
  marquee.addEventListener('focusin', () => { paused = true; });
  marquee.addEventListener('focusout', () => { paused = false; });
  window.addEventListener('resize', updateLoopPoint);

  updateLoopPoint();
  requestAnimationFrame(step);
});

// Program slider (Our Program section)
document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.program-tab');
  const panels = document.querySelectorAll('.program-detail-card');
  if (!tabs.length || !panels.length) return;

  const activateProgram = (programId) => {
    tabs.forEach(tab => {
      const isActive = tab.dataset.program === programId;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', isActive);
      tab.tabIndex = isActive ? 0 : -1;
    });

    panels.forEach(panel => {
      const isActive = panel.dataset.program === programId;
      panel.classList.toggle('is-active', isActive);
      panel.hidden = !isActive;
    });
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => activateProgram(tab.dataset.program));
    tab.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const currentIndex = Array.from(tabs).indexOf(tab);
      const nextIndex = event.key === 'ArrowRight'
        ? (currentIndex + 1) % tabs.length
        : (currentIndex - 1 + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      activateProgram(tabs[nextIndex].dataset.program);
    });
  });

  const initial = document.querySelector('.program-tab.is-active') || tabs[0];
  if (initial) {
    activateProgram(initial.dataset.program);
  }
});

document.querySelectorAll('.faq-toggle').forEach(btn => {
  btn.addEventListener('click', function() {
    const faqItem = this.closest('.faq-item');
    const allFaqs = document.querySelectorAll('.faq-item');
    // Toggle current, close others
    allFaqs.forEach(item => {
      const body = item.querySelector('.faq-body');
      const toggle = item.querySelector('.faq-toggle');
      if (item === faqItem) {
        const isOpen = item.classList.toggle('open');
        body.hidden = !isOpen;
        toggle.setAttribute('aria-expanded', isOpen);
      } else {
        item.classList.remove('open');
        body.hidden = true;
        toggle.setAttribute('aria-expanded', false);
      }
    });
  });
});


// Animate elements on scroll (optional enhancement)
const animateElements = document.querySelectorAll(
  '.feature-card, .course-card, .facility-card, .value-card, .program-tab, .vision-card, .info-card, .contact-card, .career-card, .direction-card, .map-card, .course-detail-card, .step-card, .photo-item, .gallery-category, .category-title, .section-title, .section-subtitle'
);

if (reduceMotion) {
  animateElements.forEach(el => {
    el.style.opacity = '1';
    el.style.transform = 'none';
    el.style.transition = 'none';
  });
} else {
  const observerOptions = {
    threshold: 0.04,
    rootMargin: '0px 0px -24px 0px'
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Basic form validation (if you use custom forms, not required for Google Forms)
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.addEventListener('submit', (e) => {
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;

            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = '';
                }
            });

            if (!isValid) {
                e.preventDefault();
                alert('Please fill in all required fields');
            }
        });
    }
}

// Initialize form validation for standalone forms
validateForm('galleryForm');

// Contact form submission (Node backend)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    const statusEl = contactForm.querySelector('.form-status');

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const formData = new FormData(contactForm);
        const payload = Object.fromEntries(formData.entries());

        if (statusEl) {
            statusEl.classList.remove('is-error');
            statusEl.textContent = 'Submitting...';
        }

        try {
            const response = await fetch(contactForm.action || '/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
                mode: 'cors'
            });

            const data = await response.json();
            if (!response.ok || !data.ok) {
                throw new Error(data.message || 'Submission failed.');
            }

            if (statusEl) {
                statusEl.textContent = data.message || 'Thanks! Your inquiry has been sent.';
            }
            contactForm.reset();
        } catch (error) {
            if (statusEl) {
                statusEl.classList.add('is-error');
                statusEl.textContent = 'Could not submit right now. Please try again later.';
            }
        }
    });
}

console.log('Sanmat School of Nursing & Medical Research website loaded successfully!');
