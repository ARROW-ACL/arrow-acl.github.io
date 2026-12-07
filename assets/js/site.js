/* Renders ARROW content from data.js into any page that has the matching hooks. */
(function () {
  "use strict";
  var D = window.ARROW, R = window.ARROW_RENDER;
  if (!D || !R) return;
  var esc = R.esc;
  function $(sel) { return document.querySelector(sel); }
  function $all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  /* ---- Simple text hooks ---- */
  $all("[data-site-count]").forEach(function (el) { el.textContent = D.sites.length; });
  $all("[data-participants]").forEach(function (el) { el.textContent = D.site.participants; });
  $all("[data-email]").forEach(function (el) {
    el.href = R.emailHref(D, el.dataset.email);
    if (!el.dataset.email) el.textContent = D.site.contactEmail; // bare data-email shows the address
  });
  $all("[data-dart]").forEach(function (el) { el.href = D.site.dartUrl; });
  $all("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---- Lists (sites, publications, people) ----
     The build writes these into the HTML already; re-rendering here keeps
     the page current if data.js changed and the build hasn't run yet. */
  Object.keys(R.blocks).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = R.blocks[id](D);
  });

  /* ---- Sites map ---- */
  var mapEl = $("#sites-map");
  if (mapEl && window.US_MAP) {
    var M = window.US_MAP;
    // Albers equal-area conic, matching the projection used to draw the states.
    var rad = Math.PI / 180, s0 = Math.sin(29.5 * rad), n = (s0 + Math.sin(45.5 * rad)) / 2,
        cst = 1 + s0 * (2 * n - s0), r0 = Math.sqrt(cst) / n;
    function raw(l, p) { var r = Math.sqrt(cst - 2 * n * Math.sin(p)) / n; return [r * Math.sin(l * n), r0 - r * Math.cos(l * n)]; }
    var ctr = raw(-0.6 * rad, 38.7 * rad);
    function project(lon, lat) {
      var q = raw((lon + 96) * rad, lat * rad);
      return [M.translate[0] + M.scale * (q[0] - ctr[0]), M.translate[1] - M.scale * (q[1] - ctr[1])];
    }

    // Sites in the same city share one marker.
    var cities = {}, order = [];
    D.sites.forEach(function (s) {
      if (typeof s.lat !== "number" || typeof s.lon !== "number") return;
      var key = s.city || s.name;
      if (!cities[key]) { cities[key] = { city: key, lat: s.lat, lon: s.lon, names: [] }; order.push(key); }
      cities[key].names.push(s.name);
    });

    var dots = order.map(function (k, i) {
      var c = cities[k], xy = project(c.lon, c.lat), r = c.names.length > 1 ? 14 : 10;
      var label = c.city + ": " + c.names.join(", ");
      return '<g class="site-dot" tabindex="0" role="button" data-i="' + i + '" aria-label="' + esc(label) + '">' +
        '<circle class="halo" cx="' + xy[0].toFixed(1) + '" cy="' + xy[1].toFixed(1) + '" r="' + (r + 7) + '"/>' +
        '<circle class="pin" cx="' + xy[0].toFixed(1) + '" cy="' + xy[1].toFixed(1) + '" r="' + r + '"/>' +
        (c.names.length > 1 ? '<text x="' + xy[0].toFixed(1) + '" y="' + (xy[1] + 5).toFixed(1) + '">' + c.names.length + "</text>" : "") +
        "</g>";
    }).join("");

    mapEl.innerHTML =
      '<svg viewBox="0 0 ' + M.W + " " + M.H + '" role="group" aria-label="Map of ARROW member sites">' +
        '<path class="states" d="' + M.d + '"/>' + dots + "</svg>" +
      '<div class="map-tip" role="status" aria-live="polite"></div>';

    var tip = mapEl.querySelector(".map-tip"), active = null;
    function show(g) {
      var c = cities[order[+g.dataset.i]];
      tip.innerHTML = "<strong>" + esc(c.city) + "</strong>" + c.names.map(function (nm) { return "<span>" + esc(nm) + "</span>"; }).join("");
      var box = mapEl.getBoundingClientRect(), pb = g.querySelector(".pin").getBoundingClientRect();
      var x = pb.left + pb.width / 2 - box.left, y = pb.top - box.top;
      tip.style.left = Math.min(Math.max(x, 110), box.width - 110) + "px";
      tip.style.top = y + "px";
      tip.classList.add("on");
      if (active && active !== g) active.classList.remove("is-active");
      g.classList.add("is-active"); active = g;
    }
    function hide() { tip.classList.remove("on"); if (active) active.classList.remove("is-active"); active = null; }
    $all("#sites-map .site-dot").forEach(function (g) {
      g.addEventListener("mouseenter", function () { show(g); });
      g.addEventListener("mouseleave", hide);
      g.addEventListener("focus", function () { show(g); });
      g.addEventListener("blur", hide);
      g.addEventListener("click", function (e) { e.stopPropagation(); active === g ? hide() : show(g); });
      g.addEventListener("keydown", function (e) { if (e.key === "Escape") { hide(); g.blur(); } });
    });
    document.addEventListener("click", hide);
  }

  // Missing photo? Show initials instead of a broken image.
  $all("img.avatar").forEach(function (img) {
    function swap() {
      var d = document.createElement("div");
      d.className = "avatar avatar--initials";
      d.setAttribute("aria-hidden", "true");
      d.textContent = img.dataset.initials || "";
      img.replaceWith(d);
    }
    if (img.complete && img.naturalWidth === 0) swap();
    else img.addEventListener("error", swap);
  });
})();
