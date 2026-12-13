/* trpgfox — portfolio interactions: theme, mobile menu, scrollspy, d20 */
(() => {
  "use strict";

  const root = document.documentElement;
  const side = document.getElementById("side");
  const menuBtn = document.getElementById("menuBtn");
  const themeBtn = document.getElementById("themeBtn");
  const toast = document.getElementById("toast");
  const fox = document.getElementById("foxMark");

  /* ---------- theme ---------- */
  themeBtn?.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
  });

  /* ---------- mobile menu ---------- */
  const setMenu = (open) => {
    side.classList.toggle("open", open);
    menuBtn?.setAttribute("aria-expanded", String(open));
  };
  menuBtn?.addEventListener("click", () => setMenu(!side.classList.contains("open")));

  /* ---------- scrollspy ---------- */
  const links = [...document.querySelectorAll(".side-nav a[href^='#']")];
  const targets = links
    .map((a) => ({ a, el: document.getElementById(a.getAttribute("href").slice(1)) }))
    .filter((t) => t.el);

  links.forEach((a) => a.addEventListener("click", () => setMenu(false)));

  let ticking = false;
  const spy = () => {
    ticking = false;
    const line = window.innerHeight * 0.3;
    let current = null;
    for (const t of targets) {
      if (t.el.getBoundingClientRect().top <= line) {
        if (!current || t.el.getBoundingClientRect().top >= current.el.getBoundingClientRect().top) current = t;
      }
    }
    links.forEach((a) => a.classList.toggle("active", !!current && a === current.a));
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { ticking = true; requestAnimationFrame(spy); }
  }, { passive: true });
  spy();

  /* ---------- d20 ---------- */
  let toastTimer;
  const roll = () => {
    const n = 1 + Math.floor(Math.random() * 20);
    let line = `d20 → ${n}`;
    if (n === 20) line += " · CRITICAL";
    if (n === 1) line += " · FUMBLE";
    if (toast) {
      toast.textContent = line;
      toast.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
    }
    if (fox) {
      fox.classList.remove("roll");
      void fox.offsetWidth;
      fox.classList.add("roll");
    }
    return n;
  };
  fox?.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); roll(); });

  window.trpg = { roll };
  console.log("%c trpgfox · 콘솔에서 trpg.roll() ", "font-family:monospace;color:#e8853b");
})();
