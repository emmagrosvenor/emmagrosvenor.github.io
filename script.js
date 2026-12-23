/* =========================================================================
   PORTFOLIO SITE — SCRIPT
   -------------------------------------------------------------------------
   You normally don't need to edit this file.

   - To ADD or EDIT projects:   projects.js
   - To ARRANGE the grid:       open layout.html, drag, copy, paste into layout.js
   - To ARRANGE a project's page: open project-editor.html, then paste into pages.js
   - This file builds the gallery and holds helpers used by the project pages.
   ========================================================================= */

/* -------------------------------------------------------------------------
   Shared helpers (also used by layout.html)
   ------------------------------------------------------------------------- */
const COLUMN_COUNT = 3;          // columns on a computer
const MOBILE_COLUMN_COUNT = 2;   // columns on a phone
// Screens up to this width get the phone version (keep in step with style.css)
const PHONE_QUERY = "(max-width: 800px)";

// For these categories the text that appears when you hover a tile is the
// title and then the place and date (e.g. "Lisbon, 2022"), with no subtitle.
// Add or remove categories to change it, e.g. ["photography"] or [] for none.
const HOVER_NO_SUBTITLE = ["photography", "artwork", "art"];

// WIDE PROJECTS: a project marked "wide" in layout.html spans two columns of the
// gallery on a computer. On a phone (2 columns) it stays one column wide; change
// this to true to let it span both phone columns as well.
const WIDE_ON_PHONE = false;

// A wide tile needs the columns it covers to be equally tall above it. Instead of
// leaving white space, the shorter column is moved down a little (its top edge
// then sits lower than the others). This is the most it may move down, in pixels;
// any remaining difference is left as white space. Use 0 to switch moving off.
const WIDE_MAX_SHIFT = 100000;   // no limit: columns move down as far as needed so the wide tile has no gap above it

// If a bit of white space is still left above a wide tile (for example when two wide
// tiles share a column), the photos just above it are made a little taller, cropping
// them slightly, so that the edges line up exactly. This is how much taller they may
// become, as a share of their height (0.5 = 50%). Use 0 to switch cropping off.
const WIDE_MAX_CROP = 0.5;

function columnCountNow() {
  return window.matchMedia(PHONE_QUERY).matches ? MOBILE_COLUMN_COUNT : COLUMN_COUNT;
}

// Every project is recognised by its image path, so no id numbers are needed.
function keyOf(project) {
  return project.image;
}

// Finds a photo's height-to-width ratio so columns can be balanced by the
// real size of each photo.
function getAspectRatio(src) {
  return new Promise((resolve) => {
    const img = new Image();
    const giveUp = setTimeout(() => resolve(1.2), 1500); // sensible default if a photo is slow/broken
    img.onload = () => {
      clearTimeout(giveUp);
      resolve(img.naturalWidth ? img.naturalHeight / img.naturalWidth : 1.2);
    };
    img.onerror = () => {
      clearTimeout(giveUp);
      resolve(1.2);
    };
    img.src = src;
  });
}

