const { profile, projects } = window.portfolio;
const $ = selector => document.querySelector(selector);
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};
const link = (text, href) => {
  const a = el("a", "", text);
  a.href = href;
  if (href.startsWith("http")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  return a;
};
document.documentElement.classList.add("js");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Роботи
$("#projects").append(...projects.map((project, index) => {
  const card = el("article", "card");
  card.style.cssText = `--i:${index};--bg:${project.bg};--fg:${project.fg}`;
  const text = el("div");
  text.append(el("h3", "", project.title), el("p", "", project.summary));
  if (project.implementation) text.append(el("p", "", project.implementation));
  const links = el("div", "links");
  if (project.demo) links.append(link(project.type === "bot" ? "Відкрити бота" : "Відкрити сайт", project.demo));
  if (project.repository) links.append(link("Код на GitHub", project.repository));
  text.append(links);
  const shot = el("div", "shot");
  const image = el("img");
  image.src = project.image;
  image.alt = project.imageAlt;
  shot.append(image);
  card.append(text, shot);
  return card;
}));

for (const {author, text} of window.portfolio.reviews ?? []) {
  const quote = el("figure");
  quote.append(el("blockquote", "", text), el("figcaption", "", author));
  $("#quotes").append(quote);
}
$("#review").href = "mailto:" + profile.email + "?subject=" + encodeURIComponent("Відгук про співпрацю") +
  "&body=" + encodeURIComponent("Проєкт: \nМій відгук: \nЧи можна опублікувати відгук на сайті: \nЯк мене підписати: ");

// Контакти
const contacts = [
  ["Telegram", "Написати в чат", profile.telegram],
  ["Пошта", profile.email, profile.email && "mailto:" + profile.email],
  ["Телефон", profile.phone, profile.phone && "tel:" + profile.phone],
  ["GitHub", "Nick43114", profile.github],
];
for (const [title, value, href] of contacts) {
  if (!href) continue;
  const row = link("", href);
  row.className = "row";
  row.append(el("b", "", title), el("span", "", value));
  $("#contacts").append(row);
}
$("#copy").addEventListener("click", async event => {
  try { await navigator.clipboard.writeText(profile.email); event.target.textContent = "Пошту скопійовано"; }
  catch { event.target.textContent = profile.email; }
});

// Ім'я: літери жирнішають біля курсора
const name = $("#name");
const letters = [...name.textContent].map((char, index) => {
  const span = el("span", "ch", char);
  span.style.setProperty("--i", index);
  return span;
});
name.replaceChildren(...letters);
function weigh(x) {
  const reach = innerWidth * 0.22;
  const centers = letters.map(l => { const r = l.getBoundingClientRect(); return r.left + r.width / 2; });
  letters.forEach((l, i) => l.style.setProperty("--w", Math.round(300 + 600 * Math.max(0, 1 - Math.abs(x - centers[i]) / reach))));
}
const compact = matchMedia("(max-width: 820px), (pointer: coarse)");
if (!calm && !compact.matches) {
  let touched = false;
  const hero = $(".hero");
  hero.addEventListener("pointermove", event => {
    touched = true;
    weigh(event.clientX);
    $(".ring").style.setProperty("--mx", (event.clientX / innerWidth - 0.5) * -40 + "px");
    $(".ring").style.setProperty("--my", (event.clientY / innerHeight - 0.5) * -40 + "px");
  });
  // поки курсора немає (і на телефоні) хвиля рухається сама
  const wave = time => {
    if (!touched && scrollY < innerHeight) weigh((Math.sin(time / 900) * 0.5 + 0.5) * innerWidth);
    requestAnimationFrame(wave);
  };
  setTimeout(() => requestAnimationFrame(wave), 1500);
  hero.addEventListener("pointerleave", () => { touched = false; });
}

// Стрічка, слова «Про мене», стопка карток
const story = $("#story");
const words = story.textContent.split(" ").map(word => el("span", "wd", word));
story.replaceChildren(...words.flatMap(word => [word, " "]));
const cards = [...document.querySelectorAll(".card")];
const track = $("#track");
let offset = 0, last = scrollY, boost = 0;
function onScroll() {
  if (compact.matches || calm) return;
  const box = story.getBoundingClientRect();
  const progress = (innerHeight * 0.85 - box.top) / (box.height + innerHeight * 0.3);
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  words.forEach((word, i) => word.classList.toggle("on", atEnd || i < progress * words.length));
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    const covered = next ? Math.max(0, Math.min(1, 1 - (next.getBoundingClientRect().top - card.getBoundingClientRect().top) / card.offsetHeight)) : 0;
    card.style.transform = calm ? "" : `scale(${1 - covered * 0.06})`;
  });
  boost = Math.min(14, boost + Math.abs(scrollY - last) * 0.08);
  last = scrollY;
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();
if (!calm) requestAnimationFrame(function roll() {
  offset = (offset + 0.7 + boost) % (track.scrollWidth / 2);
  boost *= 0.92;
  track.style.transform = `translateX(${-offset}px)`;
  requestAnimationFrame(roll);
});
