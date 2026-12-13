const { profile, projects, courses } = window.portfolio;
const typeLabel = { web: "Веб-сайт", bot: "Telegram-бот" };
const list = document.querySelector("#project-list");
const status = document.querySelector("#status");
const filters = [...document.querySelectorAll("[data-filter]")];
const dialog = document.querySelector("#case-dialog");
const caseContent = document.querySelector("#case-content");

function node(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (value) element.textContent = value;
  return element;
}

function publicLink(label, value, className, local = false) {
  if (!value) return null;

  try {
    const url = new URL(value, local ? document.baseURI : undefined);
    const allowed = ["https:", "http:", "mailto:"].includes(url.protocol)
      || (local && url.protocol === "file:");
    if (!allowed) return null;

    const anchor = node("a", className, label);
    anchor.href = url.href;
    if (url.protocol !== "mailto:") {
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      const icon = node("span", "", "↗");
      icon.setAttribute("aria-hidden", "true");
      if (className) anchor.append(icon);
    }
    return anchor;
  } catch {
    return null;
  }
}

function put(selector, value) {
  if (value) document.querySelector(selector).textContent = value;
}

if (profile.name) {
  put("[data-brand]", profile.name);
  put("[data-eyebrow]", profile.name + " · портфоліо розробника");
  put("[data-footer]", profile.name + " · портфоліо");
  document.title = profile.name + " — сайти й Telegram-боти";
}
put("[data-intro]", profile.intro);
put("[data-bio]", profile.bio);
put("[data-university]", profile.university);
put("[data-program]", profile.program);

const contactLinks = document.querySelector("#contact-links");
const availableContacts = [
  publicLink("Telegram", profile.telegram, "contact-link"),
  publicLink("GitHub", profile.github, "contact-link"),
  publicLink("Електронна пошта", profile.email ? "mailto:" + profile.email : "", "contact-link"),
].filter(Boolean);
contactLinks.append(...availableContacts);
document.querySelector("#contact-note").hidden = availableContacts.length > 0;

const courseList = document.querySelector("#courses");
for (const course of courses) {
  if (!course.title) continue;
  const item = node("li");
  item.append(publicLink(course.title, course.url, "", true) || node("strong", "", course.title));
  if (course.detail) item.append(node("small", "", course.detail));
  courseList.append(item);
}
courseList.hidden = !courseList.childElementCount;

const plural = new Intl.PluralRules("uk");
for (const [type, forms] of Object.entries({
  web: { one: "сайт", few: "сайти", many: "сайтів" },
  bot: { one: "Telegram-бот", few: "Telegram-боти", many: "Telegram-ботів" },
})) {
  const counter = document.querySelector("[data-" + type + "-count]");
  const count = projects.filter(project => project.type === type).length;
  counter.textContent = String(count);
  counter.parentElement.replaceChildren(counter, " " + forms[plural.select(count)]);
}

function coverFor(project) {
  const cover = node("div", "project-cover");
  cover.dataset.variant = project.variant;
  const mock = node("div", project.type === "bot" ? "mock chat" : "mock");
  mock.setAttribute("aria-hidden", "true");
  mock.append(node("i"), node("b"), node("em"));
  cover.append(mock);

  if (project.image) {
    const img = node("img");
    img.alt = project.imageAlt || "";
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener("error", () => img.remove(), { once: true });
    img.src = project.image;
    cover.append(img);
  }
  return cover;
}

function showCase(project) {
  const title = node("h2", "", project.title);
  title.id = "case-title";
  caseContent.replaceChildren(node("span", "project-type", typeLabel[project.type]), title);
  if (project.summary) caseContent.append(node("p", "", project.summary));

  const sections = [
    ["Завдання", project.task],
    ["Реалізація", project.implementation],
    ["Результат", project.result],
  ];
  for (const [heading, value] of sections) {
    if (value) caseContent.append(node("h3", "", heading), node("p", "", value));
  }

  if (project.stack.length) {
    const stack = node("ul", "stack");
    stack.setAttribute("aria-label", "Технології");
    stack.append(...project.stack.map(technology => node("li", "", technology)));
    caseContent.append(stack);
  }

  const links = [
    publicLink(project.type === "bot" ? "Відкрити бота" : "Переглянути сайт", project.demo, "case-link"),
    publicLink("Код на GitHub", project.repository, "case-link"),
  ].filter(Boolean);
  if (links.length) {
    const linkRow = node("div", "case-links");
    linkRow.append(...links);
    caseContent.append(linkRow);
  }

  if (caseContent.childElementCount === 2) {
    caseContent.append(node("p", "", "Опис і посилання на цей проєкт з’являться згодом."));
  }
  dialog.showModal();
}

