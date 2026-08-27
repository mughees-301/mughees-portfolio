document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => setTimeout(() => loader.classList.add("hide"), 250));

  if (window.AOS) AOS.init({ duration: 700, once: true, offset: 70 });

  const navbar = document.getElementById("navbar");
  const backTop = document.getElementById("backTop");
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".nav-link")];

  function onScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
    backTop.classList.toggle("show", window.scrollY > 500);
    const y = window.scrollY + 120;
    let current = "home";
    sections.forEach(s => { if (y >= s.offsetTop) current = s.id; });
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  navLinks.forEach(link => link.addEventListener("click", () => {
    const menu = document.getElementById("navMenu");
    if (menu.classList.contains("show") && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }));
  backTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

  const words = ["Professional", "Coordinator", "Problem Solver"];
  let wi = 0, ci = 0, deleting = false;
  const typed = document.getElementById("typedText");
  function type() {
    const word = words[wi];
    typed.textContent = word.slice(0, ci);
    if (!deleting && ci < word.length) { ci++; setTimeout(type, 90); }
    else if (!deleting) { deleting = true; setTimeout(type, 1100); }
    else if (ci > 0) { ci--; setTimeout(type, 45); }
    else { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 300); }
  }
  type();

  const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelector(".progress div").style.width = entry.target.dataset.level + "%";
        skillObserver.unobserve(entry.target);
      }
    });
  }, {threshold:.35});
  document.querySelectorAll(".skill").forEach(el => skillObserver.observe(el));

  const counters = document.querySelectorAll("[data-count]");
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target, target = Number(el.dataset.count);
      let n = 0, step = Math.max(1, Math.ceil(target / 30));
      const tick = () => { n = Math.min(target, n + step); el.textContent = n + "+"; if (n < target) requestAnimationFrame(tick); };
      tick(); counterObserver.unobserve(el);
    });
  }, {threshold:.5});
  counters.forEach(el => counterObserver.observe(el));

  document.querySelectorAll(".filter-btn").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".project-wrap").forEach(card => {
      const show = filter === "all" || card.dataset.category.split(" ").includes(filter);
      card.style.display = show ? "" : "none";
    });
  }));

  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add("was-validated");
      status.textContent = "";
      return;
    }
    status.textContent = "Thanks! Your message is validated. Connect this form to Formspree, Netlify Forms, or your backend to receive submissions.";
    form.reset();
    form.classList.remove("was-validated");
  });

  const themeToggle = document.getElementById("themeToggle");
  const saved = localStorage.getItem("portfolio-theme");
  if (saved === "light") document.body.classList.add("light");
  function updateIcon(){ themeToggle.innerHTML = document.body.classList.contains("light") ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>'; }
  updateIcon();
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    localStorage.setItem("portfolio-theme", document.body.classList.contains("light") ? "light" : "dark");
    updateIcon();
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});
