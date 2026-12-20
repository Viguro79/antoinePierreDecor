const fallbackContent = {
  announcement: 'ANTOINE PIERRE DÉCOR · L’ART DE L’ENDUIT IMITATION PIERRE',
  brandName: 'Antoine Pierre Décor', brandTagline: 'L’art de l’enduit imitation pierre',
  heroEyebrow: 'ENDUIT DÉCORATIF · EFFET PIERRE',
  heroTitle: 'L’élégance de la pierre,<br><em>le geste en plus.</em>',
  heroDescription: 'Je transforme vos murs, façades et espaces de vie grâce à l’enduit imitation pierre : un décor minéral façonné à la main, adapté à votre style et à votre projet.',
  heroButton: 'DÉCOUVRIR LES RÉALISATIONS',
  heroNote: 'Le charme de la pierre, le savoir-faire du geste.',
  heroImageCaption: 'L’art de l’enduit imitation pierre', heroImageLocation: 'Antoine Pierre Décor',
  introEyebrow: 'L’ART DE L’ENDUIT IMITATION PIERRE',
  introTitle: 'Un effet pierre<br><em>qui vous ressemble.</em>',
  introDescription: 'L’enduit décoratif permet de créer reliefs, textures et nuances inspirés de la pierre. Chaque surface est travaillée à la main pour s’accorder à votre maison, dedans comme dehors.',
  aboutEyebrow: 'LE GESTE ARTISANAL AU SERVICE DU DÉCOR',
  aboutTitle: 'La matière prend<br><em>du caractère.</em>',
  aboutText: 'Antoine Pierre Décor donne vie à l’enduit imitation pierre. À la main, la matière se modèle pour retrouver le relief et les nuances qui rendent chaque décor vivant.\n\nChaque projet commence par un échange : vos envies, votre espace, les teintes et l’effet recherchés. Le résultat est réalisé sur mesure, avec le souci du détail et une finition soignée.',
  aboutImageCaption: 'Antoine Pierre Décor',
  projectsEyebrow: 'DES DÉCORS UNIQUES, RÉALISÉS SUR MESURE',
  projectsTitle: 'La pierre en décor,<br><em>à votre image.</em>',
  projectsDescription: 'Chaque projet est imaginé pour son lieu, avec ses reliefs, ses teintes et son caractère.',
  constructionEyebrow: 'Construction neuve',
  constructionTitle: 'Pensez aux finitions extérieures dès la construction de votre maison !',
  constructionIntro: 'Vous faites construire ou venez de terminer le gros œuvre ? C’est le moment idéal pour anticiper vos finitions extérieures !',
  constructionDetails: 'Une façade soigneusement réalisée, un porche d’entrée mis en valeur ou encore un muret travaillé avec goût… Ce sont ces détails qui donnent du caractère à votre maison et valorisent votre bien immobilier dès le premier jour.',
  constructionBenefit: 'Faire appel à un professionnel dès la construction, c’est aussi bénéficier d’une meilleure organisation du chantier et d’un résultat harmonieux, durable et parfaitement intégré à votre projet.',
  constructionServicesTitle: 'Antoine Pierre Décor vous accompagne dans vos projets de finitions extérieures :',
  constructionService1: 'Façades complètes',
  constructionService2: 'Porches et entrées de maison',
  constructionService3: 'Murets et éléments décoratifs',
  constructionIntervention: 'Nous intervenons sur les constructions neuves en <strong>Loire-Atlantique (44)</strong>, <strong>Ille-et-Vilaine (35)</strong> et <strong>Mayenne (53)</strong>, en coordination avec votre constructeur ou votre maître d’œuvre, afin de respecter au mieux le planning de votre chantier.',
  constructionCta: 'N’attendez pas la fin de votre construction pour penser aux finitions : elles font toute la différence !',
  constructionButton: 'Parler de mon projet',
  serviceAreaTitle: 'La Roë et les environs',
  serviceAreaDescription: 'La Roë, en Mayenne, au cœur d’un secteur qui s’étend aux départements voisins.',
  serviceAreaDepartments: 'Loire-Atlantique · Ille-et-Vilaine · Maine-et-Loire',
  mapMayenneLabel: 'Mayenne',
  mapNeighborsLabel: 'Départements limitrophes',
  mapRoeLabel: 'La Roë',
  serviceAreaMapAlt: 'Carte centrée sur La Roë en Mayenne. La Mayenne, la Loire-Atlantique, l’Ille-et-Vilaine et le Maine-et-Loire sont mis en évidence.',

  contactEyebrow: 'UN PROJET EN TÊTE ?', contactTitle: 'Imaginons votre<br><em>décor.</em>',
  contactDescription: 'Une façade, un mur ou un espace à transformer ? Décrivez-moi votre projet et je vous recontacterai pour en parler.',
  email: '', phone: '', location: '',
  footerLine: 'ENDUIT DÉCORATIF · EFFET PIERRE · FINITION ARTISANALE',
  heroImage: 'logo.jpg', aboutImage: 'logo.jpg',
  services: [
    { title: 'Murs & décoration intérieure', description: 'Donnez du relief à vos murs, cheminées et pièces de vie avec un décor minéral personnalisé.' },
    { title: 'Façades & extérieurs', description: 'Habillez façades, murets et espaces extérieurs d’un aspect pierre plein de caractère.' },
    { title: 'Création sur mesure', description: 'Teintes, formes et finitions sont pensées avec vous pour créer un décor unique.' }
  ]
};

