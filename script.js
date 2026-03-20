/* ============================================
   LAKE VIEW RESORT — SCRIPTS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---- NAVBAR SCROLL ----
  const navbar = document.getElementById('navbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- HAMBURGER MENU ----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.querySelector('.nav-links');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    const isOpen = navLinks.classList.contains('open');
    spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px,5px)' : '';
    spans[1].style.opacity   = isOpen ? '0' : '1';
    spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px,-5px)' : '';
  });

  // Close nav on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
    });
  });

  // ---- SMOOTH ACTIVE NAV ----
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a');

  const observerNav = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observerNav.observe(s));

  // ---- REVEAL ON SCROLL ----
  const reveals = document.querySelectorAll('.reveal');
  let delay = 0;

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(el => revealObserver.observe(el));

  // ---- HERO IMAGE LOAD ----
  const heroImg = document.getElementById('heroImg');
  if (heroImg) {
    const onLoad = () => heroImg.classList.add('loaded');
    if (heroImg.complete) onLoad();
    else heroImg.addEventListener('load', onLoad);
  }

  // ---- CONTACT FORM ----
  const form = document.getElementById('bookingForm');
  const success = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = 'Sending...';
      btn.disabled = true;

      setTimeout(() => {
        form.style.display = 'none';
        success.style.display = 'block';
        success.style.animation = 'heroFade 0.6s ease forwards';
      }, 1200);
    });
  }

  // ---- GALLERY LIGHTBOX (simple) ----
  const gItems = document.querySelectorAll('.g-item');
  
  // Create lightbox
  const lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.innerHTML = `
    <div class="lb-overlay"></div>
    <div class="lb-content">
      <button class="lb-close"><i class="fas fa-times"></i></button>
      <img src="" alt="Gallery Image" class="lb-img"/>
      <span class="lb-caption"></span>
    </div>
  `;
  document.body.appendChild(lb);

  const lbStyle = document.createElement('style');
  lbStyle.textContent = `
    #lightbox { display:none; position:fixed; inset:0; z-index:9999; align-items:center; justify-content:center; }
    #lightbox.active { display:flex; }
    .lb-overlay { position:absolute; inset:0; background:rgba(0,0,0,0.9); cursor:pointer; }
    .lb-content { position:relative; max-width:90vw; max-height:90vh; z-index:1; animation:lbIn 0.3s ease; }
    @keyframes lbIn { from{opacity:0;transform:scale(0.9)} to{opacity:1;transform:scale(1)} }
    .lb-img { max-width:100%; max-height:85vh; object-fit:contain; border-radius:8px; }
    .lb-close { position:absolute; top:-2.5rem; right:0; background:none; border:none; color:#fff; font-size:1.4rem; cursor:pointer; padding:0.5rem; }
    .lb-caption { display:block; text-align:center; color:rgba(255,255,255,0.7); font-family:'Cormorant Garamond',serif; font-style:italic; font-size:1rem; margin-top:0.8rem; }
  `;
  document.head.appendChild(lbStyle);

  gItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.querySelector('.g-overlay span');
      lb.querySelector('.lb-img').src = img.src;
      lb.querySelector('.lb-caption').textContent = caption ? caption.textContent : '';
      lb.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  lb.querySelector('.lb-overlay').addEventListener('click', closeLb);
  lb.querySelector('.lb-close').addEventListener('click', closeLb);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

  function closeLb() {
    lb.classList.remove('active');
    document.body.style.overflow = '';
  }

  // ---- COUNTER ANIMATION ----
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = el.textContent.replace(/\D/g, '');
        const suffix = el.textContent.replace(/[\d]/g, '');
        let current = 0;
        const step = Math.ceil(parseInt(target) / 60);
        const timer = setInterval(() => {
          current = Math.min(current + step, parseInt(target));
          el.textContent = current + suffix;
          if (current >= parseInt(target)) clearInterval(timer);
        }, 25);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  // ---- PARALLAX HERO ----
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroSection = document.getElementById('hero');
    if (heroSection && heroImg) {
      const progress = scrollY / heroSection.offsetHeight;
      heroImg.style.transform = `scale(1) translateY(${progress * 60}px)`;
    }
  }, { passive: true });

  // ---- SET MIN DATE FOR FORM ----
  const dateInputs = document.querySelectorAll('input[type="date"]');
  const today = new Date().toISOString().split('T')[0];
  dateInputs.forEach(d => d.setAttribute('min', today));

  // Check-out must be after check-in
  if (dateInputs.length >= 2) {
    dateInputs[0].addEventListener('change', () => {
      dateInputs[1].setAttribute('min', dateInputs[0].value);
      if (dateInputs[1].value && dateInputs[1].value < dateInputs[0].value) {
        dateInputs[1].value = '';
      }
    });
  }

  // ---- SCROLL TO TOP ON LOGO CLICK ----
  document.querySelector('.nav-logo').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

});