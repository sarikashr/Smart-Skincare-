

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. SMOOTH SCROLL for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  /* ── 2. ACTIVE NAV LINK on scroll ── */
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observerOptions = {
    root: null,
    rootMargin: '-40% 0px -55% 0px',
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const matchingLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (matchingLink) matchingLink.classList.add('active');
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));


  /* ── 3. SKIN TYPE CHIP SELECTION ── */
  const chips = document.querySelectorAll('.chip');

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });


  /* ── 4. QUIZ BUTTON — carry selected skin type ── */
  const quizBtn = document.querySelector('.quiz-btn');

  if (quizBtn) {
    quizBtn.addEventListener('click', e => {
      e.preventDefault();
      const activeChip = document.querySelector('.chip.active');
      const skinType = activeChip ? activeChip.textContent.trim() : 'Normal';
      // Redirect to quiz page with skin type as query param
      // Replace '/quiz.html' with your actual quiz page URL
      window.location.href = `/quiz.html?skin_type=${encodeURIComponent(skinType)}`;
    });
  }


  /* ── 5. PRODUCT CARD CLICK ── */
  const productCards = document.querySelectorAll('.product-card');

  productCards.forEach(card => {
    card.addEventListener('click', () => {
      const productName = card.querySelector('h3')?.textContent.trim();
      // Replace with your actual product detail page routing
      console.log('Navigating to product:', productName);
      // window.location.href = `/products/${slugify(productName)}`;
    });
  });


  /* ── 6. SCROLL FADE-IN ANIMATION ── */
  const fadeElements = document.querySelectorAll(
    '.product-card, .step, .analyzer-card, .analyzer-text, .section-header'
  );

  const fadeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    fadeObserver.observe(el);
  });


  /* ── 7. UTILITY: slugify (for routing) ── */
  function slugify(text) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }

});