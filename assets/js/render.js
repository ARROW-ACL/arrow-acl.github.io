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
    return esc(a).replace(/\bARROW(?: Group)?\b/, '<span class="group">$&</span>');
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
  /* Volume(issue):pages, or an older entry's free-text `details`. */
  function pubDetails(p) {
    if (p.details) return p.details;
    var s = (p.volume || "") + (p.issue ? "(" + p.issue + ")" : "");
    return s + (p.pages ? (s ? ":" : "") + p.pages : "");
  }
  /* Long author lists show the first six, then "et al.", as journals do. */
  function shortAuthors(a) {
    var list = String(a || "").split(/,\s*/);
    return list.length > 8 ? list.slice(0, 6).join(", ") + ", et al." : a;
  }
  function paperPath(p) { return p.slug ? "papers/" + p.slug + ".html" : ""; }
  function pubHtml(p) {
    var venue = p.journal || p.meeting || "", details = pubDetails(p), page = paperPath(p);
    return '<li class="pub">' +
      '<div class="year">' + esc(p.year) + "</div>" +
      "<div>" +
        '<p class="title">' + (page ? '<a href="' + esc(page) + '">' + esc(p.title) + "</a>" : esc(p.title)) + "</p>" +
        '<p class="authors">' + authorsHtml(shortAuthors(p.authors)) + "</p>" +
        '<p class="venue"><em>' + esc(venue) + "</em>" + (details ? ". " + esc(details) : "") + "</p>" +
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
      // Bios sit in a closed toggle so cards stay even; the text is still
      // in the page for search engines and AI tools.
      (p.bio ? '<details class="bio"><summary>Bio</summary><p>' + esc(p.bio) + "</p></details>" : "") +
      "</li>";
  }

  /* People are listed alphabetically by last name within each group.
     In leadership, anyone whose role isn't "Steering Committee" (the
     directors) comes first, in the order data.js lists them. */
  function lastName(p) { var w = p.name.trim().split(/\s+/); return w[w.length - 1]; }
  function byLastName(list) {
    return list.slice().sort(function (a, b) {
      return lastName(a).localeCompare(lastName(b)) || a.name.localeCompare(b.name);
    });
  }
  function leadersInOrder(D) {
    var named = D.leadership.filter(function (p) { return p.role && p.role !== "Steering Committee"; });
    return named.concat(byLastName(D.leadership.filter(function (p) { return named.indexOf(p) < 0; })));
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
      return leadersInOrder(D).map(function (p) { return personHtml(p, true); }).join("");
    },
    "affiliates": function (D) {
      return byLastName(D.affiliates || []).map(function (p) { return personHtml(p, true); }).join("");
    },
    "workgroup": function (D) {
      var groups = {};
      D.workgroup.forEach(function (p) { (groups[p.institution] = groups[p.institution] || []).push(p); });
      return Object.keys(groups).sort().map(function (inst) {
        return '<div class="inst-group"><h3>' + esc(inst) + '</h3><ul class="people">' +
          byLastName(groups[inst]).map(function (p) { return personHtml(p, false); }).join("") + "</ul></div>";
      }).join("");
    }
  };

  /* Small text hooks: <span data-site-count>, <a data-dart>, and so on. */
  function emailHref(D, subject) {
    return "mailto:" + D.site.contactEmail + (subject ? "?subject=" + encodeURIComponent(subject) : "");
  }

  root.ARROW_RENDER = { esc: esc, blocks: blocks, emailHref: emailHref, authorsHtml: authorsHtml, pubDetails: pubDetails, paperPath: paperPath, leadersInOrder: leadersInOrder, byLastName: byLastName };
})(typeof window !== "undefined" ? window : globalThis);
