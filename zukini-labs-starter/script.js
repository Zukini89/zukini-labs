// Theme toggle and dynamic brand grid
const yearEl = document.getElementById('year');
yearEl.textContent = new Date().getFullYear();

const toast = document.getElementById('toast');
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 5000);
});

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const root = document.documentElement;
if (prefersDark) root.classList.add('dark');

document.getElementById('themeToggle').addEventListener('click', () => {
  root.classList.toggle('dark');
});

// Load brands.json and render cards
fetch('/brands.json')
  .then(r => r.json())
  .then(data => {
    const grid = document.getElementById('brandGrid');
    grid.innerHTML = data.map(b => `
      <article class="card">
        <div class="eyebrow">${b.category}</div>
        <h3>${b.title}</h3>
        <p>${b.description}</p>
        <div class="actions">
          <a class="cta" href="${b.url}" target="_blank" rel="noopener">Visit</a>
          ${b.docs ? `<a class="tag" href="${b.docs}" target="_blank" rel="noopener">Docs</a>` : ''}
        </div>
      </article>
    `).join('');
  })
  .catch(() => {
    document.getElementById('brandGrid').innerHTML = '<p class="muted">Could not load brands.json.</p>';
  });