// Decides which project goes in which column, and in what order.
//  1. Projects listed in layout.js go exactly where you put them.
//  2. Projects NOT in layout.js (i.e. new ones) go to the TOP of whichever
//     column is currently shortest, with the first one in projects.js ending
//     up highest.
//  3. If layout.js is still empty, everything is placed automatically in the
//     order of projects.js, filling the shortest column each time.
// "count" is the number of columns: 3 (computer, saved as "layout" in
// layout.js) or 2 (phone, saved as "layoutMobile"). If you haven't arranged
// the phone version yet, it follows the order of your computer layout.
async function arrangeColumns(count = COLUMN_COUNT) {
  const ratios = await Promise.all(projects.map((p) => getAspectRatio(p.thumbnail || p.image)));
  const ratioOf = new Map(projects.map((p, i) => [keyOf(p), ratios[i]]));
  const byKey = new Map(projects.map((p) => [keyOf(p), p]));

  const columns = Array.from({ length: count }, () => []);
  const heights = new Array(count).fill(0);
  const shortest = () => heights.indexOf(Math.min(...heights));

  const savedList =
    count === MOBILE_COLUMN_COUNT
      ? typeof layoutMobile !== "undefined" ? layoutMobile : null
      : typeof layout !== "undefined" ? layout : null;
  const saved =
    Array.isArray(savedList) &&
    savedList.length === count &&
    savedList.some((list) => list.length)
      ? savedList
      : null;

  const wideList = typeof layoutWide !== "undefined" && Array.isArray(layoutWide) ? layoutWide : [];
  const wide = new Set(wideList.filter((key) => byKey.has(key)));

  const placed = new Set();
  if (saved) {
    saved.forEach((keys, c) => {
      keys.forEach((key) => {
        const project = byKey.get(key);
        if (project && !placed.has(key)) {          // projects you've deleted are skipped
          columns[c].push(project);
          heights[c] += ratioOf.get(key);
          placed.add(key);
        }
      });
    });
  }

  const fresh = projects.filter((p) => !placed.has(keyOf(p)));
  if (saved) {
    [...fresh].reverse().forEach((p) => {
      const c = shortest();
      columns[c].unshift(p);
      heights[c] += ratioOf.get(keyOf(p));
    });
  } else {
    // nothing saved for this version: use the order of the computer layout
    // (for the phone) or of projects.js (for the computer)
    const order =
      count === MOBILE_COLUMN_COUNT ? (await arrangeColumns(COLUMN_COUNT)).readingOrder : fresh;
    order.forEach((p) => {
      const c = shortest();
      columns[c].push(p);
      heights[c] += ratioOf.get(keyOf(p));
    });
  }

  // Reading order (top to bottom, then left to right) — used for the
  // previous / next project links at the bottom of a project page.
  const entries = [];
  columns.forEach((list, c) => {
    let top = 0;
    list.forEach((p) => {
      entries.push({ p, top, c });
      top += ratioOf.get(keyOf(p));
    });
  });
  entries.sort((a, b) => a.top - b.top || a.c - b.c);

  return {
    columns,
    readingOrder: entries.map((e) => e.p),
    ratioOf,
    freshKeys: new Set(saved ? fresh.map(keyOf) : []),
    wide,
  };
}

/* -------------------------------------------------------------------------
   Wide projects (used by the gallery and by layout.html)
   A "wide" tile (data-wide) sits in one column but is drawn two columns wide,
   reaching into the column to its right (or to its left, if it is in the last
   column). The neighbouring column gets an empty "ghost" block of the same
   height so nothing overlaps; if a tile of the neighbour is in the way, the
   wide tile moves down just below it.
   "cols" = the column elements, "enabled" = false switches widening off.
   ------------------------------------------------------------------------- */
function spansEnabled(count) {
  return count >= 3 || WIDE_ON_PHONE;
}

