/* Antz Paradise — shared runtime: nav, reveal, product rendering, shop filters. */
(function () {
  "use strict";

  // ─── mobile nav ───────────────────────────────────────
  var head = document.querySelector(".site-head");
  var toggle = document.querySelector(".nav-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = head.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // ─── active nav link ──────────────────────────────────
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(function (a) {
    var target = a.getAttribute("href").split("#")[0];
    if (target === here) a.setAttribute("aria-current", "page");
  });

  // ─── scroll reveal ────────────────────────────────────
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".rv").forEach(function (el) { el.classList.add("in"); });
  }

  // ─── product card renderer ────────────────────────────
  function card(p) {
    var live = p.cat === "live-stock";
    return '<article class="card rv in">' +
      '<a class="card__img" href="' + p.url + '" aria-hidden="true" tabindex="-1">' +
        '<img src="' + p.img + '" alt="' + p.title.replace(/"/g, "&quot;") + '" loading="lazy"></a>' +
      '<div class="card__body">' +
        '<span class="card__cat">' + (live ? '<span class="live-badge">Live stock</span>' : p.catName) + '</span>' +
        "<h3>" + p.title + "</h3>" +
        '<div class="card__foot">' +
          '<span class="price">' + p.price + "</span>" +
          '<a class="card__link" href="' + p.url + '">View product ↗</a>' +
        "</div></div></article>";
  }

  // ─── featured grid (home) ─────────────────────────────
  document.querySelectorAll("[data-featured]").forEach(function (featured) {
    if (!window.CATALOG) return;
    var picks = featured.getAttribute("data-featured").split(",");
    featured.innerHTML = picks.map(function (slug) {
      var p = CATALOG.find(function (x) { return x.slug === slug.trim(); });
      return p ? card(p) : "";
    }).join("");
  });

  // ─── shop page: filters + grid ────────────────────────
  var shopGrid = document.querySelector("[data-shop-grid]");
  if (shopGrid && window.CATALOG) {
    var filterWrap = document.querySelector("[data-shop-filters]");
    var order = ["all", "nests", "outworlds", "combo", "founding-chamber",
                 "founding-tube-and-outworld", "feeders", "drinkers", "feeding-portal",
                 "tube-connectors", "miscellaneous", "live-stock"];
    var names = { all: "Everything", "live-stock": "Live Stock" };
    CATALOG.forEach(function (p) { names[p.cat] = names[p.cat] || p.catName; });

    var current = (location.hash.replace("#cat=", "") || "all");
    if (order.indexOf(current) < 0) current = "all";

    function render() {
      var items = CATALOG.filter(function (p) { return current === "all" || p.cat === current; });
      shopGrid.innerHTML = items.map(card).join("");
      if (filterWrap) {
        filterWrap.querySelectorAll(".filter").forEach(function (b) {
          b.setAttribute("aria-pressed", b.getAttribute("data-cat") === current ? "true" : "false");
        });
      }
    }

    if (filterWrap) {
      filterWrap.innerHTML = order.map(function (c) {
        var n = c === "all" ? CATALOG.length : CATALOG.filter(function (p) { return p.cat === c; }).length;
        if (!n && c !== "all") return "";
        return '<button class="filter" data-cat="' + c + '" aria-pressed="false">' +
               (names[c] || c) + ' <span>' + n + "</span></button>";
      }).join("");
      filterWrap.addEventListener("click", function (e) {
        var b = e.target.closest(".filter");
        if (!b) return;
        current = b.getAttribute("data-cat");
        history.replaceState(null, "", current === "all" ? "shop.html" : "#cat=" + current);
        render();
      });
    }
    render();
  }

  // ─── live-stock page grid ─────────────────────────────
  var liveGrid = document.querySelector("[data-live-grid]");
  if (liveGrid && window.CATALOG) {
    liveGrid.innerHTML = CATALOG.filter(function (p) { return p.cat === "live-stock"; })
      .map(card).join("");
  }

  // ─── contact form -> WhatsApp prefill ─────────────────
  var form = document.querySelector("[data-wa-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector("#f-name").value.trim();
      var msg = form.querySelector("#f-msg").value.trim();
      var text = "Hi Antz Paradise! " + (name ? "I'm " + name + ". " : "") + (msg || "I have a question about your products.");
      window.open("https://wa.me/27798855180?text=" + encodeURIComponent(text), "_blank", "noopener");
    });
  }

  // ─── footer year ──────────────────────────────────────
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
