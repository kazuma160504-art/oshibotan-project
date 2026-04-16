// ===== Mobile Menu =====
document.addEventListener('DOMContentLoaded', function() {
  var hamburger = document.querySelector('.hamburger');
  var nav = document.querySelector('.nav-links');
  if (hamburger && nav) {
    hamburger.addEventListener('click', function() {
      nav.classList.toggle('open');
      hamburger.classList.toggle('active');
    });
    // Close on link click
    nav.querySelectorAll('a').forEach(function(a) {
      a.addEventListener('click', function() {
        nav.classList.remove('open');
        hamburger.classList.remove('active');
      });
    });
  }

  // ===== Collapsible Cards =====
  document.querySelectorAll('.collapsible-header').forEach(function(header) {
    header.addEventListener('click', function() {
      var card = this.closest('.collapsible');
      card.classList.toggle('open');
    });
  });
  document.querySelectorAll('.close-card-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var card = this.closest('.collapsible');
      card.classList.remove('open');
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ===== Scroll Animations =====
  var fadeEls = document.querySelectorAll('.fade-up');
  if (fadeEls.length) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });
    fadeEls.forEach(function(el) { observer.observe(el); });
  }

  // ===== Active Nav Link =====
  var path = window.location.pathname.replace(/\/$/, '');
  document.querySelectorAll('.nav-links a').forEach(function(a) {
    var href = a.getAttribute('href').replace(/\/$/, '');
    if (path === href || (path === '' && href === 'index.html') ||
        (path.endsWith('index.html') && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // ===== Contact Form =====
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var btn = form.querySelector('.submit-btn');
      btn.textContent = 'メッセージが送信されました';
      btn.style.background = '#43a047';
      setTimeout(function() {
        btn.textContent = '送信';
        btn.style.background = '';
        form.reset();
      }, 3000);
    });
  }
});
