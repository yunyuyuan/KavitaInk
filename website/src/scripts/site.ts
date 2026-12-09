function all<T extends Element = HTMLElement>(
  selector: string,
  root: ParentNode = document,
): T[] {
  return Array.from(root.querySelectorAll<T>(selector));
}

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
if ("IntersectionObserver" in window && !reducedMotion) {
  document.documentElement.classList.add("js-ready");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  all(".reveal").forEach((element) => observer.observe(element));
}

const menuButton = document.querySelector<HTMLButtonElement>(".menu-toggle");
const mobileNav = document.querySelector<HTMLElement>("#mobile-nav");
function closeMenu() {
  if (!menuButton || !mobileNav) return;
  menuButton.setAttribute("aria-expanded", "false");
  mobileNav.hidden = true;
}
menuButton?.addEventListener("click", () => {
  if (!mobileNav) return;
  const open = menuButton.getAttribute("aria-expanded") !== "true";
  menuButton.setAttribute("aria-expanded", String(open));
  mobileNav.hidden = !open;
});
all<HTMLAnchorElement>("#mobile-nav a").forEach((a) =>
  a.addEventListener("click", closeMenu),
);
document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    menuButton?.getAttribute("aria-expanded") === "true"
  ) {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia("(min-width: 701px)").addEventListener("change", (e) => {
  if (e.matches) closeMenu();
});

const comic = document.querySelector<HTMLElement>("[data-reader-comic]");
const novel = document.querySelector<HTMLElement>("[data-reader-novel]");
all<HTMLButtonElement>("[data-preview]").forEach((button) => {
  button.addEventListener("click", () => {
    const isComic = button.dataset.preview === "comic";
    if (comic) comic.hidden = !isComic;
    if (novel) novel.hidden = isComic;
    all<HTMLButtonElement>("[data-preview]").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
  });
});

const spread = document.querySelector<HTMLElement>("[data-spread-window]");
const badge = document.querySelector<HTMLElement>("[data-spread-badge]");
const indicator = document.querySelector<HTMLElement>("[data-half-indicator]");
const halfButtons = all<HTMLButtonElement>("[data-half]");
let split = false;
let half = 0;
function updateSpread() {
  spread?.classList.toggle("is-split", split);
  spread?.classList.toggle("is-left", half === 1);
  if (badge)
    badge.textContent = split
      ? `${badge.dataset.halfLabel} 0${half + 1} / 02`
      : badge.dataset.wholeLabel || "FULL SPREAD";
  if (indicator)
    indicator.textContent = split ? `0${half + 1} / 02` : "01 — 02";
  halfButtons.forEach((button) => {
    button.disabled =
      !split || (button.dataset.half === "previous" ? half === 0 : half === 1);
  });
}
all<HTMLButtonElement>("[data-split-mode]").forEach((button) => {
  button.addEventListener("click", () => {
    split = button.dataset.splitMode === "split";
    half = 0;
    all<HTMLButtonElement>("[data-split-mode]").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    updateSpread();
  });
});
halfButtons.forEach((button) =>
  button.addEventListener("click", () => {
    if (!split) return;
    half = button.dataset.half === "next" ? 1 : 0;
    updateSpread();
  }),
);

const tabContent = document.querySelector<HTMLElement>(
  "[data-demo-tab-content]",
);
all<HTMLButtonElement>("[data-demo-tab]").forEach((button) => {
  button.setAttribute(
    "aria-pressed",
    String(button.classList.contains("is-active")),
  );
  button.addEventListener("click", () => {
    all<HTMLButtonElement>("[data-demo-tab]").forEach((item) => {
      const selected = button === item;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    const key = button.dataset.demoTab;
    if (tabContent && key)
      tabContent.textContent = tabContent.dataset[key] || "";
  });
});

const typePage = document.querySelector<HTMLElement>("[data-type-page]");
let fontSize = 14;
all<HTMLButtonElement>("[data-font-size]").forEach((button) =>
  button.addEventListener("click", () => {
    fontSize = Math.max(
      11,
      Math.min(19, fontSize + (button.dataset.fontSize === "larger" ? 1 : -1)),
    );
    typePage?.style.setProperty("--type-size", `${fontSize}px`);
    all<HTMLButtonElement>("[data-font-size]").forEach((item) => {
      item.disabled =
        item.dataset.fontSize === "larger" ? fontSize === 19 : fontSize === 11;
    });
  }),
);
const spacingButton = document.querySelector<HTMLButtonElement>(
  "[data-line-spacing]",
);
spacingButton?.addEventListener("click", () => {
  const spacious = spacingButton.getAttribute("aria-pressed") !== "true";
  const value = spacious ? "2.1" : "1.7";
  spacingButton.setAttribute("aria-pressed", String(spacious));
  typePage?.style.setProperty("--type-line", value);
  const label = spacingButton.querySelector("span");
  if (label) label.textContent = value;
});

const queue = document.querySelector<HTMLElement>("[data-download-queue]");
const pauseAll = document.querySelector<HTMLButtonElement>("[data-pause-all]");
const itemButtons = all<HTMLButtonElement>("[data-item-toggle]");
function updateQueue() {
  if (!queue || !pauseAll) return;
  const everyPaused = itemButtons.every(
    (button) => button.getAttribute("aria-pressed") === "true",
  );
  itemButtons.forEach((button) => {
    const paused = button.getAttribute("aria-pressed") === "true";
    const row = button.closest<HTMLElement>(".queue-item");
    row?.classList.toggle("is-paused", paused);
    const state = row?.querySelector<HTMLElement>("[data-queue-status]");
    if (state)
      state.textContent =
        (paused ? queue.dataset.pausedLabel : queue.dataset.activeLabel) || "";
    const glyph = button.querySelector("span");
    if (glyph) glyph.textContent = paused ? "▷" : "Ⅱ";
  });
  const label = pauseAll.querySelector("span");
  if (label)
    label.textContent =
      (everyPaused ? queue.dataset.resumeLabel : queue.dataset.pauseLabel) ||
      "";
  pauseAll.setAttribute("aria-pressed", String(everyPaused));
  const icon = pauseAll.querySelector("svg");
  if (icon) icon.style.opacity = everyPaused ? "0.4" : "1";
}
itemButtons.forEach((button) =>
  button.addEventListener("click", () => {
    button.setAttribute(
      "aria-pressed",
      String(button.getAttribute("aria-pressed") !== "true"),
    );
    updateQueue();
  }),
);
pauseAll?.addEventListener("click", () => {
  const shouldPause = !itemButtons.every(
    (button) => button.getAttribute("aria-pressed") === "true",
  );
  itemButtons.forEach((button) =>
    button.setAttribute("aria-pressed", String(shouldPause)),
  );
  updateQueue();
});

// Keep the last language as a preference without redirecting shared links.
try {
  localStorage.setItem("kavitaink-language", document.documentElement.lang);
} catch {
  /* Storage may be disabled. */
}
