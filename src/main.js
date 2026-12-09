const root = document.documentElement;
const theme = document.querySelector("#theme-toggle");
const preferred = matchMedia("(prefers-color-scheme: dark)");
const activeTheme = () =>
  root.dataset.theme ?? (preferred.matches ? "dark" : "light");
const updateTheme = () =>
  theme.setAttribute("aria-pressed", String(activeTheme() === "dark"));

theme.hidden = false;
updateTheme();
preferred.addEventListener("change", updateTheme);
theme.addEventListener("click", () => {
  const next = activeTheme() === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  updateTheme();
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch {
    // The selected theme still applies to this page.
  }
});

const header = document.querySelector(".top");
const menu = document.querySelector("#menu-toggle");
const nav = document.querySelector("#navigation");
const mobile = matchMedia("(max-width: 62rem)");
const links = [...nav.querySelectorAll("a")];
const sections = links.map((link) => document.querySelector(link.hash));
const menuIsOpen = () => menu.getAttribute("aria-expanded") === "true";

function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  nav.hidden = mobile.matches && !open;
}

function syncMenu() {
  const focusWasInNav = nav.contains(document.activeElement);
  const focusWasOnMenu = document.activeElement === menu;
  menu.hidden = !mobile.matches;
  toggleMenu(false);
  if (mobile.matches && focusWasInNav) menu.focus();
  if (!mobile.matches && focusWasOnMenu) links[0].focus();
}

menu.addEventListener("click", () => toggleMenu(!menuIsOpen()));
mobile.addEventListener("change", syncMenu);
syncMenu();

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuIsOpen()) {
    toggleMenu(false);
    menu.focus();
  }
});

document.addEventListener("pointerdown", (event) => {
  if (menuIsOpen() && !header.contains(event.target)) {
    const focusWasInNav = nav.contains(document.activeElement);
    toggleMenu(false);
    if (focusWasInNav) menu.focus();
  }
});

header.addEventListener("focusout", (event) => {
  if (
    menuIsOpen() &&
    event.relatedTarget &&
    !header.contains(event.relatedTarget)
  ) {
    toggleMenu(false);
  }
});

links.forEach((link, index) => {
  link.addEventListener("click", () => {
    anchor = link.hash;
    scheduleUpdate();
    if (!menuIsOpen()) return;
    toggleMenu(false);
    sections[index].tabIndex = -1;
    sections[index].focus({ preventScroll: true });
  });
});

let pending = false;
let anchor = location.hash;

function clearAnchor() {
  anchor = "";
  scheduleUpdate();
}
function updateCurrentSection() {
  pending = false;
  const scroll = document.scrollingElement;
  const atEnd =
    scroll.scrollTop > 0 &&
    scroll.scrollHeight - scroll.scrollTop - scroll.clientHeight < 4;
  const boundary = header.getBoundingClientRect().bottom + 48;
  const target = links.findIndex((link) => link.hash === anchor);
  const index = atEnd
    ? target < 0
      ? sections.length - 1
      : target
    : sections.findLastIndex(
        (section) => section.getBoundingClientRect().top <= boundary,
      );
  links.forEach((link, position) => {
    if (position === Math.max(0, index))
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function scheduleUpdate() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(updateCurrentSection);
}

addEventListener("hashchange", () => {
  anchor = location.hash;
  scheduleUpdate();
});
addEventListener("wheel", clearAnchor, { passive: true });
addEventListener("touchstart", clearAnchor, { passive: true });
addEventListener("keydown", (event) => {
  if (
    ["PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"].includes(
      event.key,
    )
  )
    clearAnchor();
});
addEventListener("scroll", scheduleUpdate, { passive: true });
addEventListener("resize", scheduleUpdate);
new ResizeObserver(scheduleUpdate).observe(document.querySelector("main"));
updateCurrentSection();
