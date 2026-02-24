/* =========================================
   MEULUGAR – Main Script
   ========================================= */

// ---- Header scroll effect ----
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ---- Mobile hamburger ----
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  nav.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Close nav when clicking a link
nav.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// ---- Search tabs ----
document.querySelectorAll('.search-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ---- Imoveis filter tabs ----
const filterTabs = document.querySelectorAll('.filter-tab');
const imovelCards = document.querySelectorAll('.imovel-card');

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.dataset.filter;

    imovelCards.forEach(card => {
      if (filter === 'todos' || card.dataset.type === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInUp .4s ease both';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ---- Favorites ----
document.querySelectorAll('.imovel-fav').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    btn.classList.toggle('active');
    btn.textContent = btn.classList.contains('active') ? '❤️' : '♡';
    showToast(btn.classList.contains('active') ? '❤️ Adicionado aos favoritos!' : 'Removido dos favoritos');
  });
});

// ---- Animated counter ----
function animateCounter(el, target, suffix = '') {
  const duration = 2000;
  const start = performance.now();

  function update(time) {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);

    // Format with dots for thousands
    el.textContent = current.toLocaleString('pt-BR') + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  requestAnimationFrame(update);
}

// ---- Intersection Observer for reveal + counters ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

// Counters observer
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const suffix = el.dataset.target === '98' ? '%' : '';
      animateCounter(el, target, suffix);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-number').forEach(el => counterObserver.observe(el));

// Reveal on scroll
document.querySelectorAll(
  '.stat-card, .categoria-card, .imovel-card, .step-card, .depoimento-card'
).forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// ---- Toast notification ----
function showToast(message, duration = 3000) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

// ---- Search button ----
document.querySelector('.btn--search').addEventListener('click', () => {
  const location = document.querySelector('.search-field input').value.trim();
  if (location) {
    showToast(`🔍 Buscando imóveis em "${location}"...`);
  } else {
    showToast('📍 Digite uma localização para buscar!');
  }
});

// ---- Newsletter ----
function handleNewsletter(e) {
  e.preventDefault();
  const email = e.target.querySelector('input').value;
  showToast(`✅ E-mail "${email}" cadastrado com sucesso!`);
  e.target.reset();
}

// ---- Smooth scroll for anchor links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offsetTop = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  });
});

// ---- Graph bars animation ----
const graphObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.graph-bar').forEach((bar, i) => {
        setTimeout(() => {
          bar.style.transition = 'height .8s cubic-bezier(.4,0,.2,1)';
        }, i * 80);
      });
      graphObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const mockupGraph = document.querySelector('.mockup-graph');
if (mockupGraph) graphObserver.observe(mockupGraph);

// ---- Category card click ----
document.querySelectorAll('.categoria-card').forEach(card => {
  card.addEventListener('click', (e) => {
    e.preventDefault();
    const type = card.querySelector('h3').textContent;
    showToast(`🔍 Buscando ${type}...`);
  });
});

// ---- Active nav link on scroll ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav__link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}, { passive: true });
