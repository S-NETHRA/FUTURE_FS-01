function toggleMenu(forceClose) {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  if (!menu || !icon) return;

  const isOpen =
    forceClose === true ? false : !menu.classList.contains("open");

  menu.classList.toggle("open", isOpen);
  icon.classList.toggle("open", isOpen);
  icon.setAttribute("aria-expanded", String(isOpen));
}

document.addEventListener("DOMContentLoaded", () => {
  // Close mobile menu when clicking outside or pressing Escape
  document.addEventListener("click", (event) => {
    const hamburgerNav = document.getElementById("hamburger-nav");
    const menu = document.querySelector(".menu-links");
    if (
      hamburgerNav &&
      menu &&
      menu.classList.contains("open") &&
      !hamburgerNav.contains(event.target)
    ) {
      toggleMenu(true);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      toggleMenu(true);
    }
  });

  // Highlight active desktop nav link on scroll
  const navLinks = document.querySelectorAll("#desktop-nav .nav-links a");
  const sections = Array.from(navLinks)
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              const matches =
                link.getAttribute("href") === `#${entry.target.id}`;
              link.classList.toggle("active", matches);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // Progressive enhancement for Formspree contact form
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("contact-submit");

  if (form && statusEl && submitBtn) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      statusEl.textContent = "Sending message...";
      statusEl.className = "form-status";
      submitBtn.disabled = true;

      try {
        const response = await fetch(form.action, {
          method: form.method,
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });

        if (response.ok) {
          statusEl.textContent = "Thank you! Your message has been sent.";
          statusEl.className = "form-status is-success";
          form.reset();
        } else {
          const data = await response.json().catch(() => null);
          const errorMsg =
            data?.errors?.map((err) => err.message).join(", ") ||
            "Could not send message. Please try again or email directly.";
          statusEl.textContent = errorMsg;
          statusEl.className = "form-status is-error";
        }
      } catch {
        statusEl.textContent =
          "Network error. Please try again or email snethra0216@gmail.com directly.";
        statusEl.className = "form-status is-error";
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
});
