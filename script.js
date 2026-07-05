// ============================================================
// EDIT YOUR CONTENT HERE — skills, portfolio projects, etc.
// ============================================================

// ---- SKILLS (shown as color swatches) ----
// Add, remove, or rename items freely. "color" is any hex code.
const skills = [
  { name: 'Canva', color: '#a8592f' },
  { name: 'Branding & Logo Design', color: '#8a4423' },
  { name: 'Social Media Design', color: '#b8863c' },
  { name: 'Poster & Flyer Design', color: '#c98b7d' },
  { name: 'Menu Design', color: '#6b5637' },
  { name: 'Business Cards & Stationery', color: '#a8592f' },
  { name: 'Packaging Design', color: '#b8863c' },
  { name: 'Banner Design', color: '#8a4423' },
  { name: 'Typography', color: '#4a3c2c' },
  { name: 'Color Theory', color: '#c98b7d' },
  { name: 'UI Design (Basic)', color: '#6b5637' },
  { name: 'Creative Problem Solving', color: '#a8592f' },
];

// ---- PORTFOLIO PROJECTS ----
// To use a real image instead of a color block, replace the "thumb" line
// for that project with:  thumb: '<img src="images/your-file.jpg" alt="Project name">'
const projects = [
  {
    tag: 'Brand Identity',
    title: 'Startup Logo & Brand Kit',
    desc: 'A cohesive mark, color system, and typography guide built for a growing startup.',
    image: 'images/brand kite.png',
  },
  {
    tag: 'Social Media',
    title: 'Restaurant Promo Campaign',
    desc: 'A set of scroll-stopping posts and story templates for a local restaurant launch.',
    image: 'images/promo.png',
  },
  {
    tag: 'Menu Design',
    title: 'Café Menu Redesign',
    desc: 'A warm, legible menu layout balancing photography, pricing, and typography.',
    image: 'images/cafe-menu-redesign.jpg.png',
  },
  {
    tag: 'Packaging',
    title: 'Product Packaging Concept',
    desc: 'Packaging design exploring texture and color to elevate shelf presence.',
    image: 'images/product image.png',
  },
];

// ============================================================
// BELOW THIS LINE: site behavior — usually no need to touch
// ============================================================

// Mobile nav toggle
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => navLinks.classList.remove('open'))
);

// Render skill swatches
const swatchGrid = document.getElementById('swatchGrid');
skills.forEach((s, i) => {
  const el = document.createElement('div');
  el.className = 'swatch reveal';
  el.style.background = s.color;
  el.style.transitionDelay = (i * 40) + 'ms';
  el.innerHTML = `<div><small>#${String(i + 1).padStart(2, '0')}</small>${s.name}</div>`;
  swatchGrid.appendChild(el);
});

// Render portfolio cards
const workGrid = document.getElementById('workGrid');
projects.forEach(p => {
  const card = document.createElement('div');
  card.className = 'work-card reveal';
  const thumb = p.image
    ? `<div class="work-thumb" style="padding:0;"><img src="${p.image}" alt="${p.title}" style="width:100%;height:100%;object-fit:cover;"></div>`
    : `<div class="work-thumb" style="background:${p.color};">${p.title}</div>`;
  card.innerHTML = `
    ${thumb}
    <div class="work-body">
      <div class="tag">${p.tag}</div>
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
    </div>`;
  workGrid.appendChild(card);
});

const imageModal = document.getElementById('imageModal');
const imageModalImg = document.getElementById('imageModalImg');

const closeImageModal = () => {
  imageModal.classList.remove('open');
  imageModal.setAttribute('aria-hidden', 'true');
  imageModalImg.src = '';
  imageModalImg.alt = '';
};

document.querySelectorAll('.work-thumb img').forEach(img => {
  img.addEventListener('click', (event) => {
    event.stopPropagation();
    imageModalImg.src = img.src;
    imageModalImg.alt = img.alt || 'Project preview';
    imageModal.classList.add('open');
    imageModal.setAttribute('aria-hidden', 'false');
  });
});

document.querySelectorAll('[data-close="true"]').forEach(el => {
  el.addEventListener('click', closeImageModal);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeImageModal();
});

// Flip business card
const bizCard = document.getElementById('bizCard');
const cardHint = document.querySelector('.card-hint');
const toggleFlip = () => bizCard.classList.toggle('flipped');

bizCard.addEventListener('click', toggleFlip);
cardHint?.addEventListener('click', (event) => {
  event.preventDefault();
  toggleFlip();
});
bizCard.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleFlip();
  }
});

// Copy-to-clipboard buttons
document.querySelectorAll('.copy-btn').forEach(btn => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      const original = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = original), 1600);
    } catch (e) {}
  });
});

const sendMessageBtn = document.getElementById('sendMessageBtn');
if (sendMessageBtn) {
  sendMessageBtn.addEventListener('click', (event) => {
    event.preventDefault();
    window.location.href = sendMessageBtn.getAttribute('href');
  });
}

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