function syncSpans(cols, enabled) {
  cols.forEach((col) => {
    col.style.paddingTop = "";
    col.querySelectorAll(":scope > [data-stretched]").forEach((t) => {
      delete t.dataset.stretched;
      t.style.height = "";
      const img = t.querySelector("img");
      if (img) {
        img.style.height = "";
        img.style.objectFit = "";
      }
    });
    col.querySelectorAll(":scope > .span-ghost").forEach((g) => g.remove());
    // (also tiles that were just made narrow again, which no longer carry data-wide)
    col.querySelectorAll(":scope > [data-wide], :scope > .is-span, :scope > .is-span-left").forEach((t) => {
      t.style.marginTop = "";
      t.classList.remove("is-span", "is-span-left");
    });
  });
  if (!enabled || cols.length < 2) return;

  const wides = [];
  cols.forEach((col, c) => {
    col.querySelectorAll(":scope > [data-wide]").forEach((t) => {
      const last = c === cols.length - 1;
      t.classList.add("is-span");
      if (last) t.classList.add("is-span-left");
      wides.push({ t, c, n: last ? c - 1 : c + 1, top: 0 });
    });
  });
  wides.forEach((w) => (w.top = w.t.offsetTop));
  wides.sort((a, b) => a.top - b.top || a.c - b.c);   // work from the top of the page down

  const shift = cols.map(() => 0);        // how far each column has been moved down
  const locked = cols.map(() => false);   // a column that already has a wide tile aligned in it stays put
  const placed = [];                      // the wide tiles placed so far: which columns, and where

  wides.forEach((w) => {
    const neighbour = cols[w.n];
    const gap = parseFloat(getComputedStyle(neighbour).rowGap) || 0;

    // where do the tiles above the wide tile end, in each of the two columns?
    const measure = () => {
      const top = w.t.offsetTop;
      const kids = Array.from(neighbour.children);
      let k = 0;                                   // how many neighbour tiles stay above
      // (the space another wide tile already reserved here counts as "above", so two wide
      // tiles never end up on top of each other)
      while (
        k < kids.length &&
        (kids[k].offsetTop < top - 1 ||
          (kids[k].classList.contains("span-ghost") && kids[k].offsetTop < top + 1))
      ) k++;
      const below = k ? kids[k - 1].offsetTop + kids[k - 1].offsetHeight + gap : 0;
      return { top, kids, k, below };
    };

    // 1. Move the shorter of the two columns down, so the wide tile has no white space above it
    let m = measure();
    const diff = m.top - m.below;                  // > 0: the neighbour is shorter, < 0: this column is
    const who = diff > 0 ? w.n : w.c;
    if (Math.abs(diff) > 1 && !locked[who]) {
      const amount = Math.min(Math.abs(diff), Math.max(0, WIDE_MAX_SHIFT - shift[who]));
      if (amount > 0) {
        shift[who] += amount;
        cols[who].style.paddingTop = shift[who] + "px";
      }
    }
    locked[w.c] = true;
    locked[w.n] = true;

    // 2. Whatever difference is left: the wide tile moves down below the neighbour's tile,
    //    and below any other wide tile that already sits in one of the same columns
    m = measure();
    const height = w.t.offsetHeight;
    let start = Math.max(m.top, m.below);
    let k = m.k;
    for (let again = true; again; ) {
      again = false;
      placed.forEach((p) => {
        if (p.cols.includes(w.c) || p.cols.includes(w.n)) {
          if (p.top < start + height && p.bottom > start) {
            start = p.bottom + gap;
            again = true;
          }
        }
      });
      k = 0;
      while (
        k < m.kids.length &&
        (m.kids[k].offsetTop < start - 1 ||
          (m.kids[k].classList.contains("span-ghost") && m.kids[k].offsetTop < start + 1))
      ) k++;
      const below = k ? m.kids[k - 1].offsetTop + m.kids[k - 1].offsetHeight + gap : 0;
      if (below > start) {
        start = below;
        again = true;
      }
    }
    let below = k ? m.kids[k - 1].offsetTop + m.kids[k - 1].offsetHeight + gap : 0;

    // 3. Any white space still left above the wide tile is closed by making the photo just
    //    above it a little taller (cropping it slightly), so the edges line up exactly
    // The extra height is shared out over the photos between the previous wide tile (or the
    // top of the column) and the wide tile, so each photo is only cropped a little.
    const stretch = (tiles, extra) => {
      const group = [];
      for (let i = tiles.length - 1; i >= 0; i--) {
        const t = tiles[i];
        if (t.hasAttribute("data-wide") || t.classList.contains("span-ghost")) break;
        group.unshift(t);
      }
      const total = group.reduce((sum, t) => sum + t.offsetHeight, 0);
      if (!group.length || extra < 1 || total < 1) return;
      const give = Math.min(extra, total * WIDE_MAX_CROP);
      group.forEach((t) => {
        const add = Math.round((give * t.offsetHeight) / total);
        const img = t.querySelector("img");
        t.dataset.stretched = "1";
        t.style.height = t.offsetHeight + add + "px";
        if (img) {
          img.style.height = "100%";
          img.style.objectFit = "cover";
        }
      });
    };
    const ownAbove = Array.from(w.t.parentElement.children).slice(0, Array.from(w.t.parentElement.children).indexOf(w.t));
    const here = start - m.top;                 // white space above the wide tile, in its own column
    const there = start - below;                // white space above it, in the neighbouring column
    if (here > 1) {
      stretch(ownAbove, here);
      m.top = w.t.offsetTop;
    }
    if (there > 1) {
      stretch(m.kids.slice(0, k), there);
      below = k ? m.kids[k - 1].offsetTop + m.kids[k - 1].offsetHeight + gap : 0;
    }

    w.t.style.marginTop = Math.max(0, start - m.top) + "px";
    const ghost = document.createElement("div");
    ghost.className = "span-ghost";
    ghost.style.height = height + "px";
    ghost.style.marginTop = Math.max(0, start - below) + "px";
    neighbour.insertBefore(ghost, m.kids[k] || null);
    placed.push({ cols: [w.c, w.n], top: start, bottom: start + height });
  });
}

/* -------------------------------------------------------------------------
   Project-page helpers — shared by the gallery (index.html), project.html,
   project-editor.html
   ------------------------------------------------------------------------- */
function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

// *like this* becomes italic and **like this** becomes bold.
function renderInline(text) {
  return String(text || "")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

// Splits a description on blank lines into separate <p> paragraphs.
function renderParagraphs(text) {
  return (text || "")
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => `<p>${renderInline(paragraph)}</p>`)
    .join("");
}

