// ────────────────────────────────────────
//  SugarBug Cakery — main.js
// ────────────────────────────────────────

// NAV: scroll effect + hero class
const nav = document.getElementById('nav');

function updateNav() {
  const scrolled = window.scrollY > 60;
  nav.classList.toggle('scrolled', scrolled);
  nav.classList.toggle('hero-nav', !scrolled);
}
updateNav();
window.addEventListener('scroll', updateNav);

// MOBILE MENU
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');

burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMenu() {
  mobileMenu.classList.remove('open');
}

// GALLERY FILTER
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery__item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    galleryItems.forEach(item => {
      const cats = item.dataset.cat || '';
      if (filter === 'all' || cats.includes(filter)) {
        item.classList.remove('hidden');
        item.style.animation = 'fadeIn 0.4s ease forwards';
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// LIGHTBOX
const lightbox = document.getElementById('lightbox');
const lbClose = document.getElementById('lbClose');
const lbPrev  = document.getElementById('lbPrev');
const lbNext  = document.getElementById('lbNext');
const lbImg   = document.getElementById('lbImg');
const lbTitle = document.getElementById('lbTitle');
const lbDesc  = document.getElementById('lbDesc');

let visibleItems = [];
let currentIndex = 0;

function openLightbox(index) {
  visibleItems = [...galleryItems].filter(i => !i.classList.contains('hidden'));
  currentIndex = index;
  showSlide(currentIndex);
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function showSlide(index) {
  const item = visibleItems[index];
  if (!item) return;
  const imgUrl = item.querySelector('.gallery__img').style.backgroundImage;
  lbImg.style.backgroundImage = imgUrl;
  lbTitle.textContent = item.dataset.title || '';
  lbDesc.textContent  = item.dataset.desc || '';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

galleryItems.forEach((item, i) => {
  item.addEventListener('click', () => {
    const allVisible = [...galleryItems].filter(gi => !gi.classList.contains('hidden'));
    const idx = allVisible.indexOf(item);
    openLightbox(idx);
  });
});

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

lbPrev.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  showSlide(currentIndex);
});
lbNext.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % visibleItems.length;
  showSlide(currentIndex);
});

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lbPrev.click();
  if (e.key === 'ArrowRight') lbNext.click();
});

// SCROLL REVEAL
const revealEls = document.querySelectorAll(
  '.about__grid, .about__text, .specialty-card, .process__step, .contact__info, .contact__form-wrap, .section-title, .section-label, .gallery .container'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));

// Also stagger specialty cards
const cards = document.querySelectorAll('.specialty-card');
const cardObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const siblings = [...cards];
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => entry.target.classList.add('visible'), idx * 100);
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
cards.forEach(c => cardObserver.observe(c));

// FORM SUBMISSION
const orderForm = document.getElementById('orderForm');
const formSuccess = document.getElementById('formSuccess');

if (orderForm) {
  orderForm.addEventListener('submit', e => {
    e.preventDefault();
    orderForm.style.opacity = '0';
    orderForm.style.transition = 'opacity 0.4s';
    setTimeout(() => {
      orderForm.style.display = 'none';
      formSuccess.classList.add('show');
    }, 400);
  });
}

// Smooth nav link scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
