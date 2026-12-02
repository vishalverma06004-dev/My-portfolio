
/* =========================================================
   Vishal Verma | Portfolio scripts
   Vanilla JavaScript — no framework required.
   ========================================================= */

/* Apply the saved theme before the page paints. */
(function applyInitialTheme() {
  let theme = "dark";
  try {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") theme = savedTheme;
  } catch (error) {
    // localStorage may be unavailable in private/restricted browsing.
  }
  document.documentElement.setAttribute("data-theme", theme);
  document.documentElement.classList.add("js");
})();

/*
  ADD YOUR PROJECTS HERE LATER.
  Copy an object and edit its values. Leave the array empty to show
  the "coming soon" message.

  {
    title: "My Project",
    description: "A short description of the project.",
    image: "images/project-image.jpg",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://your-live-demo-url.com",
    githubUrl: "https://github.com/username/repository"
  }
*/
const projects = [
  {
    title: "Calculator",
    description: "A responsive calculator that performs basic mathematical operations with a clean and easy-to-use interface.",
    image: "calculator.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://fluffy-speculoos-5bea50.netlify.app",
    githubUrl: "https://github.com/vishalverma06004-dev/Calculator"
  },
  {
    title: "Tic Tac Toe",
    description: "An interactive two-player game with turn-based gameplay, win detection, and a simple user-friendly design.",
    image: "Screenshot 2026-12-01 143822.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://tangerine-malasada-e8bb77.netlify.app",
    githubUrl: "https://github.com/vishalverma06004-dev/TIC-TAC-TOE"
  },
  {
    title: "Weather Detector",
    description: "A weather application that displays temperature, humidity, and current weather conditions for different locations.",
    image: "weather.png",
    technologies: ["HTML", "CSS", "JavaScript", "Weather API"],
    liveUrl: "https://loquacious-sorbet-dc59a3.netlify.app",
    githubUrl: "https://github.com/vishalverma06004-dev/Weather-detector"
  },
  {
    title: "ID Card Generator",
    description: "A useful tool that lets users enter their details and generate a personalized digital ID card.",
    image: "id-card.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://jocular-torte-392b54.netlify.app",
    githubUrl: "https://github.com/vishalverma06004-dev/ID-card-generator"
  },
  {
    title: "Bakery Website",
    description: "A modern and responsive bakery website featuring delicious products, attractive layouts, and a smooth browsing experience.",
    image: "bakery.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://splendid-crostata-11c7e2.netlify.app",
    githubUrl: "https://github.com/vishalverma06004-dev/Bakery-website"
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const root = document.documentElement;

  /* Theme toggle */
  const themeButton = $("#theme-toggle");
  const themeMeta = $('meta[name="theme-color"]');

  function syncTheme() {
    const isDark = root.getAttribute("data-theme") !== "light";
    if (themeButton) {
      themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      themeButton.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
    if (themeMeta) themeMeta.setAttribute("content", isDark ? "#0a0f1f" : "#f6f7fc");
  }

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", nextTheme);
      try {
        localStorage.setItem("theme", nextTheme);
      } catch (error) {
        // Theme still works for the current page if storage is unavailable.
      }
      syncTheme();
    });
  }
  syncTheme();

  /* Mobile navigation */
  const menu = $("#menu");
  const menuButton = $("#menu-btn");

  function setMenuOpen(open) {
    if (!menu || !menuButton) return;
    menu.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (menu && menuButton) {
    menuButton.addEventListener("click", () => {
      setMenuOpen(!menu.classList.contains("open"));
    });

    $$(".nav-link", menu).forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    });

    document.addEventListener("click", (event) => {
      const nav = $("#nav");
      if (nav && !nav.contains(event.target)) setMenuOpen(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) setMenuOpen(false);
    });
  }

  /* Navbar shadow and back-to-top button */
  const nav = $("#nav");
  const toTopButton = $("#to-top");

  function handleScroll() {
    const scrollPosition = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle("scrolled", scrollPosition > 10);
    if (toTopButton) toTopButton.classList.toggle("show", scrollPosition > 500);
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  if (toTopButton) {
    toTopButton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Active navigation link */
  const navLinks = $$(".nav-link");
  const observedSections = navLinks
    .map((link) => $(link.getAttribute("href")))
    .filter((section) => section && section.id);

  if ("IntersectionObserver" in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const isActive = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("active", isActive);
            if (isActive) link.setAttribute("aria-current", "page");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* Scroll reveal */
  const revealElements = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          const bar = $(".bar i", entry.target);
          if (bar) bar.style.width = `${bar.dataset.w || 0}%`;
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("visible"));
  }

  /* Optional skill progress bars */
  $$(".skill[data-level]").forEach((skill) => {
    if ($(".bar", skill)) return;
    const rawLevel = Number.parseInt(skill.getAttribute("data-level"), 10);
    const level = Number.isFinite(rawLevel) ? Math.min(100, Math.max(0, rawLevel)) : 0;
    const bar = document.createElement("div");
    const fill = document.createElement("i");
    bar.className = "bar";
    fill.dataset.w = String(level);
    bar.appendChild(fill);
    skill.appendChild(bar);
  });

  /* Projects: add objects to the projects array at the top of this file. */
  const projectsGrid = $("#projects-grid");
  const projectsEmpty = $("#projects-empty");

  function createProjectCard(project) {
    const article = document.createElement("article");
    article.className = "project-card reveal";

    if (project.image) {
      const image = document.createElement("img");
      image.src = project.image;
      image.alt = project.imageAlt || `Screenshot of ${project.title || "project"}`;
      image.loading = "lazy";
      article.appendChild(image);
    }

    const body = document.createElement("div");
    body.className = "pc-body";

    const heading = document.createElement("h3");
    heading.textContent = project.title || "Untitled project";
    body.appendChild(heading);

    const description = document.createElement("p");
    description.textContent = project.description || "";
    body.appendChild(description);

    if (Array.isArray(project.technologies) && project.technologies.length) {
      const tags = document.createElement("ul");
      tags.className = "tags";
      project.technologies.forEach((technology) => {
        const tag = document.createElement("li");
        tag.textContent = technology;
        tags.appendChild(tag);
      });
      body.appendChild(tags);
    }

    const buttons = document.createElement("div");
    buttons.className = "btn-row";

    [
      { label: "Live Demo", url: project.liveUrl, className: "btn btn-primary btn-sm" },
      { label: "GitHub", url: project.githubUrl, className: "btn btn-ghost btn-sm" }
    ].forEach((item) => {
      if (!item.url) return;
      const link = document.createElement("a");
      link.className = item.className;
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = item.label;
      buttons.appendChild(link);
    });

    if (buttons.childElementCount) body.appendChild(buttons);
    article.appendChild(body);
    return article;
  }

  if (projectsGrid) {
    projectsGrid.replaceChildren();
    projects.forEach((project) => projectsGrid.appendChild(createProjectCard(project)));
    const hasProjects = projects.length > 0;
    if (projectsEmpty) projectsEmpty.hidden = hasProjects;

    if (hasProjects) {
      const newCards = $$(".project-card.reveal", projectsGrid);
      if ("IntersectionObserver" in window) {
        const projectObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          });
        }, { threshold: 0.12 });
        newCards.forEach((card) => projectObserver.observe(card));
      } else {
        newCards.forEach((card) => card.classList.add("visible"));
      }
    }
  }

  /* Footer year */
  const yearElement = $("#year");
  if (yearElement) yearElement.textContent = String(new Date().getFullYear());

  /* Contact form: validation + email app handoff (no backend). */
  const contactForm = $("#contact-form");
  const formStatus = $("#form-status");

  if (contactForm) {
    const validationRules = {
      name: (value) => value.length < 2 ? "Enter your name (at least 2 characters)." : "",
      email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? "" : "Enter a valid email address.",
      subject: (value) => value.length < 3 ? "Enter a subject (at least 3 characters)." : "",
      message: (value) => value.length < 10 ? "Write a message of at least 10 characters." : ""
    };

    function validateField(fieldName) {
      const field = contactForm.elements.namedItem(fieldName);
      const errorElement = $(`#${fieldName}-err`);
      if (!field) return true;

      const errorMessage = validationRules[fieldName](field.value.trim());
      if (errorElement) errorElement.textContent = errorMessage;
      const wrapper = field.closest(".field");
      if (wrapper) wrapper.classList.toggle("invalid", Boolean(errorMessage));
      field.setAttribute("aria-invalid", errorMessage ? "true" : "false");
      return !errorMessage;
    }

    Object.keys(validationRules).forEach((fieldName) => {
      const field = contactForm.elements.namedItem(fieldName);
      if (!field) return;
      field.addEventListener("blur", () => validateField(fieldName));
      field.addEventListener("input", () => {
        const wrapper = field.closest(".field");
        if (wrapper && wrapper.classList.contains("invalid")) validateField(fieldName);
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (formStatus) formStatus.textContent = "";

      const allValid = Object.keys(validationRules).map(validateField).every(Boolean);
      if (!allValid) {
        if (formStatus) formStatus.textContent = "Please fix the highlighted fields.";
        const firstInvalid = $(".field.invalid input, .field.invalid textarea", contactForm);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const emailLink = $('[data-email]');
      const recipient = emailLink ? emailLink.getAttribute("href").replace(/^mailto:/i, "") : "";
     if (!recipient) {
        if (formStatus) formStatus.textContent = "Please add your real email address to the contact section first.";
        return;
      }

      const name = contactForm.elements.namedItem("name").value.trim();
      const email = contactForm.elements.namedItem("email").value.trim();
      const subject = contactForm.elements.namedItem("subject").value.trim();
      const message = contactForm.elements.namedItem("message").value.trim();
      const body = `${message}\n\nFrom: ${name} (${email})`;
      const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (formStatus) formStatus.textContent = "Opening your email app. Your message has not been sent by this website.";
      window.location.href = mailtoUrl;
    });
  }
});
