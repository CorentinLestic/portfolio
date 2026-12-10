(() => {
  const toggle = document.querySelector('.navbar__toggle');
  const menu = document.querySelector('.navbar__menu');
  if (!toggle || !menu) return;

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    menu.classList.toggle('navbar__menu--open', open);
  };

  toggle.addEventListener('click', () => {
    setMenu(toggle.getAttribute('aria-expanded') !== 'true');
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  window.matchMedia('(min-width: 48rem)').addEventListener('change', (e) => {
    if (e.matches) setMenu(false);
  });
})();

(() => {
  const filters = document.querySelector('.projects__filters');
  const status = document.querySelector('.projects__status');
  const grid = document.querySelector('.projects__grid');
  if (!filters) return;

  const buttons = filters.querySelectorAll('.filter');
  let currentFilter = 'all';

  // requête à chaque filtrage : les cartes pourront être injectées plus tard (JSON)
  const getCards = () => Array.from(document.querySelectorAll('.project-card'));

  const applyFilter = (value) => {
    currentFilter = value;
    let visibleCount = 0;

    getCards().forEach((card) => {
      const categories = (card.dataset.category || '').split(' ');
      const isVisible = value === 'all' || categories.includes(value);
      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    // une seule carte visible : elle occupe toute la ligne de la grille
    grid?.classList.toggle('projects__grid--single', visibleCount === 1);

    buttons.forEach((button) => {
      const isActive = button.dataset.filter === value;
      button.classList.toggle('filter--active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    if (status) {
      status.textContent = visibleCount === 0
        ? 'Aucun projet affiché'
        : `${visibleCount} projet${visibleCount > 1 ? 's' : ''} affiché${visibleCount > 1 ? 's' : ''}`;
    }
  };

  // une seule délégation d'événement sur le conteneur, attachée une fois
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('.filter');
    if (!button || !filters.contains(button)) return;

    const value = button.dataset.filter;
    if (!value) return; // ignore les boutons sans data-filter

    applyFilter(value);
  });

  // rafraîchit le filtre après l'injection des cartes depuis projects.json
  document.addEventListener('projects:updated', () => applyFilter(currentFilter));

  applyFilter('all');
})();