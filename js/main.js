(function () {
  const reduce = document.documentElement.classList.contains("reduce");
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  const HY = window.HY || { formEndpoint: "", stripe: {} };

  const nav = $("#nav");
  const progress = $("#progress");
  const turn = $("[data-turn]");
  const heroWide = window.matchMedia("(min-width: 900px)");
  let ticking = false;
  let syncReels = function () {};
  let deckPause = function () {};
  let deckResume = function () {};

  function motionOff() {
    return document.body.classList.contains("motion-off");
  }

  function bootDeck() {
    const deck = $("#heroDeck");
    const cards = $$(".dcard");
    const blurA = $("#blurA");
    const blurB = $("#blurB");
    const num = $("#deckNum");
    if (!deck || cards.length < 3 || !blurA || !blurB) return;
    const FILMS = [
      { still: "media/hell-yeah-coffee-poster-480.avif", blur: "media/hell-yeah-coffee-poster-480.avif", desktop: "media/hell-yeah-coffee-1080x1920.mp4", mobile: "media/hell-yeah-coffee-720x1280.mp4", title: "Hell Yeah Coffee" },
      { still: "media/one-scoop-poster.webp", blur: "media/one-scoop-poster.webp", desktop: "media/one-scoop-1080x1920.mp4", mobile: "media/one-scoop-720x1280.mp4", title: "One Scoop" },
      { still: "media/last-light-poster.avif", blur: "media/last-light-poster.avif", desktop: "media/last-light-1080x1920.mp4", mobile: "media/last-light-720x1280.mp4", title: "Last Light" }
    ];
    let index = 0;
    let busy = false;
    let touched = false;
    let seen = true;
    let stamp = 0;
    let carried = 0;
    let raf = 0;
    let blurFront = blurA;
    let dragged = false;
    const blurLive = $("#blurLive");
    const blurCtx = blurLive ? blurLive.getContext("2d", { alpha: false }) : null;
    let blurTimer = 0;
    function paintBlur() {
      const video = cards[index] && cards[index].querySelector("video");
      if (!blurCtx || !video || video.readyState < 2 || video.paused) return;
      try {
        blurCtx.drawImage(video, 0, 0, 180, 320);
        blurLive.classList.add("is-on");
      } catch (err) {}
    }
    function startBlur() {
      if (blurTimer || reduce || !blurCtx) return;
      blurTimer = window.setInterval(paintBlur, 160);
    }
    function stopBlur() {
      if (blurTimer) window.clearInterval(blurTimer);
      blurTimer = 0;
      if (blurLive) blurLive.classList.remove("is-on");
    }
    const CAP = 7000;

    function relOf(n) { return (n - index + cards.length) % cards.length; }
    function role(rel) { return rel === 0 ? "is-front" : rel === 1 ? "is-next" : "is-deep"; }
    function place(skip) {
      cards.forEach(function (card, n) {
        if (card === skip) return;
        card.classList.remove("is-front", "is-next", "is-deep", "is-out");
        card.classList.add(role(relOf(n)));
      });
      if (num) num.textContent = (index + 1) + " / 3";
      deck.setAttribute("aria-label", FILMS[index].title + ". Film " + (index + 1) + " of 3.");
    }
    function showBlur(i) {
      const src = FILMS[i].blur;
      const back = blurFront === blurA ? blurB : blurA;
      if (reduce) {
        blurA.src = src;
        blurA.classList.add("is-on");
        blurB.classList.remove("is-on");
        blurFront = blurA;
        return;
      }
      if (back.getAttribute("src") !== src) back.src = src;
      back.classList.add("is-on");
      blurFront.classList.remove("is-on");
      blurFront = back;
    }
    function release(video) {
      video.pause();
      video.classList.remove("is-on");
      if (!video.getAttribute("src")) return;
      video.removeAttribute("src");
      video.dataset.cut = "";
      video.load();
    }
    function syncMedia(keep) {
      cards.forEach(function (card, n) {
        const rel = relOf(n);
        const video = card.querySelector("video");
        const still = card.querySelector(".dcard-still");
        const film = FILMS[n];
        if (still && !still.closest("picture") && !still.getAttribute("src")) still.src = film.still;
        if (!video) return;
        if (reduce || motionOff() || (rel === 2 && card !== keep)) {
          release(video);
          return;
        }
        const src = heroWide.matches ? film.desktop : film.mobile;
        video.preload = rel === 0 ? "auto" : "metadata";
        if (video.dataset.cut !== src) {
          video.dataset.cut = src;
          video.src = src;
        }
        if (rel === 0 && seen && document.visibilityState !== "hidden") {
          const attempt = video.play();
          if (attempt && attempt.catch) attempt.catch(function () {});
          video.classList.add("is-on");
        } else if (card !== keep) {
          video.pause();
          video.classList.remove("is-on");
        }
      });
    }
    function stopClock() {
      if (stamp) {
        carried += performance.now() - stamp;
        stamp = 0;
      }
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }
    function tick() {
      if (carried + (stamp ? performance.now() - stamp : 0) >= CAP) {
        go(1, true);
        return;
      }
      raf = requestAnimationFrame(tick);
    }
    function startClock() {
      stopClock();
      carried = 0;
      if (touched || reduce || motionOff() || !seen || document.visibilityState === "hidden") return;
      stamp = performance.now();
      raf = requestAnimationFrame(tick);
    }
    function go(dir, auto) {
      if (busy) return;
      stopClock();
      if (!auto) touched = true;
      const step = dir < 0 ? -1 : 1;
      const front = cards[index];
      if (reduce || motionOff()) {
        index = (index + step + cards.length) % cards.length;
        place();
        showBlur(index);
        syncMedia();
        return;
      }
      busy = true;
      stopBlur();
      const sign = step;
      front.classList.add("is-out");
      front.style.transition = "transform 420ms cubic-bezier(0.2, 0.7, 0.25, 1), opacity 380ms linear";
      front.style.zIndex = "6";
      front.style.transform = "translate3d(" + (sign * 120) + "%, -6%, 0) rotate(" + (sign * 16) + "deg)";
      front.style.opacity = "0";
      index = (index + step + cards.length) % cards.length;
      place(front);
      showBlur(index);
      syncMedia(front);
      window.setTimeout(function () {
        const rel = relOf(cards.indexOf(front));
        front.style.transition = "none";
        front.style.transform = "";
        front.style.opacity = "";
        front.style.zIndex = "";
        front.classList.remove("is-front", "is-next", "is-deep", "is-out");
        front.classList.add(role(rel));
        requestAnimationFrame(function () { front.style.transition = ""; });
        busy = false;
        syncMedia();
        if (!motionOff() && !reduce && seen) startBlur();
        if (!touched) startClock();
      }, 430);
    }
    function pause() {
      stopClock();
      stopBlur();
      cards.forEach(function (card) {
        const video = card.querySelector("video");
        if (video) video.pause();
      });
    }
    function resume() {
      if (!seen || document.visibilityState === "hidden" || motionOff()) return;
      syncMedia();
      if (!reduce) startBlur();
      if (!touched && !reduce) startClock();
    }
    deckPause = pause;
    deckResume = resume;
    place();

    const heroEl = document.querySelector(".hero");
    if (heroEl && "IntersectionObserver" in window) {
      const watch = new IntersectionObserver(function (entries) {
        seen = entries.some(function (entry) { return entry.isIntersecting; });
        if (seen) resume();
        else pause();
      }, { threshold: 0.15 });
      watch.observe(heroEl);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") pause();
      else resume();
    });
    let flick = null;
    deck.addEventListener("pointerdown", function (e) {
      if (e.button && e.button !== 0) return;
      flick = { id: e.pointerId, x: e.clientX, y: e.clientY, axis: "" };
      dragged = false;
    });
    deck.addEventListener("pointermove", function (e) {
      if (!flick || e.pointerId !== flick.id) return;
      const dx = e.clientX - flick.x;
      const dy = e.clientY - flick.y;
      if (!flick.axis) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        flick.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (flick.axis === "y") { dragged = true; flick = null; return; }
      }
      if (flick && flick.axis === "x") e.preventDefault();
    }, { passive: false });
    deck.addEventListener("pointerup", function (e) {
      if (!flick || e.pointerId !== flick.id) { flick = null; return; }
      const dx = e.clientX - flick.x;
      const axis = flick.axis;
      flick = null;
      if (axis === "x" && Math.abs(dx) > 36) {
        dragged = true;
        go(dx < 0 ? 1 : -1, false);
      }
    });
    deck.addEventListener("pointercancel", function () { flick = null; });
    deck.addEventListener("click", function () {
      if (dragged) { dragged = false; return; }
      go(1, false);
    });
    deck.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(1, false); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(-1, false); }
    });
    heroWide.addEventListener("change", function () {
      cards.forEach(function (card) {
        const video = card.querySelector("video");
        if (!video) return;
        video.pause();
        video.removeAttribute("src");
        video.dataset.cut = "";
        video.classList.remove("is-on");
      });
      if (!motionOff() && !reduce) syncMedia();
    });

    if (reduce) {
      showBlur(0);
      return;
    }
    const start = function () {
      showBlur(0);
      syncMedia();
      startBlur();
      startClock();
    };
    if (window.requestIdleCallback) window.requestIdleCallback(start, { timeout: 1200 });
    else window.setTimeout(start, 1);
  }
  function bootHero() { bootDeck(); }

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (nav) nav.classList.toggle("solid", y > 20);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";
    }
    if (turn && !reduce) {
      const rect = turn.getBoundingClientRect();
      const pin = turn.querySelector(".cross-pin");
      const vh = (pin && pin.offsetHeight) || window.innerHeight || 1;
      const travel = Math.max(1, rect.height - vh);
      const p = Math.min(1, Math.max(0, -rect.top / travel));
      const strike = Math.min(1, Math.max(0, (p - 0.04) / 0.2));
      const yes = Math.min(1, Math.max(0, (p - 0.26) / 0.12));
      turn.style.setProperty("--strike", strike.toFixed(3));
      turn.style.setProperty("--yes", yes.toFixed(3));
      if (strike > 0.82 && !turn.dataset.hit) {
        turn.dataset.hit = "1";
        turn.classList.add("is-shake", "is-flash");
      }
      if (yes > 0.2 && !turn.dataset.slam) {
        turn.dataset.slam = "1";
        turn.classList.add("is-glitch");
      }
      if (strike < 0.12) {
        turn.dataset.hit = "";
        turn.dataset.slam = "";
        turn.classList.remove("is-shake", "is-flash", "is-glitch");
      }
    }
    syncReels();
  }

  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }, { passive: true });
  onScroll();

  const motionBtn = $("#motionToggle");
  function setMotion(off) {
    document.body.classList.toggle("motion-off", off);
    if (motionBtn) {
      motionBtn.setAttribute("aria-pressed", off ? "true" : "false");
      motionBtn.textContent = off ? "Play motion" : "Pause motion";
    }
    $$("video").forEach(function (v) { if (off) v.pause(); });
    if (off) deckPause();
    else deckResume();
  }
  if (reduce) setMotion(true);
  if (motionBtn) {
    motionBtn.addEventListener("click", function () {
      setMotion(motionOff() ? false : true);
    });
  }
  function visibleHeight() {
    const vv = window.visualViewport;
    const h = vv && vv.height ? vv.height : window.innerHeight;
    return Math.max(1, Math.round(h || 1));
  }
  function sizeCrossStage() {
    if (!turn || reduce) return;
    const h = visibleHeight();
    turn.style.setProperty("--cross-vh", h + "px");
  }
  function fitCrossLines() {
    const lines = $$(".cross-no > span, .cross-yes:not(.cross-yes-ghost) > span");
    const ghosts = $$(".cross-yes-ghost > span");
    if (!lines.length) return;
    sizeCrossStage();
    const stack = document.querySelector(".cross-stack");
    if (heroWide.matches) {
      lines.concat(ghosts).forEach(function (line) { line.style.fontSize = ""; });
      if (stack) stack.style.width = "";
      return;
    }
    const yes = document.querySelector(".cross-yes:not(.cross-yes-ghost)");
    const wrap = document.querySelector(".cross-yes-wrap");
    const pin = turn ? turn.querySelector(".cross-pin") : null;
    if (stack) stack.style.width = "";
    const target = stack ? stack.clientWidth : 0;
    if (target < 40) return;
    const held = yes ? yes.style.transform : "";
    if (yes) yes.style.transform = "none";
    if (wrap) wrap.style.maxHeight = "none";
    lines.forEach(function (line) {
      line.style.fontSize = "100px";
      const width = line.getBoundingClientRect().width;
      if (width < 1) return;
      line.style.fontSize = ((100 * target) / width) + "px";
    });
    const navH = nav ? Math.ceil(nav.getBoundingClientRect().height) : 76;
    const pinH = pin ? pin.clientHeight : visibleHeight();
    const avail = Math.max(120, pinH - navH - 28);
    const stackH = stack ? stack.getBoundingClientRect().height : 0;
    const narrowed = stackH > avail;
    if (narrowed) {
      const scale = avail / stackH;
      lines.forEach(function (line) {
        const size = parseFloat(line.style.fontSize);
        if (size) line.style.fontSize = (size * scale) + "px";
      });
    }
    if (stack) {
      if (narrowed) {
        let maxW = 0;
        lines.forEach(function (line) {
          maxW = Math.max(maxW, line.getBoundingClientRect().width);
        });
        stack.style.width = Math.ceil(maxW) + "px";
      } else {
        stack.style.width = "";
      }
    }
    lines.forEach(function (line, i) {
      if (ghosts[i]) ghosts[i].style.fontSize = line.style.fontSize;
    });
    if (wrap) {
      wrap.style.maxHeight = "";
      wrap.style.setProperty("--yes-h", wrap.scrollHeight + "px");
    }
    if (yes) yes.style.transform = held;
  }
  let crossFitQueued = false;
  function queueCrossFit() {
    if (crossFitQueued) return;
    crossFitQueued = true;
    requestAnimationFrame(function () {
      crossFitQueued = false;
      fitCrossLines();
    });
  }
  fitCrossLines();
  window.addEventListener("resize", queueCrossFit);
  window.addEventListener("orientationchange", queueCrossFit);
  if (window.visualViewport) {
    window.visualViewport.addEventListener("resize", queueCrossFit);
    window.visualViewport.addEventListener("scroll", queueCrossFit);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueCrossFit);
  heroWide.addEventListener("change", queueCrossFit);

  if (document.readyState === "complete") bootHero();
  else window.addEventListener("load", bootHero, { once: true });
  heroWide.addEventListener("change", function () {
    $$(".dcard video").forEach(function (video) {
      video.pause();
      video.removeAttribute("src");
      video.dataset.cut = "";
      video.classList.remove("is-on");
      video.load();
    });
    if (!motionOff()) deckResume();
    syncReels();
  });

  const groups = new Map();
  $$(".reveal").forEach(function (el) {
    const key = el.parentElement;
    if (!groups.has(key)) groups.set(key, 0);
    const i = groups.get(key);
    groups.set(key, i + 1);
    if (i) el.style.transitionDelay = Math.min(i, 6) * 70 + "ms";
  });
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("on");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -4% 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
    function showSeen() {
      $$(".reveal").forEach(function (el) {
        const box = el.getBoundingClientRect();
        if (box.top < window.innerHeight * 1.2 && box.bottom > -80) el.classList.add("on");
      });
    }
    showSeen();
    window.addEventListener("scroll", showSeen, { passive: true });
    window.setTimeout(function () {
      $$(".reveal").forEach(function (el) { el.classList.add("on"); });
    }, 1800);
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("on"); });
  }

  const menu = $("#menu");
  const menuBtn = $(".menu-btn");
  const main = $("main");
  const footer = $("footer.site");
  function setMenu(open) {
    if (!menu || !menuBtn) return;
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.textContent = open ? "Close" : "Menu";
    document.body.classList.toggle("menu-open", open);
    if (main) main.inert = open;
    if (footer) footer.inert = open;
    const logo = $(".logo");
    const cta = $("#navCta");
    const desk = $(".nav-desk");
    if (logo) logo.inert = open;
    if (cta) cta.inert = open;
    if (desk) desk.inert = open;
    if (open) {
      const first = menu.querySelector("a");
      if (first) first.focus();
    }
  }
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      setMenu(menu.hidden);
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) {
        setMenu(false);
        menuBtn.focus();
      }
      if (e.key !== "Tab" || menu.hidden) return;
      const items = [menuBtn].concat($$("a", menu));
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  const touch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
  $$(".tile video").forEach(function (video) {
    if (video.hasAttribute("data-src-desktop")) return;
    const tile = video.closest(".tile");
    const play = function () {
      if (document.body.classList.contains("motion-off")) return;
      video.play().catch(function () {});
    };
    const stop = function () { video.pause(); };
    if (touch && "IntersectionObserver" in window) {
      const vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) play();
          else stop();
        });
      }, { threshold: 0.55 });
      vio.observe(tile);
    } else if (tile) {
      tile.addEventListener("pointerenter", play);
      tile.addEventListener("pointerleave", stop);
    }
  });

  function reelNear(el) {
    const r = el.getBoundingClientRect();
    return r.bottom > -180 && r.top < window.innerHeight + 180;
  }
  function reelVisible(el) {
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const shown = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    return shown > Math.min(r.height || 1, vh) * 0.28;
  }
  const reelSyncFns = [];
  $$(".tile video[data-src-desktop]").forEach(function (video) {
    const tile = video.closest(".tile");
    if (!tile) return;
    let file = "";
    let want = false;
    video.muted = true;
    function source() {
      return heroWide.matches ? video.getAttribute("data-src-desktop") : video.getAttribute("data-src-mobile");
    }
    function arm() {
      const src = source();
      if (!src || motionOff()) return;
      if (file === src && video.getAttribute("src")) {
        if (want) video.play().catch(function () {});
        return;
      }
      file = src;
      tile.classList.remove("is-playing");
      video.src = src;
      const start = function () {
        if (!want || motionOff() || file !== src) return;
        video.play().catch(function () {});
      };
      if (video.readyState >= 2) start();
      else video.addEventListener("canplay", start, { once: true });
    }
    function sync() {
      if (motionOff() || !reelNear(tile)) {
        want = false;
        video.pause();
        return;
      }
      want = reelVisible(tile);
      arm();
      if (!want) video.pause();
    }
    video.addEventListener("playing", function () {
      if (motionOff()) {
        video.pause();
        return;
      }
      tile.classList.add("is-playing");
    });
    reelSyncFns.push(sync);
    if ("IntersectionObserver" in window) {
      const vio = new IntersectionObserver(function () { sync(); }, {
        rootMargin: "180px 0px",
        threshold: [0, 0.25, 0.5, 0.75]
      });
      vio.observe(tile);
    }
  });
  syncReels = function () {
    reelSyncFns.forEach(function (fn) { fn(); });
  };
  syncReels();

  const cur = $(".cur");
  if (cur && fine && !reduce) {
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    let on = false;
    let raf = 0;
    function loop() {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      const scale = on ? 1 : 0;
      cur.style.transform = "translate3d(" + (cx - 39) + "px," + (cy - 39) + "px,0) scale(" + scale + ")";
      if (on || Math.abs(x - cx) > 0.6 || Math.abs(y - cy) > 0.6) raf = requestAnimationFrame(loop);
      else raf = 0;
    }
    function kick() { if (!raf) raf = requestAnimationFrame(loop); }
    window.addEventListener("pointermove", function (e) {
      x = e.clientX;
      y = e.clientY;
      if (on) kick();
    }, { passive: true });
    $$("[data-cur]").forEach(function (el) {
      el.addEventListener("pointerenter", function () {
        on = true;
        cur.textContent = el.getAttribute("data-cur") || "Play";
        kick();
      });
      el.addEventListener("pointerleave", function () { on = false; kick(); });
    });
  }

  const ba = $("#ba");
  if (ba) {
    let sweep = 0;
    const set = function (p) {
      p = Math.max(2, Math.min(98, p));
      ba.style.setProperty("--x", p.toFixed(2));
      const shown = Math.round(p);
      ba.setAttribute("aria-valuenow", String(shown));
      ba.setAttribute("aria-valuetext", shown + " percent toward the after shot");
    };
    let drag = false;
    const fromEvent = function (e) {
      const rect = ba.getBoundingClientRect();
      set(((e.clientX - rect.left) / rect.width) * 100);
    };
    ba.addEventListener("pointerdown", function (e) {
      drag = true;
      sweep += 1;
      ba.setPointerCapture(e.pointerId);
      fromEvent(e);
    });
    ba.addEventListener("pointermove", function (e) {
      if (e.pointerType === "mouse" && !drag) return;
      if (!drag) return;
      fromEvent(e);
    });
    ba.addEventListener("pointerup", function () { drag = false; });
    ba.addEventListener("pointercancel", function () { drag = false; });
    ba.addEventListener("keydown", function (e) {
      const current = parseFloat(getComputedStyle(ba).getPropertyValue("--x")) || 62;
      if (e.key === "ArrowLeft") { e.preventDefault(); set(current - 5); }
      if (e.key === "ArrowRight") { e.preventDefault(); set(current + 5); }
      if (e.key === "Home") { e.preventDefault(); set(2); }
      if (e.key === "End") { e.preventDefault(); set(98); }
    });
    if (!reduce && "IntersectionObserver" in window) {
      const bio = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          obs.disconnect();
          const token = ++sweep;
          const from = 78;
          const to = 54;
          const start = performance.now();
          const tick = function (now) {
            if (token !== sweep) return;
            const t = Math.min(1, (now - start) / 900);
            const eased = 1 - Math.pow(1 - t, 3);
            set(from + (to - from) * eased);
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      }, { threshold: 0.4 });
      bio.observe(ba);
    }
  }

  $$("#faq details").forEach(function (item) {
    const summary = $("summary", item);
    const ans = $(".ans", item);
    if (!summary || !ans || reduce) return;
    summary.addEventListener("click", function (e) {
      e.preventDefault();
      const closing = item.classList.contains("is-open");
      if (closing) {
        item.classList.remove("is-open");
        ans.style.height = ans.scrollHeight + "px";
        requestAnimationFrame(function () { ans.style.height = "0px"; });
        ans.addEventListener("transitionend", function done(ev) {
          if (ev.propertyName !== "height") return;
          item.open = false;
          ans.style.height = "";
          ans.removeEventListener("transitionend", done);
        });
      } else {
        item.classList.add("is-open");
        item.open = true;
        ans.style.height = "0px";
        const h = ans.scrollHeight;
        requestAnimationFrame(function () { ans.style.height = h + "px"; });
        ans.addEventListener("transitionend", function done(ev) {
          if (ev.propertyName !== "height") return;
          ans.style.height = "auto";
          ans.removeEventListener("transitionend", done);
        });
      }
    });
  });


  const modal = $("#modal");
  let returnFocus = null;
  function openModal(label) {
    if (!modal) return;
    returnFocus = document.activeElement;
    const copy = $("#m-p");
    if (copy) copy.textContent = "You pulled " + label + ". Checkout isn’t connected yet.";
    modal.showModal();
  }
  if (modal) {
    modal.addEventListener("click", function (e) {
      const box = $(".box", modal);
      if (box && !box.contains(e.target)) modal.close();
    });
    modal.addEventListener("close", function () {
      if (returnFocus && returnFocus.focus) returnFocus.focus();
    });
    $$("[data-close]", modal).forEach(function (btn) {
      btn.addEventListener("click", function () { modal.close(); });
    });
  }
  $$("[data-buy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const key = btn.getAttribute("data-offer");
      const href = HY.stripe && key ? HY.stripe[key] : "";
      if (href) {
        window.location.assign(href);
        return;
      }
      openModal(btn.getAttribute("data-buy") || "a card");
    });
  });

  const planPick = $("#f-plan");
  if (planPick) {
    const chosen = new URLSearchParams(location.search).get("plan");
    if (chosen && planPick.querySelector('option[value="' + chosen + '"]')) planPick.value = chosen;
    // Plan CTAs used to reload the whole page to carry ?plan=. Pick the plan
    // in place and glide to the form instead. The href still works without JS.
    document.addEventListener("click", function (e) {
      const link = e.target.closest('a[href^="?plan="]');
      if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
      const url = new URL(link.href, location.href);
      const plan = url.searchParams.get("plan");
      const target = $("#teardown");
      if (!target || !plan || !planPick.querySelector('option[value="' + plan + '"]')) return;
      e.preventDefault();
      planPick.value = plan;
      try { history.replaceState(null, "", "?plan=" + encodeURIComponent(plan) + "#teardown"); } catch (err) {}
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      const field = planPick.closest(".field");
      if (field) {
        field.classList.add("is-picked");
        window.setTimeout(function () { field.classList.remove("is-picked"); }, 1800);
      }
      const first = $("#f-name");
      if (first && fine) window.setTimeout(function () { first.focus({ preventScroll: true }); }, reduce ? 0 : 700);
    });
  }

  const prem = $(".c-prem");
  if (prem && !reduce && "IntersectionObserver" in window) {
    const lit = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || document.documentElement.classList.contains("pack-live")) return;
        entry.target.classList.add("is-lit");
        lit.disconnect();
      });
    }, { threshold: 0.45 });
    lit.observe(prem);
  }

  const form = $("#shotForm");
  if (form && HY.formEndpoint) {
    const chip = $(".sheet-head .chip", form);
    if (chip) chip.remove();
  }
  function showError(input, message) {
    const slot = document.getElementById(input.getAttribute("aria-describedby"));
    if (slot) slot.textContent = message;
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }
  function validate(formEl) {
    let ok = true;
    let first = null;
    $$("input", formEl).forEach(function (input) {
      if (input.name === "company" || input.type === "hidden") return;
      const value = input.value.trim();
      let message = "";
      if (!value) message = "Fill this in.";
      else if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "That email looks off.";
      else if (input.type === "url") {
        try {
          const url = new URL(value);
          if (url.protocol !== "http:" && url.protocol !== "https:") throw new Error("bad");
        } catch (err) {
          message = "Full link. Start with https://";
        }
      }
      showError(input, message);
      if (message && ok) first = input;
      if (message) ok = false;
    });
    if (first) first.focus();
    return ok;
  }
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const store = $("#f-store");
      const url = $("#f-url");
      if (store && url) store.value = url.value.trim();
      const alert = $(".form-alert", form);
      if (alert) alert.textContent = "";
      if (!validate(form)) return;
      const honey = form.querySelector("[name=company]");
      const button = $("button[type=submit]", form);
      const ok = $(".form-ok", form);
      if (honey && honey.value) {
        form.classList.add("is-sent");
        if (ok) ok.textContent = "Hell yeah. Preview only. This form isn’t connected, so nothing was sent.";
        return;
      }
      if (!HY.formEndpoint) {
        form.classList.add("is-sent");
        if (button) button.disabled = true;
        if (ok) ok.textContent = "Hell yeah. Preview only. This form isn’t connected, so nothing was sent.";
        return;
      }
      const label = button ? button.querySelector(".label") : null;
      if (button) {
        button.disabled = true;
        if (label) label.textContent = "Sending";
      }
      fetch(HY.formEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      }).then(function (res) {
        if (!res.ok) throw new Error(String(res.status));
        form.classList.add("is-sent");
        if (ok) ok.textContent = "Hell yeah. Dustin replies himself. Watch that inbox.";
      }).catch(function () {
        if (button) {
          button.disabled = false;
          const label = button.querySelector(".label");
          if (label) label.textContent = "Get a free teardown";
        }
        if (alert) alert.textContent = "Didn’t send. Email hello@hellyeah.studio and we’ll read the store anyway.";
      });
    });
  }

  const markup = $("#markup");
  if (markup) {
    const screen = $("#phoneScreen");
    const wipe = $("#wipe");
    const toggles = $$("[data-flip]");
    function setX(n) {
      const x = Math.max(0, Math.min(100, n));
      markup.style.setProperty("--x", String(x));
      markup.dataset.live = x > 55 ? "1" : "0";
      if (wipe) {
        wipe.setAttribute("aria-valuenow", String(Math.round(x)));
        wipe.setAttribute("aria-valuetext", Math.round(x) + " percent toward the live store");
      }
      toggles.forEach(function (btn) {
        btn.setAttribute("aria-pressed", String(Number(btn.getAttribute("data-flip")) === (x > 55 ? 100 : 0)));
      });
    }
    if (!reduce) {
      const start = performance.now();
      function wipeIn(now) {
        const t = Math.min(1, (now - start) / 1600);
        const eased = 1 - Math.pow(1 - t, 3);
        setX(8 + eased * 62);
        if (t < 1) requestAnimationFrame(wipeIn);
      }
      requestAnimationFrame(wipeIn);
    } else {
      setX(0);
    }
    toggles.forEach(function (btn) {
      btn.addEventListener("click", function () { setX(Number(btn.getAttribute("data-flip"))); });
    });
    if (screen) {
      let drag = false;
      function at(e) {
        const box = screen.getBoundingClientRect();
        if (!box.width) return;
        setX(((e.clientX - box.left) / box.width) * 100);
      }
      screen.addEventListener("pointerdown", function (e) {
        drag = true;
        if (screen.setPointerCapture) screen.setPointerCapture(e.pointerId);
        at(e);
      });
      screen.addEventListener("pointermove", function (e) { if (drag) at(e); });
      screen.addEventListener("pointerup", function () { drag = false; });
      screen.addEventListener("pointercancel", function () { drag = false; });
    }
  }
})();
