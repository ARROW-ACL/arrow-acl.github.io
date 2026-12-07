/* =====================================================================
   Turns data.js into HTML. Shared by the browser (site.js) and by the
   build (scripts/build.mjs), which writes the same HTML into the pages
   so search engines and AI tools that don't run JavaScript can read it.
   You don't need to edit this file to update content; edit data.js.
   ===================================================================== */
(function (root) {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---- Publications ---- */
  function authorsHtml(a) {
    // Set the group author apart so ARROW's contribution reads clearly.
    return esc(a).replace(/\bARROW\b/, '<span class="group">ARROW</span>');
  }
  function linksHtml(l) {
    if (!l) return "";
    var out = [];
    if (l.doi) out.push('<a href="https://doi.org/' + esc(l.doi) + '">Article</a>');
    if (l.pubmed) out.push('<a href="https://pubmed.ncbi.nlm.nih.gov/' + esc(l.pubmed) + '/">PubMed</a>');
    if (l.pdf) out.push('<a href="' + esc(l.pdf) + '">PDF</a>');
    if (l.url) out.push('<a href="' + esc(l.url) + '">Link</a>');
    return out.length ? '<div class="links">' + out.join("") + "</div>" : "";
  }
  function pubHtml(p) {
    var venue = p.journal || p.meeting || "";
    return '<li class="pub">' +
      '<div class="year">' + esc(p.year) + "</div>" +
      "<div>" +
        '<p class="title">' + esc(p.title) + "</p>" +
        '<p class="authors">' + authorsHtml(p.authors) + "</p>" +
        '<p class="venue"><em>' + esc(venue) + "</em>" + (p.details ? ". " + esc(p.details) : "") + "</p>" +
        linksHtml(p.links) +
      "</div></li>";
  }
  function byYear(a, b) { return (b.year || 0) - (a.year || 0); }
  function pubList(items, emptyText, limit) {
    if (!items.length) return '<li class="empty">' + esc(emptyText) + "</li>";
    var sorted = items.slice().sort(byYear);
    if (limit) sorted = sorted.slice(0, limit);
    return sorted.map(pubHtml).join("");
  }

  /* ---- People ---- */
  function initials(name) {
    return name.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase();
  }
  function personHtml(p, showInst) {
    var img = p.photo
      ? '<img class="avatar" src="assets/people/' + esc(p.photo) + '" alt="" loading="lazy" data-initials="' + esc(initials(p.name)) + '">'
      : '<div class="avatar avatar--initials" aria-hidden="true">' + esc(initials(p.name)) + "</div>";
    return '<li class="person">' + img +
      '<p class="name">' + esc(p.name) + (p.credentials ? ', <span class="cred">' + esc(p.credentials) + "</span>" : "") + "</p>" +
      (p.role ? '<p class="role">' + esc(p.role) + "</p>" : "") +
      (p.title ? '<p class="title">' + esc(p.title) + "</p>" : "") +
      (showInst && p.institution ? '<p class="inst">' + esc(p.institution) + "</p>" : "") +
      "</li>";
  }

  /* Each block fills the element with the matching id. */
  var blocks = {
    "sites": function (D) {
      return D.sites.slice().sort(function (a, b) { return a.name.localeCompare(b.name); })
        .map(function (s) {
          return '<li><span class="site-name">' + esc(s.name) + "</span>" +
            (s.city ? '<span class="site-city">' + esc(s.city) + "</span>" : "") + "</li>";
        }).join("");
    },
    "recent-pubs": function (D) {
      return pubList(D.publications, "Publications will be listed here.", 3);
    },
    "all-pubs": function (D) {
      return pubList(D.publications, "Publications will be listed here.");
    },
    "all-abstracts": function (D) {
      return pubList(D.abstracts, "Conference abstracts and posters will be listed here as they're presented.");
    },
    "leadership": function (D) {
      return D.leadership.map(function (p) { return personHtml(p, true); }).join("");
    },
    "workgroup": function (D) {
      var groups = {};
      D.workgroup.forEach(function (p) { (groups[p.institution] = groups[p.institution] || []).push(p); });
      return Object.keys(groups).sort().map(function (inst) {
        return '<div class="inst-group"><h3>' + esc(inst) + '</h3><ul class="people">' +
          groups[inst].map(function (p) { return personHtml(p, false); }).join("") + "</ul></div>";
      }).join("");
    }
  };

  /* Small text hooks: <span data-site-count>, <a data-dart>, and so on. */
  function emailHref(D, subject) {
    return "mailto:" + D.site.contactEmail + (subject ? "?subject=" + encodeURIComponent(subject) : "");
  }

  root.ARROW_RENDER = { esc: esc, blocks: blocks, emailHref: emailHref };
})(typeof window !== "undefined" ? window : globalThis);
