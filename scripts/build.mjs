#!/usr/bin/env node
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  STATUS_META,
  breadcrumbSchema,
  esc,
  formatDateReadable,
  partnerHref,
  renderAffiliatesBlock,
  renderLayout,
  slugify,
} from "./lib/templates.mjs";
import { buildGuides, renderFeaturedGuidesSection } from "./lib/guides.mjs";
import { APP_JS, STYLES_CSS, makeOgSvg } from "./lib/assets.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CACHE_DIR = path.join(ROOT, "data-cache");
const OUT_DIR = path.join(ROOT, "site-out");

// 38 high-travel outbound passports x 65 high-demand tourism/business destinations
// Generates 2,433 unique, non-thin programmatic pair pages (total site ~2,849 files << 20,000 CF Pages limit)
const TOP_PASSPORTS = [
  "US","GB","CA","AU","DE","FR","ES","IT","NL","JP","KR","SG","BR","MX","AR","CL","CO","UY",
  "IN","CN","PH","ID","MY","TH","VN","ZA","NG","EG","AE","SA","TR","PL","SE","CH","IE","NZ","PT","BE",
];
const TOP_DESTINATIONS = [
  "US","GB","CA","AU","JP","FR","ES","IT","DE","NL","CH","PT","GR","AT","BE","SE","NO","DK","IE","CZ","PL","HU","HR","IS",
  "MX","BR","AR","CL","CO","PE","CR","DO","UY","PA",
  "TH","SG","MY","ID","VN","PH","KR","CN","HK","TW","IN","LK","MV","NP",
  "AE","TR","QA","SA","EG","MA","ZA","KE","MU","SC",
  "NZ","FJ","GE","CY","MT","RO","BG",
];

const STATUS_INDEX = {
  "visa free": 0,
  "visa on arrival": 1,
  "eta": 2,
  "e-visa": 3,
  "visa required": 4,
  "no admission": 5,
};

function parseCsvLine(line) {
  const out = [];
  let cur = "";
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
      else inQ = !inQ;
    } else if (ch === "," && !inQ) {
      out.push(cur); cur = "";
    } else {
      cur += ch;
    }
  }
  out.push(cur);
  return out;
}

async function writePage(relPath, content) {
  const full = path.join(OUT_DIR, relPath);
  await mkdir(path.dirname(full), { recursive: true });
  await writeFile(full, content, "utf8");
}

function buildSitemapXml(baseUrl, urls, lastmod) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url><loc>${esc(baseUrl + u.path)}</loc><lastmod>${lastmod}</lastmod><changefreq>${u.freq}</changefreq><priority>${u.prio}</priority></url>`
  )
  .join("\n")}
</urlset>
`;
}

function buildSitemapIndexXml(baseUrl, sitemaps, lastmod) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps
  .map((s) => `  <sitemap><loc>${esc(baseUrl + "/" + s)}</loc><lastmod>${lastmod}</lastmod></sitemap>`)
  .join("\n")}