// What the "next ..." link at the bottom of a project page calls each category.
// (The left side is the category as written in projects.js, the right side is
// what appears after "next" / "previous".)
const CATEGORY_NOUN = {
  architecture: "architecture project",
  artwork: "artwork",
  art: "artwork",
  photography: "photography collection",
  videography: "video",
  writing: "writing project",
  essays: "writing project",
};
function categoryNoun(category) {
  return CATEGORY_NOUN[category] || `${category} project`;
}

// The line under a project's title: location and date, e.g. "London 2016".
// Whatever you wrote in "year" is shown as it is; if you also add a
// "location" it is shown first.
function metaLine(project) {
  return [project.location, project.year]
    .filter((part) => part !== undefined && part !== null && part !== "")
    .join(", ");
}

// Every project gets a web address made from its title, e.g. "Comfort within"
// becomes project.html?project=comfort-within. (Add  slug: "my-name"  to a
// project in projects.js to choose the name yourself.)
function slugify(text) {
  return (
    String(text)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "project"
  );
}

let slugCache = null;
function slugMap() {
  if (slugCache) return slugCache;
  const used = new Set();
  const map = new Map();
  projects.forEach((p) => {
    if (p.slug) {
      const s = slugify(p.slug);
      if (!used.has(s)) {
        used.add(s);
        map.set(p, s);
      }
    }
  });
  projects.forEach((p) => {
    if (map.has(p)) return;
    const base = slugify(p.title);
    let s = base;
    let n = 2;
    while (used.has(s)) s = `${base}-${n++}`;
    used.add(s);
    map.set(p, s);
  });
  slugCache = map;
  return map;
}

function slugOf(project) {
  return slugMap().get(project);
}

function projectFromSlug(slug) {
  for (const [project, s] of slugMap()) {
    if (s === slug) return project;
  }
  return null;
}

function projectUrl(project) {
  return "project.html?project=" + encodeURIComponent(slugOf(project));
}

// All photos a project has: the cover image (unless the project is a video,
// where the cover is just the poster frame) plus everything in "images".
// An item in "images" is either a plain path, or
//   { src: "path", caption: "text shown when hovering the photo" }
function imagePool(project) {
  const pool = [];
  if (!project.video && project.image) {
    pool.push({ src: project.image, caption: project.caption || "" });
  }
  (project.images || []).forEach((item) => {
    if (typeof item === "string") pool.push({ src: item, caption: "" });
    else if (item && item.src) pool.push({ src: item.src, caption: item.caption || "" });
  });
  return pool;
}

// A project with just one photo (and no video) gets the simple page: the
// photo large, with a caption underneath. Add  page: "single"  or
// page: "project"  to a project in projects.js to force one or the other.
function isSinglePage(project) {
  if (project.page === "single") return true;
  if (project.page === "project") return false;
  return !project.video && imagePool(project).length <= 1;
}

// What is on a project page, in order. The arrangement saved in pages.js
// (made with project-editor.html) wins; photos that aren't in it yet are added
// at the end; with nothing saved, you get every photo in full width, in the
// order of projects.js.
function pageState(project) {
  const pool = imagePool(project);
  const bySrc = new Map(pool.map((e) => [e.src, e]));
  const saved = (typeof pages !== "undefined" && pages && pages[keyOf(project)]) || null;
  const removed = new Set((saved && saved.removed) || []);
  const images = [];
  const seen = new Set();

  if (saved && Array.isArray(saved.images)) {
    saved.images.forEach((item) => {
      const entry = bySrc.get(item.src);
      if (!entry || seen.has(item.src)) return;   // photos deleted from projects.js are skipped
      seen.add(item.src);
      images.push({
        src: item.src,
        size: item.size === "half" ? "half" : "full",
        caption: item.caption !== undefined ? item.caption : entry.caption,
      });
    });
  }
  pool.forEach((e) => {
    if (!seen.has(e.src) && !removed.has(e.src)) {
      seen.add(e.src);
      images.push({ src: e.src, size: "full", caption: e.caption });
    }
  });
  const tray = pool.filter((e) => removed.has(e.src) && !seen.has(e.src));
  return { images, tray, pool };
}

// Tells the stylesheet a photo's proportions, so a tall photo never grows
// taller than the screen (see ".pimg img" in style.css).
function fitImage(img) {
  const set = () => {
    if (img.naturalWidth && img.naturalHeight) {
      img.style.setProperty("--ar", img.naturalWidth / img.naturalHeight);
    }
  };
  if (img.complete) set();
  else img.addEventListener("load", set, { once: true });
}

/* -------------------------------------------------------------------------
   Only run the gallery code on pages that have a grid (index.html). This lets
   script.js be linked from every page without errors.
   ------------------------------------------------------------------------- */
