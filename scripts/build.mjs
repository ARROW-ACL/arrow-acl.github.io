#!/usr/bin/env node
/* =====================================================================
   Writes the content from assets/js/data.js into the HTML pages, and
   generates sitemap.xml, robots.txt and llms.txt.

   Why: search engines and AI tools (ChatGPT, Claude, Perplexity and
   others) mostly read a page's HTML without running its JavaScript.
   Without this step they see empty publication and people lists.

   You don't normally run this yourself: a GitHub Action runs it after
   every change to main and commits the result. To run it locally:
       node scripts/build.mjs
   No packages to install; it uses only Node's standard library.
   ===================================================================== */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(join(ROOT, f), "utf8");

/* ---- Load data.js and render.js exactly as the browser does ---- */
const ctx = vm.createContext({ window: {} });
vm.runInContext(read("assets/js/data.js"), ctx, { filename: "data.js" });
vm.runInContext(read("assets/js/render.js"), ctx, { filename: "render.js" });
const D = ctx.window.ARROW;
const R = ctx.window.ARROW_RENDER;
if (!D || !R) throw new Error("data.js or render.js did not load");

const BASE = D.site.url.endsWith("/") ? D.site.url : D.site.url + "/";
const abs = (path) => new URL(path, BASE).href;
const hasRealEmail = D.site.contactEmail && !/example\.(org|com)$/i.test(D.site.contactEmail);
const esc = R.esc;

/* Pages to build: file, its public URL, and whether search engines should index it. */
const PAGES = [
  { file: "index.html", url: BASE, index: true },
  { file: "publications.html", url: abs("publications.html"), index: true },
  { file: "people.html", url: abs("people.html"), index: true },
  { file: "404.html", url: abs("404.html"), index: false },
];

