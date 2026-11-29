/* Reels viewer. Reads window.PORTFOLIO.reels (js/content.js). Plain JavaScript. */
(function () {
  "use strict";
  var data = window.PORTFOLIO || {};
  var items = ((data.reels || {}).items || []).filter(function (it) { return /^[\w./~-]+$/.test(it.src || ""); });
  var feed = document.getElementById("rv-feed");
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var muted = true;
  var current = -1;

  function el(tag, props, kids) {
    var n = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = String(v);
      else n.setAttribute(k, v === true ? "" : String(v));
    });
    (kids || []).forEach(function (c) { if (c) n.append(c); });
    return n;
  }

  /* Back: return to the page that opened the viewer, otherwise go to the site. */
  var back = document.getElementById("rv-back");
  function goBack(ev) {
    var sameSite = document.referrer && document.referrer.indexOf(location.origin) === 0;
    if (sameSite && history.length > 1) { ev.preventDefault(); history.back(); }
  }
  back.addEventListener("click", goBack);

  if (!items.length) {
    feed.append(el("p", { class: "rv-noscript", text: window.t("noReels") }));
    return;
  }

  var nodes = items.map(function (it, i) {
    var video = el("video", {
      class: "rv-video", loop: true, playsinline: true, muted: true, preload: "none",
      poster: it.poster || null, "data-src": it.src, width: 576, height: 1024,
      "aria-label": it.caption || window.t("reelOf", { n: i + 1, m: items.length }),
    });
    video.muted = true;
    video.setAttribute("webkit-playsinline", "");
    var bar = el("i");
    var tap = el("button", { class: "rv-tap", type: "button", "aria-label": window.t("playPause") });
    var sound = el("button", { class: "rv-sound", type: "button", "aria-pressed": "false", text: window.t("soundOff") });
    var item = el("section", { class: "rv-item", "data-i": i, "aria-label": window.t("reelOf", { n: i + 1, m: items.length }) }, [
      el("div", { class: "rv-frame" }, [
        video, tap, el("div", { class: "rv-shade" }), el("span", { class: "rv-paused", "aria-hidden": "true" }),
        el("div", { class: "rv-meta" }, [
          el("p", { class: "rv-count", text: String(i + 1).padStart(2, "0") + " / " + String(items.length).padStart(2, "0") }),
          it.caption ? el("p", { class: "rv-caption", text: it.caption }) : null,
        ]),
        sound,
        el("div", { class: "rv-progress", "aria-hidden": "true" }, [bar]),
      ]),
    ]);
    feed.append(item);
    video.addEventListener("timeupdate", function () {
      if (video.duration) bar.style.transform = "scaleX(" + (video.currentTime / video.duration).toFixed(4) + ")";
    });
    tap.addEventListener("click", function () {
      if (muted && !REDUCED && !video.paused) { setMuted(false); return; }
      if (video.paused) { play(i); } else { video.pause(); item.classList.add("is-paused"); }
    });
    sound.addEventListener("click", function (e) { e.stopPropagation(); setMuted(!muted); });
    return { item: item, video: video, sound: sound };
  });

  function attach(i) {
    var n = nodes[i];
    if (n && n.video.dataset.src) { n.video.src = n.video.dataset.src; n.video.preload = "auto"; delete n.video.dataset.src; }
  }
  function setMuted(m) {
    muted = m;
    nodes.forEach(function (n) {
      n.video.muted = m;
      n.sound.setAttribute("aria-pressed", String(!m));
      n.sound.textContent = m ? window.t("soundOff") : window.t("soundOn");
    });
    if (current > -1 && nodes[current].video.paused && !REDUCED) play(current);
  }
  function play(i) {
    var v = nodes[i].video;
    nodes[i].item.classList.remove("is-paused");
    var p = v.play();
    if (p && p.catch) p.catch(function () {
      if (!muted) { setMuted(true); }
      else { nodes[i].item.classList.add("is-paused"); }
    });
  }
  function activate(i) {
    if (i === current) return;
    current = i;
    nodes.forEach(function (n, k) {
      if (k !== i) { n.video.pause(); n.item.classList.remove("is-paused"); }
    });
    attach(i); attach(i + 1); /* only the current and the next one load */
    if (REDUCED) { nodes[i].video.controls = true; nodes[i].item.classList.add("is-paused"); }
    else { play(i); }
    var h = "#" + (i + 1);
    if (location.hash !== h) history.replaceState(null, "", h);
    if (prev) prev.disabled = i === 0;
    if (next) next.disabled = i === nodes.length - 1;
  }

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting && e.intersectionRatio >= 0.6) activate(Number(e.target.getAttribute("data-i")));
    });
  }, { root: feed, threshold: [0.6] });
  nodes.forEach(function (n) { io.observe(n.item); });

  function go(i) {
    i = Math.max(0, Math.min(nodes.length - 1, i));
    nodes[i].item.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
  }

  /* Desktop controls */
  var prev = el("button", { type: "button", "aria-label": window.t("prevReel"), text: "↑" });
  var next = el("button", { type: "button", "aria-label": window.t("nextReel"), text: "↓" });
  prev.addEventListener("click", function () { go(current - 1); });
  next.addEventListener("click", function () { go(current + 1); });
  document.body.append(el("div", { class: "rv-nav" }, [prev, next]));
  document.body.append(el("p", { class: "rv-keys", text: window.t("keys") }));
  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === "j") { e.preventDefault(); go(current + 1); }
    else if (e.key === "ArrowUp" || e.key === "PageUp" || e.key === "k") { e.preventDefault(); go(current - 1); }
    else if (e.key === "m" || e.key === "M") { setMuted(!muted); }
    else if (e.key === " " && document.activeElement === document.body) {
      e.preventDefault();
      var v = nodes[current].video;
      if (v.paused) play(current); else { v.pause(); nodes[current].item.classList.add("is-paused"); }
    } else if (e.key === "Escape") { goBack(e); if (!e.defaultPrevented) location.href = "index.html"; }
  });

  /* Pause when the tab is hidden; resume on return. */
  document.addEventListener("visibilitychange", function () {
    if (current < 0) return;
    var v = nodes[current].video;
    if (document.hidden) v.pause();
    else if (!REDUCED && !nodes[current].item.classList.contains("is-paused")) play(current);
  });

  /* Open at the reel in the hash (reels.html#3), without animating. */
  var start = parseInt((location.hash || "").slice(1), 10);
  var startIndex = start >= 1 && start <= nodes.length ? start - 1 : 0;
  attach(startIndex); attach(startIndex + 1);
  nodes[startIndex].item.scrollIntoView({ behavior: "auto", block: "start" });
  window.addEventListener("hashchange", function () {
    var n = parseInt(location.hash.slice(1), 10);
    if (n >= 1 && n <= nodes.length && n - 1 !== current) nodes[n - 1].item.scrollIntoView({ behavior: "auto", block: "start" });
  });
  if (startIndex === 0) { /* observer fires for index 0 on its own */ }
})();