const grid = document.querySelector("[data-grid]");

if (grid) {
  const filterButtons = document.querySelectorAll("[data-filter]");
  let activeCategory = "all";

  /* ---- Build the grid ---------------------------------------------------- */
  function buildTile(project, ratio, wide) {
    const item = document.createElement("a");
    item.className = "project";
    item.href = projectUrl(project);
    item.dataset.category = project.category;
    if (wide) item.dataset.wide = "1";
    item.setAttribute("aria-label", `Open project: ${project.title}`);

    const img = document.createElement("img");
    img.src = project.thumbnail || project.image;
    img.alt = project.title;
    img.loading = "lazy";
    img.style.aspectRatio = `auto 1 / ${ratio}`;   // reserves the right height before the photo loads

    const overlay = document.createElement("div");
    overlay.className = "project__overlay";
    const text = document.createElement("div");
    const title = document.createElement("div");
    title.className = "project__title";
    title.textContent = project.title;
    const meta = document.createElement("div");
    meta.className = "project__meta";
    // photos and artworks: place and date only; the others: subtitle, else year
    meta.textContent = HOVER_NO_SUBTITLE.includes(project.category)
      ? metaLine(project)
      : project.subtitle || project.year;
    text.append(title, meta);
    overlay.appendChild(text);

    item.append(img, overlay);
    return item;
  }

  async function renderGrid() {
    // arrangeColumns() (above) works out which project goes in which column:
    // 3 columns on a computer, 2 on a phone
    const arranged = await arrangeColumns(columnCountNow());

    grid.innerHTML = "";
    arranged.columns.forEach((list) => {
      const col = document.createElement("div");
      col.className = "grid__col";
      grid.appendChild(col);
      list.forEach((project) => {
        col.appendChild(
          buildTile(project, arranged.ratioOf.get(keyOf(project)), arranged.wide.has(keyOf(project)))
        );
      });
    });
    syncSpans(Array.from(grid.children), spansEnabled(arranged.columns.length));
  }

  // wide tiles depend on the window width, so line them up again when it changes
  let spanFrame = 0;
  window.addEventListener("resize", () => {
    cancelAnimationFrame(spanFrame);
    spanFrame = requestAnimationFrame(() => {
      syncSpans(Array.from(grid.children), spansEnabled(grid.children.length));
    });
  });

  /* ---- Category filter ---------------------------------------------------- */
  function applyFilter(category) {
    activeCategory = category;

    filterButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.filter === category);
    });

    grid.querySelectorAll(".project").forEach((el) => {
      if (category === "all") {
        el.classList.remove("is-dimmed", "is-highlighted");
        return;
      }
      const matches = el.dataset.category === category;
      el.classList.toggle("is-dimmed", !matches);
      el.classList.toggle("is-highlighted", matches);
    });
  }

  // The category links in the sidebar point at index.html#architecture,
  // index.html#art, etc. Reading the "#..." part of the address means the
  // same links work from every page, and the browser's Back button steps
  // through the categories you've clicked.
  function categoryFromHash() {
    const name = window.location.hash.replace("#", "");
    const isCategory = Array.from(filterButtons).some((btn) => btn.dataset.filter === name);
    return isCategory ? name : "all";
  }

  window.addEventListener("hashchange", () => applyFilter(categoryFromHash()));

  /* ---- Coming back from a project page puts you where you were ------------ */
  const SCROLL_KEY = "portfolio-scroll";

  window.addEventListener("pagehide", () => {
    try {
      sessionStorage.setItem(SCROLL_KEY, JSON.stringify({ url: location.href, y: window.scrollY }));
    } catch (err) {}
  });

  function restoreScroll() {
    try {
      const nav = performance.getEntriesByType("navigation")[0];
      if (!nav || nav.type !== "back_forward") return;
      const saved = JSON.parse(sessionStorage.getItem(SCROLL_KEY) || "null");
      if (saved && saved.url === location.href) {
        window.scrollTo({ top: saved.y, behavior: "instant" });
      }
    } catch (err) {}
  }

  renderGrid().then(() => {
    applyFilter(categoryFromHash());
    restoreScroll();
  });

  // rebuild the grid if the window crosses between computer and phone size
  let shownColumns = columnCountNow();
  window.matchMedia(PHONE_QUERY).addEventListener("change", () => {
    if (columnCountNow() === shownColumns) return;
    shownColumns = columnCountNow();
    renderGrid().then(() => applyFilter(activeCategory));
  });
}