function getAssetPath(path) {
  if (!path || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) return path;
  return path.replace(/^\/+/, '');
}

function createComparison(project, prioritize = false) {
  const comparison = document.createElement('div');
  comparison.className = 'project-comparison';
  const beforeImage = document.createElement('img');
  beforeImage.src = getAssetPath(project.before);
  beforeImage.alt = project.beforeAlt || `Avant les travaux — ${project.title}`;
  beforeImage.loading = prioritize ? 'eager' : 'lazy';
  if (prioritize) beforeImage.fetchPriority = 'high';
  const afterImage = document.createElement('img');
  afterImage.src = getAssetPath(project.after);
  afterImage.alt = project.afterAlt || `Après les travaux — ${project.title}`;
  afterImage.loading = prioritize ? 'eager' : 'lazy';
  if (prioritize) afterImage.fetchPriority = 'high';
  afterImage.className = 'comparison-after';
  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '0';
  slider.max = '100';
  slider.value = '50';
  slider.setAttribute('aria-label', `Comparer l’avant et l’après : ${project.title}`);
  slider.addEventListener('input', () => {
    const split = Number(slider.value);
    comparison.style.setProperty('--split', `${split}%`);
    beforeLabel.style.opacity = String(split > 22 ? 1 : split / 22);
    afterLabel.style.opacity = String(split < 78 ? 1 : (100 - split) / 22);
  });
  const beforeLabel = document.createElement('span');
  beforeLabel.className = 'comparison-label comparison-label--before';
  beforeLabel.textContent = 'Avant';
  const afterLabel = document.createElement('span');
  afterLabel.className = 'comparison-label comparison-label--after';
  afterLabel.textContent = 'Après';
  comparison.append(beforeImage, afterImage, beforeLabel, afterLabel, slider);
  return comparison;
}

function renderProjects(realizations) {
  const groups = [
    {
      sectionId: 'realisations-interieur',
      gridId: 'projects-interior',
      projects: Array.isArray(realizations.interior) ? realizations.interior.filter((project) => project.image).map((project) => ({ ...project, category: 'Intérieur' })) : []
    },
    {
      sectionId: 'realisations-exterieur',
      gridId: 'projects-exterior',
      projects: Array.isArray(realizations.exterior) ? realizations.exterior.filter((project) => project.image).map((project) => ({ ...project, category: 'Extérieur' })) : []
    },
    {
      sectionId: 'realisations-avant-apres',
      gridId: 'projects-before-after',
      projects: Array.isArray(realizations.beforeAfter) ? realizations.beforeAfter.filter((project) => project.before && project.after).map((project) => ({ ...project, category: 'Avant / après' })) : []
    }
  ];

  groups.forEach(({ sectionId, gridId, projects }) => {
    const projectsGrid = document.getElementById(gridId);
    projectsGrid.replaceChildren();
    projects.forEach((project) => {
      const article = document.createElement('article');
      article.className = `project-card${project.before && project.after ? ' project-card--comparison' : ''}`;
      const imageWrap = document.createElement('div');
      imageWrap.className = 'project-image-wrap';

      if (project.before && project.after) {
        imageWrap.append(createComparison(project));
      } else {
        const image = document.createElement('img');
        image.src = getAssetPath(project.image);
        image.alt = project.alt || project.title;
        image.loading = 'lazy';
        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'project-lightbox-trigger';
        trigger.setAttribute('aria-label', `Agrandir : ${project.title}`);
        trigger.dataset.image = getAssetPath(project.image);
        trigger.dataset.alt = image.alt;
        trigger.dataset.caption = project.title;
        trigger.append(image);
        imageWrap.append(trigger);
      }

      const meta = document.createElement('div');
      meta.className = 'project-meta';
      const title = document.createElement('h3');
      title.textContent = project.title;
      const category = document.createElement('span');
      category.textContent = project.category || '';
      meta.append(title, category);
      article.append(imageWrap, meta);
      if (project.description) {
        const description = document.createElement('p');
        description.textContent = project.description;
        article.append(description);
      }
      projectsGrid.append(article);
    });
    document.querySelector(`#${sectionId} .category-empty`).hidden = projects.length > 0;
  });

  document.querySelector('.projects').addEventListener('click', (event) => {
    const trigger = event.target.closest('.project-lightbox-trigger');
    if (!trigger) return;
    const lightbox = document.getElementById('gallery-lightbox');
    document.getElementById('lightbox-image').src = trigger.dataset.image;
    document.getElementById('lightbox-image').alt = trigger.dataset.alt;
    document.getElementById('lightbox-caption').textContent = trigger.dataset.caption;
    lightbox.showModal();
  });
}