</sitemapindex>
`;
}

function countStatuses(entries) {
  const counts = {
    "visa free": 0,
    "visa on arrival": 0,
    "eta": 0,
    "e-visa": 0,
    "visa required": 0,
    "no admission": 0,
  };
  for (const e of entries) {
    if (counts[e.status] !== undefined) counts[e.status]++;
  }
  return counts;
}

function renderStatusBadge(status, days) {
  const m = STATUS_META[status] || STATUS_META["visa required"];
  const label = days ? `${m.shortLabel} (${days}d)` : m.shortLabel;
  return `<span class="badge ${m.cssClass}">${esc(label)}</span>`;
}

async function main() {
  const t0 = performance.now();

  const [site, affiliates, rawJson, matNamesCsv, matIsoCsv] = await Promise.all([
    readFile(path.join(ROOT, "config/site.json"), "utf8").then(JSON.parse),
    readFile(path.join(ROOT, "config/affiliates.json"), "utf8").then(JSON.parse),
    readFile(path.join(CACHE_DIR, "passport-index.json"), "utf8").then(JSON.parse),
    readFile(path.join(CACHE_DIR, "passport-index-matrix.csv"), "utf8"),
    readFile(path.join(CACHE_DIR, "passport-index-matrix-iso2.csv"), "utf8"),
  ]);

  const nameHeader = parseCsvLine(matNamesCsv.split(/\r?\n/)[0]).slice(1);
  const isoHeader = parseCsvLine(matIsoCsv.split(/\r?\n/)[0]).slice(1);
  if (nameHeader.length !== isoHeader.length || isoHeader.length !== 199) {
    throw new Error(`Unexpected country count: names=${nameHeader.length}, iso=${isoHeader.length}`);
  }

  const countries = isoHeader
    .map((code, i) => ({ code, name: nameHeader[i], slug: slugify(nameHeader[i]) }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const byCode = new Map(countries.map((c) => [c.code, c]));
  const updatedReadable = formatDateReadable(site.datasetUpdated);

  // Build pairSet for high-demand programmatic pages
  const pairList = [];
  const pairSet = {};
  for (const pCode of TOP_PASSPORTS) {
    for (const dCode of TOP_DESTINATIONS) {
      if (pCode === dCode) continue;
      if (!byCode.has(pCode) || !byCode.has(dCode)) continue;
      const key = `${pCode}-${dCode}`;
      pairSet[key] = 1;
      pairList.push({ pCode, dCode, p: byCode.get(pCode), d: byCode.get(dCode) });
    }
  }

  // Clean output directory
  await rm(OUT_DIR, { recursive: true, force: true });
  await mkdir(path.join(OUT_DIR, "assets"), { recursive: true });

  // 1. Write static assets + compact client lookup bundle (NOT raw CSV)
  const matrix = countries.map((orig) => {
    const oData = rawJson[orig.code] || {};
    return countries
      .map((dest) => {
        if (orig.code === dest.code) return "-";
        const rec = oData[dest.code];
        if (!rec) return "4";
        const idx = STATUS_INDEX[rec.status] ?? 4;
        return rec.days ? `${idx}${rec.days}` : `${idx}`;
      })
      .join(",");
  });

  const visaDataJs = `window.VISA_DATA=${JSON.stringify({
    updated: updatedReadable,
    countries: countries.map((c) => [c.code, c.name, c.slug]),
    matrix,
    pairSet,
    affiliates: {
      ivisa: affiliates.partners.ivisa?.enabled ? partnerHref(affiliates.partners.ivisa) : "",
      airalo: affiliates.partners.airalo?.enabled ? partnerHref(affiliates.partners.airalo) : "",
      saily: affiliates.partners.saily?.enabled ? partnerHref(affiliates.partners.saily) : "",
      safetywing: affiliates.partners.safetywing?.enabled ? partnerHref(affiliates.partners.safetywing) : "",
    },
  })};`;

  await Promise.all([
    writePage("assets/styles.css", STYLES_CSS),
    writePage("assets/app.js", APP_JS),
    writePage("assets/visa-data.js", visaDataJs),
    writePage("assets/og-default.svg", makeOgSvg(site)),
    writePage(
      "_headers",
      `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN

