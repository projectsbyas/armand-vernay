/* Testimonials page. The page pins; scrolling swaps one quote for the next.
   Reads window.PORTFOLIO.testimonials (js/content.js). Plain JavaScript. */
(function () {
  "use strict";
  var data = window.PORTFOLIO || {};
  var t = data.testimonials || {};
  var items = t.items || [];
  var section = document.getElementById("quotes");
  var REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)");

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

  /* header */
  var nav = document.getElementById("nav");
  if (window.langToggle) nav.append(window.langToggle());
  window.navLinks(false).forEach(function (a) { nav.append(a); });

  /* quotes */
  section.style.setProperty("--n", items.length);
  var list = el("div", { class: "quote-list" });
  items.forEach(function (it, i) {
    list.append(el("figure", { class: "quote" + (i === 0 ? " is-active" : ""), "data-i": i }, [
      el("blockquote", {}, [el("p", { text: it.text })]),
      el("figcaption", { text: it.who }),
    ]));
  });
  var count = el("p", { class: "quote-count", "aria-hidden": "true", text: "01 / " + String(items.length).padStart(2, "0") });
  section.append(el("div", { class: "quotes-pin" }, [
    el("p", { class: "kicker", text: t.kicker }),
    el("h1", { id: "quotes-title", class: "visually-hidden", text: t.title }),
    list, count,
  ]));

  /* footer */
  var f = document.getElementById("footer");
  f.append(el("p", { text: "© " + new Date().getFullYear() + " " + ((data.hero || {}).firstName || "") + " " + ((data.hero || {}).lastName || "") }));
  f.append(el("a", { href: "index.html", text: window.t("backToSite") }));

  var quotes = Array.prototype.slice.call(list.children);
  if (!quotes.length) return;

  if (REDUCED.matches) {
    section.classList.add("is-static");
    quotes.forEach(function (q) { q.classList.add("is-active"); });
    count.hidden = true;
  } else {
    var active = 0, ticking = false;
    function update() {
      ticking = false;
      var r = section.getBoundingClientRect();
      var span = Math.max(section.offsetHeight - window.innerHeight, 1);
      var p = Math.min(1, Math.max(0, -r.top / span));
      var i = Math.min(quotes.length - 1, Math.floor(p * quotes.length));
      quotes.forEach(function (q, k) {
        q.classList.toggle("is-active", k === i);
        q.classList.toggle("is-past", k < i);
      });
      if (i !== active) { active = i; count.textContent = String(i + 1).padStart(2, "0") + " / " + String(quotes.length).padStart(2, "0"); }
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }
  if (window.restoreScroll) window.restoreScroll();
})();
