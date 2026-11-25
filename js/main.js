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
  const poster = $(".film-gate .poster");
  const gate = $("#heroGate");
  const peek = $("#heroPeek");
  const soundBtn = $("#heroSound");
  const gateNo = $("#gateNo");
  const gateTitle = $("#gateTitle");
  const gateSpec = $("#gateSpec");
  const nowTitle = $("#nowTitle");
  const heroWide = window.matchMedia("(min-width: 900px)");
  let ticking = false;
  let heroSrc = "";
  let heroToken = 0;
  let ambientStarted = false;
  let soundOn = false;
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
      thumb: el.getAttribute("data-thumb") || el.getAttribute("data-poster"),
      desktop: el.getAttribute("data-src-desktop"),
      mobile: el.getAttribute("data-src-mobile"),
      w: el.getAttribute("data-w") || "1080",
      h: el.getAttribute("data-h") || "1920",
      label: el.getAttribute("data-label") || "",
      peekLabel: el.getAttribute("data-peek-label") || ""
    };
  }

  let lead = readFilm(gate);
  let queued = readFilm(peek);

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
    if (!hero) return "";
    return heroWide.matches ? hero.getAttribute("data-src-desktop") : hero.getAttribute("data-src-mobile");
  }

  function paintSound() {
    if (!soundBtn) return;
    const on = soundOn && lead && lead.sound && !motionOff();
    soundBtn.hidden = !(lead && lead.sound && !motionOff());
    soundBtn.setAttribute("aria-pressed", on ? "true" : "false");
    soundBtn.setAttribute("aria-label", on ? "Mute Last Light" : "Turn Last Light sound on");
    const label = soundBtn.querySelector("span");
    if (label) label.textContent = on ? "Mute" : "Sound";
  }

  function paintPeek(film) {
    if (!peek || !film) return;
    const img = peek.querySelector("img");
    peek.querySelectorAll("source").forEach(function (source) { source.remove(); });
    if (img && film.thumb) {
      img.src = film.thumb;
      img.setAttribute("width", film.id === "one-scoop" ? "1080" : "420");
      img.setAttribute("height", film.id === "one-scoop" ? "1918" : "746");
    }
    const no = peek.querySelector(".peek-no");
    const title = peek.querySelector(".peek-title");
    const spec = peek.querySelector(".peek-spec");
    if (no) no.textContent = film.no;
    if (title) title.textContent = film.title;
    if (spec) spec.hidden = !film.spec;
    if (film.peekLabel) peek.setAttribute("aria-label", film.peekLabel);
  }

  function applyLead(film) {
    if (!film || !hero) return;
    lead = film;
    heroToken += 1;
    hero.pause();
    hero.muted = true;
    soundOn = false;
    if (poster) {
      poster.classList.remove("is-gone");
      if (film.poster && poster.getAttribute("src") !== film.poster) poster.src = film.poster;
      poster.setAttribute("width", film.w);
      poster.setAttribute("height", film.h);
    }
    hero.setAttribute("poster", film.posterJpg || film.poster || "");
    hero.setAttribute("width", film.w);
    hero.setAttribute("height", film.h);
    hero.setAttribute("data-src-desktop", film.desktop || "");
    hero.setAttribute("data-src-mobile", film.mobile || "");
    hero.setAttribute("aria-label", film.label);
    if (gateNo) gateNo.textContent = film.no;
    if (gateTitle) gateTitle.textContent = film.title;
    if (nowTitle && film.now) nowTitle.textContent = film.now;
    if (gateSpec) gateSpec.hidden = !film.spec;
    if (gate) gate.setAttribute("data-lead", film.id);
    paintSound();
    heroSrc = "";
    if (hero.getAttribute("src")) {
      hero.removeAttribute("src");
      hero.load();
    }
    if (motionOff()) return;
    attachHero();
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
    if (poster) poster.classList.remove("is-gone");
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

  function bootHero() {
    requestAnimationFrame(function () {
      requestAnimationFrame(attachHero);
    });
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
      const span = turn.offsetHeight - window.innerHeight;
      const p = span <= 0 ? 1 : Math.min(1, Math.max(0, -rect.top / span));
      turn.style.setProperty("--strike", String(Math.min(1, p / 0.42)));
      turn.style.setProperty("--yes", String(Math.min(1, Math.max(0, (p - 0.28) / 0.42))));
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
      if (poster) poster.classList.add("is-gone");
    });
  }
  if (poster) {
    poster.addEventListener("error", function () {
      if (!lead || !lead.posterJpg) return;
      if (poster.getAttribute("src") === lead.posterJpg) return;
      poster.src = lead.posterJpg;
    });
  }
  if (peek && lead && queued) {
    peek.addEventListener("click", function () {
      if (queued.id === "last-light") {
        const img = peek.querySelector("img");
        const shown = img && (img.currentSrc || img.src);
        if (shown) queued.thumb = shown;
      }
      const next = queued;
      const prev = lead;
      queued = prev;
      paintPeek(prev);
      applyLead(next);
    });
  }
  if (soundBtn && hero) {
    soundBtn.addEventListener("click", function () {
      if (!lead || !lead.sound || motionOff()) return;
      soundOn = !soundOn;
      hero.muted = !soundOn;
      paintSound();
      if (soundOn) hero.play().catch(function () {});
    });
  }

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
    if (!off) {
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
  if (document.readyState === "complete") bootHero();
  else window.addEventListener("load", bootHero, { once: true });
  heroWide.addEventListener("change", function () {
    heroSrc = "";
    if (motionOff()) {
      if (hero) {
        hero.removeAttribute("src");
        hero.load();
      }
      if (poster) poster.classList.remove("is-gone");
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
      if (item.open) {
        ans.style.height = ans.scrollHeight + "px";
        requestAnimationFrame(function () { ans.style.height = "0px"; });
        ans.addEventListener("transitionend", function done(ev) {
          if (ev.propertyName !== "height") return;
          item.open = false;
          ans.style.height = "";
          ans.removeEventListener("transitionend", done);
        });
      } else {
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
