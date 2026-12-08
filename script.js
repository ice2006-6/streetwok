document.addEventListener('DOMContentLoaded', () => {
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id], footer[id]');
  const selectDishButtons = document.querySelectorAll('.select-dish-btn');
  const orderSummaryBox = document.getElementById('orderSummaryBox');
  const selectedItemsList = document.getElementById('selectedItemsList');
  const selectedCountEl = document.getElementById('selectedCount');
  const clearOrdersBtn = document.getElementById('clearOrdersBtn');
  const openOrderBoxBtn = document.getElementById('openOrderBoxBtn');
  const currentYearEl = document.getElementById('currentYear');

  if (currentYearEl) {
    currentYearEl.textContent = new Date().getFullYear();
  }

  // Toggle mobile navigation drawer
  if (hamburgerBtn && navMenu) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Highlight active navigation link while scrolling
  const updateActiveLink = () => {
    const scrollPosition = window.scrollY + 130;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPosition >= top && scrollPosition < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // Manage selected dishes / promotions for quick inquiry
  const selectedDishes = [];

  const renderSelectedDishes = () => {
    if (!selectedItemsList || !selectedCountEl || !orderSummaryBox) return;

    selectedCountEl.textContent = String(selectedDishes.length);
    selectedItemsList.innerHTML = '';

    if (selectedDishes.length === 0) {
      orderSummaryBox.hidden = true;
      return;
    }

    selectedDishes.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      selectedItemsList.appendChild(li);
    });

    orderSummaryBox.hidden = false;
  };

  selectDishButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const dishName = btn.getAttribute('data-dish');
      if (!dishName) return;

      selectedDishes.push(dishName);
      renderSelectedDishes();

      const originalText = btn.textContent;
      btn.textContent = 'เพิ่มในรายการแล้ว ✓';
      btn.disabled = true;

      setTimeout(() => {
        btn.textContent = originalText;
        btn.disabled = false;
      }, 1200);

      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  if (clearOrdersBtn) {
    clearOrdersBtn.addEventListener('click', () => {
      selectedDishes.length = 0;
      renderSelectedDishes();
    });
  }

  if (openOrderBoxBtn && orderSummaryBox) {
    openOrderBoxBtn.addEventListener('click', () => {
      orderSummaryBox.hidden = false;
      orderSummaryBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
});