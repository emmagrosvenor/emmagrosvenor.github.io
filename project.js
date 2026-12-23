/* =========================================================================
   PROJECT PAGE — builds project.html for whichever project is in the address
   (project.html?project=comfort-within). You normally don't edit this file.
   Needs projects.js, layout.js, pages.js and script.js to be loaded first.
   ========================================================================= */
(function () {
  const root = document.querySelector("[data-project-page]");
  if (!root) return;

  const slug = new URLSearchParams(window.location.search).get("project") || "";
  const project = projectFromSlug(slug);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* ---- Not found ----------------------------------------------------------- */
  if (!project) {
    document.title = "Emma Grosvenor — Project not found";
    root.appendChild(el("h1", "project-page__title", "Project not found"));
    const back = el("p", "project-page__text");
    const link = el("a", "project-page__link", "Back to the portfolio");
    link.href = "index.html";
    back.appendChild(link);
    root.appendChild(back);
    return;
  }

  document.title = `Emma Grosvenor — ${project.title}`;

  // Highlight this project's category in the side menu
  document.querySelectorAll(".site-nav__sub a[data-filter]").forEach((a) => {
    a.classList.toggle("is-active", a.dataset.filter === project.category);
  });

  /* ---- Photo viewer: just the picture, caption on hover ------------------- */
  const viewer = document.querySelector("[data-lightbox]");
  const viewerImg = viewer.querySelector("[data-lightbox-img]");
  const viewerCaption = viewer.querySelector("[data-lightbox-caption]");
  const closeBtn = viewer.querySelector("[data-lightbox-close]");
  const prevBtn = viewer.querySelector("[data-lightbox-prev]");
  const nextBtn = viewer.querySelector("[data-lightbox-next]");
  const zoomInBtn = viewer.querySelector("[data-lightbox-zoom-in]");
  const zoomOutBtn = viewer.querySelector("[data-lightbox-zoom-out]");

  let photos = [];        // the photos of this project, in the order of the page
  let photoIndex = 0;
  let opener = null;

  /* ---- Zoom ---------------------------------------------------------------
     scale 1 = fitted to the screen. Click the photo (or tap it) to zoom in,
     click again to zoom out. You can also scroll / pinch, use the + and - keys
     or the buttons, and drag the photo around while it is zoomed.
     Change CLICK_ZOOM for how far a click zooms, MAX_ZOOM for the limit.      */
  const CLICK_ZOOM = 2.5;
  const MAX_ZOOM = 6;
  let scale = 1;
  let tx = 0;
  let ty = 0;

  function applyZoom() {
    // keep the photo from being dragged away from the screen
    const maxX = Math.max(0, (viewerImg.offsetWidth * scale - window.innerWidth) / 2);
    const maxY = Math.max(0, (viewerImg.offsetHeight * scale - window.innerHeight) / 2);
    tx = Math.min(maxX, Math.max(-maxX, tx));
    ty = Math.min(maxY, Math.max(-maxY, ty));
    viewerImg.style.transform =
      scale === 1 ? "" : `translate(${tx}px, ${ty}px) scale(${scale})`;
    viewer.classList.toggle("is-zoomed", scale > 1);
  }

  function resetZoom() {
    scale = 1;
    tx = 0;
    ty = 0;
    applyZoom();
  }

  // Zoom to newScale, keeping the point under (clientX, clientY) where it is.
  function zoomAt(newScale, clientX, clientY) {
    newScale = Math.min(MAX_ZOOM, Math.max(1, newScale));
    if (newScale < 1.02) return resetZoom();
    const box = viewerImg.parentElement.getBoundingClientRect();
    const dx = clientX - (box.left + box.width / 2);
    const dy = clientY - (box.top + box.height / 2);
    const k = newScale / scale;
    tx = dx - (dx - tx) * k;
    ty = dy - (dy - ty) * k;
    scale = newScale;
    applyZoom();
  }

  const centre = () => [window.innerWidth / 2, window.innerHeight / 2];
  zoomInBtn.addEventListener("click", () => zoomAt(scale * 1.6, ...centre()));
  zoomOutBtn.addEventListener("click", () => zoomAt(scale / 1.6, ...centre()));

  // mouse wheel, and pinching on a trackpad
  viewer.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const speed = e.ctrlKey ? 0.01 : 0.0025;
      zoomAt(scale * Math.exp(-e.deltaY * speed), e.clientX, e.clientY);
    },
    { passive: false }
  );

  // pointers: one finger / mouse = drag, tap = zoom, swipe = next photo;
  // two fingers = pinch
  const pointers = new Map();
  let downAt = null;        // where the current gesture started
  let moved = false;
  let pinchDistance = 0;

  function pinchInfo() {
    const [a, b] = [...pointers.values()];
    return { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  }

  viewerImg.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    try {
      viewerImg.setPointerCapture(e.pointerId);   // keep receiving moves even off the photo
    } catch (err) {}
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      downAt = { x: e.clientX, y: e.clientY };
      moved = false;
    } else if (pointers.size === 2) {
      pinchDistance = pinchInfo().d;
      moved = true;
    }
  });

  viewerImg.addEventListener("pointermove", (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    const prev = { x: p.x, y: p.y };
    p.x = e.clientX;
    p.y = e.clientY;

    if (pointers.size === 2) {
      const { d, x, y } = pinchInfo();
      if (pinchDistance) zoomAt(scale * (d / pinchDistance), x, y);
      pinchDistance = d;
      return;
    }
    if (downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 6) moved = true;
    if (scale > 1 && moved) {
      viewer.classList.add("is-dragging");
      tx += e.clientX - prev.x;
      ty += e.clientY - prev.y;
      applyZoom();
    }
  });

  function endPointer(e) {
    if (!pointers.has(e.pointerId)) return;
    const wasPinch = pointers.size > 1;
    pointers.delete(e.pointerId);
    viewer.classList.remove("is-dragging");
    if (pointers.size > 0) {                 // one finger lifted from a pinch
      pinchDistance = 0;
      return;
    }
    if (wasPinch || e.type === "pointercancel" || !downAt) return;

    const dx = e.clientX - downAt.x;
    const dy = e.clientY - downAt.y;
    if (!moved) {
      // a click or tap: zoom in where you clicked, or back out
      if (scale > 1) resetZoom();
      else zoomAt(CLICK_ZOOM, e.clientX, e.clientY);
    } else if (
      scale === 1 && photos.length > 1 && e.pointerType !== "mouse" &&
      Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5
    ) {
      showPhoto(photoIndex + (dx < 0 ? 1 : -1));   // swipe left = next photo
    }
    downAt = null;
  }
  viewerImg.addEventListener("pointerup", endPointer);
  viewerImg.addEventListener("pointercancel", endPointer);
  window.addEventListener("resize", resetZoom);

  function showPhoto(i) {
    resetZoom();
    photoIndex = (i + photos.length) % photos.length;
    const photo = photos[photoIndex];
    viewerImg.src = photo.src;
    viewerImg.alt = photo.caption || project.title;
    viewerCaption.innerHTML = photo.caption ? renderInline(photo.caption) : "";
    // load the neighbours in advance so arrowing through is instant
    [photoIndex - 1, photoIndex + 1].forEach((n) => {
      const near = photos[(n + photos.length) % photos.length];
      if (near && near.src !== photo.src) new Image().src = near.src;
    });
  }

  function openViewer(i, fromEl) {
    opener = fromEl || null;
    const many = photos.length > 1;
    prevBtn.hidden = !many;
    nextBtn.hidden = !many;
    showPhoto(i);
    viewer.classList.add("is-active");
    viewer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeViewer() {
    resetZoom();
    viewer.classList.remove("is-active");
    viewer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (opener) opener.focus();
  }

  closeBtn.addEventListener("click", closeViewer);
  prevBtn.addEventListener("click", () => showPhoto(photoIndex - 1));
  nextBtn.addEventListener("click", () => showPhoto(photoIndex + 1));
  // clicking the dark area around the photo closes the viewer
  viewer.addEventListener("click", (e) => {
    if (e.target === viewer) closeViewer();
  });
  document.addEventListener("keydown", (e) => {
    if (!viewer.classList.contains("is-active")) return;
    if (e.key === "Escape") closeViewer();
    if (e.key === "+" || e.key === "=") zoomAt(scale * 1.6, ...centre());
    if (e.key === "-" || e.key === "_") zoomAt(scale / 1.6, ...centre());
    if (e.key === "0") resetZoom();
    if (photos.length > 1 && e.key === "ArrowRight") showPhoto(photoIndex + 1);
    if (photos.length > 1 && e.key === "ArrowLeft") showPhoto(photoIndex - 1);
  });

  /* ---- A project with just one photo: the photo large, a caption below ----- */
  function renderSingle() {
    root.classList.add("project-page--single");
    const pool = imagePool(project);

    const figure = el("figure", "single");
    if (pool.length) {
      const img = el("img");
      img.src = pool[0].src;
      img.alt = project.title;
      fitImage(img);
      // an upright photo gets its text beside it on a computer (see style.css, "13.")
      const markUpright = () => {
        if (img.naturalWidth && img.naturalHeight) {
          figure.classList.toggle("single--portrait", img.naturalHeight > img.naturalWidth);
        }
      };
      if (img.complete) markUpright();
      else img.addEventListener("load", markUpright, { once: true });
      figure.appendChild(img);
    }
    const caption = el("figcaption", "single__caption");
    caption.appendChild(el("div", "single__title", project.title));
    const meta = metaLine(project);
    if (meta) caption.appendChild(el("div", "single__meta", meta));
    if ((project.description || "").trim()) {
      const text = el("div", "single__text");
      text.innerHTML = renderParagraphs(project.description);
      caption.appendChild(text);
    }
    figure.appendChild(caption);
    root.appendChild(figure);
  }

  /* ---- A project with several photos: title, text, then the photos --------- */
  function renderProject() {
    const head = el("header", "project-page__head");
    head.appendChild(el("h1", "project-page__title", project.title));
    const meta = metaLine(project);
    if (meta) head.appendChild(el("p", "project-page__meta", meta));
    root.appendChild(head);

    if ((project.description || "").trim()) {
      const text = el("div", "project-page__text");
      text.innerHTML = renderParagraphs(project.description);
      root.appendChild(text);
    }

    if (project.video) {
      const wrap = el("div", "project-video");
      const video = el("video");
      video.controls = true;
      video.preload = "metadata";
      if (project.image) video.poster = project.image;
      const source = el("source");
      source.src = project.video;
      video.appendChild(source);
      wrap.appendChild(video);
      root.appendChild(wrap);
    }

    const state = pageState(project);
    photos = state.images;
    const gridEl = el("div", "project-images");

    function makePhoto(photo, i) {
      const figure = el("figure", `pimg pimg--${photo.size}`);
      const img = el("img");
      img.src = photo.src;
      img.alt = photo.caption || `${project.title}, photo ${i + 1}`;
      img.loading = i < 2 ? "eager" : "lazy";
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", "View photo larger");
      fitImage(img);
      // two half-width photos side by side share their height (see style.css, ".pimg-row")
      const weigh = () => {
        if (img.naturalWidth && img.naturalHeight) {
          figure.style.setProperty("--pr", img.naturalWidth / img.naturalHeight);
        }
      };
      if (img.complete) weigh();
      else img.addEventListener("load", weigh, { once: true });
      img.addEventListener("click", () => openViewer(i, img));
      img.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openViewer(i, img);
        }
      });
      figure.appendChild(img);
      return figure;
    }

    // two half-width photos in a row go into one "row" so they can share a height
    const list = state.images;
    for (let i = 0; i < list.length; ) {
      if (list[i].size === "half" && list[i + 1] && list[i + 1].size === "half") {
        const row = el("div", "pimg-row");
        row.append(makePhoto(list[i], i), makePhoto(list[i + 1], i + 1));
        gridEl.appendChild(row);
        i += 2;
      } else {
        gridEl.appendChild(makePhoto(list[i], i));
        i += 1;
      }
    }
    root.appendChild(gridEl);
  }

  if (isSinglePage(project)) renderSingle();
  else renderProject();

  // Link back to a bigger project this piece belongs to (partOf in projects.js)
  if (project.partOf) {
    const parent = projects.find((p) => p.title === project.partOf && p !== project);
    if (parent) {
      const wrap = el("p", "project-page__related");
      const link = el("a", "project-page__link", `See the full project: ${parent.title}`);
      link.href = projectUrl(parent);
      wrap.appendChild(link);
      root.appendChild(wrap);
    }
  }

  /* ---- Previous / next project — only within the same category ------------- */
  arrangeColumns().then((arranged) => {
    const same = arranged.readingOrder.filter((p) => p.category === project.category);
    const i = same.indexOf(project);
    if (same.length < 2 || i === -1) return;
    const prev = same[(i - 1 + same.length) % same.length];
    const next = same[(i + 1) % same.length];
    const noun = categoryNoun(project.category);

    const pager = el("nav", "project-pager");
    pager.setAttribute("aria-label", `More ${project.category}`);
    [["prev", prev, `\u2190 previous ${noun}`], ["next", next, `next ${noun} \u2192`]].forEach(
      ([kind, target, label]) => {
        const a = el("a", `project-pager__link project-pager__link--${kind}`);
        a.href = projectUrl(target);
        a.appendChild(el("span", "project-pager__label", label));
        a.appendChild(el("span", "project-pager__title", target.title));
        pager.appendChild(a);
      }
    );
    root.appendChild(pager);
  });
})();
