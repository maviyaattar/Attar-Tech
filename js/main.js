/* ==========================================================================
   Maviya Attar Technologies - Clean Interactive Scripts & Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initial Preloader Dismissal
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('fade-out');
      }, 400);
    });

    // Fallback dismiss after 1.2s in case load event already fired
    setTimeout(() => {
      if (!preloader.classList.contains('fade-out')) {
        preloader.classList.add('fade-out');
      }
    }, 1200);
  }

  // 2. Scroll Reveal Animations (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach((el) => el.classList.add('active'));
  }

  // 3. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!mobileToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('open');
      }
    });
  }

  // 4. Template Interactive Modal
  const previewModal = document.getElementById('previewModal');
  const previewModalTitle = document.getElementById('previewModalTitle');
  const previewModalImg = document.getElementById('previewModalImg');
  const previewModalDesc = document.getElementById('previewModalDesc');
  const previewModalWa = document.getElementById('previewModalWa');
  const previewModalClose = document.getElementById('previewModalClose');

  const previewButtons = document.querySelectorAll('.btn-preview');
  if (previewButtons.length > 0 && previewModal) {
    previewButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const title = btn.getAttribute('data-title') || 'Website Template';
        const img = btn.getAttribute('data-img') || '';
        const desc = btn.getAttribute('data-desc') || '';

        if (previewModalTitle) previewModalTitle.textContent = title;
        if (previewModalImg) previewModalImg.src = img;
        if (previewModalDesc) previewModalDesc.textContent = desc;
        if (previewModalWa) {
          previewModalWa.href = `https://wa.me/919272486121?text=${encodeURIComponent('Hi Maviya Attar, I am interested in using the "' + title + '" website design.')}`;
        }

        previewModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeModal = () => {
      previewModal.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (previewModalClose) previewModalClose.addEventListener('click', closeModal);
    previewModal.addEventListener('click', (e) => {
      if (e.target === previewModal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && previewModal.classList.contains('active')) closeModal();
    });
  }

  // 5. Template Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const templateCards = document.querySelectorAll('.template-item');

  if (filterBtns.length > 0 && templateCards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-category');

        templateCards.forEach((card) => {
          if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 6. Contact Form (Direct WhatsApp Submission)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name')?.value || '';
      const phone = document.getElementById('phone')?.value || '';
      const service = document.getElementById('service')?.value || 'Website / Software';
      const message = document.getElementById('message')?.value || 'Hi, I want to inquire about your services.';

      const whatsappText = `*New Inquiry - Maviya Attar Technologies*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Service:* ${service}\n*Requirement:* ${message}`;
      const whatsappUrl = `https://wa.me/919272486121?text=${encodeURIComponent(whatsappText)}`;

      window.open(whatsappUrl, '_blank');

      const formContainer = document.getElementById('formContainer');
      if (formContainer) {
        formContainer.innerHTML = `
          <div style="text-align: center; padding: 40px 20px;">
            <div style="width: 56px; height: 56px; background: #ECFDF5; color: #10B981; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 16px;">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <h3 style="font-size: 1.4rem; font-weight: 700; color: #0F172A; margin-bottom: 8px;">Message Ready on WhatsApp!</h3>
            <p style="color: #475569; font-size: 0.95rem; margin-bottom: 20px;">Thank you, ${name}. We have opened WhatsApp to connect with you directly.</p>
            <a href="index.html" class="btn btn-primary btn-sm">Back to Home</a>
          </div>
        `;
      }
    });
  }
});
