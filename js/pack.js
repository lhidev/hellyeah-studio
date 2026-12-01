/* PACK_REV rip-foil silver edge
   Hell Yeah foil pack.
   Rip the wrapper (drag the strip, tap, or keyboard), then pull
   Heck Yeah, then Hell Yeah. Skip, reduced motion, and a finished
   pack land on the static two-up. Session key: hy-pack.
   Art files: media/pack/{pack,back,holo,can}.{avif,webp} */
(function () {
  "use strict";

  var KEY = "hy-pack";
  var section = document.getElementById("cards");
  if (!section) return;

  var visual = document.getElementById("packVisual");
  var stack = document.getElementById("stack");
  var deck = document.getElementById("deck");
  var tearEl = document.getElementById("tear");
  var ripBtn = document.getElementById("packRip");
  var pullBtn = document.getElementById("pullNext");
  var skip = document.getElementById("packSkip");
  var soundBtn = document.getElementById("packSound");
  var rerip = document.getElementById("rerip");
  var statusEl = document.getElementById("packStatus");
  var plain = document.getElementById("packPlain");
  var call = document.getElementById("holoCall");
  var cards = Array.prototype.slice.call(section.querySelectorAll(".card"));
  var reduce = document.documentElement.classList.contains("reduce");
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var tear = section.classList.contains("is-open") ? 1 : 0;
  var opened = section.classList.contains("is-open");
  var dealt = false;
  var dealToken = 0;
  var openToken = 0;
  var facesReady = preloadOfferArt();
  function preloadOfferArt() {
    var imgs = [].slice.call(section.querySelectorAll(".card img"));
    return Promise.all(imgs.map(function (img) {
      img.loading = "eager";
      if (typeof img.decode === "function") return img.decode().catch(function () {});
      if (img.complete) return Promise.resolve();
      return new Promise(function (resolve) {
        img.addEventListener("load", resolve, { once: true });
        img.addEventListener("error", resolve, { once: true });
      });
    }));
  }
  var pulled = deck ? deck.querySelectorAll(".card").length : 0;
  var busy = false;
  var wired = false;
  var drag = null;
  var animToken = 0;
  var timers = [];
  var soundOn = false;
  var ac = null;
  var master = null;
  var noiseBuf = null;
  var lastNoise = 0;

  try { soundOn = sessionStorage.getItem("hy-pack-sound") === "1"; } catch (e) {}

  function later(fn, ms) {
    var id = window.setTimeout(fn, ms);
    timers.push(id);
    return id;
  }
  function clearTimers() {
    timers.splice(0).forEach(function (id) { window.clearTimeout(id); });
    animToken += 1;
    busy = false;
  }
  function save(value) {
    try { sessionStorage.setItem(KEY, value); } catch (e) {}
  }
  function status(text) {
    if (statusEl) statusEl.textContent = text;
  }
  function faceOf(card) {
    return card.querySelector(".face");
  }
  function applyPrices() {
    var data = window.HY_PRICES;
    if (!data) return;
    Object.keys(data).forEach(function (key) {
      var offer = data[key];
      if (!offer || !offer.display) return;
      var card = section.querySelector('.card[data-offer="' + key + '"]');
      if (card) {
        var price = card.querySelector("[data-price]");
        var cadence = card.querySelector("[data-cadence]");
        var label = card.querySelector(".label");
        var btn = card.querySelector("[data-buy]");
        if (price) price.textContent = offer.display;
        var full = card.querySelector("[data-full]");
        if (full && offer.fullDisplay) full.textContent = offer.fullDisplay;
        if (cadence) cadence.textContent = offer.cadence;
        if (label) label.textContent = offer.cta;
        if (btn) btn.setAttribute("data-buy", offer.buy);
        var monthly = card.querySelector("[data-monthly]");
        if (monthly && offer.monthlyDisplay) monthly.textContent = offer.monthlyDisplay;
      }
      var line = section.querySelector('[data-plain="' + key + '"]');
      if (line) {
        var pp = line.querySelector("[data-price]");
        var pc = line.querySelector("[data-cadence]");
        if (pp) pp.textContent = offer.display;
        if (pc) pc.textContent = offer.cadence;
        var monthlyLine = line.querySelector("[data-monthly]");
        if (monthlyLine && offer.monthlyDisplay) monthlyLine.textContent = offer.monthlyDisplay;
      }
    });
    if (data.offerEndsDisplay) {
      section.querySelectorAll("[data-offer-ends]").forEach(function (el) {
        el.textContent = data.offerEndsDisplay;
      });
    }
  }
  function hideOffers() {
    cards.forEach(function (card) {
      var face = faceOf(card);
      if (card.classList.contains("is-out")) {
        card.removeAttribute("aria-hidden");
        if (face) face.inert = false;
        return;
      }
      card.setAttribute("aria-hidden", "true");
      if (face) face.inert = true;
    });
    if (plain) plain.hidden = false;
  }
  function showOffers() {
    cards.forEach(function (card) {
      card.removeAttribute("aria-hidden");
      var face = faceOf(card);
      if (face) face.inert = false;
    });
    if (plain) plain.hidden = true;
  }
  function paintSound() {
    if (!soundBtn) return;
    soundBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
    soundBtn.textContent = soundOn ? "Sound on" : "Sound off";
  }
  function ensureAudio() {
    if (!soundOn) return null;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!ac) {
      try {
        ac = new Ctx();
        master = ac.createGain();
        master.gain.value = 0.85;
        master.connect(ac.destination);
        var n = ac.sampleRate;
        noiseBuf = ac.createBuffer(1, n, ac.sampleRate);
        var channel = noiseBuf.getChannelData(0);
        for (var i = 0; i < n; i++) channel[i] = Math.random() * 2 - 1;
      } catch (err) {
        ac = null;
      }
    }
    if (ac && ac.state === "suspended") ac.resume();
    return ac;
  }
  function tone(freq, dur, type, gain) {
    var ctx = ensureAudio();
    if (!ctx || !master) return;
    var osc = ctx.createOscillator();
    var amp = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.value = freq;
    amp.gain.setValueAtTime(gain || 0.06, ctx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(amp);
    amp.connect(master);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  }
  function noise(dur, freq, q, gain) {
    var ctx = ensureAudio();
    if (!ctx || !noiseBuf || !master) return;
    var src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    src.loop = true;
    var filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = freq;
    filter.Q.value = q || 0.7;
    var amp = ctx.createGain();
    amp.gain.setValueAtTime(gain || 0.08, ctx.currentTime);
    amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    src.connect(filter);
    filter.connect(amp);
    amp.connect(master);
    src.start();
    src.stop(ctx.currentTime + dur + 0.02);
  }
  function crinkle(speed) {
    if (!soundOn || speed < 1.4) return;
    var now = performance.now();
    if (now - lastNoise < 50) return;
    lastNoise = now;
    noise(0.06, 1400 + Math.min(1600, speed * 60), 0.5, Math.min(0.14, speed / 90));
  }

  function setTear(value) {
    tear = Math.max(0, Math.min(1, value));
    if (visual) {
      visual.style.setProperty("--tear", tear.toFixed(4));
      visual.classList.toggle("is-torn", tear > 0.015);
    }
    if (tearEl) {
      var pct = Math.round(tear * 100);
      tearEl.setAttribute("aria-valuenow", String(pct));
      tearEl.setAttribute("aria-valuetext", pct >= 100 ? "Open" : "Torn " + pct + " percent");
    }
    if (tear >= 0.995 && !opened) openPack();
  }
  function animateTear(to, ms) {
    var token = ++animToken;
    var from = tear;
    var start = performance.now();
    function frame(now) {
      if (token !== animToken) return;
      var t = Math.min(1, (now - start) / ms);
      var eased = 1 - Math.pow(1 - t, 3);
      var jog = Math.sin(t * Math.PI * 5) * 1.4;
      if (visual) visual.style.setProperty("--jog", jog.toFixed(2) + "%");
      setTear(from + (to - from) * eased);
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function flyHalf(el, x, y, rot) {
    if (!el || !el.animate) return;
    var from = getComputedStyle(el).transform;
    if (!from || from === "none") from = "translate(0, 0)";
    var pose = "translate(" + x + ", " + y + ") rotate(" + rot + "deg)";
    el.animate([
      { transform: from, opacity: 1 },
      { transform: pose, opacity: 1, offset: 0.62 },
      { transform: pose, opacity: 0 }
    ], { duration: 880, easing: "cubic-bezier(.16,1,.3,1)", fill: "forwards" });
  }
  function restoreFoil() {
    if (!visual) return;
    var nodes = [visual].concat([].slice.call(visual.querySelectorAll("*")));
    nodes.forEach(function (el) {
      if (!el.getAnimations) return;
      el.getAnimations().forEach(function (anim) { anim.cancel(); });
    });
    [".foil-body", ".foil-left", ".foil-right"].forEach(function (sel) {
      var el = visual.querySelector(sel);
      if (!el) return;
      el.style.transform = "";
      el.style.opacity = "";
    });
    visual.style.opacity = "";
    visual.style.transform = "";
    visual.style.maxHeight = "";
    visual.style.removeProperty("--tear");
    visual.style.removeProperty("--jog");
    visual.style.removeProperty("--tilt-x");
    visual.style.removeProperty("--tilt-y");
    visual.classList.remove("is-torn", "is-split", "is-dragging", "is-hot");
  }
  function openPack() {
    if (opened) return;
    opened = true;
    var token = ++openToken;
    facesReady.then(function () {
      if (token !== openToken || !opened) return;
      revealPack();
    });
  }
  function revealPack() {
    tear = 1;
    if (visual) visual.style.setProperty("--tear", "1");
    flyHalf(visual && visual.querySelector(".foil-left"), "-72%", "4%", -18);
    flyHalf(visual && visual.querySelector(".foil-right"), "72%", "6%", 16);
    flyHalf(visual && visual.querySelector(".foil-body"), "0%", "62%", 7);
    section.classList.add("is-open");
    later(function () {
      if (!opened) return;
      if (visual) visual.classList.add("is-split");
    }, 920);
    if (tearEl) tearEl.tabIndex = -1;
    dealBoth(true);
    updatePullLabel();
    noise(0.16, 880, 0.45, 0.16);
    tone(78, 0.22, "sine", 0.1);
    var active = document.activeElement;
    if (pullBtn && (active === tearEl || active === ripBtn)) pullBtn.focus();
  }
  function dealBoth(animate) {
    if (dealt) return;
    dealt = true;
    var token = ++dealToken;
    var origin = visual ? visual.getBoundingClientRect() : { left: 0, top: 0, width: 0, height: 0 };
    var ox = origin.left + origin.width / 2;
    var oy = origin.top + origin.height * 0.42;
    section.classList.add("is-dealing");
    cards.forEach(function (card) {
      if (deck) deck.appendChild(card);
      card.classList.remove("is-down", "is-turning", "is-showpiece");
      card.classList.add("is-out");
      card.style.transform = "";
    });
    showOffers();
    if (pullBtn) pullBtn.hidden = true;
    save("static");
    status("Both plans. Heck Yeah and Hell Yeah.");
    function finish() {
      if (token !== dealToken) return;
      section.classList.remove("is-dealing", "is-open");
      document.documentElement.classList.remove("pack-live");
      document.documentElement.classList.add("pack-static");
      if (rerip && !reduce) rerip.hidden = false;
    }
    if (!animate || reduce) {
      finish();
      return;
    }
    cards.forEach(function (card, i) {
      var to = card.getBoundingClientRect();
      var dx = ox - (to.left + to.width / 2);
      var dy = oy - (to.top + to.height / 2);
      var rot = i === 0 ? -8 : 8;
      if (!card.animate) return;
      card.animate([
        { transform: "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px) rotate(" + rot + "deg) scale(0.55)", opacity: 0 },
        { transform: "none", opacity: 1 }
      ], { duration: 500, delay: i * 80, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" });
    });
    later(finish, 700);
  }
  function updatePullLabel() {
    if (!pullBtn) return;
    var card = stack && stack.querySelector(".card.is-down");
    var label = pullBtn.querySelector(".label");
    if (!opened || !card) {
      pullBtn.hidden = true;
      return;
    }
    pullBtn.hidden = false;
    var text = "Pull the next card";
    var offer = card.getAttribute("data-offer");
    if (offer === "heck") text = "Pull Heck Yeah";
    else if (offer === "hell") text = "Pull Hell Yeah";
    else text = "Pull the next card";
    if (label) label.textContent = text;
  }
  function topCard() {
    return stack ? stack.querySelector(".card.is-down") : null;
  }
  function land(card, refocus) {
    if (!deck) return;
    var from = card.getBoundingClientRect();
    card.classList.remove("is-turning", "is-showpiece");
    section.classList.remove("is-reveal");
    if (call) call.hidden = true;
    deck.appendChild(card);
    card.classList.add("is-out");
    card.classList.remove("is-down");
    card.style.transform = "";
    card.removeAttribute("aria-hidden");
    var face = faceOf(card);
    if (face) face.inert = false;
    var to = card.getBoundingClientRect();
    var dx = (from.left + from.width / 2) - (to.left + to.width / 2);
    var dy = (from.top + from.height / 2) - (to.top + to.height / 2);
    var scale = to.width ? from.width / to.width : 1;
    var settled = false;
    function done() {
      if (settled) return;
      settled = true;
      pulled = deck.querySelectorAll(".card").length;
      busy = false;
      if (pulled >= cards.length) {
        save("static");
        status("Both plans. Heck Yeah and Hell Yeah.");
        section.classList.add("is-clear");
        if (pullBtn) pullBtn.hidden = true;
        later(function () {
          goStatic(false);
          if (refocus) {
            var heading = card.querySelector("h3");
            if (heading) heading.focus();
          }
        }, 620);
        return;
      }
      save("pull:" + pulled);
      updatePullLabel();
      if (card.getAttribute("data-offer") === "heck") status("Heck Yeah is out. Hell Yeah is next.");
      else status("Hell Yeah is out.");
      if (refocus && pullBtn && !pullBtn.hidden) pullBtn.focus();
    }
    if (card.animate && !reduce) {
      var motion = card.animate([
        { transform: "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px) scale(" + scale.toFixed(3) + ")" },
        { transform: "translate(0,0) scale(1)" }
      ], { duration: 520, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" });
      motion.onfinish = function () { motion.cancel(); done(); };
      later(done, 560);
    } else {
      done();
    }
  }
  function pullCard(refocus) {
    if (busy || !opened) return;
    var card = topCard();
    if (!card) return;
    busy = true;
    card.style.transform = "";
    card.classList.remove("is-down");
    card.classList.add("is-turning");
    noise(0.05, 2500, 1.1, 0.1);
    var holo = card.classList.contains("c-holo");
    var wait = 420;
    if (holo) {
      section.classList.add("is-reveal");
      card.classList.add("is-showpiece");
      if (call) call.hidden = false;
      tone(523, 0.42, "sine", 0.05);
      tone(784, 0.5, "sine", 0.045);
      tone(1046, 0.36, "triangle", 0.03);
      noise(0.28, 6200, 0.35, 0.04);
      wait = 1680;
    }
    later(function () { land(card, refocus); }, wait);
  }
  function goStatic(moveFocus) {
    clearTimers();
    drag = null;
    dealBoth(false);
    if (call) call.hidden = true;
    if (moveFocus && cards[0]) {
      var heading = cards[0].querySelector(".offer-name");
      if (heading) heading.focus();
    }
  }
  function resetPlay() {
    clearTimers();
    openToken += 1;
    opened = false;
    dealt = false;
    dealToken += 1;
    cards.forEach(function (card) {
      if (card.getAnimations) card.getAnimations().forEach(function (anim) { anim.cancel(); });
    });
    section.classList.remove("is-dealing");
    pulled = 0;
    tear = 0;
    cards.forEach(function (card, index) {
      card.classList.remove("is-out", "is-turning", "is-showpiece");
      card.classList.add("is-down");
      card.style.transform = "";
      card.style.setProperty("--stack", String(index));
      card.style.setProperty("--z", String(cards.length - index));
      if (stack) stack.appendChild(card);
    });
    hideOffers();
    section.classList.remove("is-open", "is-reveal", "is-flicking", "is-clear");
    document.documentElement.classList.remove("pack-static");
    document.documentElement.classList.add("pack-live");
    restoreFoil();
    setTear(0);
    if (tearEl) tearEl.tabIndex = 0;
    if (pullBtn) pullBtn.hidden = true;
    if (rerip) rerip.hidden = true;
    if (call) call.hidden = true;
    try { sessionStorage.removeItem(KEY); } catch (e) {}
    status("Sealed foil. Two cards inside.");
    updatePullLabel();
    boot();
    if (tearEl) tearEl.focus();
  }

  function onPointerDown(event) {
    if (event.button != null && event.button !== 0) return;
    if (event.target.closest("button, a")) return;
    if (opened || dealt) return;
    if (event.pointerType === "touch") event.preventDefault();
    arm();
    if (soundOn) ensureAudio();
    drag = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      lastY: event.clientY,
      tear: tear,
      pull: false,
      card: opened ? topCard() : null,
      lift: 0
    };
    if (visual) {
      visual.classList.add("is-dragging");
      try { visual.setPointerCapture(event.pointerId); } catch (err) {}
    }
    animToken += 1;
  }
  function onPointerMove(event) {
    if (fine && visual) {
      var box = visual.getBoundingClientRect();
      if (box.width && box.height) {
        visual.style.setProperty("--mx", (((event.clientX - box.left) / box.width) * 100).toFixed(1) + "%");
        visual.style.setProperty("--my", (((event.clientY - box.top) / box.height) * 100).toFixed(1) + "%");
        visual.classList.add("is-hot");
        var tx = ((event.clientX - box.left) / box.width - 0.5) * -7;
        var ty = ((event.clientY - box.top) / box.height - 0.5) * 5;
        if (!drag) {
          visual.style.setProperty("--tilt-y", tx.toFixed(2) + "deg");
          visual.style.setProperty("--tilt-x", ty.toFixed(2) + "deg");
        }
      }
    }
    if (!drag || event.pointerId !== drag.id) return;
    var dy = event.clientY - drag.y;
    var speed = Math.abs(event.clientY - drag.lastY);
    drag.lastY = event.clientY;
    if (!drag.pull) {
      var rect = visual ? visual.getBoundingClientRect() : { top: 0, left: 0, width: 1, height: 1 };
      var y = rect.height ? (event.clientY - rect.top) / rect.height : 0;
      var x = rect.width ? (event.clientX - rect.left) / rect.width : 0.5;
      drag.depth = y;
      setTear((y - 0.04) / 0.68);
      if (visual) {
        var jog = Math.max(-2.2, Math.min(2.2, (x - 0.5) * 6));
        visual.style.setProperty("--jog", jog.toFixed(2) + "%");
      }
      crinkle(speed);
    } else if (drag.card) {
      var lift = Math.max(-240, Math.min(28, dy));
      drag.lift = lift;
      drag.card.style.transform = "translateY(" + lift.toFixed(1) + "px) rotate(" + (lift / 30).toFixed(2) + "deg)";
    }
  }
  function onPointerUp(event) {
    if (visual) visual.classList.remove("is-dragging");
    if (!drag || (event && event.pointerId !== drag.id)) return;
    var info = drag;
    drag = null;
    var moved = Math.hypot(event.clientX - info.x, event.clientY - info.y);
    if (!info.pull) {
      if (moved < 12) animateTear(1, 780);
      else if ((info.depth || 0) >= 0.62 || tear >= 0.85) animateTear(1, 420);
      else {
        if (visual) visual.style.setProperty("--jog", "0%");
        animateTear(0, 260);
      }
    } else if (info.card) {
      info.card.style.transform = "";
      if (moved < 12 || info.lift < -68) pullCard(false);
    }
  }
  function onTearKey(event) {
    var step = event.shiftKey ? 0.18 : 0.08;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      setTear(tear + step);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      setTear(tear - step);
    } else if (event.key === "Home") {
      event.preventDefault();
      animateTear(0, 200);
    } else if (event.key === "End" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      animateTear(1, 680);
    }
  }
  function bindTilt() {
    if (!fine || reduce) return;
    cards.forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        var live = document.documentElement.classList.contains("pack-live");
        var faceUp = card.classList.contains("is-out") || card.classList.contains("is-showpiece") || !live;
        if (!faceUp) return;
        var rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var px = (event.clientX - rect.left) / rect.width;
        var py = (event.clientY - rect.top) / rect.height;
        var inner = card.querySelector(".inner");
        if (inner && card.classList.contains("is-out") || (inner && !live)) {
          inner.style.setProperty("--ry", ((px - 0.5) * 12).toFixed(2) + "deg");
          inner.style.setProperty("--rx", ((0.5 - py) * 9).toFixed(2) + "deg");
        }
        if (card.classList.contains("c-holo")) {
          card.style.setProperty("--hx", (px * 100).toFixed(1));
          card.style.setProperty("--hy", (py * 100).toFixed(1));
          card.style.setProperty("--spin", (px * 70 + 16).toFixed(1) + "deg");
          card.style.setProperty("--gx", ((1 - px) * 100).toFixed(1) + "%");
        }
      });
      card.addEventListener("pointerleave", function () {
        var inner = card.querySelector(".inner");
        if (!inner) return;
        inner.style.setProperty("--ry", "0deg");
        inner.style.setProperty("--rx", "0deg");
      });
    });
  }
  function watchHolo() {
    var holo = section.querySelector(".c-holo");
    if (!holo) return;
    if (!("IntersectionObserver" in window)) {
      holo.classList.add("is-lit");
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        holo.classList.toggle("is-lit", entry.isIntersecting);
      });
    }, { rootMargin: "120px" });
    io.observe(holo);
  }
  function arm() {
    section.classList.add("is-armed");
  }

  function boot() {
    if (wired || !visual) return;
    wired = true;
    hideOffers();
    if (opened) {
      if (pullBtn && pulled < cards.length) pullBtn.hidden = false;
      if (tearEl) tearEl.tabIndex = -1;
      updatePullLabel();
    }
    visual.addEventListener("pointerdown", onPointerDown);
    visual.addEventListener("pointermove", onPointerMove);
    visual.addEventListener("pointerup", onPointerUp);
    visual.addEventListener("pointercancel", onPointerUp);
    visual.addEventListener("pointerleave", function () {
      visual.classList.remove("is-hot");
      visual.style.setProperty("--tilt-x", "0deg");
      visual.style.setProperty("--tilt-y", "0deg");
    });
    if (tearEl) tearEl.addEventListener("keydown", onTearKey);
    if (ripBtn) ripBtn.addEventListener("click", function () { if (!opened) animateTear(1, 720); });
    if (pullBtn) {
      pullBtn.addEventListener("click", function () { pullCard(true); });
    }
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (entry) { return entry.isIntersecting; })) {
          io.disconnect();
          arm();
        }
      }, { rootMargin: "240px 0px" });
      io.observe(section);
    } else {
      arm();
    }
  }

  applyPrices();
  paintSound();
  watchHolo();
  bindTilt();

  if (soundBtn) {
    soundBtn.addEventListener("click", function () {
      soundOn = !soundOn;
      try { sessionStorage.setItem("hy-pack-sound", soundOn ? "1" : "0"); } catch (e) {}
      paintSound();
      if (soundOn) {
        ensureAudio();
        if (master) master.gain.value = 0.85;
        tone(660, 0.08, "sine", 0.05);
      } else if (master) {
        master.gain.value = 0;
      }
    });
  }
  var sheet = document.getElementById("offerSheet");
  if (sheet) {
    section.addEventListener("click", function (event) {
      var opener = event.target.closest("[data-sheet]");
      if (!opener || !section.contains(opener)) return;
      var id = opener.getAttribute("data-sheet");
      sheet.querySelectorAll("[data-panel]").forEach(function (panel) {
        var on = panel.getAttribute("data-panel") === id;
        panel.hidden = !on;
        var title = panel.querySelector("h3");
        if (on && title) title.id = "sheetTitle";
        else if (title && title.id === "sheetTitle") title.removeAttribute("id");
      });
      if (sheet.showModal) sheet.showModal();
    });
    sheet.addEventListener("click", function (event) {
      if (event.target.closest("[data-close]") || event.target === sheet) sheet.close();
    });
  }

  if (skip) {
    skip.addEventListener("click", function (event) {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
      event.preventDefault();
      goStatic(true);
    });
  }
  if (rerip) {
    rerip.addEventListener("click", resetPlay);
  }

  if (!reduce && deck) {
    deck.addEventListener("pointermove", function (event) {
      if (event.pointerType === "touch") return;
      var card = event.target.closest(".card");
      if (!card || !deck.contains(card)) return;
      var box = card.getBoundingClientRect();
      if (!box.width || !box.height) return;
      var px = (event.clientX - box.left) / box.width - 0.5;
      var py = (event.clientY - box.top) / box.height - 0.5;
      card.classList.add("is-tilting");
      card.style.setProperty("--ry", (Math.max(-5, Math.min(5, px * 10))).toFixed(2) + "deg");
      card.style.setProperty("--rx", (Math.max(-5, Math.min(5, -py * 8))).toFixed(2) + "deg");
    });
    function restTilt() {
      cards.forEach(function (card) {
        card.classList.remove("is-tilting");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    }
    deck.addEventListener("pointerleave", restTilt);
  }

  if (reduce) {
    document.documentElement.classList.add("pack-static");
    document.documentElement.classList.remove("pack-live");
    if (deck && stack) {
      cards.forEach(function (card) { deck.appendChild(card); });
    }
    showOffers();
    if (rerip) rerip.hidden = true;
    return;
  }

  if (document.documentElement.classList.contains("pack-static")) {
    showOffers();
    if (rerip) rerip.hidden = false;
    return;
  }

  boot();
})();