function renderHeroComparison(realizations) {
  const project = Array.isArray(realizations.beforeAfter)
    ? realizations.beforeAfter.find((item) => item.before && item.after)
    : null;
  const heroImage = document.querySelector('.hero-image');
  if (!project || !heroImage) return;

  const comparison = createComparison(project, true);
  comparison.classList.add('hero-image-comparison');
  heroImage.replaceWith(comparison);
  document.querySelector('[data-content="heroImageCaption"]').textContent = project.title;
  document.querySelector('[data-content="heroImageLocation"]').textContent = 'Avant / après';
}

function setGalleryFilter(filter) {
  document.querySelectorAll('[data-gallery-category]').forEach((category) => {
    category.hidden = filter !== 'all' && category.dataset.galleryCategory !== filter;
  });
  document.querySelectorAll('button[data-gallery-filter]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.galleryFilter === filter));
  });
}

document.querySelectorAll('[data-gallery-filter]').forEach((control) => {
  control.addEventListener('click', () => setGalleryFilter(control.dataset.galleryFilter));
});
setGalleryFilter('all');

function setContent(data, realizations) {
  document.querySelectorAll('[data-content]').forEach((element) => {
    const value = data[element.dataset.content];
    if (value !== undefined) element.textContent = value;
  });
  document.querySelectorAll('[data-html]').forEach((element) => {
    const value = data[element.dataset.html];
    if (value !== undefined) {
      if (element.dataset.html === 'aboutText') element.textContent = value;
      else element.innerHTML = value;
    }
  });
  renderHeroComparison(realizations);
  document.querySelectorAll('[data-image]').forEach((image) => {
    const value = data[image.dataset.image];
    if (value) image.src = getAssetPath(value);
  });
  document.querySelectorAll('[data-alt]').forEach((image) => {
    const value = data[image.dataset.alt];
    if (value) image.alt = value;
  });

  const emailLink = document.querySelector('[data-email-link]');
  const hasEmail = Boolean(data.email && data.email.trim());
  emailLink.hidden = !hasEmail;
  if (hasEmail) emailLink.href = `mailto:${data.email.trim()}`;
  document.getElementById('contact-form').hidden = !hasEmail;
  document.getElementById('contact-unavailable').hidden = hasEmail;
  const phoneLink = document.querySelector('[data-phone-link]');
  phoneLink.closest('div').hidden = !data.phone;
  if (data.phone) phoneLink.href = `tel:${data.phone.replace(/[^+\d]/g, '')}`;
  document.querySelector('[data-content="location"]').closest('div').hidden = !data.location;

  const services = Array.isArray(data.services) ? data.services : fallbackContent.services;
  document.getElementById('services-grid').innerHTML = services.map((service, index) => `
    <article class="service-card"><span class="service-number">0${index + 1}</span><h3>${service.title}</h3><p>${service.description}</p></article>`).join('');

  renderProjects(realizations);
  document.title = `${data.brandName || fallbackContent.brandName} — ${data.brandTagline || 'Enduit imitation pierre'}`;
}

async function loadContent() {
  let data = fallbackContent;
  try {
    const response = await fetch('content/site.json', { cache: 'no-cache' });
    if (response.ok) data = { ...fallbackContent, ...await response.json() };
  } catch {
    // Use the built-in copy if the content file is unavailable.
  }

  let realizations = { beforeAfter: [], interior: [], exterior: [] };
  try {
    const response = await fetch('content/realizations.json', { cache: 'no-cache' });
    if (response.ok) realizations = await response.json();
  } catch {
    // Keep the site usable if the gallery index is unavailable.
  }
  setContent(data, realizations);
}

loadContent();

const lightbox = document.getElementById('gallery-lightbox');
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  nav.querySelectorAll('.nav-dropdown').forEach((dropdown) => { dropdown.open = false; });
}));

document.getElementById('contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent(`Demande de projet — ${data.get('name')}`);
  const body = encodeURIComponent(`Bonjour,\n\n${data.get('project')}\n\n${data.get('name')}\n${data.get('email')}`);
  const address = document.querySelector('[data-email-link]').getAttribute('href').replace('mailto:', '');
  document.getElementById('form-note').textContent = 'Votre logiciel de messagerie va s’ouvrir pour envoyer votre message.';
  window.location.href = `mailto:${address}?subject=${subject}&body=${body}`;
});
