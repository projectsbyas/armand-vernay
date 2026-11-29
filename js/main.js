/* Renders the page from window.PORTFOLIO (js/content.js) and runs the
   scroll effects. Plain JavaScript, no dependencies. */
(function () {
  "use strict";

  var data = window.PORTFOLIO;
  if (!data) return;

  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)");
  var WIDE = window.matchMedia("(min-width: 960px)");

  /* ---------- helpers ---------- */
  function el(tag, props, kids) {
    var n = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = String(v);
      else n.setAttribute(k, v === true ? "" : String(v));
    });
    (kids || []).forEach(function (c) { if (c) n.append(c); });
    return n;
  }
  function safe(src) {
    return typeof src === "string" && /^[\w./~-]+$/.test(src) ? src : "";
  }
  function picture(p, sizes, eager) {
    if (!p || !safe(p.img)) return null;
    var widths = p.widths || [];
    var set = function (ext) {
      return widths.map(function (w) { return p.img + "-" + w + "." + ext + " " + w + "w"; }).join(", ");
    };
    var largest = widths[widths.length - 1];
    var ratio = p.ratio || [4, 5];
    return el("picture", {}, [
      el("source", { type: "image/webp", srcset: set("webp"), sizes: sizes }),
      el("img", {
        src: p.img + "-" + largest + ".jpg",
        srcset: set("jpg"),
        sizes: sizes,
        alt: p.alt || "",
        width: largest,
        height: Math.round(largest * ratio[1] / ratio[0]),
        loading: eager ? "eager" : "lazy",
        fetchpriority: eager ? "high" : null,
        decoding: "async",
      }),
    ]);
  }
  function pron(value) {
    var f = document.createDocumentFragment();
    String(value || "").split(/(\s+|-)/).forEach(function (part) {
      if (/^[A-Z]{2,}$/.test(part)) f.append(el("b", { text: part }));
      else f.append(document.createTextNode(part));
    });
    return f;
  }
  function kicker(text) { return el("p", { class: "kicker", text: text }); }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }

  /* ---------- render ---------- */
  function renderNav() {
    var nav = document.getElementById("nav");
    if (window.langToggle) nav.append(window.langToggle());
    window.navLinks(true).forEach(function (a) { nav.append(a); });
  }

  function renderHero() {
    var h = data.hero || {};
    var s = document.getElementById("top");
    var copy = el("div", { class: "hero-copy reveal" }, [
      kicker(h.eyebrow),
      el("h1", { id: "hero-title", class: "hero-name", translate: "no" }, [
        el("span", { text: h.firstName }),
        el("span", { class: "it", text: h.lastName }),
      ]),
      el("p", { class: "pron", translate: "no" }, [pron(h.pronunciation)]),
      h.line ? el("p", { class: "hero-line", text: h.line }) : null,
    ]);
    var fig = el("figure", { class: "hero-portrait" }, [
      picture(h.portrait, "(min-width: 960px) 44vw, 100vw", true),
    ]);
    s.append(el("div", { class: "hero-grid" }, [copy, fig]));
    s.append(el("a", { class: "scroll-cue", href: "#voices", "aria-label": window.t("scroll") }, [el("span")]));
  }

  function renderVoices() {
    var v = data.voices || {};
    var items = v.items || [];
    var s = document.getElementById("voices");
    s.style.setProperty("--count", items.length);
    var stage = el("div", { class: "voices-stage" });
    var lines = el("div", { class: "voices-lines" });
    var index = el("ol", { class: "voices-index" });
    items.forEach(function (it, i) {
      lines.append(el("p", {
        class: "voice" + (i === 0 ? " is-active" : ""),
        lang: it.lang, dir: it.dir || "ltr", text: it.text,
      }));
      index.append(el("li", { class: i === 0 ? "is-active" : "" }, [
        el("span", { class: "voice-name", lang: it.lang, text: it.name }),
        el("span", { class: "voice-level", text: it.level }),
      ]));
    });
    stage.append(kicker(v.kicker), lines, index);
    s.append(el("div", { class: "voices-sticky" }, [stage]));
  }

  function renderReel() {
    var r = data.reel || {};
    var s = document.getElementById("reel");
    var video = el("video", {
      class: "reel-video",
      src: safe(r.src),
      poster: safe(r.poster) || null,
      muted: true, playsinline: true, loop: true,
      preload: "metadata",
      "aria-label": r.caption || "Reel",
      width: 1280, height: 720,
    });
    video.muted = true;
    var sound = el("button", { class: "sound", type: "button", "aria-pressed": "false" }, [
      el("span", { class: "sound-label", text: window.t("soundOff") }),
    ]);
    var stage = el("div", { class: "reel-stage" }, [
      video,
      el("div", { class: "reel-bar" }, [el("span", { class: "reel-cap", text: r.caption || "" }), sound]),
    ]);
    var head = el("header", { class: "reel-head" }, (r.kicker ? [kicker(r.kicker)] : []).concat([
      el("h2", { id: "reel-title", text: r.title || "Reel" }),
    ]));
    var copy = el("div", { class: "reel-copy" });
    (r.copy || []).forEach(function (p) { copy.append(el("p", { class: "reel-para", text: p })); });
    s.append(el("div", { class: "reel-sticky" }, [head, stage]), copy);
  }

  function renderWork() {
    var w = data.work || {};
    var items = w.items || [];
    var s = document.getElementById("work");
    s.style.setProperty("--n", items.length);
    var track = el("ol", { class: "reel-track" });
    items.forEach(function (it, i) {
      var meta = [it.year, it.network, it.role].filter(Boolean).join(" · ");
      var media;
      if (it.audio) {
        media = el("div", { class: "card-media card-radio" }, [
          el("span", { text: window.t("radio") }),
          el("strong", { text: it.network || window.t("radio") }),
          el("audio", { controls: true, preload: "none", src: safe(it.audio), "aria-label": it.title + " (" + window.t("audio") + ")" }),
        ]);
      } else {
        media = el("div", { class: "card-media" }, [
          el("video", {
            class: "card-video", muted: true, playsinline: true, loop: true, preload: "none",
            poster: safe(it.poster) || null, "data-src": safe(it.src), width: 1280, height: 720,
            "aria-label": it.title,
          }),
          el("button", { class: "card-sound", type: "button", "aria-pressed": "false", "aria-label": window.t("soundFor") + it.title, text: window.t("soundOff") }),
        ]);
      }
      track.append(el("li", { class: "card" }, [
        media,
        el("div", { class: "card-cap" }, [
          el("span", { class: "card-no", text: String(i + 1).padStart(2, "0") }),
          el("h3", { class: "card-title", text: it.title }),
          el("p", { class: "card-meta", text: meta }),
          it.detail ? el("p", { class: "card-detail", text: it.detail }) : null,
        ]),
      ]));
    });
    s.append(el("div", { class: "work-pin" }, [
      el("header", { class: "work-head" }, [
        kicker(w.kicker),
        el("h2", { id: "work-title", text: w.title }),
        w.lede ? el("p", { class: "lede", text: w.lede }) : null,
      ]),
      el("div", { class: "work-stage" }, [track]),
    ]));
  }

  /* Arts & culture: film/exhibition appearances. Same card pattern as Television & radio, but unpinned. */
  function renderArts() {
    var a = data.arts || {};
    var items = a.items || [];
    var s = document.getElementById("arts");
    if (!s || !items.length) { if (s) s.hidden = true; return; }
    var list = el("ol", { class: "arts-list" });
    items.forEach(function (it, i) {
      var meta = [it.year, it.network, it.role].filter(Boolean).join(" · ");
      list.append(el("li", { class: "card" }, [
        el("div", { class: "card-media" }, [
          el("video", {
            class: "card-video", muted: true, playsinline: true, loop: true, preload: "none",
            poster: safe(it.poster) || null, "data-src": safe(it.src), width: 960, height: 540,
            "aria-label": it.title,
          }),
          el("button", { class: "card-sound", type: "button", "aria-pressed": "false", "aria-label": window.t("soundFor") + it.title, text: window.t("soundOff") }),
        ]),
        el("div", { class: "card-cap" }, [
          el("span", { class: "card-no", text: String(i + 1).padStart(2, "0") }),
          el("h3", { class: "card-title", text: it.title }),
          el("p", { class: "card-meta", text: meta }),
          it.detail ? el("p", { class: "card-detail", text: it.detail }) : null,
        ]),
      ]));
    });
    s.append(
      el("header", { class: "section-head" }, [
        kicker(a.kicker),
        el("h2", { id: "arts-title", text: a.title }),
        a.lede ? el("p", { class: "lede", text: a.lede }) : null,
      ]),
      list
    );
  }

  function renderReels() {
    var r = data.reels || {};
    var items = r.items || [];
    var s = document.getElementById("reels");
    if (!s || !items.length) { if (s) s.hidden = true; return; }
    var list = el("ol", { class: "reels-row" });
    items.forEach(function (it, i) {
      var label = (it.caption ? it.caption + ". " : "") + window.t("openReel") + " " + (i + 1);
      list.append(el("li", {}, [
        el("a", { class: "reel-card", href: "reels.html#" + (i + 1), "aria-label": label }, [
          el("span", { class: "reel-thumb" }, [
            el("img", { src: safe(it.poster), alt: "", width: 576, height: 1024, loading: "lazy", decoding: "async" }),
            el("span", { class: "reel-play", "aria-hidden": "true" }),
          ]),
          el("span", { class: "reel-label" }, [
            el("span", { class: "reel-no", text: String(i + 1).padStart(2, "0") }),
            it.caption ? el("span", { class: "reel-text", text: it.caption }) : null,
          ]),
        ]),
      ]));
    });
    s.append(
      el("header", { class: "section-head" }, [
        kicker(r.kicker),
        el("h2", { id: "reels-title", text: r.title }),
        r.lede ? el("p", { class: "lede", text: r.lede }) : null,
      ]),
      list,
      el("a", { class: "reels-open", href: "reels.html#1", text: window.t("openReels") })
    );
  }

  function renderProfile() {
    var p = data.profile || {};
    var s = document.getElementById("profile");
    var stats = el("dl", { class: "stats" });
    (p.stats || []).forEach(function (st) {
      if (!st.value) return;
      var dd = el("dd", {}, [document.createTextNode(st.value)]);
      if (st.metric) dd.append(el("span", { class: "metric", text: st.metric }));
      stats.append(el("div", { class: "stat" + (st.value.length > 18 ? " long" : "") }, [el("dt", { text: st.label }), dd]));
    });
    var lists = el("div", { class: "lists" });
    (p.lists || []).forEach(function (l) {
      var dl = el("dl", { class: "list" });
      l.rows.forEach(function (r) {
        dl.append(el("div", {}, [el("dt", { text: r[0] }), el("dd", { text: r[1] })]));
      });
      lists.append(el("div", { class: "list-block reveal" }, [el("h3", { text: l.title }), dl]));
    });
    s.append(el("div", { class: "profile-grid" }, [
      el("figure", { class: "profile-photo reveal" }, [picture(p.photo, "(min-width: 960px) 36vw, 100vw")]),
      el("div", { class: "profile-copy" }, [
        el("header", { class: "section-head reveal" }, [kicker(p.kicker), el("h2", { id: "profile-title", text: p.title })]),
        el("div", { class: "reveal" }, [stats]),
        lists,
      ]),
    ]));
  }

  function renderContact() {
    var c = data.contact || {};
    var s = document.getElementById("contact");
    var email = String(c.email || "").trim();
    var href = "mailto:" + email + (c.subject ? "?subject=" + encodeURIComponent(c.subject) : "");
    s.append(el("div", { class: "contact-inner reveal" }, [
      kicker(c.kicker),
      el("h2", { id: "contact-title", class: "visually-hidden", text: c.title }),
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? el("a", { class: "contact-email", href: href, text: email }) : null,
      c.agency ? el("p", { class: "contact-agency", text: c.agency }) : null,
      c.note ? el("p", { class: "fine", text: c.note }) : null,
      c.notice ? el("p", { class: "notice", text: c.notice }) : null,
    ]));
  }

  function renderFooter() {
    var h = data.hero || {};
    var f = document.getElementById("footer");
    f.append(el("p", { text: "© " + new Date().getFullYear() + " " + h.firstName + " " + h.lastName }));
    if (h.legalName) f.append(el("p", { text: window.t("legalName") + " " + h.legalName }));
    f.append(el("a", { href: "#top", text: window.t("top") }));
  }

  /* ---------- behaviour ---------- */
  function setupReveal() {
    var nodes = document.querySelectorAll(".reveal");
    if (REDUCED.matches || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* Reel: autoplay muted while in view, pause when out; dock to the side on wide screens. */
  function setupReel() {
    var section = document.getElementById("reel");
    var video = section.querySelector(".reel-video");
    var stage = section.querySelector(".reel-stage");
    var btn = section.querySelector(".sound");
    var label = btn.querySelector(".sound-label");
    var userPaused = false;

    btn.addEventListener("click", function () {
      video.muted = !video.muted;
      btn.setAttribute("aria-pressed", String(!video.muted));
      label.textContent = video.muted ? window.t("soundOff") : window.t("soundOn");
      if (!video.muted && video.paused) { userPaused = false; video.play().catch(function () {}); }
    });
    video.addEventListener("click", function () {
      if (video.paused) { userPaused = false; video.play().catch(function () {}); }
      else { userPaused = true; video.pause(); }
    });

    if (REDUCED.matches) {
      video.setAttribute("controls", "");
    } else if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting && e.intersectionRatio >= 0.35) {
            if (!userPaused) video.play().catch(function () {});
          } else if (!video.paused) {
            video.pause();
          }
        });
      }, { threshold: [0, 0.35, 0.6] }).observe(stage);
    }

    var ticking = false;
    function dock() {
      ticking = false;
      if (REDUCED.matches || !WIDE.matches) {
        section.style.removeProperty("--p");
        stage.style.transform = "";
        stage.style.width = "";
        return;
      }
      var rect = section.getBoundingClientRect();
      var vh = window.innerHeight;
      var p = clamp(-rect.top / (vh * 0.55), 0, 1);
      var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; /* ease in-out */
      section.style.setProperty("--p", e.toFixed(4));
      /* Stage starts centred and wide, ends at 44% of the width against the right edge.
         Width (not scale) changes so the caption and sound button stay legible. */
      var vw = document.documentElement.clientWidth;
      var full = Math.min(vw * 0.78, 1180, (vh - 220) * 16 / 9);
      var target = vw * 0.44;
      var w = full + (target - full) * e;
      var startLeft = (vw - full) / 2;
      var endLeft = vw - target - vw * 0.05;
      var left = startLeft + (endLeft - startLeft) * e;
      stage.style.width = w.toFixed(1) + "px";
      stage.style.transform = "translate3d(" + (left - (vw - w) / 2).toFixed(1) + "px,0,0)";
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(dock); } }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    dock();
  }

  /* Languages: cycle on a timer, crossfading, no scrolling needed. */
  function setupVoices() {
    var section = document.getElementById("voices");
    var lines = section.querySelectorAll(".voice");
    var marks = section.querySelectorAll(".voices-index li");
    var n = lines.length;
    if (!n) return;
    if (REDUCED.matches) { section.classList.add("is-static"); return; }
    var current = 0, timer = null;
    function set(i) {
      lines[current].classList.remove("is-active"); marks[current].classList.remove("is-active");
      current = i;
      lines[i].classList.add("is-active"); marks[i].classList.add("is-active");
    }
    function start() { if (!timer) timer = setInterval(function () { set((current + 1) % n); }, 2400); }
    function stop() { clearInterval(timer); timer = null; }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) start(); else stop(); });
      }).observe(section);
    } else { start(); }
  }

  /* Television & radio: the section pins; the cards travel upward through it as you scroll. */
  function setupWork() {
    var section = document.getElementById("work");
    var stage = section.querySelector(".work-stage");
    var track = section.querySelector(".reel-track");
    var cards = Array.prototype.slice.call(track.children);
    var videos = cards.map(function (c) { return c.querySelector(".card-video"); });
    var n = cards.length;
    if (!n) return;

    function attach(v) {
      if (v && v.dataset.src) { v.src = v.dataset.src; v.preload = "metadata"; delete v.dataset.src; }
    }
    cards.forEach(function (card, i) {
      var v = videos[i];
      if (v) v.muted = true;
      var btn = card.querySelector(".card-sound");
      if (btn && v) btn.addEventListener("click", function () {
        v.muted = !v.muted;
        btn.setAttribute("aria-pressed", String(!v.muted));
        btn.textContent = v.muted ? window.t("soundOff") : window.t("soundOn");
        if (!v.muted) { attach(v); v.play().catch(function () {}); }
      });
    });
    /* One sound source at a time. */
    document.addEventListener("play", function (ev) {
      var t = ev.target;
      if (!t || t.muted) return;
      document.querySelectorAll("video, audio").forEach(function (m) {
        if (m !== t && !m.paused && !m.muted) m.pause();
      });
    }, true);

    var pinned = !REDUCED.matches;
    if (!pinned) {
      section.classList.add("is-static");
      cards.forEach(function (_, i) { var v = videos[i]; if (v) { v.setAttribute("controls", ""); attach(v); } });
      return;
    }

    var active = -1, ticking = false;
    function setActive(i) {
      if (i === active) return;
      active = i;
      cards.forEach(function (c, k) {
        c.classList.toggle("is-active", k === i);
        var v = videos[k];
        if (!v) return;
        if (Math.abs(k - i) <= 1) attach(v);
        if (k === i) v.play().catch(function () {}); else if (!v.paused) v.pause();
      });
    }
    function update() {
      ticking = false;
      var r = section.getBoundingClientRect();
      var vh = window.innerHeight;
      var span = section.offsetHeight - vh;
      var p = clamp(-r.top / Math.max(span, 1), 0, 1);
      var sh = stage.clientHeight;
      var first = cards[0], last = cards[n - 1];
      var c0 = first.offsetTop + first.offsetHeight / 2;
      var c1 = last.offsetTop + last.offsetHeight / 2;
      /* The last card comes to rest low in the stage (not the middle), so the pin
         releases with no empty half-screen beneath it. */
      var endC = sh - 28 - last.offsetHeight / 2;
      endC = Math.max(endC, sh / 2);
      var y0 = sh / 2 - c0, y1 = endC - c1;
      var y = y0 + p * (y1 - y0);
      track.style.transform = "translate3d(0," + y.toFixed(1) + "px,0)";
      /* Nearest card to the middle is the active one (only while the section is on screen). */
      if (r.bottom > 0 && r.top < vh) {
        var best = 0, bd = Infinity, mid = sh / 2 - y;
        cards.forEach(function (c, k) {
          var d = Math.abs(c.offsetTop + c.offsetHeight / 2 - mid);
          if (d < bd) { bd = d; best = k; }
        });
        setActive(best);
      } else if (active !== -1) {
        videos.forEach(function (v) { if (v && !v.paused) v.pause(); });
        active = -1;
        cards.forEach(function (c) { c.classList.remove("is-active"); });
      }
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
    update();
  }

  /* Arts & culture: play muted while in view, pause when out; one sound source at a time. */
  function setupArts() {
    var section = document.getElementById("arts");
    if (!section || section.hidden) return;
    var cards = Array.prototype.slice.call(section.querySelectorAll(".card"));
    function attach(v) {
      if (v && v.dataset.src) { v.src = v.dataset.src; v.preload = "metadata"; delete v.dataset.src; }
    }
    cards.forEach(function (card) {
      var v = card.querySelector(".card-video");
      var btn = card.querySelector(".card-sound");
      if (!v) return;
      v.muted = true;
      if (btn) btn.addEventListener("click", function () {
        v.muted = !v.muted;
        btn.setAttribute("aria-pressed", String(!v.muted));
        btn.textContent = v.muted ? window.t("soundOff") : window.t("soundOn");
        if (!v.muted) { attach(v); v.play().catch(function () {}); }
      });
      if (REDUCED.matches || !("IntersectionObserver" in window)) {
        v.setAttribute("controls", ""); attach(v);
        if (btn) btn.hidden = true;
        return;
      }
      new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) { attach(v); v.play().catch(function () {}); }
          else if (!v.paused) v.pause();
        });
      }, { threshold: 0.4 }).observe(card);
    });
  }

  function setupHeader() {
    var header = document.querySelector(".site-header");
    var on = false;
    function f() {
      var y = window.scrollY > 40;
      if (y !== on) { on = y; header.classList.toggle("is-scrolled", y); }
    }
    window.addEventListener("scroll", f, { passive: true });
    f();
  }

  document.getElementById("voices").setAttribute("aria-label", (data.voices || {}).kicker || "");
  renderNav();
  renderHero();
  renderVoices();
  renderReel();
  renderWork();
  renderReels();
  renderArts();
  renderProfile();
  renderContact();
  renderFooter();
  setupReveal();
  setupHeader();
  setupVoices();
  setupReel();
  setupWork();
  setupArts();
  if (window.restoreScroll) window.restoreScroll();
})();
