/*
 * Small hover details for the profile pages, for mouse and trackpad only, and skipped when
 * the visitor asks for less motion. Without this module every hover still works, as plain CSS.
 *
 * 1. Selection frame: in the intro ([data-select]), a design-tool style frame with corner
 *    handles and a live W × H tag glides between the links, icon included. It fills in from
 *    the edge the pointer came in on.
 * 2. Hue sweep: each of those links' letters flashes through a colour and settles back.
 */

const fine = matchMedia("(hover: hover) and (pointer: fine)");
const still = matchMedia("(prefers-reduced-motion: reduce)");

if (fine.matches && !still.matches) {
  document.documentElement.classList.add("js-details");
  for (const scope of document.querySelectorAll("[data-select]")) selectionFrame(scope);
}

/** The edge of `rect` nearest the pointer: where it came in, or where it is leaving. */
function edge(rect, x, y) {
  const d = { left: x - rect.left, right: rect.right - x, top: y - rect.top, bottom: rect.bottom - y };
  // Links are wide and short, so compare each distance relative to the box's own size.
  const n = { left: d.left / rect.width, right: d.right / rect.width, top: d.top / rect.height, bottom: d.bottom / rect.height };
  return Object.keys(n).reduce((a, b) => (n[a] <= n[b] ? a : b));
}

/** clip-path that hides the whole box against `side`, so growing to inset(0) reads as a wipe from it. */
const collapsed = {
  left: "inset(0 100% 0 0)",
  right: "inset(0 0 0 100%)",
  top: "inset(0 0 100% 0)",
  bottom: "inset(100% 0 0 0)",
};

/** Puts `el`'s ::before at the collapsed state for `side` with no transition, then lets it grow. */
function wipeIn(el, side) {
  el.style.setProperty("--wipe-from", collapsed[side]);
  el.dataset.wipe = "set";
  getComputedStyle(el, "::before").clipPath; // commit the start state before transitioning
  el.dataset.wipe = "on";
}

/* ---------- selection frame ---------- */

function selectionFrame(scope) {
  const links = [...scope.querySelectorAll("a.link")].filter((a) => a.offsetParent !== null || a.getClientRects().length);
  if (!links.length) return;

  const frame = document.createElement("div");
  frame.className = "sel-frame";
  frame.setAttribute("aria-hidden", "true");
  frame.innerHTML = `<i></i><i></i><i></i><i></i><b class="sel-tag"></b>`;
  scope.append(frame);
  const tag = frame.querySelector(".sel-tag");

  let current = null;
  let hideTimer = 0;
  let raf = 0;

  for (const link of links) {
    sweepLetters(link);
    link.addEventListener("pointerenter", (e) => select(link, e));
    link.addEventListener("pointerleave", () => {
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hide, 140); // a short grace so moving to the next link glides instead of blinking
    });
  }

  /** The box to frame: the link's line box under the pointer, joined with the icon just before it. */
  function box(link, e) {
    // Measure the visible letters, and join every fragment on the pointer's line (a link can wrap).
    const rects = [...(link.querySelector(".sweep") ?? link).getClientRects()].filter((q) => q.width > 0);
    const line = rects.find((q) => e.clientY >= q.top - 2 && e.clientY <= q.bottom + 2) ?? rects[0];
    const same = rects.filter((q) => Math.abs(q.top - line.top) < 2);
    let left = Math.min(...same.map((q) => q.left));
    const right = Math.max(...same.map((q) => q.right));
    const { top, bottom } = line;
    const icon = link.previousElementSibling;
    if (icon instanceof SVGElement && line === rects[0]) {
      const i = icon.getBoundingClientRect();
      if (Math.abs(i.right - left) < 14 && i.bottom > top && i.top < bottom) left = Math.min(left, i.left);
    }
    const s = scope.getBoundingClientRect();
    const padX = 4;
    const padY = 1;
    return { x: left - s.left - padX, y: top - s.top - padY, w: right - left + padX * 2, h: bottom - top + padY * 2 };
  }

  function place(b) {
    frame.style.translate = `${b.x}px ${b.y}px`;
    frame.style.width = `${b.w}px`;
    frame.style.height = `${b.h}px`;
  }

  function select(link, e) {
    clearTimeout(hideTimer);
    const b = box(link, e);
    if (!current) {
      // Appearing: jump into place, then fill in from the edge the pointer crossed.
      frame.dataset.snap = "";
      place(b);
      getComputedStyle(frame).translate;
      delete frame.dataset.snap;
      frame.dataset.show = "";
      wipeIn(frame, edge(link.getBoundingClientRect(), e.clientX, e.clientY));
    } else {
      place(b); // gliding from the previous link
    }
    current = link;
    countSize();
  }

  function hide() {
    current = null;
    delete frame.dataset.show;
    delete frame.dataset.wipe;
  }

  /** Keeps the W × H tag live while the frame resizes on its way to the next link. */
  function countSize() {
    cancelAnimationFrame(raf);
    const until = performance.now() + 450;
    const tick = (t) => {
      tag.textContent = `${Math.round(frame.offsetWidth)} × ${Math.round(frame.offsetHeight)}`;
      if (t < until) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }
}

/** Wraps a link's letters for the hue sweep; screen readers keep reading the plain text. */
function sweepLetters(link) {
  if (link.querySelector(".sweep") || link.children.length) return;
  const text = link.textContent;
  const base = Math.floor(Math.random() * 360);
  const letters = [...text]
    .map((ch, i) => {
      if (ch === " ") return " ";
      const delay = i * 22 + Math.floor(Math.random() * 30);
      return `<span style="--d:${delay}ms;--h:${(base + i * 14) % 360}deg">${ch.replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`)}</span>`;
    })
    .join("");
  link.innerHTML = `<span class="sr-only">${link.innerHTML}</span><span aria-hidden="true" class="sweep">${letters}</span>`;
}
