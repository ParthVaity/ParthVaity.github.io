(() => {
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
  const copyButtons = Array.from(document.querySelectorAll(".copy-btn[data-email]"));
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

  // Copy email buttons
  for (const btn of copyButtons) {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || "";
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = "Copied!";
      } catch {
        // Fallback for restricted clipboard contexts
        const input = document.createElement("input");
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
        btn.textContent = "Copied!";
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 1800);
    });
  }

  // Contact form (mailto fallback for static GitHub Pages hosting)
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && !contactForm.getAttribute("action")) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(contactForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();

      const subject = encodeURIComponent(`Portfolio message from ${name || "Visitor"}`);
      const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
      window.location.href = `mailto:24b1018@iitb.ac.in?subject=${subject}&body=${body}`;

      if (formStatus) {
        formStatus.textContent = "Opening your email client…";
      }
      contactForm.reset();
    });
  }
})();
