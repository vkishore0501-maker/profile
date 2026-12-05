/**
 * Kishore V. — Personal Engineering Portfolio Scripts
 * Vanilla JS (No frameworks or external dependencies)
 */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ========================================================================
     1. Header Scroll State & Back-to-Top Button
     ======================================================================== */
  const siteHeader = document.getElementById("site-header");
  const backToTopBtn = document.getElementById("back-to-top");

  function handleScrollUI() {
    const y = window.scrollY || window.pageYOffset;

    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", y > 24);
    }

    if (backToTopBtn) {
      if (y > 420) {
        backToTopBtn.hidden = false;
      } else {
        backToTopBtn.hidden = true;
      }
    }
  }

  window.addEventListener("scroll", handleScrollUI, { passive: true });
  handleScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }

  /* ========================================================================
     2. Mobile Navigation Toggle & Smooth Scrolling
     ======================================================================== */
  const navToggle = document.getElementById("nav-toggle");
  const navLinksContainer = document.getElementById("nav-links");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenuOpen(isOpen) {
    if (!navToggle || !navLinksContainer) return;
    navToggle.classList.toggle("open", isOpen);
    navLinksContainer.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (navToggle && navLinksContainer) {
    navToggle.addEventListener("click", () => {
      const currentlyOpen = navToggle.classList.contains("open");
      setMenuOpen(!currentlyOpen);
    });

    document.addEventListener("click", (event) => {
      if (!navLinksContainer.classList.contains("open")) return;
      const target = event.target;
      if (
        target instanceof Node &&
        !navLinksContainer.contains(target) &&
        !navToggle.contains(target)
      ) {
        setMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinksContainer.classList.contains("open")) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  // Smooth scrolling for all internal hash links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const targetEl = document.querySelector(href);
      if (!targetEl) return;

      event.preventDefault();
      setMenuOpen(false);

      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });

      if (history.pushState) {
        history.pushState(null, "", href);
      }
    });
  });

  /* ========================================================================
     3. Active Navigation Highlighting on Scroll
     ======================================================================== */
  const trackedSections = Array.from(document.querySelectorAll("main section[id]"));

  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("data-section") === sectionId;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && trackedSections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    trackedSections.forEach((sec) => navObserver.observe(sec));
  }

  /* ========================================================================
     4. Hero Typing Animation
     ======================================================================== */
  const typedRoleEl = document.getElementById("typed-role");
  const roles = [
    "Embedded Systems Enthusiast",
    "IoT Developer",
    "Electronics & Instrumentation Enthusiast",
    "Hardware Project Developer",
  ];

  if (typedRoleEl && !prefersReducedMotion) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    const TYPE_SPEED = 55;
    const DELETE_SPEED = 32;
    const HOLD_DELAY = 1800;
    const NEXT_DELAY = 350;

    function tickTyping() {
      const currentText = roles[roleIndex];

      if (isDeleting) {
        charIndex -= 1;
        typedRoleEl.textContent = currentText.slice(0, charIndex);

        if (charIndex <= 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(tickTyping, NEXT_DELAY);
          return;
        }
        window.setTimeout(tickTyping, DELETE_SPEED);
      } else {
        charIndex += 1;
        typedRoleEl.textContent = currentText.slice(0, charIndex);

        if (charIndex >= currentText.length) {
          isDeleting = true;
          window.setTimeout(tickTyping, HOLD_DELAY);
          return;
        }
        window.setTimeout(tickTyping, TYPE_SPEED);
      }
    }

    window.setTimeout(tickTyping, HOLD_DELAY);
  }

  /* ========================================================================
     5. Scroll Reveal Animations
     ======================================================================== */
  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ========================================================================
     6. Project Card Hover Interactions (Pointer Radial Glow)
     ======================================================================== */
  const projectCards = Array.from(document.querySelectorAll(".project-card"));

  if (!prefersReducedMotion) {
    projectCards.forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      });
    });
  }

  /* ========================================================================
     7. Resume Download Functionality
     ======================================================================== */
  const resumeTriggers = Array.from(document.querySelectorAll(".resume-download-trigger"));

  resumeTriggers.forEach((link) => {
    link.addEventListener("click", () => {
      // Ensure download attribute is preserved and close mobile drawer if open
      setMenuOpen(false);
    });
  });

  /* ========================================================================
     8. Patent Details Modal
     ======================================================================== */
  const openPatentModalBtn = document.getElementById("open-patent-modal");
  const closePatentModalBtn = document.getElementById("close-patent-modal");
  const patentModal = document.getElementById("patent-modal");

  function closePatentModal() {
    if (!patentModal || patentModal.hidden) return;
    patentModal.hidden = true;
    document.body.style.overflow = "";
    if (openPatentModalBtn) {
      openPatentModalBtn.focus();
    }
  }

  if (openPatentModalBtn && patentModal) {
    openPatentModalBtn.addEventListener("click", () => {
      patentModal.hidden = false;
      document.body.style.overflow = "hidden";
      if (closePatentModalBtn) {
        closePatentModalBtn.focus();
      }
    });
  }

  if (closePatentModalBtn) {
    closePatentModalBtn.addEventListener("click", closePatentModal);
  }

  if (patentModal) {
    patentModal.addEventListener("click", (event) => {
      if (event.target === patentModal) {
        closePatentModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !patentModal.hidden) {
        closePatentModal();
      }
    });
  }

  /* ========================================================================
     9. Contact Form Validation (Honest Local Validation Without Fake Send)
     ======================================================================== */
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");

  const errorName = document.getElementById("error-name");
  const errorEmail = document.getElementById("error-email");
  const errorMessage = document.getElementById("error-message");
  const formStatus = document.getElementById("form-status");

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    const group = inputEl.closest(".form-group");
    if (message) {
      errorEl.textContent = message;
      inputEl.setAttribute("aria-invalid", "true");
      if (group) group.classList.add("has-error");
    } else {
      errorEl.textContent = "";
      inputEl.removeAttribute("aria-invalid");
      if (group) group.classList.remove("has-error");
    }
  }

  function validateName() {
    if (!nameInput) return false;
    const value = nameInput.value.trim();
    if (!value) {
      setFieldError(nameInput, errorName, "Please enter your name.");
      return false;
    }
    if (value.length < 2) {
      setFieldError(nameInput, errorName, "Name must be at least 2 characters.");
      return false;
    }
    setFieldError(nameInput, errorName, "");
    return true;
  }

  function validateEmail() {
    if (!emailInput) return false;
    const value = emailInput.value.trim();
    if (!value) {
      setFieldError(emailInput, errorEmail, "Please enter your email address.");
      return false;
    }
    if (!EMAIL_PATTERN.test(value)) {
      setFieldError(emailInput, errorEmail, "Please enter a valid email address.");
      return false;
    }
    setFieldError(emailInput, errorEmail, "");
    return true;
  }

  function validateMessage() {
    if (!messageInput) return false;
    const value = messageInput.value.trim();
    if (!value) {
      setFieldError(messageInput, errorMessage, "Please enter a message.");
      return false;
    }
    if (value.length < 10) {
      setFieldError(messageInput, errorMessage, "Message should be at least 10 characters.");
      return false;
    }
    setFieldError(messageInput, errorMessage, "");
    return true;
  }

  if (nameInput) nameInput.addEventListener("input", validateName);
  if (emailInput) emailInput.addEventListener("input", validateEmail);
  if (messageInput) messageInput.addEventListener("input", validateMessage);

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isMessageValid = validateMessage();

      formStatus.hidden = false;
      formStatus.textContent = "";

      if (!isNameValid || !isEmailValid || !isMessageValid) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please correct the highlighted fields above before continuing.";
        return;
      }

      const senderName = nameInput.value.trim();
      const senderEmail = emailInput.value.trim();
      const bodyText = messageInput.value.trim();

      const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName}`);
      const body = encodeURIComponent(
        `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${bodyText}`
      );
      const mailtoUrl = `mailto:v.kishore0501@gmail.com?subject=${subject}&body=${body}`;

      formStatus.className = "form-status success";

      const infoText = document.createElement("p");
      infoText.textContent =
        "Your message details are validated. Because this static website has no backend email server configured, messages are not sent automatically from this page.";

      const mailtoAnchor = document.createElement("a");
      mailtoAnchor.href = mailtoUrl;
      mailtoAnchor.className = "mailto-ready-link";
      mailtoAnchor.textContent = "Open Pre-filled Email in Your Mail App";

      formStatus.appendChild(infoText);
      formStatus.appendChild(mailtoAnchor);
    });
  }
})();
