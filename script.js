const main = document.querySelector("#main-content");
const header = document.querySelector("#site-header");
const galleryModal = document.querySelector("#gallery-modal");
const galleryImage = document.querySelector("#gallery-image");
const galleryCount = document.querySelector("#gallery-count");
const readingProgress = document.querySelector("#reading-progress");

let galleryImages = [];
let galleryIndex = 0;
let galleryTrigger = null;

const escapeHtml = (value) => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;");

const arrowIcon = `<svg class="icon icon-arrow" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15L15 5M7 5h8v8"/></svg>`;
const externalLink = (href, label, className = "text-link") =>
  `<a class="${className}" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(label)}</span>${arrowIcon}</a>`;

function renderTags(items, modifier = "") {
  return items.map((item) => `<span class="tag ${modifier}">${escapeHtml(item)}</span>`).join("");
}

function renderDescription(description, className = "") {
  if (Array.isArray(description)) {
    return `<ul class="${className} detail-list">${description.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }
  return `<p class="${className}">${escapeHtml(description)}</p>`;
}

function renderPageShell(view, eyebrow, title, intro, children) {
  return `
    <section class="view-page view-${view}">
      <div class="view-heading">
        <a class="back-link" href="#/"><svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M15 10H5M9 6l-4 4 4 4"/></svg>All perspectives</a>
        <p class="eyebrow">${escapeHtml(eyebrow)}</p>
        <h1>${escapeHtml(title)}</h1>
        <p class="view-intro">${escapeHtml(intro)}</p>
      </div>
      ${children}
    </section>`;
}

function renderLanding() {
  const cards = window.PORTFOLIO.profiles.map((profile) => `
    <a class="profile-card profile-${profile.id}" href="#/${profile.id}" aria-label="Explore the ${escapeHtml(profile.label)} perspective">
      <span class="profile-number">${escapeHtml(profile.number)}</span>
      <div class="profile-card-image">
        <img src="${escapeHtml(profile.image)}" alt="" loading="lazy">
      </div>
      <div class="profile-card-copy">
        <p>${escapeHtml(profile.eyebrow)}</p>
        <h2>${escapeHtml(profile.label)}</h2>
        <span class="card-arrow" aria-hidden="true">${arrowIcon}</span>
      </div>
    </a>`).join("");

  return `
    <section class="landing">
      <div class="landing-intro">
        <p class="eyebrow">Nairobi, Kenya · Computer scientist</p>
        <h1>One person.<br><span>Multiple perspectives.</span></h1>
        <p class="landing-lede">I’m Clifford Onyango - a developer, researcher and curious builder creating useful systems while staying connected to life beyond the screen.</p>
        <div class="landing-actions">
          <a class="button button-dark" href="#/recruiter">View my work</a>
          <a class="button button-outline" href="mailto:cliffordonyangog@gmail.com">Get in touch</a>
        </div>
      </div>
      <div class="profile-grid" aria-label="Choose a visitor perspective">${cards}</div>
    </section>`;
}

function renderRecruiter() {
  const data = window.PORTFOLIO.recruiter;
  const experience = data.experience.map((item) => `
    <article class="timeline-item">
      <p class="timeline-date">${escapeHtml(item.date)}</p>
      <div>
        <h3>${escapeHtml(item.role)}</h3>
        <p class="muted">${escapeHtml(item.organisation)}</p>
        <p>${escapeHtml(item.description)}</p>
      </div>
    </article>`).join("");
  const education = data.education.map((item) => `
    <article class="card">
      <p class="card-kicker">${escapeHtml(item.date)}</p>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.organisation)}</p>
      ${renderDescription(item.description, "muted")}
    </article>`).join("");
  const certifications = data.certifications.map((item) => `
    <article class="card compact-card">
      <p class="card-kicker">${escapeHtml(item.year)}</p>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.issuer)}</p>
    </article>`).join("");
  const projects = data.featuredProjects.map((item) => `
    <article class="card project-card">
      <p class="card-kicker">${escapeHtml(item.type)}</p>
      <h3>${escapeHtml(item.name)}</h3>
      <p>${escapeHtml(item.description)}</p>
      <div class="tag-row">${renderTags(item.tags)}</div>
      ${item.link ? externalLink(item.link, "Repository") : ""}
    </article>`).join("");

  return renderPageShell("recruiter", "Recruiter perspective", "Clifford Onyango", data.introduction, `
    <section class="content-section">
      <div class="section-heading"><p class="eyebrow">Core skills</p><h2>What I work with</h2></div>
      <div class="tag-row large-tags">${renderTags(data.skills, "skill-tag")}</div>
    </section>
    <section class="content-section">
      <div class="section-heading"><p class="eyebrow">Experience</p><h2>Selected roles</h2></div>
      <div class="timeline">${experience}</div>
    </section>
    <section class="content-section">
      <div class="section-heading"><p class="eyebrow">Education</p><h2>Academic foundation</h2></div>
      <div class="card-grid">${education}</div>
    </section>
    <section class="content-section">
      <div class="section-heading"><p class="eyebrow">Credentials</p><h2>Certifications</h2></div>
      <div class="card-grid three-up">${certifications}</div>
    </section>
    <section class="content-section">
      <div class="section-heading"><p class="eyebrow">Proof of work</p><h2>Featured projects</h2></div>
      <div class="card-grid">${projects}</div>
    </section>
    <section class="cta-panel">
      <div><p class="eyebrow">Let’s work</p><h2>Open to internships and software roles.</h2></div>
      <div class="cta-actions">
        <a class="button button-light" href="cv.html" download>Download CV</a>
        <a class="button button-outline-light" href="mailto:cliffordonyangog@gmail.com">Email Clifford</a>
      </div>
    </section>`);
}

function renderDeveloper() {
  const data = window.PORTFOLIO.developer;
  const projects = data.projects.map((project) => `
    <article class="card project-card featured-project">
      <div class="project-index">${escapeHtml(project.index)}</div>
      <p class="card-kicker">${escapeHtml(project.status)}</p>
      <h3>${escapeHtml(project.name)}</h3>
      <p>${escapeHtml(project.description)}</p>
      <div class="tag-row">${renderTags(project.tags)}</div>
      <div class="project-links">
        ${project.repository ? externalLink(project.repository, "GitHub") : ""}
        ${project.live ? externalLink(project.live, "Live demo") : ""}
      </div>
    </article>`).join("");
  const learning = data.learning.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

  return renderPageShell("developer", "Developer perspective", "I build systems, then improve the system.", data.introduction, `
    <section class="content-section">
      <div class="section-heading"><p class="eyebrow">Selected work</p><h2>Engineering projects</h2></div>
      <div class="project-list">${projects}</div>
    </section>
    <section class="content-section split-section">
      <div>
        <p class="eyebrow">Stack</p>
        <h2>Tools I use</h2>
        <div class="tag-row large-tags">${renderTags(data.stack, "skill-tag")}</div>
      </div>
      <div>
        <p class="eyebrow">Now learning</p>
        <h2>Current interests</h2>
        <ul class="learning-list">${learning}</ul>
      </div>
    </section>
    <section class="cta-panel developer-cta">
      <div><p class="eyebrow">Collaboration</p><h2>Have a hard problem worth solving?</h2></div>
      ${externalLink("https://github.com/itscliffordonyango", "Visit GitHub", "button button-light")}
    </section>`);
}

function renderPersonal() {
  const data = window.PORTFOLIO.personal;
  const facts = data.facts.map((fact) => `<article class="card"><h3>${escapeHtml(fact.title)}</h3><p>${escapeHtml(fact.description)}</p></article>`).join("");
  const lessons = data.lessons.map((lesson) => `
    <article class="lesson-row">
      <span>0${escapeHtml(lesson.number)}</span>
      <div><h3>${escapeHtml(lesson.title)}</h3><p>${escapeHtml(lesson.description)}</p></div>
    </article>`).join("");
  const galleries = data.gallery.map((item) => `
    <button class="gallery-card" type="button" data-gallery="${escapeHtml(item.images.join("|"))}" aria-label="Open ${escapeHtml(item.title)} gallery">
      <img src="${escapeHtml(item.cover)}" alt="${escapeHtml(item.title)}" loading="lazy">
      <span>${escapeHtml(item.title)}</span>
    </button>`).join("");

  return renderPageShell("personal", "Personal perspective", "Behind the code", data.introduction, `
    <section class="content-section">
      <div class="section-heading"><p class="eyebrow">Everyday life</p><h2>A few personal facts</h2></div>
      <div class="card-grid">${facts}</div>
    </section>
    <section class="content-section">
      <div class="section-heading"><p class="eyebrow">Lessons learned</p><h2>Coding, reflected honestly</h2></div>
      <div class="lesson-list">${lessons}</div>
    </section>
    <section class="content-section">
      <div class="section-heading"><p class="eyebrow">Life outside the terminal</p><h2>Photo collections</h2></div>
      <div class="gallery-grid">${galleries}</div>
    </section>`);
}

function renderAdventure() {
  const data = window.PORTFOLIO.adventure;
  const highlights = data.highlights.map((item) => `
    <article class="card adventure-card">
      <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy">
      <div><p class="card-kicker">${escapeHtml(item.location)}</p><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></div>
    </article>`).join("");
  const destinations = data.destinations.map((item) => `<span class="destination-chip">${escapeHtml(item)}</span>`).join("");

  return renderPageShell("adventure", "Adventure perspective", "Life beyond the screen", data.introduction, `
    <section class="content-section">
      <div class="section-heading"><p class="eyebrow">Places visited</p><h2>East African journeys</h2></div>
      <div class="destination-list">${destinations}</div>
    </section>
    <section class="content-section">
      <div class="section-heading"><p class="eyebrow">Field notes</p><h2>Adventure highlights</h2></div>
      <div class="adventure-grid">${highlights}</div>
    </section>
    <section class="cta-panel adventure-cta">
      <div><p class="eyebrow">Next chapter</p><h2>There are more stories to be found outside.</h2></div>
      <a class="button button-light" href="mailto:cliffordonyangog@gmail.com">Planning something? Involve me🫠</a>
    </section>`);
}

function renderBrowse() {
  const data = window.PORTFOLIO.browse;
  const cards = data.cards.map((card) => `
    <a class="card discovery-card" href="#/${escapeHtml(card.route)}">
      <p class="card-kicker">${escapeHtml(card.kicker)}</p>
      <h2>${escapeHtml(card.title)}</h2>
      <p>${escapeHtml(card.description)}</p>
      <span class="text-link">Explore <span aria-hidden="true">↗</span></span>
    </a>`).join("");

  return `
    <section class="view-page view-browse">
      <div class="view-heading">
        <a class="back-link" href="#/">&#8592; All perspectives</a>
        <p class="eyebrow">Just browsing</p>
        <h1>Welcome to the connected overview.</h1>
        <p class="view-intro">${escapeHtml(data.introduction)}</p>
      </div>
      <div class="discovery-grid">${cards}</div>
    </section>`;
}

function openGallery(images) {
  galleryTrigger = document.activeElement;
  galleryImages = images;
  galleryIndex = 0;
  galleryImage.src = galleryImages[0];
  galleryImage.alt = "Gallery image";
  galleryCount.textContent = `1 / ${galleryImages.length}`;
  galleryModal.hidden = false;
  document.body.classList.add("modal-open");
  galleryModal.querySelector(".gallery-close").focus();
}

function closeGallery() {
  galleryModal.hidden = true;
  document.body.classList.remove("modal-open");
  galleryImage.src = "";
  if (galleryTrigger) galleryTrigger.focus();
}

function moveGallery(direction) {
  if (!galleryImages.length) return;
  galleryIndex = (galleryIndex + direction + galleryImages.length) % galleryImages.length;
  galleryImage.src = galleryImages[galleryIndex];
  galleryCount.textContent = `${galleryIndex + 1} / ${galleryImages.length}`;
}

function route() {
  const path = location.hash.replace(/^#\/?/, "") || "home";
  const routes = {
    home: renderLanding,
    recruiter: renderRecruiter,
    developer: renderDeveloper,
    personal: renderPersonal,
    adventure: renderAdventure,
    browse: renderBrowse
  };
  main.innerHTML = (routes[path] || renderLanding)();
  header.classList.toggle("header-home", path === "home");
  document.querySelectorAll(".main-nav a[href^='#/']").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#/${path}`);
  });
  document.title = path === "home"
    ? "Clifford Onyango | Computer Scientist & Developer"
    : `${path[0].toUpperCase()}${path.slice(1)} | Clifford Onyango`;
  window.scrollTo({ top: 0, behavior: "instant" });
  main.querySelectorAll("[data-gallery]").forEach((button) => {
    button.addEventListener("click", () => openGallery(button.dataset.gallery.split("|")));
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();
galleryModal.querySelector(".gallery-close").addEventListener("click", closeGallery);
galleryModal.querySelector(".gallery-prev").addEventListener("click", () => moveGallery(-1));
galleryModal.querySelector(".gallery-next").addEventListener("click", () => moveGallery(1));
galleryModal.addEventListener("click", (event) => {
  if (event.target === galleryModal) closeGallery();
});
document.addEventListener("keydown", (event) => {
  if (galleryModal.hidden) return;
  if (event.key === "Escape") closeGallery();
  if (event.key === "ArrowLeft") moveGallery(-1);
  if (event.key === "ArrowRight") moveGallery(1);
});
window.addEventListener("scroll", () => {
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const progress = height > 0 ? (window.scrollY / height) * 100 : 0;
  readingProgress.style.width = `${Math.min(100, progress)}%`;
  header.classList.toggle("is-scrolled", window.scrollY > 20);
}, { passive: true });
window.addEventListener("hashchange", route);
route();
