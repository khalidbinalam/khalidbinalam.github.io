import './styles.css';

const THEMES = [
  { id: 'toxin', label: 'Acid Toxin', c1: '#39ff14', c2: '#ff4d00' },
  { id: 'acid', label: 'Acid Yellow', c1: '#d4ff00', c2: '#ff4d00' },
  { id: 'blood', label: 'Riot Red', c1: '#ff2a2a', c2: '#ffb300' },
  { id: 'cyan', label: 'Ice Cyan', c1: '#00e5ff', c2: '#ff2a6d' },
  { id: 'pink', label: 'Warehouse Pink', c1: '#ff2e88', c2: '#ffe600' },
  { id: 'steel', label: 'Concrete Steel', c1: '#f2f0e9', c2: '#ff4d00' }
];

const THEME_STORAGE_KEY = 'kba-theme';

const applyTheme = (id) => {
  if (id === 'acid') {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = id;
  }
};

const initThemePicker = () => {
  if (document.querySelector('.theme-picker')) return;

  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved) applyTheme(saved);

  const wrap = document.createElement('div');
  wrap.className = 'theme-picker';

  const current = THEMES.find((t) => t.id === saved) || THEMES[1];

  wrap.innerHTML = `
    <button class="theme-toggle" type="button" aria-expanded="false">
      <span class="swatch-dot"></span> Theme
    </button>
    <div class="theme-panel">
      <h4>Choose color theme</h4>
      ${THEMES.map((t) => `
        <button class="theme-option" type="button" data-theme-id="${t.id}" aria-pressed="${t.id === current.id ? 'true' : 'false'}">
          <span class="swatch"><i style="background:${t.c1}"></i><i style="background:${t.c2}"></i></span>
          ${t.label}
        </button>
      `).join('')}
    </div>
  `;

  document.body.appendChild(wrap);

  const toggle = wrap.querySelector('.theme-toggle');
  const panel = wrap.querySelector('.theme-panel');
  const options = wrap.querySelectorAll('.theme-option');

  toggle.addEventListener('click', () => {
    const isOpen = panel.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (event) => {
    if (!wrap.contains(event.target)) {
      panel.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      panel.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  options.forEach((option) => {
    option.addEventListener('click', () => {
      const id = option.dataset.themeId;
      applyTheme(id);
      localStorage.setItem(THEME_STORAGE_KEY, id);
      options.forEach((o) => o.setAttribute('aria-pressed', String(o === option)));
      panel.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initThemePicker);
} else {
  initThemePicker();
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const body = document.body;

const closeMenu = () => {
  if (!menuToggle || !navLinks || !body) return;

  menuToggle.classList.remove('active');
  navLinks.classList.remove('active');
  body.classList.remove('nav-open');
  menuToggle.setAttribute('aria-expanded', 'false');
};

const toggleMenu = () => {
  if (!menuToggle || !navLinks || !body) return;

  const isActive = menuToggle.classList.toggle('active');
  navLinks.classList.toggle('active', isActive);
  body.classList.toggle('nav-open', isActive);
  menuToggle.setAttribute('aria-expanded', String(isActive));
};

const shuffleLinks = (container) => {
  const links = Array.from(container.querySelectorAll('[data-music-link]'));

  for (let index = links.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [links[index], links[randomIndex]] = [links[randomIndex], links[index]];
  }

  links.forEach((link) => container.appendChild(link));
};

const initMusicShuffle = () => {
  const lists = Array.from(document.querySelectorAll('.music-links-list[data-category]'));
  if (lists.length === 0) return;

  lists.forEach((list) => shuffleLinks(list));

  document.querySelectorAll('[data-shuffle-category]').forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.dataset.shuffleCategory;
      const matchingLists = lists.filter((list) => list.dataset.category === category || category === 'all');
      matchingLists.forEach((list) => shuffleLinks(list));

      const status = document.getElementById('shuffle-status');
      if (status) {
        status.textContent = 'Discovery shuffled';
        window.setTimeout(() => {
          status.textContent = 'Featured links · shuffled on load';
        }, 1800);
      }
    });
  });
};

initMusicShuffle();

if (menuToggle && navLinks && body) {
  menuToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    toggleMenu();
  });

  document.addEventListener('click', (event) => {
    if (!navLinks.classList.contains('active')) return;

    const clickedInsideNav = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideNav && !clickedToggle) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  document.querySelectorAll('.nav-links a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
      closeMenu();
    }
  });
}
