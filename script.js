(() => {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
  const projectCards = Array.from(document.querySelectorAll(".project-card[data-category]"));
  const copyBtn = document.getElementById("copy-email");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Highlight active navigation tab matching the visible section
  function setActiveNav(id) {
    for (const link of navLinks) {
      const isActive = link.dataset.section === id;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    }
  }

  let clickLockUntil = 0;

  for (const link of navLinks) {
    link.addEventListener("click", () => {
      const targetId = link.dataset.section;
      if (targetId) {
        setActiveNav(targetId);
        clickLockUntil = Date.now() + 700;
      }
    });
  }

  function updateActiveOnScroll() {
    if (Date.now() < clickLockUntil || sections.length === 0) return;

    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom) {
      setActiveNav(sections[sections.length - 1].id);
      return;
    }

    const marker = window.scrollY + Math.max(120, window.innerHeight * 0.3);
    let current = sections[0].id;
    for (const section of sections) {
      if (section.offsetTop <= marker) {
        current = section.id;
      }
    }
    setActiveNav(current);
  }

  window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
  window.addEventListener("resize", updateActiveOnScroll, { passive: true });
  updateActiveOnScroll();

  // Project category filtering
  for (const btn of filterButtons) {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      for (const b of filterButtons) {
        b.classList.toggle("is-active", b === btn);
      }
      for (const card of projectCards) {
        const categories = (card.dataset.category || "").split(/\s+/);
        const show = filter === "all" || categories.includes(filter);
        card.hidden = !show;
      }
    });
  }

  // Copy email button
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "";
      const original = copyBtn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied!";
      } catch {
        // Fallback for restricted clipboard contexts
        const input = document.createElement("input");
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
        copyBtn.textContent = "Copied!";
      }
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 1800);
    });
  }

  // Live theme preview switcher
  const themeToggle = document.getElementById("theme-toggle");
  const themeMenu = document.getElementById("theme-menu");
  const currentThemeLabel = document.getElementById("current-theme-label");
  const themeOptions = Array.from(document.querySelectorAll(".theme-option[data-set-theme]"));
  const STORAGE_KEY = "portfolio-preview-theme";

  function applyTheme(themeId) {
    const option = themeOptions.find((opt) => opt.dataset.setTheme === themeId);
    if (!option) return;

    document.documentElement.setAttribute("data-theme", themeId);
    if (currentThemeLabel) {
      currentThemeLabel.textContent = option.dataset.label || themeId;
    }
    for (const opt of themeOptions) {
      opt.classList.toggle("is-active", opt === option);
    }
    try {
      localStorage.setItem(STORAGE_KEY, themeId);
    } catch {
      // Ignore storage errors (private browsing, file:// restrictions)
    }
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) applyTheme(saved);
  } catch {
    // Ignore storage errors
  }

  if (themeToggle && themeMenu) {
    themeToggle.addEventListener("click", () => {
      const willOpen = themeMenu.hidden;
      themeMenu.hidden = !willOpen;
      themeToggle.setAttribute("aria-expanded", String(willOpen));
    });

    for (const opt of themeOptions) {
      opt.addEventListener("click", () => {
        applyTheme(opt.dataset.setTheme);
        themeMenu.hidden = true;
        themeToggle.setAttribute("aria-expanded", "false");
      });
    }

    document.addEventListener("click", (event) => {
      if (!themeMenu.hidden && !event.target.closest(".theme-switcher")) {
        themeMenu.hidden = true;
        themeToggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !themeMenu.hidden) {
        themeMenu.hidden = true;
        themeToggle.setAttribute("aria-expanded", "false");
        themeToggle.focus();
      }
    });
  }
})();
