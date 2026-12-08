(() => {
  "use strict";

  const STORAGE_KEY = "subshell.palette";
  const DEVICE_VALUE = "device";

  const root = document.documentElement;

  function dynamicColourSupported() {
    return Boolean(
      window.CSS &&
      CSS.supports &&
      CSS.supports("color", "AccentColor") &&
      CSS.supports(
        "color",
        "color-mix(in oklab, red 20%, blue)"
      )
    );
  }

  function storedPalette() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (_) {
      return null;
    }
  }

  function storePalette(value) {
    try {
      if (value === DEVICE_VALUE) {
        localStorage.setItem(STORAGE_KEY, DEVICE_VALUE);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch (_) {}
  }

  function dynamicEnabled() {
    return (
      dynamicColourSupported() &&
      root.dataset.palette === DEVICE_VALUE
    );
  }

  function applySupportedState(toggle) {
    const supported = dynamicColourSupported();

    toggle.dataset.supported =
      supported ? "true" : "false";

    if (!supported) {
      root.removeAttribute("data-palette");

      toggle.disabled = true;
      toggle.setAttribute("aria-pressed", "false");
      toggle.setAttribute(
        "aria-label",
        "Dynamic device colour is not available in this browser"
      );
      toggle.title =
        "This browser does not expose a usable device accent colour. " +
        "subshell colours are used instead.";

      return false;
    }

    toggle.disabled = false;

    return true;
  }

  function render(toggle) {
    const enabled = dynamicEnabled();

    toggle.setAttribute(
      "aria-pressed",
      enabled ? "true" : "false"
    );

    toggle.setAttribute(
      "aria-label",
      enabled
        ? "Use subshell colour"
        : "Use dynamic device colour"
    );

    toggle.title = enabled
      ? "Dynamic colour is on. Click to use subshell orange."
      : "Use your device accent colour where supported.";
  }

  function init() {
    const toggle =
      document.getElementById("palette-toggle");

    if (!toggle) {
      return;
    }

    if (!applySupportedState(toggle)) {
      return;
    }

    if (storedPalette() === DEVICE_VALUE) {
      root.dataset.palette = DEVICE_VALUE;
    } else {
      root.removeAttribute("data-palette");
    }

    render(toggle);

    toggle.addEventListener("click", () => {
      if (dynamicEnabled()) {
        root.removeAttribute("data-palette");
        storePalette(null);
      } else {
        root.dataset.palette = DEVICE_VALUE;
        storePalette(DEVICE_VALUE);
      }

      render(toggle);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      init,
      { once: true }
    );
  } else {
    init();
  }
})();


/* PUBLIC01C7_SCREENSHOT_GALLERY_V1 */
(() => {
  "use strict";

  function initGallery() {
    const track = document.getElementById("gallery-track");
    const counter = document.getElementById("gallery-counter");
    const prev = document.getElementById("gallery-prev");
    const next = document.getElementById("gallery-next");
    const fullscreen = document.getElementById("gallery-fullscreen");
    const dots = Array.from(
      document.querySelectorAll("[data-gallery-go]")
    );
    const slides = Array.from(
      document.querySelectorAll(".gallery-slide")
    );

    const dialog = document.getElementById("gallery-dialog");
    const dialogTitle =
      document.getElementById("gallery-dialog-title");
    const dialogCounter =
      document.getElementById("gallery-dialog-counter");
    const dialogContent =
      document.getElementById("gallery-dialog-content");
    const dialogPrev =
      document.getElementById("gallery-dialog-prev");
    const dialogNext =
      document.getElementById("gallery-dialog-next");
    const dialogClose =
      document.getElementById("gallery-dialog-close");

    if (
      !track ||
      !counter ||
      !prev ||
      !next ||
      !fullscreen ||
      !dialog ||
      !dialogContent ||
      slides.length === 0
    ) {
      return;
    }

    let index = 0;
    let dialogIndex = 0;
    let scrollTimer = 0;

    function bounded(value) {
      return Math.max(
        0,
        Math.min(slides.length - 1, value)
      );
    }

    // PUBLIC01C7R1_FULLSCREEN_SELECTION_FIX_V1
    //
    // Resolve from actual viewport overlap rather than relying on the
    // cached index or offsetLeft/scrollLeft timing around scroll-snap.
    function nearestIndex() {
      const trackRect = track.getBoundingClientRect();

      let best = 0;
      let bestVisibleWidth = -1;

      slides.forEach((slide, candidate) => {
        const slideRect = slide.getBoundingClientRect();

        const visibleWidth = Math.max(
          0,
          Math.min(slideRect.right, trackRect.right) -
            Math.max(slideRect.left, trackRect.left)
        );

        if (visibleWidth > bestVisibleWidth) {
          best = candidate;
          bestVisibleWidth = visibleWidth;
        }
      });

      return bounded(best);
    }

    function render() {
      counter.textContent =
        `${index + 1} / ${slides.length}`;

      prev.disabled = index === 0;
      next.disabled = index === slides.length - 1;

      dots.forEach((dot, candidate) => {
        const active = candidate === index;

        dot.classList.toggle("active", active);

        if (active) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    }

    function goTo(value, behavior = "smooth") {
      index = bounded(value);

      track.scrollTo({
        left: slides[index].offsetLeft,
        behavior
      });

      render();
    }

    function syncFromScroll() {
      const nextIndex = nearestIndex();

      if (nextIndex !== index) {
        index = nextIndex;
        render();
      }

      return index;
    }

    function openCurrentDialog() {
      index = nearestIndex();
      render();
      openDialog(index);
    }

    function renderDialog() {
      dialogIndex = bounded(dialogIndex);

      const slide = slides[dialogIndex];
      const sourceImage =
        slide.querySelector(".gallery-shot-image img");
      const title =
        slide.dataset.galleryTitle || "Screenshot";

      if (!sourceImage) {
        return;
      }

      dialogTitle.textContent = title;
      dialogCounter.textContent =
        `${dialogIndex + 1} / ${slides.length}`;

      dialogPrev.disabled = dialogIndex === 0;
      dialogNext.disabled =
        dialogIndex === slides.length - 1;

      // PUBLIC01C10R2_DIRECT_FULLSCREEN_IMAGE_V2
      // Render the source image directly. Do not clone the fixed-height
      // gallery preview wrapper into fullscreen.
      const dialogImage = sourceImage.cloneNode(true);

      dialogImage.removeAttribute("loading");
      dialogImage.removeAttribute("fetchpriority");

      Object.assign(dialogImage.style, {
        width: "100%",
        height: "100%",
        minWidth: "0",
        minHeight: "0",
        maxWidth: "100%",
        maxHeight: "100%",
        display: "block",
        objectFit: "contain",
        objectPosition: "center"
      });

      dialogContent.replaceChildren(
        dialogImage
      );
    }

    function openDialog(value) {
      dialogIndex = bounded(value);
      renderDialog();

      document.body.classList.add(
        "gallery-dialog-open"
      );

      if (
        typeof dialog.showModal === "function"
      ) {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }
    }

    function closeDialog() {
      document.body.classList.remove(
        "gallery-dialog-open"
      );

      if (
        typeof dialog.close === "function" &&
        dialog.open
      ) {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }
    }

    prev.addEventListener(
      "click",
      () => goTo(index - 1)
    );

    next.addEventListener(
      "click",
      () => goTo(index + 1)
    );

    fullscreen.addEventListener(
      "click",
      openCurrentDialog
    );

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goTo(
          Number(dot.dataset.galleryGo)
        );
      });
    });

    track.addEventListener(
      "scroll",
      () => {
        clearTimeout(scrollTimer);

        scrollTimer = window.setTimeout(
          syncFromScroll,
          70
        );
      },
      { passive: true }
    );

    track.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          goTo(index - 1);
        }

        if (event.key === "ArrowRight") {
          event.preventDefault();
          goTo(index + 1);
        }

        if (
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          openCurrentDialog();
        }
      }
    );

    document.querySelectorAll(
      "[data-gallery-index]"
    ).forEach((button) => {
      button.addEventListener("click", () => {
        openDialog(
          Number(button.dataset.galleryIndex)
        );
      });
    });

    dialogPrev.addEventListener(
      "click",
      () => {
        dialogIndex = bounded(dialogIndex - 1);
        renderDialog();
      }
    );

    dialogNext.addEventListener(
      "click",
      () => {
        dialogIndex = bounded(dialogIndex + 1);
        renderDialog();
      }
    );

    dialogClose.addEventListener(
      "click",
      closeDialog
    );

    dialog.addEventListener(
      "click",
      (event) => {
        if (event.target === dialog) {
          closeDialog();
        }
      }
    );

    dialog.addEventListener(
      "close",
      () => {
        document.body.classList.remove(
          "gallery-dialog-open"
        );
      }
    );

    document.addEventListener(
      "keydown",
      (event) => {
        if (!dialog.open) {
          return;
        }

        if (event.key === "ArrowLeft") {
          event.preventDefault();
          dialogIndex =
            bounded(dialogIndex - 1);
          renderDialog();
        }

        if (event.key === "ArrowRight") {
          event.preventDefault();
          dialogIndex =
            bounded(dialogIndex + 1);
          renderDialog();
        }
      }
    );

    window.addEventListener(
      "resize",
      () => {
        goTo(index, "auto");
      }
    );

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      initGallery,
      { once: true }
    );
  } else {
    initGallery();
  }
})();

