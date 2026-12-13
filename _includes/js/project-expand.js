document.addEventListener('DOMContentLoaded', function () {
  // ============================
  // CSS line-clamp more / less toggle
  // ============================
  const cards = Array.from(document.querySelectorAll('.project-card'));

  function updateMoreButtons() {
    cards.forEach(function (card) {
      if (card.classList.contains('hidden')) return;
      const desc = card.querySelector('.project-card__description');
      const btn = card.querySelector('.project-card__more-btn');
      if (!desc || !btn) return;

      if (desc.classList.contains('expanded')) {
        btn.hidden = false;
        btn.textContent = 'less';
        btn.setAttribute('aria-expanded', 'true');
      } else {
        const isClamped = desc.scrollHeight > desc.clientHeight + 1;
        btn.hidden = !isClamped;
        btn.textContent = 'more';
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  let resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateMoreButtons, 120);
  });

  document.body.addEventListener('click', function (e) {
    const btn = e.target.closest('.project-card__more-btn');
    if (!btn) return;

    const targetId = btn.getAttribute('data-target');
    const desc = document.getElementById(targetId);
    if (!desc) return;

    const expanded = desc.classList.toggle('expanded');
    btn.textContent = expanded ? 'less' : 'more';
    btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    if (!expanded) {
      updateMoreButtons();
    }
  });

  // ============================
  // Category filter logic
  // ============================
  let activeTagFilter = null;

  const filterBtns = Array.from(document.querySelectorAll('.project-filter__btn'));
  const cardData = cards.map(function (card) {
    return {
      el: card,
      tags: (card.getAttribute('data-tags') || '').split(',').filter(Boolean)
    };
  });

  function applyFilters() {
    cardData.forEach(function (c) {
      const tagMatch = !activeTagFilter || c.tags.indexOf(activeTagFilter) !== -1;
      c.el.classList.toggle('hidden', !tagMatch);
    });

    updateMoreButtons();
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const filterTag = btn.getAttribute('data-filter-tag');
      if (!filterTag) return;

      filterBtns.forEach(function (b) {
        if (b !== btn) b.classList.remove('active');
      });

      if (activeTagFilter === filterTag) {
        activeTagFilter = null;
        btn.classList.remove('active');
      } else {
        activeTagFilter = filterTag;
        btn.classList.add('active');
      }

      applyFilters();
    });
  });

  updateMoreButtons();
});
