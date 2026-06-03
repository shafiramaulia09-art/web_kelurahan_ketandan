document.addEventListener('DOMContentLoaded', function () {

  // ===== SPLASH SCREEN =====
  const splash = document.getElementById('splash');
  if (splash) {
    setTimeout(function () {
      splash.classList.add('hide');
      setTimeout(function () { splash.remove(); }, 700);
    }, 2600);
  }

  // ===== MOBILE NAV TOGGLE =====
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  // ===== ACTIVE NAV LINK =====
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    if (link.getAttribute('href') === currentPage ||
       (currentPage === '' && link.getAttribute('href') === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ===== GREETING WELCOME =====
  const welcomeEl = document.getElementById('welcomeMsg');
  if (welcomeEl) {
    const hour = new Date().getHours();
    let greeting = 'Selamat Datang';
    if (hour < 11)      greeting = 'Selamat Pagi';
    else if (hour < 15) greeting = 'Selamat Siang';
    else if (hour < 18) greeting = 'Selamat Sore';
    else                greeting = 'Selamat Malam';
    welcomeEl.textContent = greeting + ' di Website Resmi Desa Ketandan';
  }

  // ===== SCROLL PROGRESS BAR =====
  const bar = document.createElement('div');
  bar.id = 'scroll-bar';
  document.body.prepend(bar);
  window.addEventListener('scroll', function () {
    const total = document.body.scrollHeight - window.innerHeight;
    if (total > 0) bar.style.width = (window.scrollY / total * 100) + '%';
  }, { passive: true });

  // ===== FADE UP ON SCROLL (stagger) =====
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry, i) {
      if (entry.isIntersecting) {
        setTimeout(function () {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.fade-up').forEach(function (el) {
    observer.observe(el);
  });

  // ===== PAGE TRANSITION =====
const overlay = document.createElement('div');
overlay.id = 'page-overlay';
document.body.prepend(overlay);

// Masuk — fade in dari overlay
requestAnimationFrame(function () {
  overlay.style.opacity = '1';
  overlay.style.transition = 'none';
  requestAnimationFrame(function () {
    overlay.style.transition = 'opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1)';
    overlay.style.opacity = '0';
  });
});

// Keluar — overlay tutup dulu, baru pindah halaman
document.querySelectorAll('a[href]').forEach(function (link) {
  const href = link.getAttribute('href');
  if (href && !href.startsWith('#') && !href.startsWith('http') && href.endsWith('.html')) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      overlay.style.opacity = '1';
      setTimeout(function () {
        window.location.href = href;
      }, 250);
    });
  }
});
  // ===== CONTACT FORM =====
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      btn.textContent = '✓ Pesan Terkirim!';
      btn.style.background = '#2a7a2a';
      btn.disabled = true;
      setTimeout(function () {
        form.reset();
        btn.textContent = 'Kirim Pesan';
        btn.style.background = '';
        btn.disabled = false;
      }, 3200);
    });
  }

  // ===== FOOTER YEAR =====
  document.querySelectorAll('.year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

});