/* ---- Helpers ---- */
function fillBlock(html, id, content) {
  const re = new RegExp(`(<!--build:${id}-->)[\\s\\S]*?(<!--/build:${id}-->)`);
  if (!re.test(html)) throw new Error(`missing <!--build:${id}--> marker`);
  return html.replace(re, (_, a, b) => a + content + b);
}
function setAttr(tag, name, value) {
  const re = new RegExp(`\\s${name}="[^"]*"`);
  const attr = ` ${name}="${esc(value)}"`;
  return re.test(tag) ? tag.replace(re, attr) : tag.replace(/^<(\w+)/, `<$1${attr}`);
}
/* Replace the text inside every element that carries a data-* hook. */
function fillText(html, hook, text) {
  const re = new RegExp(`(<(\\w+)[^>]*\\s${hook}(?:="[^"]*")?[^>]*>)[^<]*(</\\2>)`, "g");
  return html.replace(re, (_, open, _t, close) => open + esc(text) + close);
}
function textOf(fragment) {
  return fragment.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, " ").trim();
}
function section(html, id) {
  const m = html.match(new RegExp(`<section[^>]*\\sid="${id}"[^>]*>([\\s\\S]*?)</section>`));
  if (!m) throw new Error(`index.html has no section #${id}`);
  return m[1];
}
function paragraphs(fragment) {
  return [...fragment.matchAll(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/g)].map((m) => textOf(m[1]));
}
const meta = (html, name) => (html.match(new RegExp(`<meta name="${name}" content="([^"]*)"`)) || [])[1] || "";
const title = (html) => textOf((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "");

/* ---- Structured data (JSON-LD) ---- */
const ARROW_ID = BASE + "#arrow";
const DART_ID = BASE + "#dart";
const RT_ID = BASE + "#researcher-tools";

function personLd(p) {
  return {
    "@type": "Person",
    name: p.name,
    ...(p.credentials && { honorificSuffix: p.credentials }),
    ...(p.title && { jobTitle: p.title }),
    ...(p.bio && { description: p.bio }),
    ...(p.institution && { affiliation: { "@type": "Organization", name: p.institution } }),
    ...(p.orcid && { sameAs: [`https://orcid.org/${p.orcid}`] }),
  };
}
function arrowLd(indexHtml, { withMembers = false } = {}) {
  const node = {
    "@type": "ResearchProject",
    "@id": ARROW_ID,
    name: `${D.site.shortName} (${D.site.fullName})`,
    alternateName: [D.site.shortName, D.site.fullName],
    url: BASE,
    logo: abs("assets/img/arrow-logo.png"),
    description: meta(indexHtml, "description"),
    ...(hasRealEmail && { email: D.site.contactEmail }),
    knowsAbout: [
      "Anterior cruciate ligament (ACL) reconstruction",
      "Return to sport after ACL reconstruction",
      "ACL rehabilitation",
      "Knee strength testing",
      "Hop testing",
      "Patient-reported outcomes",
      "Reference values for return-to-sport testing",
    ],
    sameAs: ["https://github.com/ARROW-ACL"],
    subjectOf: [{ "@id": DART_ID }, { "@id": RT_ID }],
    member: D.sites.map((s) => ({
      "@type": "Organization",
      name: s.name,
      ...(s.city && { address: { "@type": "PostalAddress", addressLocality: s.city, addressCountry: "US" } }),
    })),
  };
  if (withMembers) {
    node.member = [
      ...node.member,
      ...R.leadersInOrder(D).map((p) => ({ "@type": "OrganizationRole", roleName: p.role || "Leadership", member: personLd(p) })),
      ...R.byLastName(D.workgroup).map((p) => ({ "@type": "OrganizationRole", roleName: "Workgroup member", member: personLd(p) })),
      ...R.byLastName(D.affiliates || []).map((p) => ({ "@type": "OrganizationRole", roleName: "Affiliate member", member: personLd(p) })),
    ];
  }
  return node;
}
function rtoolsLd(indexHtml) {
  const rt = section(indexHtml, "researcher-tools");
  const sub = textOf((rt.match(/<p class="sub">([\s\S]*?)<\/p>/) || [])[1] || "");
  return {
    "@type": "WebApplication",
    "@id": RT_ID,
    name: "ARROW Researcher Tools",
    url: D.site.researcherToolsUrl,
    description: paragraphs(rt).filter((t) => t && t !== sub && !/^Open Researcher Tools$/.test(t))[0],
    applicationCategory: "HealthApplication",
    operatingSystem: "Any (web browser)",
    isAccessibleForFree: true,
    audience: { "@type": "Audience", audienceType: "Researchers" },
    creator: { "@id": ARROW_ID },
  };
}
function dartLd(indexHtml) {
  const dart = section(indexHtml, "dart");
  const sub = textOf((dart.match(/<p class="sub">([\s\S]*?)<\/p>/) || [])[1] || "");
  return {
    "@type": "WebApplication",
    "@id": DART_ID,
    name: "DART",
    alternateName: sub || "Dashboard for ACL Reconstruction Testing",
    url: D.site.dartUrl,
    description: paragraphs(dart).filter((t) => t && t !== sub && !/^Open DART$/.test(t))[0],
    applicationCategory: "HealthApplication",
    operatingSystem: "Any (web browser)",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    audience: { "@type": "MedicalAudience", audienceType: "Clinicians" },
    publisher: { "@id": ARROW_ID },
  };
}
function authorsLd(authors) {
  return String(authors || "").split(/,\s*/).map((a) => a.trim()).filter((a) => a && !/^et al\.?$/i.test(a))
    .map((a) => (a === "ARROW" ? { "@id": ARROW_ID } : { "@type": "Person", name: a }));
}
function articleLd(p, kind) {
  const l = p.links || {};
  const ext = l.doi ? `https://doi.org/${l.doi}` : l.url || (l.pdf && abs(l.pdf));
  const page = R.paperPath(p) && abs(R.paperPath(p));
  const url = page || ext;
  const sameAs = [page && ext, l.pubmed && `https://pubmed.ncbi.nlm.nih.gov/${l.pubmed}/`].filter(Boolean);
  const identifier = [
    l.doi && { "@type": "PropertyValue", propertyID: "DOI", value: l.doi },
    l.pubmed && { "@type": "PropertyValue", propertyID: "PMID", value: String(l.pubmed) },
  ].filter(Boolean);
  return {
    "@type": "ScholarlyArticle",
    ...(url && { "@id": url, url }),
    name: p.title,
    ...(p.title.length <= 110 && { headline: p.title }),
    author: authorsLd(p.authors),
    ...((p.date || p.year) && { datePublished: String(p.date || p.year) }),
    ...(p.summary && { abstract: p.summary }),
    ...(p.topics && { keywords: p.topics.join(", ") }),
    ...(kind === "abstract" && { genre: "Conference abstract" }),
    ...(p.journal && { isPartOf: { "@type": "Periodical", name: p.journal } }),
    ...(p.meeting && { isPartOf: { "@type": "CreativeWork", name: p.meeting } }),
    ...(R.pubDetails(p) && { pagination: R.pubDetails(p) }),
    ...(p.volume && { volumeNumber: String(p.volume) }),
    ...(identifier.length && { identifier }),
    ...(sameAs.length && { sameAs }),
    about: "Anterior cruciate ligament (ACL) reconstruction",
    sourceOrganization: { "@id": ARROW_ID },
  };
}
function ldScript(graph) {
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph })
    .replace(/</g, "\\u003c");
  return `<script type="application/ld+json">${json}</script>`;
}
function headBlock(page, html, indexHtml) {
  if (!page.index) return '\n  <meta name="robots" content="noindex">\n  ';
  const graph = [arrowLd(indexHtml, { withMembers: page.file === "people.html" })];
  if (page.file === "index.html") {
    graph.push(dartLd(indexHtml), rtoolsLd(indexHtml), {
      "@type": "WebSite", "@id": BASE + "#website", url: BASE, name: D.site.shortName, publisher: { "@id": ARROW_ID },
    });
  }
  if (page.file === "publications.html" || page.file === "index.html") {
    const pubs = page.file === "index.html" ? [] : D.publications.map((p) => articleLd(p, "paper"))
      .concat(D.abstracts.map((p) => articleLd(p, "abstract")));
    if (pubs.length) graph.push({ "@type": "ItemList", name: "ARROW publications and abstracts", itemListElement: pubs.map((item, i) => ({ "@type": "ListItem", position: i + 1, item })) });
  }
  const t = title(html), d = meta(html, "description");
  return [
    "",
    `<link rel="canonical" href="${esc(page.url)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${esc(D.site.shortName)}">`,
    `<meta property="og:title" content="${esc(t)}">`,
    `<meta property="og:description" content="${esc(d)}">`,
    `<meta property="og:url" content="${esc(page.url)}">`,
    `<meta property="og:image" content="${esc(abs("assets/img/arrow-logo.png"))}">`,
    ldScript(graph),
    "",
  ].join("\n  ");
}

