document.documentElement.classList.add("js-ready");

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  /* 1. Sticky Navbar Scroll State */
  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });

  /* 2. Mobile Menu Toggle */
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 3. Scroll Fade-Up Reveal */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* 4. Property Zone Filter */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const propertyCards = document.querySelectorAll(".property-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      propertyCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.zone === filter;
        card.classList.toggle("is-hidden", !matches);
        if (matches) {
          card.classList.add("in-view");
        }
      });
    });
  });

  /* 5. Property Card Inquiry Shortcut */
  const interestSelect = document.getElementById("clientInterest");
  const nameInput = document.getElementById("clientName");
  const form = document.getElementById("consultationForm");
  const formSuccess = document.getElementById("formSuccess");
  const formError = document.getElementById("formError");

  document.querySelectorAll(".card-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      const propertyName = btn.dataset.property;
      if (interestSelect && propertyName) {
        let existingOption = Array.from(interestSelect.options).find(
          (opt) => opt.value === propertyName
        );
        if (!existingOption) {
          existingOption = new Option(propertyName, propertyName);
          interestSelect.add(existingOption);
        }
        interestSelect.value = propertyName;
      }

      if (form && formSuccess && !formSuccess.hidden) {
        formSuccess.hidden = true;
        form.hidden = false;
      }

      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => nameInput?.focus(), 450);
    });
  });

  /* 6. Demo Consultation Form Handling (No Backend) */
  const phoneInput = document.getElementById("clientPhone");
  const successMessage = document.getElementById("successMessage");
  const resetFormBtn = document.getElementById("resetFormBtn");

  if (form && formSuccess && formError) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      formError.hidden = true;

      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const interest = interestSelect.value;

      if (name.length < 2) {
        formError.textContent = "Please enter your full name.";
        formError.hidden = false;
        nameInput.focus();
        return;
      }

      const digits = phone.replace(/\D/g, "");
      if (digits.length < 7) {
        formError.textContent = "Please enter a valid phone or WhatsApp number.";
        formError.hidden = false;
        phoneInput.focus();
        return;
      }

      successMessage.textContent = `Thank you, ${name}. Our private advisory desk will reach out on ${phone} regarding ${interest}.`;
      form.hidden = true;
      formSuccess.hidden = false;
    });

    resetFormBtn?.addEventListener("click", () => {
      form.reset();
      formError.hidden = true;
      formSuccess.hidden = true;
      form.hidden = false;
      nameInput?.focus();
    });
  }
});
