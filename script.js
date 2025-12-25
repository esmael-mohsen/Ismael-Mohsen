/*
  Small JS for:
  - Injecting inline SVG icons
  - Entrance animations on scroll (IntersectionObserver)
  - Active nav highlighting
  - Mobile nav toggle
  - Back-to-top button
*/

(function () {
  "use strict";

  const icons = {
    flutter: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 3L5 12l4 4 9-9" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14 21l-5-5 4-4 5 5" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    `,
    dart: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 12l8-8h6l2 2v6l-8 8H6l-2-2z" stroke-linejoin="round"></path>
        <path d="M10 6l8 8" stroke-linecap="round"></path>
      </svg>
    `,
    firebase: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 20l6-16 6 16-6 2z" stroke-linejoin="round"></path>
        <path d="M9 10l3-6 3 6" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    `,
    git: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 7l10 10" stroke-linecap="round"></path>
        <path d="M7 7h6v6" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M5 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" stroke-linejoin="round"></path>
        <path d="M19 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" stroke-linejoin="round"></path>
      </svg>
    `,
    html: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 3h12l-1 16-5 2-5-2z" stroke-linejoin="round"></path>
        <path d="M8 7h8" stroke-linecap="round"></path>
        <path d="M8 11h8" stroke-linecap="round"></path>
        <path d="M8 15h6" stroke-linecap="round"></path>
      </svg>
    `,
    css: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 3h12l-1 16-5 2-5-2z" stroke-linejoin="round"></path>
        <path d="M9 8h6" stroke-linecap="round"></path>
        <path d="M9 12h6" stroke-linecap="round"></path>
        <path d="M9 16h4" stroke-linecap="round"></path>
      </svg>
    `,
    js: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 4h10v16H7z" stroke-linejoin="round"></path>
        <path d="M10 9v6c0 1-1 2-2 2" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14 15c1 1 3 1 3-1 0-2-3-1-3-3 0-2 2-2 3-1" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    `,

    supabase: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 3l-5 9h7l-2 9 11-14h-7l2-4z" stroke-linejoin="round" stroke-linecap="round"></path>
      </svg>
    `,
    state: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" stroke-linejoin="round"></path>
        <path d="M17 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" stroke-linejoin="round"></path>
        <path d="M9.5 6.5l5 3" stroke-linecap="round"></path>
        <path d="M9.5 6.5l1.5 10" stroke-linecap="round"></path>
        <path d="M12.5 16.5l2.5-3" stroke-linecap="round"></path>
        <path d="M7 23a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" stroke-linejoin="round"></path>
      </svg>
    `,
    api: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 8l-3 4 3 4" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M16 8l3 4-3 4" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M14 6l-4 12" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    `,
    sql: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3c4.4 0 8 1.6 8 3.5S16.4 10 12 10 4 8.4 4 6.5 7.6 3 12 3z" stroke-linejoin="round"></path>
        <path d="M4 6.5V12c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5V6.5" stroke-linejoin="round"></path>
        <path d="M4 12v5.5c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5V12" stroke-linejoin="round"></path>
      </svg>
    `,

    github: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 19c-4 1.3-4-2.2-5-2.6" stroke-linecap="round"></path>
        <path d="M15 19v-3c0-.8.3-1.4.8-1.9 2.7-.3 5.2-1.3 5.2-6a4.6 4.6 0 0 0-1.2-3.2c.1-.3.5-1.5-.1-3.1 0 0-1-.3-3.3 1.2a11.2 11.2 0 0 0-6 0C8.1.6 7.1.9 7.1.9c-.6 1.6-.2 2.8-.1 3.1A4.6 4.6 0 0 0 5.8 7.3c0 4.7 2.5 5.7 5.2 6 .5.4.8 1 .8 1.9v3" stroke-linecap="round" stroke-linejoin="round"></path>
      </svg>
    `,
    linkedin: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6 9v10" stroke-linecap="round"></path>
        <path d="M6 6.2h.01" stroke-linecap="round"></path>
        <path d="M10 19v-6a3 3 0 0 1 6 0v6" stroke-linecap="round" stroke-linejoin="round"></path>
        <path d="M10 13v6" stroke-linecap="round"></path>
      </svg>
    `,
    twitter: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 17L17 7" stroke-linecap="round"></path>
        <path d="M7 7h6" stroke-linecap="round"></path>
        <path d="M11 17h6" stroke-linecap="round"></path>
      </svg>
    `,
    dribbble: `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" stroke-linejoin="round"></path>
        <path d="M3.5 10.5c4.5 0 9 .5 13 3" stroke-linecap="round"></path>
        <path d="M7 4.8c3.3 3.2 6 8.2 7.4 16.2" stroke-linecap="round"></path>
        <path d="M20.4 8.5c-3.5 1.2-6.5 3.7-9.2 8" stroke-linecap="round"></path>
      </svg>
    `,
  };

  // Auto-inject SVG icons into any element that declares data-icon="...".
  function injectIcons() {
    const nodes = document.querySelectorAll("[data-icon]");
    nodes.forEach((node) => {
      const key = node.getAttribute("data-icon") || "";
      const svg = icons[key];
      if (svg) node.innerHTML = svg;
    });
  }

  injectIcons();

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile nav
  const toggleBtn = document.querySelector(".nav-toggle");
  const mobileNav = document.getElementById("mobileNav");

  function setMobileNav(open) {
    if (!toggleBtn || !mobileNav) return;
    toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
    mobileNav.hidden = !open;
  }

  if (toggleBtn && mobileNav) {
    toggleBtn.addEventListener("click", () => {
      const open = toggleBtn.getAttribute("aria-expanded") === "true";
      setMobileNav(!open);
    });

    mobileNav.addEventListener("click", (e) => {
      const target = e.target;
      if (target instanceof HTMLAnchorElement) setMobileNav(false);
    });

    window.addEventListener("resize", () => {
      // If switching to desktop, close mobile nav.
      if (window.matchMedia("(min-width: 721px)").matches) setMobileNav(false);
    });
  }

  // Smooth scroll with header offset (for older browsers / consistent behavior).
  function scrollToId(id) {
    const el = document.getElementById(id);
    if (!el) return;

    const headerOffset = 88;
    const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
  }

  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLAnchorElement)) return;
    const href = target.getAttribute("href") || "";
    if (!href.startsWith("#") || href === "#") return;

    const id = href.slice(1);
    if (!id) return;

    // Let external hash changes work, but control scrolling.
    e.preventDefault();
    history.replaceState(null, "", href);
    scrollToId(id);
  });

  // Mail links: try `mailto:` first, then fall back to Gmail compose.
  // This helps on machines where no default mail app is configured.
  document.addEventListener("click", (e) => {
    const el = e.target;
    if (!(el instanceof Element)) return;

    const link = el.closest("a[data-email]");
    if (!(link instanceof HTMLAnchorElement)) return;

    const email = (link.getAttribute("data-email") || "").trim();
    if (!email) return;

    // If the user explicitly provided a non-mailto href, don't override.
    const href = link.getAttribute("href") || "";
    if (href && !href.startsWith("mailto:")) return;

    e.preventDefault();

    const subject = encodeURIComponent("Portfolio inquiry");
    const body = encodeURIComponent("Hi Ismael,\n\nI saw your portfolio and would like to connect.\n\nThanks!");
    const mailtoUrl = `mailto:${email}?subject=${subject}&body=${body}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subject}&body=${body}`;

    // Attempt native mail handler.
    window.location.href = mailtoUrl;

    // Fallback: if nothing happens, redirect to Gmail compose.
    // Using same-tab navigation is more reliable than popups.
    window.setTimeout(() => {
      if (document.visibilityState === "visible") {
        window.location.assign(gmailUrl);
      }
    }, 700);
  });

  // Entrance animations
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const animTargets = Array.from(document.querySelectorAll("[data-animate]"));

  if (!prefersReduced && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    animTargets.forEach((el, idx) => {
      // Stagger via inline transition delay.
      el.style.transitionDelay = `${Math.min(idx * 45, 240)}ms`;
      io.observe(el);
    });
  } else {
    animTargets.forEach((el) => el.classList.add("is-visible"));
  }

  // Active nav highlighting per section
  const sections = Array.from(document.querySelectorAll("[data-section]"));
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));

  function setActive(sectionId) {
    navLinks.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("data-nav") === sectionId);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const sectionIO = new IntersectionObserver(
      (entries) => {
        // Choose the most visible intersecting section.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio || 0) - (a.intersectionRatio || 0))[0];

        if (visible && visible.target && visible.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.12, 0.22, 0.35] }
    );

    sections.forEach((s) => sectionIO.observe(s));
  }

  // Back-to-top
  const toTop = document.querySelector(".to-top");
  function updateToTop() {
    if (!toTop) return;
    const show = window.scrollY > 600;
    toTop.hidden = !show;
  }

  if (toTop) {
    toTop.addEventListener("click", () => scrollToId("about"));
    window.addEventListener("scroll", updateToTop, { passive: true });
    updateToTop();
  }
})();
