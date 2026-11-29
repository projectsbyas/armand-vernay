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
    (data.nav || []).forEach(function (item) {
      if (/^#[\w-]+$/.test(item.href)) nav.append(el("a", { href: item.href, text: item.label }));
    });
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
    s.append(el("a", { class: "scroll-cue", href: "#voices", "aria-label": "Scroll" }, [el("span")]));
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
      el("span", { class: "sound-label", text: "Sound off" }),
    ]);
    var stage = el("div", { class: "reel-stage" }, [
      video,
      el("div", { class: "reel-bar" }, [el("span", { class: "reel-cap", text: r.caption || "" }), sound]),
    ]);
    var head = el("header", { class: "reel-head" }, [
      kicker(r.kicker), el("h2", { id: "reel-title", text: r.title || "Reel" }),
    ]);
    var copy = el("div", { class: "reel-copy" });
    (r.copy || []).forEach(function (p) { copy.append(el("p", { class: "reel-para", text: p })); });
    s.append(el("div", { class: "reel-sticky" }, [head, stage]), copy);
  }

  function renderWork() {
    var w = data.work || {};
    var s = document.getElementById("work");
    var list = el("ol", { class: "lots" });
    (w.items || []).forEach(function (it, i) {
      var meta = [it.year, it.network, it.role].filter(Boolean).join(" · ");
      var li = el("li", {
        class: "lot",
        "data-src": safe(it.src) || null,
        "data-poster": safe(it.poster) || null,
        "data-audio": safe(it.audio) || null,
        "data-title": it.title,
      }, [
        el("span", { class: "lot-no", text: String(i + 1).padStart(2, "0") }),
        el("div", { class: "lot-body" }, [
          el("h3", { class: "lot-title", text: it.title }),
          el("p", { class: "lot-meta", text: meta }),
          it.detail ? el("p", { class: "lot-detail", text: it.detail }) : null,
        ]),
      ]);
      /* Inline player, used on small screens (and for audio everywhere). */
      if (it.audio) {
        li.append(el("audio", { class: "lot-audio", controls: true, preload: "none", src: safe(it.audio), "aria-label": it.title + " (audio)" }));
      } else if (it.src) {
        li.append(el("video", {
          class: "lot-inline", controls: true, playsinline: true, preload: "none",
          poster: safe(it.poster) || null, "data-lazy": safe(it.src), width: 1280, height: 720,
          "aria-label": it.title,
        }));
      }
      list.append(li);
    });
    var preview = el("div", { class: "lot-preview", "aria-hidden": "true" }, [
      el("video", { class: "preview-video", muted: true, playsinline: true, loop: true, preload: "none", width: 1280, height: 720 }),
      el("div", { class: "preview-radio" }, [el("span", { text: "Radio" }), el("strong", { text: "RTL" })]),
      el("p", { class: "preview-cap" }),
    ]);
    s.append(
      el("header", { class: "section-head" }, [
        kicker(w.kicker),
        el("h2", { id: "work-title", text: w.title }),
        w.lede ? el("p", { class: "lede", text: w.lede }) : null,
      ]),
      el("div", { class: "work-grid" }, [list, el("div", { class: "preview-col" }, [preview])])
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
      stats.append(el("div", { class: "stat" }, [el("dt", { text: st.label }), dd]));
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
    ]));
  }

  function renderFooter() {
    var h = data.hero || {};
    var f = document.getElementById("footer");
    f.append(el("p", { text: "© " + new Date().getFullYear() + " " + h.firstName + " " + h.lastName }));
    if (h.legalName) f.append(el("p", { text: "Legal name " + h.legalName }));
    f.append(el("a", { href: "#top", text: "Top" }));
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
      label.textContent = video.muted ? "Sound off" : "Sound on";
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
      var p = clamp(-rect.top / (vh * 0.7), 0, 1);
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

  /* Languages: scroll through the section to move from one language to the next. */
  function setupVoices() {
    var section = document.getElementById("voices");
    var lines = section.querySelectorAll(".voice");
    var marks = section.querySelectorAll(".voices-index li");
    var n = lines.length;
    if (!n) return;
    var current = 0;
    function set(i) {
      if (i === current) return;
      lines[current].classList.remove("is-active"); marks[current].classList.remove("is-active");
      lines[i].classList.add("is-active"); marks[i].classList.add("is-active");
      current = i;
    }
    if (REDUCED.matches) { section.classList.add("is-static"); return; }
    var ticking = false;
    function update() {
      ticking = false;
      var r = section.getBoundingClientRect();
      var span = section.offsetHeight - window.innerHeight;
      var p = clamp(-r.top / Math.max(span, 1), 0, 0.9999);
      set(Math.floor(p * n));
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* On screen: the credit nearest the middle of the screen drives the sticky preview. */
  function setupWork() {
    var lots = Array.prototype.slice.call(document.querySelectorAll(".lot"));
    var preview = document.querySelector(".lot-preview");
    var pv = preview.querySelector(".preview-video");
    var cap = preview.querySelector(".preview-cap");
    pv.muted = true;
    var active = null;
    function show(lot) {
      if (lot === active) return;
      if (active) active.classList.remove("is-active");
      active = lot;
      lot.classList.add("is-active");
      cap.textContent = lot.getAttribute("data-title") || "";
      var src = lot.getAttribute("data-src");
      if (src) {
        preview.classList.remove("is-radio");
        pv.poster = lot.getAttribute("data-poster") || "";
        if (pv.getAttribute("src") !== src) { pv.setAttribute("src", src); pv.preload = "auto"; }
        if (!REDUCED.matches && WIDE.matches) pv.play().catch(function () {});
      } else {
        preview.classList.add("is-radio");
        pv.pause();
      }
    }
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting && WIDE.matches) show(e.target); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    lots.forEach(function (l) { io.observe(l); l.addEventListener("mouseenter", function () { if (WIDE.matches) show(l); }); });
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (!e.isIntersecting) pv.pause(); else if (active && active.getAttribute("data-src") && !REDUCED.matches) pv.play().catch(function () {}); });
    }).observe(preview);

    /* Inline players on small screens: attach the source only when near. */
    var lazy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var v = e.target;
        if (v.dataset.lazy) { v.src = v.dataset.lazy; v.preload = "metadata"; delete v.dataset.lazy; }
        lazy.unobserve(v);
      });
    }, { rootMargin: "300px 0px" });
    document.querySelectorAll(".lot-inline").forEach(function (v) { lazy.observe(v); });

    /* Only one sound source at a time. */
    document.addEventListener("play", function (ev) {
      var t = ev.target;
      if (!t || t.muted) return;
      document.querySelectorAll("video, audio").forEach(function (m) {
        if (m !== t && !m.paused && !m.muted) m.pause();
      });
    }, true);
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

  renderNav();
  renderHero();
  renderVoices();
  renderReel();
  renderWork();
  renderProfile();
  renderContact();
  renderFooter();
  setupReveal();
  setupHeader();
  setupVoices();
  setupReel();
  setupWork();
})();
