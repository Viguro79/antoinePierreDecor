const fallbackContent = {
  announcement: "ANTOINE PIERRE DÉCOR · L’ART DE L’ENDUIT IMITATION PIERRE",
  brandName: "Antoine Pierre Décor",
  brandTagline: "L’art de l’enduit imitation pierre",
  heroTitle: "L’élégance de la pierre,<br><em>le geste en plus.</em>",
  heroDescription:
    "Je transforme vos murs, façades et espaces de vie grâce à l’enduit imitation pierre : un décor minéral façonné à la main, adapté à votre style et à votre projet.",
  heroButton: "DÉCOUVRIR LES RÉALISATIONS",
  heroImageCaption: "L’art de l’enduit imitation pierre",
  heroImageLocation: "Antoine Pierre Décor",
  introTitle: "Un effet pierre<br><em>qui vous ressemble.</em>",
  introDescription:
    "L’enduit décoratif permet de créer reliefs, textures et nuances inspirés de la pierre. Chaque surface est travaillée à la main pour s’accorder à votre maison, dedans comme dehors.",
  aboutTitle: "La matière prend<br><em>du caractère.</em>",
  aboutText:
    "Antoine Pierre Décor donne vie à l’enduit imitation pierre. À la main, la matière se modèle pour retrouver le relief et les nuances qui rendent chaque décor vivant.\n\nChaque projet commence par un échange : vos envies, votre espace, les teintes et l’effet recherchés. Le résultat est réalisé sur mesure, avec le souci du détail et une finition soignée.",
  projectsTitle: "La pierre en décor,<br><em>à votre image.</em>",
  projectsDescription:
    "Chaque projet est imaginé pour son lieu, avec ses reliefs, ses teintes et son caractère.",
  constructionTitle:
    "Pensez aux finitions extérieures dès la construction de votre maison !",
  constructionIntro:
    "Vous faites construire ou venez de terminer le gros œuvre ? C’est le moment idéal pour anticiper vos finitions extérieures !",
  constructionDetails:
    "Une façade soigneusement réalisée, un porche d’entrée mis en valeur ou encore un muret travaillé avec goût… Ce sont ces détails qui donnent du caractère à votre maison et valorisent votre bien immobilier dès le premier jour.",
  constructionBenefit:
    "Faire appel à un professionnel dès la construction, c’est aussi bénéficier d’une meilleure organisation du chantier et d’un résultat harmonieux, durable et parfaitement intégré à votre projet.",
  constructionServicesTitle:
    "Antoine Pierre Décor vous accompagne dans vos projets de finitions extérieures :",
  constructionBeforeImage: "images/avant_apres/realisation1_avant.jpg",
  constructionBeforeAlt: "Façade avant les travaux",
  constructionAfterImage: "images/avant_apres/realisation1_apres.jpg",
  constructionAfterAlt: "Façade après les travaux",
  constructionService1: "Façades complètes",
  constructionService2: "Porches et entrées de maison",
  constructionService3: "Murets et éléments décoratifs",

  serviceAreaTitle: "Secteur d’intervention",
  serviceAreaDescription:
    "La Roë, au cœur d’un secteur qui s’étend aux départements voisins.",
  serviceAreaDepartments:
    "Mayenne · Loire-Atlantique · Ille-et-Vilaine · Maine-et-Loire",
  serviceAreaMapAlt:
    "Carte centrée sur La Roë en Mayenne. La Mayenne, la Loire-Atlantique, l’Ille-et-Vilaine et le Maine-et-Loire sont mis en évidence.",

  contactTitle: "Imaginons votre<br><em>décor.</em>",
  contactDescription:
    "Une façade, un mur ou un espace à transformer ? Décrivez-moi votre projet et je vous recontacterai pour en parler.",
  email: "",
  phone: "",
  location: "",
  footerLine: "ENDUIT DÉCORATIF · EFFET PIERRE · FINITION ARTISANALE",
  heroImage: "logo.jpg",
  services: [
    {
      title: "Murs & décoration intérieure",
      description:
        "Donnez du relief à vos murs, cheminées et pièces de vie avec un décor minéral personnalisé.",
    },
    {
      title: "Façades & extérieurs",
      description:
        "Habillez façades, murets et espaces extérieurs d’un aspect pierre plein de caractère.",
    },
    {
      title: "Création sur mesure",
      description:
        "Teintes, formes et finitions sont pensées avec vous pour créer un décor unique.",
    },
  ],
};

function getAssetPath(path) {
  if (!path || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) return path;
  return path.replace(/^\/+/, "");
}

