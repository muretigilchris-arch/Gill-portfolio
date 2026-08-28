const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Open menu");
    });
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

const projects = [
  {
    title: "Afro Fiesta",
    category: "EVENT / PROMOTIONAL",
    description: "High-energy event artwork built around strong typography, contrast, performer hierarchy and a bold promotional composition.",
    image: "https://i.ibb.co/r2j1h5gW/afrofiestaz.png"
  },
  {
    title: "FANTA",
    category: "COMMERCIAL",
    description: "Product-focused promotional artwork designed for immediate visual impact.",
    image: "https://i.ibb.co/tM5mMxRP/FANTA.png"
  },
  {
    title: "Freaky Weekend",
    category: "EVENT / POSTER",
    description: "Editorial-style event composition using a restrained palette, expressive type and clear information grouping.",
    image: "https://i.ibb.co/Mdgpc4K/clubposter.jpg"
  },
  {
    title: "Food Poster",
    category: "FOOD / PROMOTIONAL",
    description: "Commercial food promotion demonstrating a different visual brief from event design.",
    image: "https://i.ibb.co/8DtBnjmH/FOOD-POSTER.jpg"
  },
  {
    title: "GITAUS",
    category: "PROMOTIONAL / POSTER",
    description: "Promotional poster work focused on visual hierarchy and event communication.",
    image: "https://i.ibb.co/pr3sCr7X/GITAUS-poster.png"
  },
  {
    title: "Radiant Experience",
    category: "EVENT / CAMPAIGN",
    description: "Campaign artwork balancing multiple people, event information, visual atmosphere and supporting brand marks.",
    image: "https://i.ibb.co/bRB99prh/Whats-App-Image-2025-09-16-at-20-33-00-90782115.jpg"
  },
  {
    title: "Gil Tech Solutions",
    category: "BRANDING / IDENTITY",
    description: "Identity presentation showing how a logo can extend into digital, apparel, stationery and environmental applications.",
    image: "https://i.ibb.co/xSyWQm7N/my-logo.png"
  },
  {
    title: "DHI Tree Service",
    category: "BUSINESS / SOCIAL",
    description: "Business-focused social graphic using image compositing and a clear service message.",
    image: "https://i.ibb.co/yn278jqN/Embrace-Nature-s-Wonders.jpg"
  },
  {
    title: "Brand Applications",
    category: "BRANDING / MERCH",
    description: "Identity applied to apparel, caps, mugs and other branded merchandise.",
    image: "https://i.ibb.co/cSDrz80Y/MY-LOGO-02.jpg"
  }
];

const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".work-card");

filters.forEach(filter => {
  filter.addEventListener("click", () => {
    filters.forEach(item => item.classList.remove("is-active"));
    filter.classList.add("is-active");
    const selected = filter.dataset.filter;

    cards.forEach(card => {
      const matches = selected === "all" || card.dataset.category === selected;
      card.hidden = !matches;
      if (matches) {
        card.classList.remove("revealed");
        requestAnimationFrame(() => card.classList.add("revealed"));
      }
    });
  });
});

const modal = document.getElementById("project-modal");
const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalDescription = document.getElementById("modal-description");
const modalSource = document.getElementById("modal-source");
let lastFocused = null;

function openModal(index) {
  const project = projects[index];
  if (!project) return;
  lastFocused = document.activeElement;
  modalImage.src = project.image;
  modalImage.alt = `${project.title} — ${project.category}`;
  modalTitle.textContent = project.title;
  modalCategory.textContent = project.category;
  modalDescription.textContent = project.description;
  modalSource.href = project.image;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  document.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  modalImage.src = "";
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll(".work-image").forEach(button => {
  button.addEventListener("click", () => openModal(Number(button.dataset.index)));
});

document.querySelectorAll("[data-close-modal]").forEach(element => {
  element.addEventListener("click", closeModal);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) closeModal();
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a[href^='#']");

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navItems.forEach(item => item.classList.toggle("active", item.getAttribute("href") === `#${entry.target.id}`));
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach(section => sectionObserver.observe(section));