/* PUBLIC02_SHOWCASE_CAROUSEL_V1: one swipeable feature panel with tabs. */
(() => {
  "use strict";

  function initShowcase() {
    const track = document.getElementById("showcase-track");
    const tabs = Array.from(document.querySelectorAll("[data-showcase-go]"));
    if (!track || tabs.length === 0) {
      return;
    }
    const slides = Array.from(track.querySelectorAll(".showcase-slide"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let current = 0;

    const prev = document.getElementById("showcase-prev");
    const next = document.getElementById("showcase-next");

    function select(index) {
      current = index;
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === slides.length - 1;
      tabs.forEach((tab, i) => {
        const active = i === index;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.tabIndex = active ? 0 : -1;
      });
    }

    function goTo(index, behavior) {
      const bounded = Math.max(0, Math.min(slides.length - 1, index));
      track.scrollTo({
        left: slides[bounded].offsetLeft - track.offsetLeft,
        behavior: behavior || (reduceMotion ? "auto" : "smooth"),
      });
      select(bounded);
    }

    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => goTo(i));
      tab.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          const next = current + (event.key === "ArrowRight" ? 1 : -1);
          goTo(next);
          tabs[Math.max(0, Math.min(tabs.length - 1, next))].focus();
        }
      });
    });

    let frame = 0;
    track.addEventListener("scroll", () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const index = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
        if (index !== current) {
          select(Math.max(0, Math.min(slides.length - 1, index)));
        }
      });
    }, { passive: true });

    if (prev) prev.addEventListener("click", () => goTo(current - 1));
    if (next) next.addEventListener("click", () => goTo(current + 1));

    window.addEventListener("resize", () => goTo(current, "auto"));
    select(0);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShowcase, { once: true });
  } else {
    initShowcase();
  }
})();


