/* Renders the page from window.PORTFOLIO in js/content.js.
   Change copy in that file. This one only builds the layout. */
(function () {
  "use strict";

  var DESKTOP = window.matchMedia("(min-width: 960px)");
  var closeNav = function () {};

  function el(tag, props) {
    var node = document.createElement(tag);
    if (!props) return node;
    if (props.className) node.className = props.className;
    if (props.text != null) node.textContent = String(props.text);
    if (props.attrs) {
      Object.keys(props.attrs).forEach(function (key) {
        var value = props.attrs[key];
        if (value == null || value === false) return;
        node.setAttribute(key, value === true ? "" : String(value));
      });
    }
    (props.children || []).forEach(function (child) {
      if (child) node.append(child);
    });
    return node;
  }

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function safeHash(href) {
    return typeof href === "string" && /^#[A-Za-z0-9-]+$/.test(href) ? href : "#top";
  }

  function safeId(id) {
    return typeof id === "string" && /^[a-z0-9-]+$/i.test(id) ? id : "";
  }

  function safeSrc(src) {
    if (typeof src !== "string") return "";
    var value = src.trim();
    if (!value || value.indexOf("//") === 0 || /^\s*javascript:/i.test(value) || value.indexOf("data:") === 0) {
      return "";
    }
    if (/^https:\/\//i.test(value) || /^[\w./~-]+$/.test(value)) return value;
    return "";
  }

  function fileName(src) {
    var parts = String(src || "").split("/");
    return parts[parts.length - 1] || src;
  }

  function sectionHead(index, title, lede, titleId) {
    var header = el("header", { className: "section-head" });
    header.append(el("p", { className: "section-kicker", text: pad(index) }));
    header.append(el("h2", { text: title, attrs: { id: titleId } }));
    if (lede) header.append(el("p", { className: "lede", text: lede }));
    return header;
  }

  function markImage(img, frame) {
    img.addEventListener("error", function () {
      frame.classList.add("is-broken");
    });
  }

  function pronunciationNodes(value) {
    var frag = document.createDocumentFragment();
    String(value || "").split(/(\s+|-|·)/).forEach(function (part) {
      if (/^[A-Z]{2,}$/.test(part)) frag.append(el("strong", { text: part }));
      else frag.append(document.createTextNode(part));
    });
    return frag;
  }

  function reelEmbed(reel) {
    var provider = String((reel && reel.provider) || "").trim().toLowerCase();
    var id = String((reel && reel.id) || "").trim();
    if (provider === "youtube" && /^[A-Za-z0-9_-]{6,32}$/.test(id)) {
      return {
        src: "https://www.youtube-nocookie.com/embed/" + id,
        watch: "https://www.youtube.com/watch?v=" + id,
        label: "Watch on YouTube",
      };
    }
    if (provider === "vimeo" && /^[0-9]{6,12}$/.test(id)) {
      return {
        src: "https://player.vimeo.com/video/" + id,
        watch: "https://vimeo.com/" + id,
        label: "Watch on Vimeo",
      };
    }
    return null;
  }

  function playIcon() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 64 64");
    svg.setAttribute("class", "play-icon");
    svg.setAttribute("aria-hidden", "true");
    var circle = document.createElementNS(ns, "circle");
    circle.setAttribute("cx", "32");
    circle.setAttribute("cy", "32");
    circle.setAttribute("r", "30");
    circle.setAttribute("fill", "none");
    circle.setAttribute("stroke", "currentColor");
    circle.setAttribute("stroke-width", "1.25");
    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", "M27 20.5v23l18-11.5z");
    path.setAttribute("fill", "currentColor");
    svg.append(circle, path);
    return svg;
  }

  function applyMeta(data) {
    var meta = data.meta || {};
    var hero = data.hero || {};
    if (meta.title) document.title = meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc && meta.description) desc.setAttribute("content", meta.description);
    var logo = document.getElementById("logo-word");
    var name = ((hero.firstName || "") + " " + (hero.lastName || "")).trim();
    if (logo && name) logo.textContent = name;
    var ld = document.getElementById("structured-data");
    if (!ld) return;
    var person = {
      "@context": "https://schema.org",
      "@type": "Person",
      name: name,
      alternateName: hero.legalName || undefined,
      jobTitle: "Actor",
      url: meta.siteUrl || undefined,
      email: data.contact && data.contact.email ? data.contact.email : undefined,
      description: meta.description || undefined,
    };
    ld.textContent = JSON.stringify(person);
  }

  function renderNav(items) {
    var nav = document.getElementById("nav-links");
    var list = el("ul");
    (items || []).forEach(function (item) {
      var link = el("a", { text: item.label, attrs: { href: safeHash(item.href) } });
      link.addEventListener("click", function () {
        closeNav();
      });
      list.append(el("li", { children: [link] }));
    });
    nav.replaceChildren(list);
  }

  function renderHero(data) {
    var hero = data.hero || {};
    var section = document.getElementById("hero");
    var grid = el("div", { className: "hero-grid wrap" });
    var copy = el("div", { className: "hero-copy" });

    copy.append(el("p", { className: "eyebrow", text: hero.eyebrow || "Actor" }));

    var fullName = ((hero.firstName || "") + " " + (hero.lastName || "")).trim();
    var title = el("h1", {
      className: "hero-title",
      attrs: { id: "hero-title", translate: "no", "aria-label": fullName },
    });
    title.append(el("span", { className: "hero-first", text: hero.firstName || "" }));
    title.append(el("span", { className: "hero-last", text: hero.lastName || "" }));
    copy.append(title);

    var pronounced = el("p", { className: "pronunciation" });
    pronounced.append(el("span", { className: "pronunciation-label", text: "Pronounced" }));
    var phonetic = el("span", { className: "pronunciation-value", attrs: { translate: "no" } });
    phonetic.append(pronunciationNodes(hero.pronunciation || ""));
    pronounced.append(phonetic);
    copy.append(pronounced);

    if (hero.tagline) copy.append(el("p", { className: "tagline", text: hero.tagline }));

    var actions = el("div", { className: "hero-actions" });
    if (hero.primaryCta) {
      actions.append(el("a", {
        className: "btn btn-primary",
        text: hero.primaryCta.label,
        attrs: { href: safeHash(hero.primaryCta.href) },
      }));
    }
    if (hero.secondaryCta) {
      actions.append(el("a", {
        className: "btn btn-ghost",
        text: hero.secondaryCta.label,
        attrs: { href: safeHash(hero.secondaryCta.href) },
      }));
    }
    copy.append(actions);
    copy.append(el("a", { className: "scroll-hint", text: "Stills", attrs: { href: "#headshots" } }));

    var src = safeSrc(hero.portrait);
    var portrait = el("figure", { className: "hero-portrait" });
    if (src) {
      var frame = el("div", { className: "frame" });
      var placeholder = !!hero.portraitPlaceholder;
      var alt = hero.portraitAlt || (placeholder ? "Placeholder portrait. Replace " + src + "." : "");
      var img = el("img", {
        attrs: {
          src: src,
          alt: alt,
          width: "800",
          height: "1000",
          decoding: "async",
          fetchpriority: "high",
        },
      });
      markImage(img, frame);
      frame.append(img);
      if (placeholder) {
        frame.append(el("span", { className: "replace-badge", attrs: { "aria-hidden": "true" }, text: "Replace" }));
      }
      portrait.append(frame);
    }
    grid.append(copy, portrait);
    section.append(grid);
  }

  function renderHeadshots(block) {
    var section = document.getElementById("headshots");
    var wrap = el("div", { className: "wrap" });
    wrap.append(sectionHead(1, (block && block.title) || "Headshots", block && block.lede, "headshots-title"));
    var gallery = el("div", { className: "gallery" });
    var items = (block && block.items) || [];
    items.forEach(function (item, index) {
      var src = safeSrc(item.src);
      var figure = el("figure", { className: "shot" });
      var button = el("button", {
        attrs: {
          type: "button",
          "data-lightbox": "true",
          "data-src": src,
          "data-alt": item.alt || item.caption || "Headshot",
          "data-caption": item.caption || "Headshot",
          "aria-label": "Enlarge " + (item.caption || "headshot " + (index + 1)),
        },
      });
      var img = el("img", {
        attrs: {
          src: src,
          alt: item.alt || "",
          width: "800",
          height: "1000",
          loading: "lazy",
          decoding: "async",
        },
      });
      markImage(img, button);
      button.append(img);
      if (item.placeholder) {
        button.append(el("span", { className: "replace-badge", attrs: { "aria-hidden": "true" }, text: "Replace" }));
      }
      var caption = el("figcaption");
      caption.append(el("span", { text: item.caption || "" }));
      if (item.placeholder) {
        caption.append(el("span", { className: "shot-note", text: fileName(src) }));
      }
      figure.append(button, caption);
      gallery.append(figure);
    });
    if (!items.length) {
      wrap.append(el("p", { className: "lede", text: "Add headshots in js/content.js." }));
    }
    wrap.append(gallery);
    section.append(wrap);
  }

  function renderReel(reel) {
    var section = document.getElementById("reel");
    var wrap = el("div", { className: "wrap" });
    wrap.append(sectionHead(2, (reel && reel.title) || "Demo reel", reel && reel.lede, "reel-title"));
    var frame = el("div", { className: "reel-frame" });
    var embed = reelEmbed(reel || {});
    var videoSrc = safeSrc(reel && reel.src);
    if (videoSrc) {
      frame.classList.add("has-video");
      frame.append(videoNode(videoSrc, safeSrc(reel.poster), (reel && reel.caption) || "Demo reel", true));
      wrap.append(frame);
      if (reel.caption) wrap.append(el("p", { className: "reel-caption", text: reel.caption }));
    } else if (embed) {
      frame.append(el("iframe", {
        attrs: {
          src: embed.src,
          title: (reel && reel.caption) || "Demo reel",
          loading: "lazy",
          allowfullscreen: true,
          allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
          referrerpolicy: "strict-origin-when-cross-origin",
        },
      }));
      wrap.append(frame);
      wrap.append(el("p", {
        className: "reel-external",
        children: [el("a", {
          text: embed.label,
          attrs: { href: embed.watch, target: "_blank", rel: "noopener noreferrer" },
        })],
      }));
    } else {
      var placeholder = el("div", { className: "reel-placeholder" });
      placeholder.append(playIcon());
      placeholder.append(el("p", { className: "reel-kicker", text: (reel && reel.caption) || "Demo reel" }));
      placeholder.append(el("p", {
        className: "reel-note",
        text: "Add a YouTube or Vimeo id in js/content.js to embed the reel here.",
      }));
      frame.append(placeholder);
      wrap.append(frame);
    }
    section.append(wrap);
  }

  function videoNode(src, poster, label, eager) {
    var video = el("video", {
      attrs: {
        controls: true,
        playsinline: true,
        preload: eager ? "metadata" : "none",
        poster: poster || null,
        "aria-label": label,
        width: "1280",
        height: "720",
      },
    });
    if (eager) {
      video.src = src;
    } else {
      video.dataset.src = src;
    }
    video.addEventListener("play", function () {
      document.querySelectorAll("video").forEach(function (other) {
        if (other !== video && !other.paused && !other.muted) other.pause();
      });
    });
    return video;
  }

  function lazyVideos() {
    var pending = Array.prototype.slice.call(document.querySelectorAll("video[data-src]"));
    if (!pending.length) return;
    function load(video) {
      if (!video.dataset.src) return;
      video.src = video.dataset.src;
      video.preload = "metadata";
      video.removeAttribute("data-src");
    }
    if (!("IntersectionObserver" in window)) {
      pending.forEach(load);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        load(entry.target);
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "300px 0px" });
    pending.forEach(function (video) {
      observer.observe(video);
      video.addEventListener("play", function () { load(video); }, { once: true });
    });
  }

  function renderClips(block) {
    var section = document.getElementById("clips");
    if (!section) return;
    var items = (block && block.items) || [];
    if (!items.length) {
      section.hidden = true;
      return;
    }
    var wrap = el("div", { className: "wrap" });
    wrap.append(sectionHead(3, block.title || "On screen", block.lede, "clips-title"));
    var grid = el("div", { className: "clips-grid" });
    items.forEach(function (item) {
      var src = safeSrc(item.src);
      if (!src) return;
      var card = el("article", { className: "clip-card" });
      var frame = el("div", { className: "clip-frame" });
      if (item.audio) {
        frame.classList.add("is-audio");
        var inner = el("div", { className: "clip-audio" });
        inner.append(el("p", { className: "clip-audio-kicker", text: item.audioLabel || "Radio" }));
        inner.append(el("p", { className: "clip-audio-title", text: item.title || "" }));
        inner.append(el("audio", { attrs: { controls: true, preload: "none", src: src, "aria-label": item.title || "Audio clip" } }));
        frame.append(inner);
      } else {
        frame.append(videoNode(src, safeSrc(item.poster), item.title || "Clip", false));
      }
      card.append(frame);
      var body = el("div", { className: "clip-body" });
      body.append(el("h3", { className: "clip-title", text: item.title || "" }));
      var meta = [item.year, item.network, item.role].filter(function (v) { return v; }).join(" · ");
      if (meta) body.append(el("p", { className: "clip-meta", text: meta }));
      if (item.note) body.append(el("p", { className: "clip-note", text: item.note }));
      card.append(body);
      grid.append(card);
    });
    wrap.append(grid);
    section.append(wrap);
  }

  function renderAbout(data) {
    var about = data.about || {};
    var hero = data.hero || {};
    var section = document.getElementById("about");
    var wrap = el("div", { className: "wrap" });
    wrap.append(sectionHead(4, about.title || "About", "", "about-title"));
    var layout = el("div", { className: "about-layout" });
    var prose = el("div", { className: "prose" });
    (about.paragraphs || []).forEach(function (paragraph) {
      prose.append(el("p", { text: paragraph }));
    });
    layout.append(prose);
    var side = el("div", { className: "about-side" });
    var aboutImg = safeSrc(about.image);
    if (aboutImg) {
      var fig = el("figure", { className: "about-figure" });
      var im = el("img", { attrs: { src: aboutImg, alt: about.imageAlt || "", width: "800", height: "1000", loading: "lazy", decoding: "async" } });
      fig.append(im);
      if (about.imageCaption) fig.append(el("figcaption", { text: about.imageCaption }));
      side.append(fig);
    }
    layout.append(side);
    if (hero.legalName) {
      var aside = el("aside", { className: "about-aside", attrs: { "aria-label": about.asideLabel || "Legal name" } });
      aside.append(el("p", { className: "kicker", text: about.asideLabel || "Legal name" }));
      aside.append(el("p", { className: "legal-name", text: hero.legalName, attrs: { translate: "no" } }));
      if (about.asideBody) aside.append(el("p", { className: "fine-print", text: about.asideBody }));
      side.append(aside);
    }
    wrap.append(layout);
    section.append(wrap);
  }

  function renderStats(stats) {
    var section = document.getElementById("stats");
    var wrap = el("div", { className: "wrap" });
    wrap.append(sectionHead(5, (stats && stats.title) || "Stats", stats && stats.lede, "stats-title"));
    var list = el("dl", { className: "stats-list" });
    ((stats && stats.items) || []).forEach(function (item) {
      var value = item.value == null ? "" : String(item.value);
      var ddClass = /^\s*\[/.test(value) ? "is-placeholder" : "";
      list.append(el("div", {
        className: "stat",
        children: [
          el("dt", { text: item.label }),
          el("dd", { className: ddClass, text: value }),
        ],
      }));
    });
    wrap.append(list);
    section.append(wrap);
  }

  function renderResume(resume) {
    var section = document.getElementById("resume");
    var wrap = el("div", { className: "wrap" });
    wrap.append(sectionHead(6, (resume && resume.title) || "Resume", resume && resume.lede, "resume-title"));
    var groups = (resume && resume.groups) || [];
    var jump = el("ul", { className: "jump-list" });
    groups.forEach(function (group) {
      var id = safeId(group.id);
      if (!id || !group.label) return;
      jump.append(el("li", {
        children: [el("a", { text: group.label, attrs: { href: "#credit-" + id } })],
      }));
    });
    wrap.append(jump);
    groups.forEach(function (group) {
      wrap.append(renderGroup(group));
    });
    section.append(wrap);
  }

  function renderGroup(group) {
    var id = safeId(group.id);
    var article = el("article", {
      className: "credit-group",
      attrs: id ? { id: "credit-" + id } : {},
    });
    var headingId = id ? "credit-" + id + "-label" : "";
    article.append(el("h3", { text: group.label || "", attrs: headingId ? { id: headingId } : {} }));
    var columns = group.columns || [];
    var rows = group.rows || [];
    if (!rows.length) {
      article.append(el("p", { className: "lede", text: "Add rows for this category in js/content.js." }));
      return article;
    }
    var table = el("table", { className: "credits" });
    if (headingId) table.setAttribute("aria-labelledby", headingId);
    var headRow = el("tr");
    columns.forEach(function (column) {
      headRow.append(el("th", { text: column, attrs: { scope: "col" } }));
    });
    var tbody = el("tbody");
    rows.forEach(function (row) {
      var tr = el("tr");
      columns.forEach(function (column, index) {
        var cell = row[index] == null ? "" : String(row[index]);
        tr.append(el("td", { text: cell, attrs: { "data-label": column } }));
      });
      tbody.append(tr);
    });
    table.append(el("thead", { children: [headRow] }), tbody);
    article.append(el("div", { className: "table-scroll", children: [table] }));
    return article;
  }

  function renderContact(contact) {
    contact = contact || {};
    var section = document.getElementById("contact");
    var wrap = el("div", { className: "wrap" });
    wrap.append(sectionHead(7, contact.title || "Representation", contact.lede, "contact-title"));
    var grid = el("div", { className: "contact-grid" });

    var agency = el("div", { className: "contact-block" });
    agency.append(el("p", { className: "kicker", text: "Agency" }));
    agency.append(el("p", { className: "contact-agency", text: contact.agency || "" }));
    if (contact.agent) agency.append(el("p", { className: "contact-agent", text: contact.agent }));

    var reach = el("div", { className: "contact-block" });
    reach.append(el("p", { className: "kicker", text: "Inquiries" }));
    var email = String(contact.email || "").trim();
    var validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (validEmail) {
      var href = "mailto:" + email;
      if (contact.subject) href += "?subject=" + encodeURIComponent(contact.subject);
      reach.append(el("a", { className: "contact-email", text: email, attrs: { href: href } }));
      if (contact.phone) {
        var tel = String(contact.phone).replace(/[^\d+]/g, "");
        reach.append(el("a", { className: "contact-phone", text: contact.phone, attrs: { href: "tel:" + tel } }));
      }
      reach.append(el("a", {
        className: "btn btn-primary",
        text: contact.buttonLabel || "Email",
        attrs: { href: href },
      }));
    } else {
      reach.append(el("p", { className: "lede", text: "Add an email address in js/content.js." }));
    }
    if (contact.note) reach.append(el("p", { className: "fine-print", text: contact.note }));

    var socials = (contact.socials || []).filter(function (item) {
      return item && typeof item.href === "string" && /^https:\/\//i.test(item.href) && item.label;
    });
    if (socials.length) {
      var list = el("ul", { className: "socials" });
      socials.forEach(function (item) {
        list.append(el("li", {
          children: [el("a", {
            text: item.label,
            attrs: { href: item.href, rel: "noopener noreferrer" },
          })],
        }));
      });
      reach.append(list);
    }

    grid.append(agency, reach);
    wrap.append(grid);
    section.append(wrap);
  }

  function renderFooter(data) {
    var hero = data.hero || {};
    var footer = document.getElementById("footer");
    var name = ((hero.firstName || "") + " " + (hero.lastName || "")).trim();
    var year = new Date().getFullYear();
    var inner = el("div", { className: "wrap footer-inner" });
    inner.append(el("p", { className: "footer-name", attrs: { "aria-hidden": "true" }, text: name }));
    var meta = el("div", { className: "footer-meta" });
    meta.append(el("p", { text: "© " + year + " " + name }));
    if (hero.legalName) meta.append(el("p", { text: "Legal name " + hero.legalName + "." }));
    meta.append(el("a", { text: "Back to top", attrs: { href: "#top" } }));
    inner.append(meta);
    footer.append(inner);
  }

  function setupNav() {
    var button = document.querySelector(".nav-toggle");
    var nav = document.getElementById("nav-links");
    var label = button.querySelector(".nav-toggle-label");

    function setPageInert(on) {
      var main = document.getElementById("content");
      var footer = document.getElementById("footer");
      if (main) main.inert = on;
      if (footer) footer.inert = on;
    }

    function setClosed(returnFocus) {
      nav.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      button.setAttribute("aria-expanded", "false");
      label.textContent = "Menu";
      nav.inert = !DESKTOP.matches;
      setPageInert(false);
      if (returnFocus) button.focus();
    }

    function setOpen() {
      nav.classList.add("is-open");
      document.body.classList.add("nav-open");
      button.setAttribute("aria-expanded", "true");
      label.textContent = "Close";
      nav.inert = false;
      setPageInert(true);
      var first = nav.querySelector("a");
      if (first) first.focus();
    }

    closeNav = function () {
      setClosed(false);
    };

    function sync() {
      if (DESKTOP.matches) {
        nav.classList.remove("is-open");
        document.body.classList.remove("nav-open");
        button.setAttribute("aria-expanded", "false");
        label.textContent = "Menu";
        nav.inert = false;
        setPageInert(false);
      } else if (!nav.classList.contains("is-open")) {
        nav.inert = true;
        setPageInert(false);
      }
    }

    button.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) setClosed(true);
      else setOpen();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) setClosed(true);
    });

    sync();
    DESKTOP.addEventListener("change", sync);
  }

  function setupScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll("#nav-links a[href^='#']"));
    if (!links.length || !("IntersectionObserver" in window)) return;
    var pairs = [];
    links.forEach(function (link) {
      var section = document.getElementById(link.getAttribute("href").slice(1));
      if (section) pairs.push({ section: section, link: link });
    });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (link) {
          link.removeAttribute("aria-current");
        });
        pairs.forEach(function (pair) {
          if (pair.section === entry.target) pair.link.setAttribute("aria-current", "true");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });
    pairs.forEach(function (pair) {
      observer.observe(pair.section);
    });
  }

  function setupLightbox() {
    var dialog = document.getElementById("lightbox");
    var img = document.getElementById("lightbox-img");
    var caption = document.getElementById("lightbox-caption");
    var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
    if (!dialog || !buttons.length) return;
    var index = 0;
    var nav = dialog.querySelector(".lightbox-nav");
    if (buttons.length < 2 && nav) nav.hidden = true;

    function show(next) {
      index = (next + buttons.length) % buttons.length;
      var button = buttons[index];
      var src = button.getAttribute("data-src") || "";
      img.alt = button.getAttribute("data-alt") || "";
      img.src = src;
      var label = button.getAttribute("data-caption") || "Headshot";
      caption.textContent = label + " · " + (index + 1) + " / " + buttons.length;
    }

    buttons.forEach(function (button, buttonIndex) {
      button.addEventListener("click", function () {
        show(buttonIndex);
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
      });
    });

    dialog.querySelector("[data-close]").addEventListener("click", function () {
      dialog.close();
    });
    dialog.querySelector("[data-prev]").addEventListener("click", function () {
      show(index - 1);
    });
    dialog.querySelector("[data-next]").addEventListener("click", function () {
      show(index + 1);
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("keydown", function (event) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        show(index + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        show(index - 1);
      }
    });
  }

  function render() {
    var data = window.PORTFOLIO;
    if (!data) throw new Error("window.PORTFOLIO is missing.");
    applyMeta(data);
    renderNav(data.nav || []);
    renderHero(data);
    renderHeadshots(data.headshots || {});
    renderReel(data.reel || {});
    renderClips(data.clips || {});
    renderAbout(data);
    renderStats(data.stats || {});
    renderResume(data.resume || {});
    renderContact(data.contact || {});
    renderFooter(data);
    lazyVideos();
    setupNav();
    setupScrollSpy();
    setupLightbox();
  }

  try {
    render();
  } catch (error) {
    console.error(error);
    var main = document.getElementById("content");
    var message = el("p", {
      className: "content-error wrap",
      attrs: { role: "alert" },
      text: "This page could not be read from js/content.js. Check for a missing comma or quote. " + (error && error.message ? error.message : ""),
    });
    if (main) main.prepend(message);
  }
})();