/* ---- Build the pages ---- */
function buildPage(html) {
  for (const id of Object.keys(R.blocks)) {
    if (html.includes(`<!--build:${id}-->`)) html = fillBlock(html, id, R.blocks[id](D));
  }
  html = fillText(html, "data-site-count", String(D.sites.length));
  html = fillText(html, "data-participants", D.site.participants);
  html = fillText(html, "data-year", String(new Date().getFullYear()));
  html = html.replace(/<a\b[^>]*\sdata-dart\b[^>]*>/g, (tag) => setAttr(tag, "href", D.site.dartUrl));
  html = html.replace(/<a\b[^>]*\sdata-rtools\b[^>]*>/g, (tag) => setAttr(tag, "href", D.site.researcherToolsUrl));
  html = html.replace(/<a\b[^>]*\sdata-email(?:="([^"]*)")?[^>]*>/g, (tag, subject) => setAttr(tag, "href", R.emailHref(D, subject)));
  // A bare data-email link shows the address itself.
  html = fillText(html, 'data-email(?=[\\s>])', D.site.contactEmail);
  return html;
}

const built = {};
for (const page of PAGES) built[page.file] = buildPage(read(page.file));
for (const page of PAGES) {
  const html = fillBlock(built[page.file], "head", headBlock(page, built[page.file], built["index.html"]));
  writeFileSync(join(ROOT, page.file), html);
}

/* ---- One page per paper: papers/<slug>.html ----
   Built from the finished publications page so the header, footer and
   styles match; links are rewritten to work one folder down. */
