/* =========================================================================
   PHONE MENU — the sandwich button and the menu that slides in from the left.
   You normally don't edit this file. It only does something on phones
   (screens up to 800px wide); on a computer the menu is always visible.
   Every public page loads this file (index, project, about, contact).
   ========================================================================= */
(function () {
  const links = document.querySelector(".site-nav__links");
  if (!links) return;

  const phone = window.matchMedia("(max-width: 800px)");   // keep in step with style.css
  const root = document.documentElement;

  links.id = links.id || "site-menu";

  const button = document.createElement("button");
  button.type = "button";
  button.className = "menu-toggle";
  button.setAttribute("aria-controls", links.id);
  button.innerHTML = "<span></span><span></span><span></span>";

  const backdrop = document.createElement("div");
  backdrop.className = "menu-backdrop";

  document.body.append(backdrop, button);

  // your signature at the top of the open menu (hidden on computers by style.css)
  const name = document.querySelector(".site-nav__name");
  if (name) {
    const item = document.createElement("li");
    item.className = "site-nav__drawer-name";
    const logo = name.cloneNode(true);
    logo.className = "";
    item.appendChild(logo);
    links.prepend(item);
  }

  function setOpen(open) {
    root.classList.toggle("menu-open", open);
    button.setAttribute("aria-expanded", open ? "true" : "false");
    button.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  setOpen(false);

  button.addEventListener("click", () => setOpen(!root.classList.contains("menu-open")));
  backdrop.addEventListener("click", () => setOpen(false));

  // choosing anything folds the menu away again
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });

  // swiping to the left (on the menu or the grey area) closes it too
  let start = null;
  [links, backdrop].forEach((el) => {
    el.addEventListener("touchstart", (e) => { start = e.touches[0]; }, { passive: true });
    el.addEventListener("touchend", (e) => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      start = null;
      if (dx < -50 && Math.abs(dx) > Math.abs(dy)) setOpen(false);
    }, { passive: true });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setOpen(false);
  });

  // turning the phone sideways / resizing the window to a computer size
  phone.addEventListener("change", () => setOpen(false));

  // coming back with the Back button should never show an open menu
  window.addEventListener("pageshow", () => setOpen(false));
})();