function createComparison(project, prioritize = false) {
  const comparison = document.createElement("div");
  comparison.className = "project-comparison";
  const beforeImage = document.createElement("img");
  beforeImage.src = getAssetPath(project.before);
  beforeImage.alt = project.beforeAlt || `Avant les travaux — ${project.title}`;
  beforeImage.loading = prioritize ? "eager" : "lazy";
  if (prioritize) beforeImage.fetchPriority = "high";
  const afterImage = document.createElement("img");
  afterImage.src = getAssetPath(project.after);
  afterImage.alt = project.afterAlt || `Après les travaux — ${project.title}`;
  afterImage.loading = prioritize ? "eager" : "lazy";
  if (prioritize) afterImage.fetchPriority = "high";
  afterImage.className = "comparison-after";
  const slider = document.createElement("input");
  slider.type = "range";
  slider.min = "0";
  slider.max = "100";
  slider.value = "50";
  slider.setAttribute(
    "aria-label",
    `Comparer l’avant et l’après : ${project.title}`,
  );
  slider.addEventListener("input", () => {
    const split = Number(slider.value);
    comparison.style.setProperty("--split", `${split}%`);
    beforeLabel.style.opacity = String(split > 22 ? 1 : split / 22);
    afterLabel.style.opacity = String(split < 78 ? 1 : (100 - split) / 22);
  });
  const beforeLabel = document.createElement("span");
  beforeLabel.className = "comparison-label comparison-label--before";
  beforeLabel.textContent = "Avant";
  const afterLabel = document.createElement("span");
  afterLabel.className = "comparison-label comparison-label--after";
  afterLabel.textContent = "Après";
  comparison.append(beforeImage, afterImage, beforeLabel, afterLabel, slider);
  return comparison;
}

function renderServices(services) {
  const grid = document.getElementById("services-grid");
  const cards = services.map((service, index) => {
    const article = document.createElement("article");
    article.className = "service-card";
    const number = document.createElement("span");
    number.className = "service-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const title = document.createElement("h3");
    title.textContent = service.title;
    const description = document.createElement("p");
    description.textContent = service.description;
    article.append(number, title, description);
    return article;
  });
  grid.replaceChildren(...cards);
}

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";
  const imageWrap = document.createElement("div");
  imageWrap.className = "project-image-wrap";

  if (project.before && project.after) {
    imageWrap.append(createComparison(project));
  } else {
    const image = document.createElement("img");
    image.src = getAssetPath(project.image);
    image.alt = project.alt || project.title;
    image.loading = "lazy";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "project-lightbox-trigger";
    button.setAttribute("aria-label", `Agrandir : ${project.title}`);
    button.dataset.image = getAssetPath(project.image);
    button.dataset.alt = image.alt;
    button.dataset.caption = project.title;
    button.append(image);
    imageWrap.append(button);
  }

  const title = document.createElement("h3");
  title.className = "project-title";
  title.textContent = project.title;
  card.append(imageWrap, title);
  return card;
}

function renderProjects(realizations) {
  const groups = [
    [
      "realisations-interieur",
      "projects-interior",
      realizations.interior,
      (project) => project.image,
    ],
    [
      "realisations-exterieur",
      "projects-exterior",
      realizations.exterior,
      (project) => project.image,
    ],
    [
      "realisations-avant-apres",
      "projects-before-after",
      realizations.beforeAfter,
      (project) => project.before && project.after,
    ],
  ];

  groups.forEach(([sectionId, gridId, items, isComplete]) => {
    const projects = Array.isArray(items) ? items.filter(isComplete) : [];
    document
      .getElementById(gridId)
      .replaceChildren(...projects.map(createProjectCard));
    document.querySelector(`#${sectionId} .category-empty`).hidden =
      projects.length > 0;
  });

  document.querySelector(".projects").addEventListener("click", (event) => {
    const button = event.target.closest(".project-lightbox-trigger");
    if (!button) return;
    const lightbox = document.getElementById("gallery-lightbox");
    const image = document.getElementById("lightbox-image");
    image.src = button.dataset.image;
    image.alt = button.dataset.alt;
    document.getElementById("lightbox-caption").textContent =
      button.dataset.caption;
    lightbox.showModal();
  });
}

function renderConstructionComparison(data) {
  const frame = document.getElementById("construction-comparison");
  if (!data.constructionBeforeImage || !data.constructionAfterImage) {
    frame.replaceChildren();
    frame.hidden = true;
    return;
  }

  frame.hidden = false;
  frame.replaceChildren(
    createComparison({
      title: "Construction neuve",
      before: data.constructionBeforeImage,
      after: data.constructionAfterImage,
      beforeAlt: data.constructionBeforeAlt,
      afterAlt: data.constructionAfterAlt,
    }),
  );
}

