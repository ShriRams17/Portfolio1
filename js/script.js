document.addEventListener("DOMContentLoaded", () => {
  "use strict";
  const $ = (s) => document.querySelector(s);
  const nav = $("#nav"), toggle = $("#navToggle"), links = document.querySelectorAll(".nav__links a");

  $("#year").textContent = new Date().getFullYear();

  // Mobile menu
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.firstElementChild.className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  links.forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Nav background once you scroll
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Highlight the link for the section in view
  const sections = [...links].map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((s) => io.observe(s));

  // Typing effect for the role line (static text if reduced motion is on)
  const roles = ["Software Developer", "Java Developer", "Software Engineer", "Graduate Trainee Engineer", "Python and RPA Automator"];
  const out = $("#typed");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let r = 0, i = 0, deleting = false;
    const tick = () => {
      const word = roles[r];
      i += deleting ? -1 : 1;
      out.textContent = word.slice(0, i);
      let delay = deleting ? 35 : 70;
      if (!deleting && i === word.length) { deleting = true; delay = 1600; }
      else if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 400; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 1200);
  }

  // Fade sections in as they scroll into view
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); reveal.unobserve(en.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".section .wrap").forEach((el) => { el.classList.add("reveal"); reveal.observe(el); });
  }
});