/assets/*
  Cache-Control: public, max-age=86400
`
    ),
  ]);

  // 2. Homepage (/)
  const featuredPairs = [
    ["US", "JP"], ["US", "BR"], ["US", "GB"], ["US", "IN"], ["GB", "US"], ["GB", "AU"],
    ["CA", "GB"], ["AU", "US"], ["IN", "AE"], ["IN", "TH"], ["BR", "US"], ["UY", "US"],
  ].filter(([a, b]) => pairSet[`${a}-${b}`]);

  const homeFaq = [
    {
      q: "How many passport and destination combinations does this visa checker cover?",
      a: `${site.brandName} covers all 199 passports and 39,402 unique passport-to-destination travel routes worldwide.`,
    },
    {
      q: "What is the difference between Visa-Free, eTA, e-Visa, and Visa on Arrival?",
      a: "Visa-Free means no prior visa is needed (though digital arrival cards may apply). An eTA is a quick online travel authorization linked to your passport (like US ESTA or UK ETA). An e-Visa requires an online visa application before flying, while Visa on Arrival is issued at the border upon landing.",
    },
    {
      q: "How often are the visa requirements updated?",
      a: `Our current dataset snapshot is from ${updatedReadable}, sourced from ${site.dataSourceName}. Because immigration policies can change without notice, always verify requirements with the destination's official embassy or government portal before departure.`,
    },
  ];

  const homeBody = `
  <section class="hero">
    <h1>Do I Need a Visa? Instant Travel Visa Checker</h1>
    <p>Select your passport and destination to check visa-free stays, eTA, e-Visa, Visa on Arrival, and embassy visa rules across all <strong>199 countries</strong> and <strong>39,402 routes</strong>.</p>
    <div data-visa-checker data-default-from="US" data-default-to="JP">
      <div class="checker-form">
        <div class="field">
          <label for="from-country">My Passport (Citizenship)</label>
          <select id="from-country" data-from aria-label="Passport country"></select>
        </div>
        <button type="button" class="swap-btn" data-swap title="Swap passport and destination" aria-label="Swap passport and destination">&#8646;</button>
        <div class="field">
          <label for="to-country">Traveling To (Destination)</label>
          <select id="to-country" data-to aria-label="Destination country"></select>
        </div>
      </div>
      <div class="result-box" data-result aria-live="polite">
        <p class="muted" style="margin:0;">Loading instant visa checker...</p>
      </div>
    </div>
    <div class="hero-meta">
      <span>199 Passports</span>
      <span>39,402 Routes Verified</span>
      <span>Snapshot: ${esc(updatedReadable)}</span>
      <span>Free &amp; Instant</span>
    </div>
  </section>

  <section class="card">
    <h2>Popular Visa Requirement Guides</h2>
    <p class="muted small">Quick links to frequently searched passport-to-destination routes with checklists and FAQs.</p>
    <div class="link-grid">
      ${featuredPairs
        .map(([a, b]) => {
          const p = byCode.get(a);
          const d = byCode.get(b);
          const rec = rawJson[a][b];
          return `<a class="link-chip" href="/visa/${p.slug}-to-${d.slug}/"><span>${esc(p.name)} &rarr; ${esc(d.name)}</span>${renderStatusBadge(rec.status, rec.days)}</a>`;
        })
        .join("")}
    </div>
  </section>

${renderFeaturedGuidesSection()}

  <section class="card">
    <h2>Browse by Passport</h2>
    <p class="muted small">Explore mobility scores, visa-free country counts, and filterable destination tables for major passports — or <a href="/passports/">view all 199 passports</a>.</p>
    <div class="link-grid">
      ${TOP_PASSPORTS.slice(0, 18)
        .map((code) => {
          const c = byCode.get(code);
          return `<a class="link-chip" href="/passport/${c.slug}/"><span>${esc(c.name)} Passport</span><span>&rarr;</span></a>`;
        })
        .join("")}
    </div>
  </section>

  <section class="card">
    <h2>Browse by Destination</h2>
    <p class="muted small">See which nationalities can enter visa-free, with eTA, or with e-Visa — or <a href="/destinations/">view all 199 destinations</a>.</p>
    <div class="link-grid">
      ${TOP_DESTINATIONS.slice(0, 18)
        .map((code) => {
          const c = byCode.get(code);
          return `<a class="link-chip" href="/destination/${c.slug}/"><span>Entry to ${esc(c.name)}</span><span>&rarr;</span></a>`;
        })
        .join("")}
    </div>
  </section>

  <section class="card">
    <h2>Frequently Asked Questions</h2>
    ${homeFaq
      .map((f) => `<div class="faq-item"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`)
      .join("")}
  </section>
  `;

  await writePage(
    "index.html",
    renderLayout({
      site,
      title: `Do I Need a Visa? Travel Visa Requirements Checker (2026) | ${site.brandName}`,
      description: `Check travel visa requirements for all 199 passports and 39,402 routes instantly. Visa-free days, eTA, e-Visa, Visa on Arrival, and entry checklists updated ${updatedReadable}.`,
      canonicalPath: "/",
      bodyHtml: homeBody,
      includeAppScript: true,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: site.brandName,
          url: site.baseUrl + "/",
          description: site.tagline,
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: homeFaq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    })
  );

  // 3. Directory index pages: /passports/ and /destinations/
  const passportsIndexBody = `
  <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <span>All Passports</span></nav>
  <section class="card">
    <h1>All 199 Passports — Visa-Free Access &amp; Mobility Directory</h1>
    <p class="muted">Select any passport below to view exact visa-free, eTA, Visa on Arrival, e-Visa, and embassy visa counts plus a filterable table of all 198 destinations.</p>
    <div class="link-grid">
      ${countries
        .map((c) => {
          const entries = Object.values(rawJson[c.code] || {});
          const vf = entries.filter((e) => e.status === "visa free").length;
          return `<a class="link-chip" href="/passport/${c.slug}/"><span>${esc(c.name)}</span><span class="badge badge-vf">${vf} VF</span></a>`;
        })
        .join("")}
    </div>
  </section>`;

  const destinationsIndexBody = `
  <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <span>All Destinations</span></nav>
  <section class="card">
    <h1>All 199 Destinations — Visa Entry Policies by Nationality</h1>
    <p class="muted">Select any destination country to see which passports qualify for visa-free entry, eTA, Visa on Arrival, e-Visa, or require an embassy visa.</p>
    <div class="link-grid">
      ${countries
        .map((c) => `<a class="link-chip" href="/destination/${c.slug}/"><span>${esc(c.name)}</span><span>&rarr;</span></a>`)
        .join("")}
    </div>
  </section>`;

  await Promise.all([
    writePage(
      "passports/index.html",
      renderLayout({
        site,
        title: `All 199 Passports Visa-Free Directory | ${site.brandName}`,
        description: "Browse visa requirements and visa-free access counts for all 199 world passports.",
        canonicalPath: "/passports/",
        bodyHtml: passportsIndexBody,
        jsonLd: [breadcrumbSchema(site, [{ name: "Home", path: "/" }, { name: "Passports", path: "/passports/" }])],
      })
    ),
    writePage(
      "destinations/index.html",
      renderLayout({
        site,
        title: `All 199 Destinations Entry Requirements | ${site.brandName}`,
        description: "Browse travel visa policies and entry rules by nationality for all 199 destinations worldwide.",
        canonicalPath: "/destinations/",
        bodyHtml: destinationsIndexBody,
        jsonLd: [breadcrumbSchema(site, [{ name: "Home", path: "/" }, { name: "Destinations", path: "/destinations/" }])],
      })
    ),
  ]);

  // 4. Legal & Trust Pages: /about/, /privacy/, /disclaimer/, /404.html
  await Promise.all([
    writePage(
      "about/index.html",
      renderLayout({
        site,
        title: `About & Methodology | ${site.brandName}`,
        description: `How ${site.brandName} compiles travel visa requirements for 199 passports and 39,402 routes.`,
        canonicalPath: "/about/",
        bodyHtml: `
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <span>About</span></nav>
        <article class="card">
          <h1>About ${esc(site.brandName)}</h1>
          <p>${esc(site.brandName)} is an independent travel reference tool built to help international travelers quickly check whether they need a visa, eTA, e-Visa, or Visa on Arrival before booking a trip.</p>
          <h2>Data Source &amp; Methodology</h2>
          <p>Our entry requirement tables are compiled from <a href="${esc(site.dataSourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(site.dataSourceName)}</a>, covering 199 countries and 39,402 passport-to-destination pairs. The current snapshot reflects data updated on <strong>${esc(updatedReadable)}</strong>.</p>
          <p>We distinguish clearly between six requirement categories: <strong>Visa-Free</strong>, <strong>Visa on Arrival</strong>, <strong>eTA (Electronic Travel Authorization)</strong>, <strong>e-Visa</strong>, <strong>Visa Required</strong>, and <strong>No Admission</strong>, along with permitted stay durations where specified.</p>
          <h2>Independent &amp; Unofficial</h2>
          <p>${esc(site.brandName)} is not affiliated with any government, embassy, Passport Index, or Arton Capital. Always confirm final entry rules with the official embassy or immigration portal of your destination.</p>
          <h2>Contact</h2>
          <p>Spotted an outdated rule or broken page? Reach out at <a href="mailto:${esc(site.contactEmail)}">${esc(site.contactEmail)}</a>.</p>
        </article>`,
        jsonLd: [breadcrumbSchema(site, [{ name: "Home", path: "/" }, { name: "About", path: "/about/" }])],
      })
    ),
    writePage(
      "disclaimer/index.html",
      renderLayout({
        site,
        title: `Disclaimer & Affiliate Disclosure | ${site.brandName}`,
        description: `Travel accuracy disclaimer, data attribution, and affiliate disclosure for ${site.brandName}.`,
        canonicalPath: "/disclaimer/",
        bodyHtml: `
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <span>Disclaimer</span></nav>
        <article class="card">
          <h1>Disclaimer &amp; Affiliate Disclosure</h1>
          <h2>Informational Purposes Only</h2>
          <p>All visa and entry requirement information published on ${esc(site.brandName)} is provided for general informational purposes only and is offered "as is" without warranties of completeness, accuracy, or timeliness. Immigration regulations, visa fees, passport validity rules, and transit requirements can change without notice.</p>
          <p>Nothing on this website constitutes legal or immigration advice. You are solely responsible for verifying current entry requirements with the official embassy, consulate, or immigration authority of your destination before purchasing tickets or traveling.</p>
          <h2>Data Attribution</h2>
          <p>Visa status facts are compiled from publicly available snapshots in <a href="${esc(site.dataSourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(site.dataSourceName)}</a> (derived from publicly accessible information on Passport Index). ${esc(site.brandName)} is an independent project and is not endorsed by or affiliated with Passport Index or Arton Capital.</p>
          <h2>Affiliate Disclosure</h2>
          <p>To keep this tool free to use, ${esc(site.brandName)} participates in affiliate marketing programs with travel service providers such as visa assistance services (iVisa), travel eSIM providers (Airalo, Saily), and travel medical insurance providers (SafetyWing). If you click an affiliate link and complete a purchase or application, we may receive a commission at no additional cost to you. Affiliate links are marked with <code>rel="sponsored nofollow"</code>.</p>
        </article>`,
        jsonLd: [breadcrumbSchema(site, [{ name: "Home", path: "/" }, { name: "Disclaimer", path: "/disclaimer/" }])],
      })
    ),
    writePage(
      "privacy/index.html",
      renderLayout({
        site,
        title: `Privacy Policy | ${site.brandName}`,
        description: `Privacy policy for ${site.brandName}.`,
        canonicalPath: "/privacy/",
        bodyHtml: `
        <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <span>Privacy Policy</span></nav>
        <article class="card">
          <h1>Privacy Policy</h1>
          <p>Last updated: ${esc(updatedReadable)}</p>
          <h2>Information We Collect</h2>
          <p>${esc(site.brandName)} is a static informational website. We do not require user accounts, logins, or passport numbers. All visa lookups in our interactive checker run locally in your web browser.</p>
          <h2>Analytics &amp; Server Logs</h2>
          <p>Our hosting provider (Cloudflare) may process standard technical request metadata (such as IP address and user agent) to deliver pages securely and prevent abuse. If analytics (such as Google Analytics 4) is enabled, aggregated usage metrics are collected to understand which travel routes are most helpful.</p>
          <h2>Third-Party Affiliate Links</h2>
          <p>When you click an outbound link to a third-party travel partner (such as iVisa, Airalo, Saily, or SafetyWing), that partner's own privacy policy and cookie policy apply.</p>
          <h2>Contact</h2>
          <p>Questions about this policy can be sent to <a href="mailto:${esc(site.contactEmail)}">${esc(site.contactEmail)}</a>.</p>
        </article>`,
        jsonLd: [breadcrumbSchema(site, [{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy/" }])],
      })
    ),
    writePage(
      "404.html",
      renderLayout({
        site,
        title: `Page Not Found | ${site.brandName}`,
        description: "The requested visa guide page was not found.",
        canonicalPath: "/404.html",
        bodyHtml: `
        <section class="card">
          <h1>Page Not Found (404)</h1>
          <p>We could not find that route page, but you can check all 39,402 passport-to-destination combinations instantly on our homepage.</p>
          <p><a class="btn btn-primary" href="/">Go to Visa Checker &rarr;</a></p>
        </section>`,
      })
    ),
  ]);

  // 5. Generate 199 Passport Hub Pages (/passport/<slug>/)
  const passportUrls = [];
  for (const p of countries) {
    const destEntries = countries
      .filter((d) => d.code !== p.code)
      .map((d) => {
        const rec = rawJson[p.code]?.[d.code] || { status: "visa required" };
        return { d, status: rec.status, days: rec.days || null };
      });
    const counts = countStatuses(destEntries);
    const easyAccess = counts["visa free"] + counts["visa on arrival"] + counts["eta"];

    const rowsHtml = destEntries
      .map(({ d, status, days }) => {
        const pairKey = `${p.code}-${d.code}`;
        const href = pairSet[pairKey] ? `/visa/${p.slug}-to-${d.slug}/` : `/destination/${d.slug}/`;
        return `<tr data-name="${esc(d.name.toLowerCase())}" data-status="${esc(status)}"><td><a href="${href}">${esc(d.name)}</a></td><td>${renderStatusBadge(status, days)}</td><td>${days ? `${days} days` : "&mdash;"}</td></tr>`;
      })
      .join("");

    const bodyHtml = `
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/passports/">Passports</a> &rsaquo; <span>${esc(p.name)}</span></nav>
    <section class="card">
      <h1>${esc(p.name)} Passport Visa Requirements (2026)</h1>
      <p>Holders of a <strong>${esc(p.name)} passport</strong> can travel visa-free to <strong>${counts["visa free"]} destinations</strong>, plus <strong>${counts["visa on arrival"]}</strong> with Visa on Arrival and <strong>${counts["eta"]}</strong> with an online eTA (<strong>${easyAccess}</strong> simplified-entry destinations out of 198). Snapshot updated ${esc(updatedReadable)}.</p>
      <div class="stats-grid">
        <div class="stat-box"><span class="stat-num">${counts["visa free"]}</span><span class="stat-label">Visa-Free</span></div>
        <div class="stat-box"><span class="stat-num">${counts["visa on arrival"]}</span><span class="stat-label">Visa on Arrival</span></div>
        <div class="stat-box"><span class="stat-num">${counts["eta"]}</span><span class="stat-label">eTA</span></div>
        <div class="stat-box"><span class="stat-num">${counts["e-visa"]}</span><span class="stat-label">e-Visa</span></div>
        <div class="stat-box"><span class="stat-num">${counts["visa required"]}</span><span class="stat-label">Visa Required</span></div>
      </div>
    </section>

    <section class="card">
      <h2>All 198 Destinations for ${esc(p.name)} Citizens (<span data-visible-count>198</span> shown)</h2>
      <div class="filter-bar">
        <input type="search" class="search-input" data-table-search placeholder="Filter destinations (e.g., Japan, Spain, Brazil)..." aria-label="Filter destinations">
        <div class="filter-pills">
          <button type="button" class="pill-btn active" data-status-filter="all">All (198)</button>
          <button type="button" class="pill-btn" data-status-filter="visa free">Visa-Free (${counts["visa free"]})</button>
          <button type="button" class="pill-btn" data-status-filter="visa on arrival">VOA (${counts["visa on arrival"]})</button>
          <button type="button" class="pill-btn" data-status-filter="eta">eTA (${counts["eta"]})</button>
          <button type="button" class="pill-btn" data-status-filter="e-visa">e-Visa (${counts["e-visa"]})</button>
          <button type="button" class="pill-btn" data-status-filter="visa required">Visa Required (${counts["visa required"]})</button>
        </div>
      </div>
      <div class="table-wrap">
        <table class="data-table" data-filter-table>
          <thead><tr><th>Destination</th><th>Requirement</th><th>Max Stay</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </section>

    ${renderAffiliatesBlock({ status: "e-visa", destinationName: "International Trips", affiliates })}
    `;

    const canonicalPath = `/passport/${p.slug}/`;
    passportUrls.push({ path: canonicalPath, freq: "weekly", prio: "0.8" });

    await writePage(
      `passport/${p.slug}/index.html`,
      renderLayout({
        site,
        title: `${p.name} Passport Visa-Free Countries & Requirements (2026) | ${site.brandName}`,
        description: `${p.name} passport holders enjoy visa-free access to ${counts["visa free"]} countries, ${counts["visa on arrival"]} Visa on Arrival, ${counts["eta"]} eTA, and ${counts["e-visa"]} e-Visa destinations.`,
        canonicalPath,
        bodyHtml,
        jsonLd: [
          breadcrumbSchema(site, [
            { name: "Home", path: "/" },
            { name: "Passports", path: "/passports/" },
            { name: p.name, path: canonicalPath },
          ]),
        ],
      })
    );
  }

  // 6. Generate 199 Destination Hub Pages (/destination/<slug>/)
  const destinationUrls = [];
  for (const d of countries) {
    const originEntries = countries
      .filter((p) => p.code !== d.code)
      .map((p) => {
        const rec = rawJson[p.code]?.[d.code] || { status: "visa required" };
        return { p, status: rec.status, days: rec.days || null };
      });
    const counts = countStatuses(originEntries);

    const rowsHtml = originEntries
      .map(({ p, status, days }) => {
        const pairKey = `${p.code}-${d.code}`;
        const href = pairSet[pairKey] ? `/visa/${p.slug}-to-${d.slug}/` : `/passport/${p.slug}/`;
        return `<tr data-name="${esc(p.name.toLowerCase())}" data-status="${esc(status)}"><td><a href="${href}">${esc(p.name)}</a></td><td>${renderStatusBadge(status, days)}</td><td>${days ? `${days} days` : "&mdash;"}</td></tr>`;
      })
      .join("");

    const bodyHtml = `
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/destinations/">Destinations</a> &rsaquo; <span>${esc(d.name)}</span></nav>
    <section class="card">
      <h1>Visa Policy of ${esc(d.name)} — Entry Requirements by Nationality (2026)</h1>
      <p><strong>${esc(d.name)}</strong> grants visa-free entry to <strong>${counts["visa free"]} nationalities</strong>, Visa on Arrival to <strong>${counts["visa on arrival"]}</strong>, eTA to <strong>${counts["eta"]}</strong>, and e-Visa to <strong>${counts["e-visa"]}</strong>, while <strong>${counts["visa required"]}</strong> passports require an embassy visa. Updated ${esc(updatedReadable)}.</p>
      <div class="stats-grid">
        <div class="stat-box"><span class="stat-num">${counts["visa free"]}</span><span class="stat-label">Visa-Free</span></div>
        <div class="stat-box"><span class="stat-num">${counts["visa on arrival"]}</span><span class="stat-label">Visa on Arrival</span></div>
        <div class="stat-box"><span class="stat-num">${counts["eta"]}</span><span class="stat-label">eTA</span></div>
        <div class="stat-box"><span class="stat-num">${counts["e-visa"]}</span><span class="stat-label">e-Visa</span></div>
        <div class="stat-box"><span class="stat-num">${counts["visa required"]}</span><span class="stat-label">Visa Required</span></div>
      </div>
    </section>

    <section class="card">
      <h2>Entry Rules for All 198 Passports Visiting ${esc(d.name)} (<span data-visible-count>198</span> shown)</h2>
      <div class="filter-bar">
        <input type="search" class="search-input" data-table-search placeholder="Filter by passport nationality..." aria-label="Filter by nationality">
        <div class="filter-pills">
          <button type="button" class="pill-btn active" data-status-filter="all">All (198)</button>
          <button type="button" class="pill-btn" data-status-filter="visa free">Visa-Free (${counts["visa free"]})</button>
          <button type="button" class="pill-btn" data-status-filter="visa on arrival">VOA (${counts["visa on arrival"]})</button>
          <button type="button" class="pill-btn" data-status-filter="eta">eTA (${counts["eta"]})</button>
          <button type="button" class="pill-btn" data-status-filter="e-visa">e-Visa (${counts["e-visa"]})</button>
          <button type="button" class="pill-btn" data-status-filter="visa required">Visa Required (${counts["visa required"]})</button>
        </div>
      </div>
      <div class="table-wrap">
        <table class="data-table" data-filter-table>
          <thead><tr><th>Passport Nationality</th><th>Entry Status</th><th>Max Stay</th></tr></thead>
          <tbody>${rowsHtml}</tbody>
        </table>
      </div>
    </section>

    ${renderAffiliatesBlock({ status: counts["e-visa"] + counts["eta"] + counts["visa required"] > 0 ? "e-visa" : "visa free", destinationName: d.name, affiliates })}
    `;

    const canonicalPath = `/destination/${d.slug}/`;
    destinationUrls.push({ path: canonicalPath, freq: "weekly", prio: "0.7" });

    await writePage(
      `destination/${d.slug}/index.html`,
      renderLayout({
        site,
        title: `${d.name} Visa Requirements by Nationality (2026) | ${site.brandName}`,
        description: `Who needs a visa for ${d.name}? ${counts["visa free"]} nationalities enter visa-free, ${counts["eta"]} via eTA, ${counts["e-visa"]} via e-Visa, and ${counts["visa on arrival"]} Visa on Arrival.`,
        canonicalPath,
        bodyHtml,
        jsonLd: [
          breadcrumbSchema(site, [
            { name: "Home", path: "/" },
            { name: "Destinations", path: "/destinations/" },
            { name: d.name, path: canonicalPath },
          ]),
        ],
      })
    );
  }

  // 7. Generate 2,433 High-Demand Programmatic Pair Pages (/visa/<p>-to-<d>/)
  const pairUrls = [];
  const statusCssShort = {
    "visa free": "status-vf",
    "visa on arrival": "status-voa",
    "eta": "status-eta",
    "e-visa": "status-evisa",
    "visa required": "status-vr",
    "no admission": "status-na",
  };

  for (const { pCode, dCode, p, d } of pairList) {
    const rec = rawJson[pCode]?.[dCode] || { status: "visa required" };
    const status = rec.status;
    const days = rec.days || null;
    const meta = STATUS_META[status] || STATUS_META["visa required"];
    const summaryText = meta.summary(p.name, d.name, days);
    const checklistItems = meta.checklist(p.name, d.name, days);

    const faqs = [
      {
        q: `Do ${p.name} citizens need a visa to visit ${d.name}?`,
        a: summaryText,
      },
      {
        q: `How long can ${p.name} passport holders stay in ${d.name}?`,
        a: days
          ? `Based on the ${updatedReadable} dataset snapshot, the listed permitted stay for ${p.name} passport holders in ${d.name} is up to ${days} days. Always confirm exact stay and extension rules with ${d.name}'s official immigration authority.`
          : `The dataset does not specify a fixed day count for this route (${meta.label}). Check ${d.name}'s official embassy or immigration website for the exact permitted stay.`,
      },
      {
        q: `What passport validity do I need to travel from ${p.name} to ${d.name}?`,
        a: `As a standard international rule, your ${p.name} passport should have at least 6 months of validity remaining beyond your planned departure from ${d.name} and at least 1–2 blank pages for entry stamps.`,
      },
      {
        q: `Where can I verify the latest ${d.name} entry rules for ${p.name} citizens?`,
        a: `Because travel rules can change on short notice, verify current requirements directly with the nearest embassy or consulate of ${d.name}, ${d.name}'s official government immigration portal, and your airline before departure.`,
      },
    ];

    // Pick 6 deterministic related routes from the same passport (all guaranteed to exist in pairSet!)
    const related = TOP_DESTINATIONS.filter((code) => code !== pCode && code !== dCode)
      .slice(0, 6)
      .map((code) => {
        const rd = byCode.get(code);
        const rrec = rawJson[pCode]?.[code] || { status: "visa required" };
        return { rd, rrec };
      });

    const reverseKey = `${dCode}-${pCode}`;
    const reverseHref = pairSet[reverseKey] ? `/visa/${d.slug}-to-${p.slug}/` : `/passport/${d.slug}/`;
    const reverseLabel = pairSet[reverseKey]
      ? `Reverse Route: ${d.name} to ${p.name}`
      : `${d.name} Passport Hub`;

    const canonicalPath = `/visa/${p.slug}-to-${d.slug}/`;
    pairUrls.push({ path: canonicalPath, freq: "weekly", prio: "0.7" });

    const bodyHtml = `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <a href="/">Home</a> &rsaquo;
      <a href="/passport/${p.slug}/">${esc(p.name)} Passport</a> &rsaquo;
      <span>${esc(p.name)} to ${esc(d.name)}</span>
    </nav>

    <section class="card verdict-card ${statusCssShort[status] || "status-vr"}">
      <div class="result-header">
        <h1 style="margin:0; font-size:clamp(1.4rem, 2.8vw, 2rem);">Do ${esc(p.name)} Citizens Need a Visa for ${esc(d.name)}?</h1>
        <span class="badge badge-lg ${meta.cssClass}">${esc(meta.label)}${days ? ` &bull; ${days} Days` : ""}</span>
      </div>
      <p style="font-size:1.05rem; margin:0.5rem 0 0.75rem;">${esc(summaryText)}</p>
      <p class="muted small" style="margin:0;">Snapshot verified: <strong>${esc(updatedReadable)}</strong> &middot; Source: <a href="${esc(site.dataSourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(site.dataSourceName)}</a> &middot; Informational only — confirm with official authorities before travel.</p>
    </section>

    <section class="card">
      <h2>Quick Entry Summary: ${esc(p.name)} &rarr; ${esc(d.name)}</h2>
      <table class="facts-table">
        <tbody>
          <tr><th>Passport</th><td><a href="/passport/${p.slug}/">${esc(p.name)} (${esc(p.code)})</a></td></tr>
          <tr><th>Destination</th><td><a href="/destination/${d.slug}/">${esc(d.name)} (${esc(d.code)})</a></td></tr>
          <tr><th>Entry Requirement</th><td>${renderStatusBadge(status, days)}</td></tr>
          <tr><th>Permitted Stay</th><td>${days ? `Up to <strong>${days} days</strong>` : "Not specified in dataset (check official source)"}</td></tr>
          <tr><th>Pre-Departure Action</th><td>${esc(meta.actionText)}</td></tr>
          <tr><th>Dataset Updated</th><td>${esc(updatedReadable)}</td></tr>
        </tbody>
      </table>
    </section>

    <section class="card">
      <h2>What to Prepare Before Traveling to ${esc(d.name)}</h2>
      <ul class="checklist">
        ${checklistItems.map((item) => `<li>${esc(item)}</li>`).join("")}
      </ul>
    </section>

    ${renderAffiliatesBlock({ status, destinationName: d.name, affiliates })}

    <section class="card">
      <h2>Frequently Asked Questions</h2>
      ${faqs.map((f) => `<div class="faq-item"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`).join("")}
    </section>

    <section class="card">
      <h2>Check Another Route</h2>
      <div data-visa-checker data-default-from="${esc(p.code)}" data-default-to="${esc(d.code)}">
        <div class="checker-form checker-form-light">
          <div class="field">
            <label for="mini-from">Passport</label>
            <select id="mini-from" data-from aria-label="Passport country"></select>
          </div>
          <button type="button" class="swap-btn" data-swap title="Swap" aria-label="Swap">&#8646;</button>
          <div class="field">
            <label for="mini-to">Destination</label>
            <select id="mini-to" data-to aria-label="Destination country"></select>
          </div>
        </div>
        <div class="result-box" data-result aria-live="polite"></div>
      </div>
    </section>

    <section class="card">
      <h2>Related Guides for ${esc(p.name)} Passport Holders</h2>
      <div class="link-grid">
        <a class="link-chip" href="/passport/${p.slug}/"><span>All ${esc(p.name)} Passport Rules</span><span>&rarr;</span></a>
        <a class="link-chip" href="/destination/${d.slug}/"><span>All ${esc(d.name)} Entry Rules</span><span>&rarr;</span></a>
        <a class="link-chip" href="${reverseHref}"><span>${esc(reverseLabel)}</span><span>&rarr;</span></a>
        ${related
          .map(
            ({ rd, rrec }) =>
              `<a class="link-chip" href="/visa/${p.slug}-to-${rd.slug}/"><span>${esc(p.name)} &rarr; ${esc(rd.name)}</span>${renderStatusBadge(rrec.status, rrec.days)}</a>`
          )
          .join("")}
      </div>
    </section>
    `;

    await writePage(
      `visa/${p.slug}-to-${d.slug}/index.html`,
      renderLayout({
        site,
        title: `${p.name} to ${d.name} Visa Requirements: ${meta.label}${days ? ` (${days} Days)` : ""} | ${site.brandName}`,
        description: `${summaryText} Entry checklist, permitted stay, and FAQs updated ${updatedReadable}.`,
        canonicalPath,
        bodyHtml,
        includeAppScript: true,
        ogType: "article",
        jsonLd: [
          breadcrumbSchema(site, [
            { name: "Home", path: "/" },
            { name: `${p.name} Passport`, path: `/passport/${p.slug}/` },
            { name: `${p.name} to ${d.name}`, path: canonicalPath },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ],
      })
    );
  }

  // 7b. High-intent guides: /guides/ hub + 6 guide pages
  const guideUrls = await buildGuides({ site, affiliates, writePage });

  // 8. Sitemaps & robots.txt
  const coreUrls = [
    { path: "/", freq: "weekly", prio: "1.0" },
    { path: "/passports/", freq: "weekly", prio: "0.9" },
    { path: "/destinations/", freq: "weekly", prio: "0.9" },
    ...guideUrls,
    { path: "/about/", freq: "monthly", prio: "0.4" },
    { path: "/disclaimer/", freq: "monthly", prio: "0.3" },
    { path: "/privacy/", freq: "monthly", prio: "0.3" },
  ];

  await Promise.all([
    writePage("sitemap-core.xml", buildSitemapXml(site.baseUrl, coreUrls, site.datasetUpdated)),
    writePage("sitemap-passports.xml", buildSitemapXml(site.baseUrl, passportUrls, site.datasetUpdated)),
    writePage("sitemap-destinations.xml", buildSitemapXml(site.baseUrl, destinationUrls, site.datasetUpdated)),
    writePage("sitemap-pairs.xml", buildSitemapXml(site.baseUrl, pairUrls, site.datasetUpdated)),
    writePage(
      "sitemap-index.xml",
      buildSitemapIndexXml(
        site.baseUrl,
        ["sitemap-core.xml", "sitemap-passports.xml", "sitemap-destinations.xml", "sitemap-pairs.xml"],
        site.datasetUpdated
      )
    ),
    writePage(
      "robots.txt",
      `User-agent: *
Allow: /

Sitemap: ${site.baseUrl}/sitemap-index.xml
`
    ),
  ]);

  const elapsed = ((performance.now() - t0) / 1000).toFixed(2);
  console.log(
    `Built ${site.brandName} in ${elapsed}s -> ${OUT_DIR}\n` +
      `  Core pages: 7 (incl. 404)\n` +
      `  Passport hubs: ${passportUrls.length}\n` +
      `  Destination hubs: ${destinationUrls.length}\n` +
      `  Pair pages: ${pairUrls.length}\n` +
      `  Total HTML pages: ${7 + passportUrls.length + destinationUrls.length + pairUrls.length}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