function projectCard(project) {
  const card = node("article", "project");
  card.dataset.type = project.type;
  const body = node("div", "project-body");
  const open = node("button", "case-open", "Переглянути кейс");
  open.type = "button";
  open.setAttribute("aria-label", "Переглянути кейс «" + project.title + "»");
  open.setAttribute("aria-haspopup", "dialog");
  const arrow = node("span", "", " ↗");
  arrow.setAttribute("aria-hidden", "true");
  open.append(arrow);
  open.addEventListener("click", () => showCase(project));

  body.append(node("span", "project-type", typeLabel[project.type]), node("h3", "", project.title));
  if (project.summary) body.append(node("p", "", project.summary));
  const telegram = project.type === "bot" && project.demo
    ? publicLink("Відкрити в Telegram ", project.demo, "case-open")
    : null;
  body.append(telegram || open);
  card.append(coverFor(project), body);
  return card;
}

function renderProjects(type) {
  const matches = projects.filter(project => type === "all" || project.type === type);
  list.replaceChildren(...matches.map(projectCard));
  if (!matches.length) list.append(node("p", "muted", "У цій категорії поки немає робіт."));
  status.textContent = "Кількість проєктів на сторінці — " + matches.length;
}
for (const filter of filters) {
  filter.addEventListener("click", () => {
    for (const button of filters) button.setAttribute("aria-pressed", String(button === filter));
    renderProjects(filter.dataset.filter);
  });
}
dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right
    || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
renderProjects("all");

function drawHero() {
  const canvas = document.querySelector("#mesh");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = 650 * ratio;
  canvas.height = 500 * ratio;
  ctx.scale(ratio, ratio);
  ctx.lineCap = "round";
  const segments = [];

  // Project a warped torus and paint the back wires before the front wires.
  function project(u, v) {
    const radius = 147 + 16 * Math.cos(3 * u + .6);
    const tube = 47 + 15 * Math.sin(2 * u - .2);
    const circumference = radius + tube * Math.cos(v);
    const x = circumference * Math.cos(u);
    const y = circumference * Math.sin(u);
    const z = tube * Math.sin(v) + 25 * Math.sin(2 * u + .65);
    const tiltedY = y * .69 - z * .724;
    const tiltedZ = y * .724 + z * .69;
    const perspective = 570 / (570 - tiltedZ);
    return {
      x: 355 + (x * .93 + tiltedY * .37) * perspective,
      y: 241 + (-x * .37 + tiltedY * .93) * perspective,
      z: tiltedZ,
    };
  }

  function wire(u1, v1, u2, v2, weight) {
    const a = project(u1, v1);
    const b = project(u2, v2);
    segments.push({ a, b, depth: (a.z + b.z) / 2, weight });
  }

  const turn = 2 * Math.PI;
  for (let u = 0; u < 112; u++) {
    for (let v = 0; v < 15; v++) {
      wire(u * turn / 112, v * turn / 15, (u + 1) * turn / 112, v * turn / 15, .95);
    }
  }
  for (let u = 0; u < 59; u++) {
    for (let v = 0; v < 24; v++) {
      wire(u * turn / 59, v * turn / 24, u * turn / 59, (v + 1) * turn / 24, .74);
    }
  }
  segments.sort((a, b) => a.depth - b.depth);

  for (const { a, b, depth, weight } of segments) {
    const strength = Math.max(0, Math.min(1, (depth + 135) / 285));
    ctx.strokeStyle = "rgba(197,161,255," + (.15 + strength * strength * .66) * weight + ")";
    ctx.lineWidth = .69 + .44 * strength;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
}
drawHero();
