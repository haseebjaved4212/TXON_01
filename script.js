// ==========================================================================
// Mobile Navigation Toggle
// ==========================================================================
const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');

if (navToggle && primaryNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile drawer when a navigation link is selected
  primaryNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ==========================================================================
// Subtle Scroll Reveal (respects prefers-reduced-motion)
// ==========================================================================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealSections = document.querySelectorAll('.reveal');

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealSections.forEach((section) => {
    section.classList.add('reveal-ready');
    observer.observe(section);
  });
}

// ==========================================================================
// Contact Form Submission via Fetch API
// ==========================================================================
const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const responseElement = document.getElementById('response');

if (contactForm && submitBtn && responseElement) {
  contactForm.addEventListener('submit', async (event) => {
    // Prevent default browser reload
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Guard against whitespace-only submissions
    if (!name || !email || !message) {
      responseElement.textContent = 'Please fill in all fields.';
      responseElement.className = 'response-message error';
      return;
    }

    // Enter loading state
    const defaultBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    submitBtn.setAttribute('aria-busy', 'true');
    responseElement.textContent = 'Sending message...';
    responseElement.className = 'response-message loading';

    try {
      const res = await fetch('/send-message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      });

      const result = await res.json();
      responseElement.textContent = result.message;

      if (res.ok && result.success) {
        responseElement.className = 'response-message success';
        contactForm.reset();
      } else {
        responseElement.className = 'response-message error';
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      responseElement.textContent = 'Unable to send message. Please try again later.';
      responseElement.className = 'response-message error';
    } finally {
      // Restore submit button state
      submitBtn.disabled = false;
      submitBtn.textContent = defaultBtnText;
      submitBtn.removeAttribute('aria-busy');
    }
  });
}
