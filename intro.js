/* =========================================================================
   TITLE PAGE — the full-screen photo with your signature on index.html.
   You normally don't edit this file (the photo and the signature size are
   set at the top of style.css, in the "--intro-..." lines).

   A click, a scroll, a swipe up, or the down-arrow / space / enter key takes
   the visitor to the portfolio: the signature shrinks and glides to its place
   in the top left corner, and the photo fades away.
   ========================================================================= */
(function () {
  const INTRO_ON = true;            // false = no title page at all
  const ONCE_PER_VISIT = true;      // true = shown on the first page view only, not every time
                                    // someone comes back to the portfolio (false = always)
  const DURATION = 1300;            // how long the signature takes to move, in milliseconds
  const KEY = "portfolio-intro-seen";

  const root = document.documentElement;

  /* ---- Should the title page show at all? ---------------------------------
     Not when someone arrives through a menu link (an address with #...), or
     comes back with the Back button, or has already seen it on this visit.
     To see it again while testing: open  index.html?intro                    */
  let show = INTRO_ON;
  try {
    const forced = new URLSearchParams(window.location.search).has("intro");
    if (!forced) {
      if (window.location.hash && window.location.hash !== "#") show = false;
      const nav = performance.getEntriesByType("navigation")[0];
      if (nav && nav.type === "back_forward") show = false;
      if (ONCE_PER_VISIT && sessionStorage.getItem(KEY)) show = false;
    }
  } catch (err) {}
  if (!show) return;

  root.classList.add("intro-active");

  document.addEventListener("DOMContentLoaded", () => {
    const intro = document.querySelector("[data-intro]");
    const sig = intro && intro.querySelector(".intro__sig");
    const bg = intro && intro.querySelector(".intro__bg");
    if (!intro || !sig || !bg) {
      root.classList.remove("intro-active");
      return;
    }

    let leaving = false;

    function finish() {
      root.classList.remove("intro-active", "intro-leaving");
      intro.remove();
    }

    function leave() {
      if (leaving) return;
      leaving = true;
      try {
        sessionStorage.setItem(KEY, "1");
      } catch (err) {}

      const target = document.querySelector(".site-nav__name img");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      root.classList.add("intro-leaving");   // menu and gallery start fading in, scrolling works again
      window.scrollTo(0, 0);

      // no signature to fly to, or the visitor prefers no motion: just fade
      if (!target || reduce) {
        const fade = intro.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: reduce ? 250 : 600,
          fill: "forwards",
        });
        fade.onfinish = finish;
        return;
      }

      // fly the signature from where it is to where the real one sits
      const from = sig.getBoundingClientRect();
      const to = target.getBoundingClientRect();
      const scale = to.width / from.width;
      const dx = to.left - from.left;
      const dy = to.top - from.top;
      const startFilter = getComputedStyle(sig).filter;

      sig.style.transformOrigin = "0 0";
      const move = sig.animate(
        [
          { transform: "none", filter: startFilter },
          { transform: `translate(${dx}px, ${dy}px) scale(${scale})`, filter: "none" },
        ],
        { duration: DURATION, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" }
      );
      bg.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: DURATION * 0.8,
        delay: DURATION * 0.1,
        easing: "ease",
        fill: "forwards",
      });
      move.onfinish = finish;
    }

    intro.addEventListener("click", leave);

    // scrolling down, on a trackpad / mouse wheel
    window.addEventListener("wheel", (e) => { if (e.deltaY > 2) leave(); }, { passive: true });

    // swiping up on a phone
    let touchStart = null;
    window.addEventListener("touchstart", (e) => { touchStart = e.touches[0].clientY; }, { passive: true });
    window.addEventListener(
      "touchmove",
      (e) => { if (touchStart !== null && touchStart - e.touches[0].clientY > 24) leave(); },
      { passive: true }
    );

    // keyboard
    window.addEventListener("keydown", (e) => {
      if (leaving) return;
      if (["ArrowDown", "PageDown", " ", "Enter"].includes(e.key)) {
        e.preventDefault();
        leave();
      }
    });
  });
})();