const PAPERS = D.publications.filter((p) => p.slug);
{
  const shell = read("publications.html");
  const head = shell.slice(0, shell.indexOf("<!--build:head-->"));
  const top = shell.slice(shell.indexOf("<body>"), shell.indexOf('<main id="main">'));
  const bottom = shell.slice(shell.indexOf("</main>") + "</main>".length);
  const up = (html) => html.replace(/\s(href|src)="(?!https?:|mailto:|#|\/|data:)(\.\/)?([^"]*)"/g,
    (_, attr, _dot, rest) => ` ${attr}="../${rest}"`);
  const bibName = (a) => {
    const m = a.match(/^(.*\S)\s+([A-Z]{1,3})$/);
    return m ? `${m[1]}, ${m[2]}` : `{${a}}`; // group authors stay whole
  };
  const dateMeta = (p) => String(p.date || p.year).replace(/-/g, "/");
  mkdirSync(join(ROOT, "papers"), { recursive: true });
  for (const f of readdirSync(join(ROOT, "papers"))) {
    if (f.endsWith(".html") && !PAPERS.some((p) => `${p.slug}.html` === f)) unlinkSync(join(ROOT, "papers", f));
  }
  for (const p of PAPERS) {
    const l = p.links || {};
    const url = abs(R.paperPath(p));
    const doiUrl = l.doi && `https://doi.org/${l.doi}`;
    const authors = String(p.authors).split(/,\s*/).filter(Boolean);
    const details = R.pubDetails(p);
    const cite = `${authors.join(", ")}. ${p.title}. ${p.journal}. ${p.year}${details ? ";" + details : ""}.${l.doi ? ` doi:${l.doi}` : ""}`;
    const first = authors[0].split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, "");
    const word = p.title.toLowerCase().split(/[^a-z]+/).find((w) => w.length > 3) || "paper";
    const bib = [
      `@article{${first}${p.year}${word},`,
      `  title   = {${p.title}},`,
      `  author  = {${authors.map(bibName).join(" and ")}},`,
      `  journal = {${p.journal}},`,
      `  year    = {${p.year}},`,
      p.volume && `  volume  = {${p.volume}},`,
      p.issue && `  number  = {${p.issue}},`,
      p.pages && `  pages   = {${String(p.pages).replace(/–/g, "--")}},`,
      l.doi && `  doi     = {${l.doi}}`,
    ].filter(Boolean).join("\n").replace(/,$/, "") + "\n}";
    const [first_page, last_page] = String(p.pages || "").split(/[–-]/);
    const metaTags = [
      ["citation_title", p.title],
      ...authors.map((a) => ["citation_author", a]),
      ["citation_publication_date", dateMeta(p)],
      ["citation_journal_title", p.journal],
      p.volume && ["citation_volume", p.volume],
      p.issue && ["citation_issue", p.issue],
      first_page && ["citation_firstpage", first_page],
      last_page && ["citation_lastpage", last_page],
      l.doi && ["citation_doi", l.doi],
      l.pubmed && ["citation_pmid", l.pubmed],
      ["citation_abstract_html_url", url],
    ].filter(Boolean).map(([n, v]) => `<meta name="${n}" content="${esc(v)}">`);
    const headHtml = head
      .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(p.title)} · ARROW</title>`)
      .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(p.summary || p.title)}">`) +
      [
        "",
        `<link rel="canonical" href="${esc(url)}">`,
        `<meta property="og:type" content="article">`,
        `<meta property="og:site_name" content="${esc(D.site.shortName)}">`,
        `<meta property="og:title" content="${esc(p.title)}">`,
        `<meta property="og:description" content="${esc(p.summary || "")}">`,
        `<meta property="og:url" content="${esc(url)}">`,
        `<meta property="og:image" content="${esc(abs("assets/img/arrow-logo.png"))}">`,
        ...metaTags,
        ldScript([articleLd(p, "paper"), { "@type": "WebSite", "@id": BASE + "#website", url: BASE, name: D.site.shortName }]),
        "",
      ].join("\n  ") + "</head>\n";
    const body = `<main id="main">
    <section class="section paper">
      <div class="wrap">
        <p class="crumb"><a href="publications.html">← All publications</a></p>
        <p class="kicker">Journal article · ${esc(p.year)}</p>
        <h1>${esc(p.title)}</h1>
        <p class="authors">${R.authorsHtml(p.authors)}</p>
        <p class="venue"><em>${esc(p.journal)}</em> · ${esc(p.year)}${details ? ", " + esc(details) : ""}</p>
        <div class="actions">
          ${doiUrl ? `<a class="button" href="${esc(doiUrl)}">Read the paper</a>` : l.url ? `<a class="button" href="${esc(l.url)}">Read the paper</a>` : ""}
          ${l.doi ? `<span>DOI: <a href="${esc(doiUrl)}">${esc(l.doi)}</a></span>` : ""}
          ${l.pubmed ? `<span><a href="https://pubmed.ncbi.nlm.nih.gov/${esc(l.pubmed)}/">PubMed</a></span>` : ""}
        </div>
        ${p.summary ? `<h2>Summary</h2>\n        <p class="summary">${esc(p.summary)}</p>` : ""}
        ${p.topics ? `<h2>Topics</h2>\n        <ul class="tags">${p.topics.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
        <h2>How to cite</h2>
        <p class="cite">${esc(cite)}</p>
        <h2>BibTeX</h2>
        <pre class="bibtex">${esc(bib)}</pre>
      </div>
    </section>
  </main>`;
    const page = up(headHtml + top.replace(/aria-current="page"/, 'aria-current="page"') + body) + up(bottom);
    writeFileSync(join(ROOT, "papers", `${p.slug}.html`), page);
  }
}

/* ---- sitemap.xml ---- */
writeFileSync(join(ROOT, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  PAGES.filter((p) => p.index).map((p) => `  <url><loc>${esc(p.url)}</loc></url>\n`).join("") +
  PAPERS.map((p) => `  <url><loc>${esc(abs(R.paperPath(p)))}</loc></url>\n`).join("") +
  "</urlset>\n");

/* ---- robots.txt ----
   Crawlers only read robots.txt at the root of a domain, so this file
   takes effect once the site has its own domain (see README). */
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];
writeFileSync(join(ROOT, "robots.txt"),
  "# Search engines and AI assistants are welcome to read and cite this site.\n" +
  "User-agent: *\nAllow: /\n\n" +
  AI_BOTS.map((b) => `User-agent: ${b}\n`).join("") + "Allow: /\n\n" +
  `Sitemap: ${abs("sitemap.xml")}\n`);

/* ---- llms.txt (plain-text summary for AI tools, see llmstxt.org) ---- */
{
  const ix = built["index.html"];
  const about = paragraphs(section(ix, "about"));
  const goals = [...section(ix, "goals").matchAll(/<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g)]
    .map((m) => `- **${textOf(m[1])}**: ${textOf(m[2])}`);
  const dart = dartLd(ix);
  const rt = rtoolsLd(ix);
  const cite = (p) => {
    const l = p.links || {};
    const ext = l.doi ? `https://doi.org/${l.doi}` : l.url || (l.pdf && abs(l.pdf));
    const url = R.paperPath(p) ? abs(R.paperPath(p)) : ext;
    const head = url ? `[${p.title}](${url})` : p.title;
    const venue = [p.journal || p.meeting, p.year, R.pubDetails(p)].filter(Boolean).join(", ");
    const doi = l.doi && R.paperPath(p) ? ` DOI: https://doi.org/${l.doi}` : "";
    const pm = l.pubmed ? ` PubMed: https://pubmed.ncbi.nlm.nih.gov/${l.pubmed}/` : "";
    const sum = p.summary ? `\n  ${p.summary}` : "";
    return `- ${head}. ${String(p.authors).replace(/\.$/, "")}. ${venue}.${doi}${pm}${sum}`;
  };
  const byYear = (a, b) => (b.year || 0) - (a.year || 0);
  const lines = [
    `# ${D.site.shortName} (${D.site.fullName})`,
    "",
    `> ${meta(ix, "description")}`,
    "",
    ...about.flatMap((t) => [t, ""]),
    "## What ARROW works on",
    "",
    ...goals,
    "",
    `## DART: ${dart.alternateName}`,
    "",
    dart.description,
    "",
    `- [Open DART](${D.site.dartUrl}): free web dashboard for clinicians.`,
    "",
    `## ${rt.name}`,
    "",
    rt.description,
    "",
    `- [Open Researcher Tools](${D.site.researcherToolsUrl}): free web app for researchers.`,
    "",
    "## Publications",
    "",
    ...(D.publications.length ? D.publications.slice().sort(byYear).map(cite) : ["- None listed yet."]),
    "",
    ...(D.abstracts.length ? ["## Conference abstracts", "", ...D.abstracts.slice().sort(byYear).map(cite), ""] : []),
    `## Member sites (${D.sites.length})`,
    "",
    ...D.sites.slice().sort((a, b) => a.name.localeCompare(b.name)).map((s) => `- ${s.name}${s.city ? `, ${s.city}` : ""}`),
    "",
    "## Leadership",
    "",
    ...R.leadersInOrder(D).map((p) => `- ${p.name}${p.credentials ? `, ${p.credentials}` : ""}: ${p.role}. ${p.title}, ${p.institution}.`),
    "",
    "## Pages",
    "",
    `- [About ARROW](${BASE})`,
    `- [Publications](${abs("publications.html")})`,
    `- [People](${abs("people.html")}): leadership and workgroup members by institution`,
    ...(hasRealEmail ? [`- Contact: ${D.site.contactEmail}`] : []),
    "",
  ];
  writeFileSync(join(ROOT, "llms.txt"), lines.join("\n"));
}

console.log("Built", PAGES.map((p) => p.file).join(", "), `+ ${PAPERS.length} paper pages, sitemap.xml, robots.txt, llms.txt`);
