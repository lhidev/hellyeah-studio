(function () {
  const reduce = document.documentElement.classList.contains("reduce");
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
  const HY = window.HY || { formEndpoint: "", stripe: {} };

  const nav = $("#nav");
  const progress = $("#progress");
  const turn = $("[data-turn]");
  const hero = $("#heroVid");
  const deck = $("#heroDeck");
  const nowTitle = $("#nowTitle");
  const dealCount = $("#dealCount");
  const heroWide = window.matchMedia("(min-width: 900px)");
  const CUTS = ["hell-yeah-coffee", "one-scoop", "last-light"];
  let ticking = false;
  let heroSrc = "";
  let heroToken = 0;
  let ambientStarted = false;
  let soundOn = false;
  let dealing = false;
  let syncReels = function () {};

  function readFilm(el) {
    if (!el) return null;
    return {
      id: el.getAttribute("data-id"),
      no: el.getAttribute("data-no"),
      title: el.getAttribute("data-title"),
      now: el.getAttribute("data-now"),
      spec: el.getAttribute("data-spec") === "true",
      sound: el.getAttribute("data-sound") === "true",
      poster: el.getAttribute("data-poster"),
      posterJpg: el.getAttribute("data-poster-jpg") || el.getAttribute("data-poster"),
      desktop: el.getAttribute("data-src-desktop"),
      mobile: el.getAttribute("data-src-mobile"),
      w: el.getAttribute("data-w") || "1080",
      h: el.getAttribute("data-h") || "1920",
      label: el.getAttribute("data-label") || "",
      dealLabel: el.getAttribute("data-deal-label") || ""
    };
  }

  function leadCard() {
    return deck ? deck.querySelector(".hcard.is-lead") : null;
  }
  function nextCard() {
    return deck ? deck.querySelector(".hcard.is-next") : null;
  }
  function deepCard() {
    return deck ? deck.querySelector(".hcard.is-deep") : null;
  }
  function leadSoundBtn() {
    const card = leadCard();
    return card ? card.querySelector(".sound-btn") : null;
  }
  function leadPoster() {
    const card = leadCard();
    return card ? card.querySelector(".hcard-poster") : null;
  }

  let lead = readFilm(leadCard());

  function heroInView() {
    if (!hero) return false;
    const r = hero.getBoundingClientRect();
    return r.bottom > 80 && r.top < window.innerHeight * 0.85;
  }

  function motionOff() {
    return document.body.classList.contains("motion-off");
  }

  function syncHero() {
    if (!hero || !hero.getAttribute("src")) return;
    if (motionOff() || !heroInView()) {
      hero.pause();
      return;
    }
    const attempt = hero.play();
    if (attempt && attempt.catch) {
      attempt.catch(function () {
        if (hero.muted) return;
        hero.muted = true;
        soundOn = false;
        paintSound();
        hero.play().catch(function () {});
      });
    }
  }

  function heroFile() {
    const film = lead || readFilm(leadCard());
    if (!film) return "";
    return heroWide.matches ? film.desktop : film.mobile;
  }

  function paintSound() {
    $$(".sound-btn").forEach(function (btn) { btn.hidden = true; });
    const soundBtn = leadSoundBtn();
    if (!soundBtn) return;
    const show = !!(lead && lead.sound && !motionOff());
    soundBtn.hidden = !show;
    const on = soundOn && show;
    const title = (lead && lead.title) || "this film";
    soundBtn.setAttribute("aria-pressed", on ? "true" : "false");
    soundBtn.setAttribute("aria-label", on ? "Mute " + title : "Turn " + title + " sound on");
    const label = soundBtn.querySelector("span");
    if (label) label.textContent = on ? "Mute" : "Sound";
  }

  function paintDealButtons() {
    if (!deck) return;
    const next = nextCard();
    const label = next ? next.getAttribute("data-deal-label") : "Deal the next card";
    $$(".hcard-deal", deck).forEach(function (btn) {
      const card = btn.closest(".hcard");
      const exposed = card && card.classList.contains("is-next");
      if (exposed) {
        btn.tabIndex = 0;
        btn.removeAttribute("aria-hidden");
        btn.setAttribute("aria-label", label);
      } else {
        btn.tabIndex = -1;
        btn.setAttribute("aria-hidden", "true");
      }
    });
  }

  function armPoster(card) {
    const img = card && card.querySelector(".hcard-poster");
    const film = readFilm(card);
    if (!img || !film || !film.poster || img.getAttribute("src")) return;
    img.src = film.poster;
    img.addEventListener("error", function () {
      if (!film.posterJpg || img.getAttribute("src") === film.posterJpg) return;
      img.src = film.posterJpg;
    });
  }

  function paintCue(film) {
    if (dealCount && film) {
      const i = Math.max(0, CUTS.indexOf(film.id));
      dealCount.textContent = (i + 1) + "/3";
      $$("#dealDots button").forEach(function (dot, n) {
        const on = n === i;
        dot.classList.toggle("is-on", on);
        if (on) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    }
    if (deck && film) deck.setAttribute("data-lead", film.id);
    paintDealButtons();
  }

  function applyLead(film) {
    if (!film || !hero) return;
    lead = film;
    heroToken += 1;
    hero.pause();
    hero.muted = true;
    soundOn = false;
    const card = leadCard();
    const shot = card ? card.querySelector(".hcard-poster") : null;
    const win = card ? card.querySelector(".hcard-win") : null;
    if (win && hero.parentNode !== win) win.appendChild(hero);
    if (shot) {
      shot.classList.remove("is-gone");
      if (film.poster && shot.getAttribute("src") !== film.poster) shot.src = film.poster;
    }
    $$(".hcard-win.is-live").forEach(function (win) { win.classList.remove("is-live"); });
    hero.removeAttribute("poster");
    hero.setAttribute("width", film.w);
    hero.setAttribute("height", film.h);
    hero.setAttribute("data-src-desktop", film.desktop || "");
    hero.setAttribute("data-src-mobile", film.mobile || "");
    hero.setAttribute("aria-label", film.label);
    if (nowTitle && film.now) nowTitle.textContent = film.now;
    paintSound();
    paintCue(film);
    heroSrc = "";
    if (hero.getAttribute("src")) {
      hero.removeAttribute("src");
      hero.load();
    }
    if (motionOff()) return;
    attachHero();
  }

  function fanAt(mult) {
    const cs = deck ? getComputedStyle(deck) : null;
    const x = cs ? parseFloat(cs.getPropertyValue("--fan-x")) || 28 : 28;
    const y = cs ? parseFloat(cs.getPropertyValue("--fan-y")) || 20 : 20;
    return "translate(" + (x * mult) + "px, " + (y * mult) + "px)";
  }

  function restack(incoming, front, shifting, dir) {
    incoming.classList.add("is-lead");
    incoming.classList.remove("is-under", "is-next", "is-deep");
    front.classList.remove("is-lead", "is-next", "is-deep");
    shifting.classList.remove("is-lead", "is-next", "is-deep");
    if (dir === -1) {
      front.classList.add("is-under", "is-next");
      shifting.classList.add("is-under", "is-deep");
    } else {
      front.classList.add("is-under", "is-deep");
      shifting.classList.add("is-under", "is-next");
    }
    if (deck) deck.classList.remove("is-dealing");
    dealing = false;
    armPoster(nextCard());
  }

  function deal(dir) {
    dir = dir === -1 ? -1 : 1;
    if (!heroWide.matches || dealing || !deck) return;
    const front = leadCard();
    const nxt = nextCard();
    const deep = deepCard();
    if (!front || !nxt || !deep) return;
    const incoming = dir === -1 ? deep : nxt;
    const shifting = dir === -1 ? nxt : deep;
    armPoster(incoming);
    if (reduce || motionOff()) {
      restack(incoming, front, shifting, dir);
      applyLead(readFilm(incoming));
      return;
    }
    dealing = true;
    deck.classList.add("is-dealing");
    const tucked = fanAt(1) + " rotate(5.5deg)";
    const buried = fanAt(2) + " rotate(10deg)";
    const sign = dir === -1 ? -1 : 1;
    const from = dir === -1 ? buried : tucked;
    const frontTo = dir === -1 ? tucked : buried;
    const shiftFrom = dir === -1 ? tucked : buried;
    const shiftTo = dir === -1 ? buried : tucked;
    const ease = { duration: 880, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" };
    const flip = { duration: 1100, easing: "linear", fill: "forwards" };
    const slide = incoming.animate([
      { transform: from, zIndex: 2 },
      { transform: "translate(" + (sign * 46) + "px, -16px) rotate(" + (sign * -7) + "deg)", zIndex: 5, offset: 0.42 },
      { transform: "translate(0px, 0px) rotate(0deg)", zIndex: 4 }
    ], ease);
    const bury = front.animate([
      { transform: "translate(0px, 0px) rotate(0deg)", zIndex: 3 },
      { transform: "translate(" + (sign * -18) + "px, 8px) rotate(" + (sign * -3) + "deg)", zIndex: 1, offset: 0.46 },
      { transform: frontTo, zIndex: 1 }
    ], ease);
    const rise = shifting.animate([
      { transform: shiftFrom, zIndex: 1 },
      { transform: shiftTo, zIndex: 2 }
    ], ease);
    const open = incoming.querySelector(".hcard-inner").animate([
      { transform: "rotateY(180deg)", offset: 0 },
      { transform: "rotateY(180deg)", offset: 0.32 },
      { transform: "rotateY(108deg)", offset: 0.56 },
      { transform: "rotateY(0deg)", offset: 1 }
    ], flip);
    const shut = front.querySelector(".hcard-inner").animate([
      { transform: "rotateY(0deg)", offset: 0 },
      { transform: "rotateY(0deg)", offset: 0.36 },
      { transform: "rotateY(78deg)", offset: 0.6 },
      { transform: "rotateY(180deg)", offset: 1 }
    ], flip);
    function done() {
      restack(incoming, front, shifting, dir);
      slide.cancel();
      bury.cancel();
      rise.cancel();
      open.cancel();
      shut.cancel();
      applyLead(readFilm(incoming));
    }
    Promise.all([slide.finished, bury.finished, rise.finished, open.finished, shut.finished]).then(done, done);
  }

  function startAmbient() {
    if (ambientStarted || !hero || !heroWide.matches) return;
    const canvas = $(".hero-ambient canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    ambientStarted = true;
    function tick() {
      if (!motionOff() && heroWide.matches && hero.readyState >= 2 && !hero.paused) {
        try {
          ctx.drawImage(hero, 0, 0, canvas.width, canvas.height);
          canvas.classList.add("is-on");
        } catch (err) {}
      }
      window.setTimeout(tick, 140);
    }
    tick();
  }

  function attachHero() {
    if (!hero || motionOff()) return;
    const src = heroFile();
    if (!src) return;
    if (heroSrc === src && hero.getAttribute("src")) {
      syncHero();
      startAmbient();
      return;
    }
    heroSrc = src;
    const token = heroToken;
    const shot = leadPoster();
    if (shot) shot.classList.remove("is-gone");
    hero.src = src;
    function ready() {
      hero.removeEventListener("canplay", ready);
      if (token !== heroToken) return;
      syncHero();
      startAmbient();
    }
    hero.addEventListener("canplay", ready);
    window.setTimeout(function () {
      if (token !== heroToken) return;
      syncHero();
    }, 400);
  }

  if (hero && "IntersectionObserver" in window) {
    const heroWatch = new IntersectionObserver(function () { syncHero(); }, { threshold: [0, 0.2, 0.5] });
    const heroSection = document.querySelector(".hero");
    if (heroSection) heroWatch.observe(heroSection);
  }

  let storyPause = function () {};
  let storyResume = function () {};
  function bootStory() {
    const root = document.querySelector(".hero-story");
    const poster = $("#storyPoster");
    const bars = $$(".story-bar");
    const recEl = $("#storyRec");
    const nameEl = $("#storyName");
    const specEl = $("#storySpec");
    const vidA = $("#storyA");
    const vidB = $("#storyB");
    if (!root || !poster || !vidA || !vidB || bars.length < 3) return;
    const posters = [
      "media/hell-yeah-coffee-poster-480.avif",
      "media/one-scoop-poster.webp",
      "media/last-light-poster.webp"
    ];
    const films = $$("#heroDeck .hcard").map(function (card, i) {
      const film = readFilm(card);
      film.still = posters[i] || film.poster;
      return film;
    });
    if (films.length < 3) return;
    const CAP = 7000;
    let index = 0;
    let front = vidA;
    let back = vidB;
    let fading = false;
    let seen = true;
    let stamp = 0;
    let carried = 0;
    let raf = 0;
    let flick = null;
    let flicked = false;

    function elapsed() {
      return carried + (stamp ? performance.now() - stamp : 0);
    }
    function allowed() {
      return seen && document.visibilityState !== "hidden" && !motionOff() && !reduce;
    }
    function paintBars(p) {
      bars.forEach(function (bar, n) {
        const fill = bar.querySelector("i");
        const on = n === index;
        bar.classList.toggle("is-on", on);
        bar.classList.toggle("is-done", n < index);
        if (!fill) return;
        if (n < index) fill.style.transform = "scaleX(1)";
        else if (on) fill.style.transform = "scaleX(" + (reduce ? 1 : p) + ")";
        else fill.style.transform = "scaleX(0)";
      });
    }
    function paintChrome() {
      const film = films[index];
      if (recEl) recEl.textContent = "Rec " + film.no;
      if (nameEl) nameEl.textContent = film.title;
      if (specEl) specEl.hidden = !film.spec;
      const prev = root.querySelector(".story-prev");
      const next = root.querySelector(".story-next");
      if (prev) prev.setAttribute("aria-label", "Previous film, before " + film.title);
      if (next) next.setAttribute("aria-label", "Next film, after " + film.title);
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
      const p = Math.min(1, elapsed() / CAP);
      paintBars(p);
      if (p >= 1) {
        go(1);
        return;
      }
      raf = requestAnimationFrame(tick);
    }
    function startClock() {
      stopClock();
      carried = 0;
      if (!allowed()) {
        paintBars(0);
        return;
      }
      stamp = performance.now();
      raf = requestAnimationFrame(tick);
    }
    function release(video) {
      if (!video.getAttribute("src")) return;
      video.pause();
      video.removeAttribute("src");
      video.dataset.cut = "";
      video.load();
    }
    function assign(video, i, mode) {
      const src = films[i].mobile;
      video.poster = films[i].still;
      if (video.dataset.cut === String(i) && video.getAttribute("src") === src) {
        video.preload = mode;
        return;
      }
      video.dataset.cut = String(i);
      video.preload = mode;
      video.src = src;
    }
    function primeNext() {
      const upcoming = (index + 1) % films.length;
      assign(back, upcoming, "metadata");
      [vidA, vidB].forEach(function (video) {
        if (video === front || video === back) return;
        release(video);
      });
    }
    function finishSwap(incoming, next) {
      front.classList.remove("is-show");
      front.pause();
      const old = front;
      front = incoming;
      back = old;
      index = next;
      fading = false;
      if (poster) poster.classList.add("is-gone");
      paintChrome();
      primeNext();
      startClock();
    }
    function go(dir) {
      if (fading) return;
      const next = (index + (dir === -1 ? -1 : 1) + films.length) % films.length;
      if (reduce || motionOff()) {
        index = next;
        if (poster) {
          poster.classList.remove("is-gone");
          poster.src = films[next].still;
        }
        paintChrome();
        paintBars(1);
        return;
      }
      fading = true;
      stopClock();
      assign(back, next, "auto");
      function begin() {
        back.removeEventListener("playing", begin);
        back.classList.add("is-show");
        window.setTimeout(function () { finishSwap(back, next); }, 640);
      }
      back.addEventListener("playing", begin);
      const attempt = back.play();
      if (attempt && attempt.catch) attempt.catch(function () { fading = false; startClock(); });
    }
    function pauseStory() {
      stopClock();
      front.pause();
      back.pause();
    }
    function resumeStory() {
      if (!allowed() || fading || reduce) return;
      if (front.getAttribute("src")) {
        const attempt = front.play();
        if (attempt && attempt.catch) attempt.catch(function () {});
      }
      stamp = performance.now();
      raf = requestAnimationFrame(tick);
    }
    storyPause = pauseStory;
    storyResume = resumeStory;

    paintChrome();
    paintBars(reduce ? 1 : 0);

    const heroSection = document.querySelector(".hero");
    if (heroSection && "IntersectionObserver" in window) {
      const watch = new IntersectionObserver(function (entries) {
        seen = entries.some(function (entry) { return entry.isIntersecting; });
        if (seen) resumeStory();
        else pauseStory();
      }, { threshold: 0.2 });
      watch.observe(heroSection);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") pauseStory();
      else resumeStory();
    });
    root.querySelector(".story-prev").addEventListener("click", function () {
      if (flicked) { flicked = false; return; }
      go(-1);
    });
    root.querySelector(".story-next").addEventListener("click", function () {
      if (flicked) { flicked = false; return; }
      go(1);
    });
    root.addEventListener("pointerdown", function (e) {
      if (e.button && e.button !== 0) return;
      if (e.target.closest("a, .motion-btn")) return;
      flick = { id: e.pointerId, x: e.clientX, y: e.clientY, axis: "" };
    });
    root.addEventListener("pointermove", function (e) {
      if (!flick || e.pointerId !== flick.id) return;
      const dx = e.clientX - flick.x;
      const dy = e.clientY - flick.y;
      if (!flick.axis) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        flick.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (flick.axis === "y") { flick = null; return; }
      }
      if (flick && flick.axis === "x") e.preventDefault();
    }, { passive: false });
    root.addEventListener("pointerup", function (e) {
      if (!flick || e.pointerId !== flick.id) return;
      const dx = e.clientX - flick.x;
      const axis = flick.axis;
      flick = null;
      if (axis === "x" && Math.abs(dx) > 42) {
        flicked = true;
        go(dx < 0 ? 1 : -1);
      }
    });
    root.addEventListener("pointercancel", function () { flick = null; });

    function onEnded(e) {
      if (e.target === front && !fading) go(1);
    }
    vidA.addEventListener("ended", onEnded);
    vidB.addEventListener("ended", onEnded);
    if (reduce) return;

    const start = function () {
      assign(front, 0, "auto");
      primeNext();
      function begin() {
        front.removeEventListener("playing", begin);
        front.classList.add("is-show");
        if (poster) poster.classList.add("is-gone");
        startClock();
      }
      front.addEventListener("playing", begin);
      const attempt = front.play();
      if (attempt && attempt.catch) attempt.catch(function () {});
    };
    if (window.requestIdleCallback) window.requestIdleCallback(start, { timeout: 1200 });
    else window.setTimeout(start, 1);

  }
  function bootHero() {
    if (!heroWide.matches) {
      bootStory();
      return;
    }
    const start = function () {
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          attachHero();
          armPoster(nextCard());
        });
      });
    };
    if (window.requestIdleCallback) window.requestIdleCallback(start, { timeout: 1200 });
    else window.setTimeout(start, 1);
  }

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
    syncHero();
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

  if (hero) {
    hero.muted = true;
    hero.addEventListener("playing", function () {
      if (motionOff()) {
        hero.pause();
        return;
      }
      const win = hero.closest(".hcard-win");
      if (win) win.classList.add("is-live");
    });
  }
  let swipeLock = false;
  $$(".hcard-deal").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      if (swipeLock) { swipeLock = false; e.preventDefault(); return; }
      deal(1);
    });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); deal(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); deal(-1); }
    });
  });
  const swipeRoot = document.querySelector(".hero") || deck;
  if (swipeRoot) {
    let gesture = null;
    swipeRoot.addEventListener("pointerdown", function (e) {
      if (!heroWide.matches) return;
      if (e.button && e.button !== 0) return;
      if (e.target.closest("a, button, input, textarea, summary")) return;
      gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, axis: "" };
    });
    swipeRoot.addEventListener("pointermove", function (e) {
      if (!gesture || e.pointerId !== gesture.id) return;
      const dx = e.clientX - gesture.x;
      const dy = e.clientY - gesture.y;
      if (!gesture.axis) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        gesture.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (gesture.axis === "y") { gesture = null; return; }
        if (swipeRoot.setPointerCapture) swipeRoot.setPointerCapture(e.pointerId);
      }
      if (gesture && gesture.axis === "x") e.preventDefault();
    }, { passive: false });
    function endSwipe(e) {
      if (!gesture || e.pointerId !== gesture.id) return;
      const dx = e.clientX - gesture.x;
      const axis = gesture.axis;
      gesture = null;
      if (axis === "x" && Math.abs(dx) > 36) {
        swipeLock = true;
        deal(dx < 0 ? 1 : -1);
      }
    }
    swipeRoot.addEventListener("pointerup", endSwipe);
    swipeRoot.addEventListener("pointercancel", function (e) {
      if (gesture && e.pointerId === gesture.id) gesture = null;
    });
  }
  const dealDots = $("#dealDots");
  if (dealDots) {
    dealDots.addEventListener("click", function (e) {
      const btn = e.target.closest("button");
      if (!btn || dealing) return;
      const target = Number(btn.getAttribute("data-i"));
      const current = Math.max(0, CUTS.indexOf((lead && lead.id) || ""));
      if (target === current || Number.isNaN(target)) return;
      const delta = (target - current + CUTS.length) % CUTS.length;
      deal(delta === CUTS.length - 1 ? -1 : 1);
    });
  }
  if (deck && hero) {
    deck.addEventListener("click", function (e) {
      const btn = e.target.closest(".sound-btn");
      if (!btn) return;
      e.stopPropagation();
      if (!lead || !lead.sound || motionOff()) return;
      soundOn = !soundOn;
      hero.muted = !soundOn;
      paintSound();
      if (soundOn) hero.play().catch(function () {});
    });
  }
  paintSound();
  paintDealButtons();

  const motionBtn = $("#motionToggle");
  function setMotion(off) {
    document.body.classList.toggle("motion-off", off);
    if (motionBtn) {
      motionBtn.setAttribute("aria-pressed", off ? "true" : "false");
      motionBtn.textContent = off ? "Play motion" : "Pause motion";
    }
    if (off) {
      soundOn = false;
      if (hero) hero.muted = true;
    }
    paintSound();
    $$("video").forEach(function (v) { if (off) v.pause(); });
    if (off) storyPause();
    else if (!heroWide.matches) storyResume();
    else {
      attachHero();
      syncReels();
    }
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
    heroSrc = "";
    if (motionOff()) {
      if (hero) {
        hero.removeAttribute("src");
        hero.load();
      }
      const shot = leadPoster();
      if (shot) shot.classList.remove("is-gone");
      return;
    }
    attachHero();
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
      ba.setAttribute("aria-valuetext", shown + " percent toward the film");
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

  $$(".more").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const card = btn.closest(".card");
      if (!card) return;
      const open = card.classList.toggle("is-more");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Show less" : "What's in it";
    });
  });
  const tierNav = $("#tierNav");
  const priceDeck = $("#deck");
  if (tierNav && priceDeck) {
    function tierButtons() { return $$("[data-tier]", tierNav); }
    function markTier(index) {
      tierButtons().forEach(function (btn, n) {
        btn.setAttribute("aria-selected", n === index ? "true" : "false");
      });
    }
    tierNav.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-tier]");
      if (!btn) return;
      const index = parseInt(btn.getAttribute("data-tier"), 10) || 0;
      const card = priceDeck.querySelectorAll(".card")[index];
      if (card && card.scrollIntoView) card.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
      markTier(index);
    });
    priceDeck.addEventListener("scroll", function () {
      const cards = priceDeck.querySelectorAll(".card");
      if (!cards.length) return;
      const left = priceDeck.getBoundingClientRect().left;
      let best = 0;
      let dist = Infinity;
      Array.prototype.forEach.call(cards, function (card, n) {
        const d = Math.abs(card.getBoundingClientRect().left - left);
        if (d < dist) { dist = d; best = n; }
      });
      markTier(best);
    }, { passive: true });
  }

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
      if (input.name === "company") return;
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
        if (ok) ok.textContent = "Hell yeah. We’ll email the 5-second shot to that address.";
      }).catch(function () {
        if (button) {
          button.disabled = false;
          const label = button.querySelector(".label");
          if (label) label.textContent = "Cut my test shot";
        }
        if (alert) alert.textContent = "Didn’t send. Email hello@hellyeah.studio and we’ll cut the shot anyway.";
      });
    });
  }
})();