/*
 * SITEREVIEW01_CLIPS_PLAY_ONLY_IN_VIEW_V1 (site review 2026-12-08): the clips
 * carry controls and no autoplay in the markup, so without this script, or with
 * reduced motion asked for, nothing moves by itself and nothing is downloaded
 * until the reader presses play. Otherwise a clip plays while at least half of
 * it is on screen, pauses below that, and has its own pause button
 * (WCAG 2.2.2). A clip the reader paused, with either button, stays paused.
 * If the browser refuses to play without a tap, the clip gets its native
 * controls back and this script leaves it alone.
 */
(() => {
  "use strict";

  const PAUSE_PATH = "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z";
  const PLAY_PATH = "M8 5.5v13l10.5-6.5z";
  const SHOWN_RATIO = 0.5;

  function initClips() {
    const clips = Array.from(document.querySelectorAll("video[data-clip]"));
    if (clips.length === 0) {
      return;
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      return;
    }

    const pausedByReader = new WeakSet();
    const pausedByScript = new WeakSet();
    const shown = new WeakSet();
    const buttons = new WeakMap();
    let observer = null;

    function handBack(video) {
      // The browser wants a tap: native controls, no overlay, no more autoplay.
      observer.unobserve(video);
      video.controls = true;
      const button = buttons.get(video);
      if (button) {
        button.remove();
      }
    }

    function start(video) {
      const playing = video.play();
      if (playing && typeof playing.catch === "function") {
        playing.catch((error) => {
          // AbortError is a pause() before the first frame (scrolled past): not a refusal.
          if (error && error.name === "AbortError") {
            return;
          }
          handBack(video);
        });
      }
    }

    function stop(video) {
      if (!video.paused) {
        pausedByScript.add(video);
        video.pause();
      }
    }

    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.intersectionRatio >= SHOWN_RATIO) {
          shown.add(video);
          if (!pausedByReader.has(video)) {
            start(video);
          }
        } else {
          shown.delete(video);
          stop(video);
        }
      });
    }, { threshold: [0, SHOWN_RATIO] });

    clips.forEach((video) => {
      const frame = document.createElement("div");
      frame.className = "clip-frame";
      video.parentNode.insertBefore(frame, video);
      frame.appendChild(video);

      const button = document.createElement("button");
      button.type = "button";
      button.className = "clip-toggle";
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("aria-hidden", "true");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("fill", "currentColor");
      svg.appendChild(path);
      button.appendChild(svg);
      frame.appendChild(button);
      buttons.set(video, button);

      function render() {
        const playing = !video.paused;
        path.setAttribute("d", playing ? PAUSE_PATH : PLAY_PATH);
        button.setAttribute("aria-label", playing ? "Pause clip" : "Play clip");
        button.title = playing ? "Pause" : "Play";
      }

      button.addEventListener("click", () => {
        if (video.paused) {
          start(video);
        } else {
          video.pause();
        }
      });
      video.addEventListener("play", () => {
        pausedByReader.delete(video);
        render();
      });
      video.addEventListener("pause", () => {
        if (pausedByScript.has(video)) {
          pausedByScript.delete(video);
        } else if (shown.has(video)) {
          // Paused while on screen, by the overlay or the native controls.
          pausedByReader.add(video);
        }
        render();
      });

      video.controls = false;
      render();
      observer.observe(video);
    });
  }

  /*
   * SITEREVIEW01_OLDER_RELEASES_ARE_FOLDED_V1: the release tooling writes every
   * release on the What's new page; past the newest three they are folded
   * behind one button here, so the page is not 24 000 px on a phone. Where the
   * browser knows hidden="until-found", find in page still reaches them and
   * opens them; a link to an older release (#v1.0.5) opens them everywhere.
   */
  const SHOWN_RELEASES = 3;

  function initReleaseFold() {
    const entries = Array.from(document.querySelectorAll(".release-entry"));
    const older = entries.slice(SHOWN_RELEASES);
    if (older.length === 0) {
      return;
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = "button button-tonal release-fold";
    button.textContent = `Show ${older.length} older releases`;
    entries[SHOWN_RELEASES - 1].after(button);

    function open() {
      older.forEach((entry) => {
        entry.removeAttribute("hidden");
      });
      button.remove();
    }

    function hashTarget() {
      try {
        return decodeURIComponent(window.location.hash.slice(1));
      } catch (_) {
        return "";
      }
    }

    function openForHash() {
      const id = hashTarget();
      const target = id ? older.find((entry) => entry.id === id) : null;
      if (target) {
        open();
        target.scrollIntoView();
      }
    }

    // Where "until-found" is not known it would read as plain hidden in the
    // browser but not in this page's CSS, so those browsers get plain hidden.
    const untilFound = "onbeforematch" in document.body;
    older.forEach((entry) => {
      if (untilFound) {
        entry.setAttribute("hidden", "until-found");
        entry.addEventListener("beforematch", open);
      } else {
        entry.hidden = true;
      }
    });
    button.addEventListener("click", () => {
      open();
      const heading = older[0].querySelector("h2");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus();
      }
    });
    window.addEventListener("hashchange", openForHash);
    openForHash();
  }

  function init() {
    initClips();
    initReleaseFold();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
