/* Picks the language (?lang=fr|en, then the saved choice, then English), merges the
   French text over the English content, and builds the EN / FR toggle. */
(function () {
  "use strict";
  var C = window.CONTENT;
  if (!C) return;

  function isObj(v) { return v && typeof v === "object" && !Array.isArray(v); }
  function merge(a, b) {
    if (b === undefined) return a;
    if (Array.isArray(b)) {
      if (b.every(function (x) { return x === null || typeof x !== "object"; })) return b;
      return b.map(function (bv, i) { return merge(a && a[i], bv); });
    }
    if (isObj(b)) {
      var out = {};
      if (isObj(a)) Object.keys(a).forEach(function (k) { out[k] = a[k]; });
      Object.keys(b).forEach(function (k) { out[k] = merge(a && a[k], b[k]); });
      return out;
    }
    return b;
  }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  var q = new URLSearchParams(location.search).get("lang");
  var saved = store("av-lang");
  var lang = q === "fr" || q === "en" ? q : saved === "fr" || saved === "en" ? saved : "en";
  if (q === "fr" || q === "en") store("av-lang", lang);

  var data = lang === "fr" ? merge(C.en, C.fr) : C.en;
  window.LANG = lang;
  window.PORTFOLIO = data;
  window.UI = data.ui || {};
  window.t = function (key, vars) {
    var s = window.UI[key] != null ? String(window.UI[key]) : key;
    Object.keys(vars || {}).forEach(function (k) { s = s.replace("{" + k + "}", vars[k]); });
    return s;
  };

  document.documentElement.lang = lang;
  var page = (document.body && document.body.getAttribute("data-page")) || "home";
  var m = data.meta || {};
  var title = page === "reels" ? m.reelsTitle : page === "testimonials" ? m.testimonialsTitle : m.title;
  var desc = page === "reels" ? m.reelsDescription : page === "testimonials" ? m.testimonialsDescription : m.description;
  if (title) document.title = title;
  var d = document.querySelector('meta[name="description"]');
  if (d && desc) d.setAttribute("content", desc);
  document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]').forEach(function (n) { if (title) n.setAttribute("content", title); });
  document.querySelectorAll('meta[property="og:description"], meta[name="twitter:description"]').forEach(function (n) { if (desc) n.setAttribute("content", desc); });
  var ld = document.getElementById("structured-data");
  if (ld) {
    try { var j = JSON.parse(ld.textContent); j.description = desc; j.jobTitle = lang === "fr" ? "Comédien" : "Actor"; ld.textContent = JSON.stringify(j); } catch (e) {}
  }
  var skip = document.querySelector(".skip-link");
  if (skip && window.UI.skip) skip.textContent = window.UI.skip;

  /* Toggle: the active language is emphasised. Switching reloads, keeping the scroll position. */
  window.langToggle = function () {
    function btn(code) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "lang-btn"; b.textContent = code.toUpperCase();
      b.setAttribute("lang", code); b.setAttribute("aria-pressed", String(code === lang));
      if (code === lang) b.setAttribute("aria-current", "true");
      b.addEventListener("click", function () {
        if (code === lang) return;
        store("av-lang", code);
        try { sessionStorage.setItem("av-scroll", String(Math.round(window.scrollY))); } catch (e) {}
        var u = new URL(location.href);
        if (u.searchParams.has("lang")) { u.searchParams.delete("lang"); location.replace(u.toString()); }
        else location.reload();
      });
      return b;
    }
    var wrap = document.createElement("div");
    wrap.className = "lang"; wrap.setAttribute("role", "group"); wrap.setAttribute("aria-label", window.UI.langLabel || "Language");
    var sep = document.createElement("span"); sep.setAttribute("aria-hidden", "true"); sep.textContent = "/";
    wrap.append(btn("en"), sep, btn("fr"));
    return wrap;
  };
  /* Header links in order: EN / FR, Testimonials, Contact. "#" links go to the landing page
     when we are on another page. `cls` styles each link on the dark viewer bar. */
  window.navLinks = function (onHome) {
    return (data.nav || []).map(function (item) {
      var href = String(item.href || "");
      if (!/^(#[\w-]+|[\w-]+\.html(#[\w-]+)?)$/.test(href)) return null;
      if (href.charAt(0) === "#" && !onHome) href = "index.html" + href;
      var a = document.createElement("a");
      a.href = href; a.textContent = item.label;
      if (location.pathname.split("/").pop() === href) a.setAttribute("aria-current", "page");
      return a;
    }).filter(Boolean);
  };
  window.restoreScroll = function () {
    var y = null;
    try { y = sessionStorage.getItem("av-scroll"); sessionStorage.removeItem("av-scroll"); } catch (e) {}
    if (y != null) { y = Number(y); requestAnimationFrame(function () { window.scrollTo(0, y); }); }
  };
})();