function renderHeroComparison(realizations) {
  const project = Array.isArray(realizations.beforeAfter)
    ? realizations.beforeAfter.find((item) => item.before && item.after)
    : null;
  const heroImage = document.querySelector(".hero-image");
  if (!project || !heroImage) return;

  const comparison = createComparison(project, true);
  comparison.classList.add("hero-image-comparison");
  heroImage.replaceWith(comparison);
  document.querySelector('[data-content="heroImageCaption"]').textContent =
    project.title;
  document.querySelector('[data-content="heroImageLocation"]').textContent =
    "Avant / après";
}

function setGalleryFilter(filter) {
  document.querySelectorAll("[data-gallery-category]").forEach((category) => {
    category.hidden =
      filter !== "all" && category.dataset.galleryCategory !== filter;
  });
  document.querySelectorAll("button[data-gallery-filter]").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.galleryFilter === filter),
    );
  });
}

document.querySelectorAll("[data-gallery-filter]").forEach((control) => {
  control.addEventListener("click", () =>
    setGalleryFilter(control.dataset.galleryFilter),
  );
});
setGalleryFilter("all");

function setContent(data, realizations) {
  document.querySelectorAll("[data-content]").forEach((element) => {
    const value = data[element.dataset.content];
    if (value !== undefined) element.textContent = value;
  });
  document.querySelectorAll("[data-html]").forEach((element) => {
    const value = data[element.dataset.html];
    if (value !== undefined) element.innerHTML = value;
  });
  renderHeroComparison(realizations);
  document.querySelectorAll("[data-image]").forEach((image) => {
    const value = data[image.dataset.image];
    if (value) image.src = getAssetPath(value);
  });
  document.querySelectorAll("[data-alt]").forEach((image) => {
    const value = data[image.dataset.alt];
    if (value) image.alt = value;
  });

  const emailLink = document.querySelector("[data-email-link]");
  const hasEmail = Boolean(data.email && data.email.trim());
  emailLink.hidden = !hasEmail;
  if (hasEmail) emailLink.href = `mailto:${data.email.trim()}`;
  const phoneLink = document.querySelector("[data-phone-link]");
  phoneLink.closest("div").hidden = !data.phone;
  if (data.phone) phoneLink.href = `tel:${data.phone.replace(/[^+\d]/g, "")}`;
  document.querySelector('[data-content="location"]').closest("div").hidden =
    !data.location;

  const services = Array.isArray(data.services)
    ? data.services
    : fallbackContent.services;
  renderServices(services);

  renderProjects(realizations);
  renderConstructionComparison(data);
  document.title = `${data.brandName || fallbackContent.brandName} — ${data.brandTagline || "Enduit imitation pierre"}`;
}

async function loadContent() {
  let data = fallbackContent;
  try {
    const response = await fetch("content/site.json", { cache: "no-cache" });
    if (response.ok) data = { ...fallbackContent, ...(await response.json()) };
  } catch {
    // Use the built-in copy if the content file is unavailable.
  }

  let realizations = { beforeAfter: [], interior: [], exterior: [] };
  try {
    const response = await fetch("content/realizations.json", {
      cache: "no-cache",
    });
    if (response.ok) realizations = await response.json();
  } catch {
    // Keep the site usable if the gallery index is unavailable.
  }
  setContent(data, realizations);
}

loadContent();

const lightbox = document.getElementById("gallery-lightbox");
lightbox
  .querySelector(".lightbox-close")
  .addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    nav.querySelectorAll(".nav-dropdown").forEach((dropdown) => {
      dropdown.open = false;
    });
  }),
);

document.getElementById("contact-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const formData = new FormData(form);
  const name = String(formData.get("name") || "")
    .trim()
    .replace(/\s+/g, " ")
    .slice(0, 100);
  formData.set("subject", `Demande de contact — ${name || "nouveau client"}`);

  const status = document.getElementById("form-note");
  const submitButton = form.querySelector('button[type="submit"]');
  const submitLabel = submitButton.querySelector("span");
  const originalLabel = submitLabel.textContent;
  submitButton.disabled = true;
  submitLabel.textContent = "Envoi en cours…";
  status.textContent = "Envoi de votre demande…";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });
    const result = await response.json();
    if (!response.ok || !result.success) throw new Error("Échec de l’envoi");

    form.reset();
    status.textContent =
      "Merci, votre demande a bien été envoyée. Je vous répondrai dès que possible.";
  } catch {
    status.textContent =
      "L’envoi a échoué. Réessayez ou contactez-moi directement par e-mail.";
  } finally {
    submitButton.disabled = false;
    submitLabel.textContent = originalLabel;
  }
});
