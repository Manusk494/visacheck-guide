// HTML templates, SEO helpers, JSON-LD generators, and contextual content builders

export const STATUS_META = {
  "visa free": {
    key: "visa free",
    label: "Visa-Free",
    shortLabel: "Visa-Free",
    cssClass: "badge-vf",
    needsVisaHelp: false,
    summary: (p, d, days) =>
      days
        ? `${p} passport holders can enter ${d} without a visa for stays up to ${days} days.`
        : `${p} passport holders can enter ${d} without a visa.`,
    actionText: "No visa required before departure (check passport validity and any digital arrival card rules).",
    checklist: (p, d, days) => [
      `Valid ${p} passport — most destinations require at least 6 months of remaining validity beyond your return date and 1–2 blank pages.`,
      days
        ? `Stay within the ${days}-day visa-free allowance (overstaying can lead to fines or entry bans).`
        : `Verify the maximum permitted visa-free stay with ${d}'s official immigration website before booking.`,
      `Proof of onward or return travel and accommodation details for ${d}, which border officers may ask to see.`,
      `Check whether ${d} requires a free digital arrival card, tourist card, or customs declaration prior to landing.`,
      `Travel medical insurance and mobile data (eSIM) ready before departure.`,
    ],
  },
  "visa on arrival": {
    key: "visa on arrival",
    label: "Visa on Arrival",
    shortLabel: "Visa on Arrival",
    cssClass: "badge-voa",
    needsVisaHelp: true,
    summary: (p, d, days) =>
      days
        ? `${p} passport holders can obtain a Visa on Arrival in ${d} for stays up to ${days} days (an e-Visa option may also be available).`
        : `${p} passport holders can obtain a Visa on Arrival upon landing in ${d} (an e-Visa option may also be available).`,
    actionText: "Obtain a visa at the port of entry (or apply online in advance if an e-Visa option is supported).",
    checklist: (p, d, days) => [
      `Valid ${p} passport with at least 6 months validity and blank pages for the entry stamp/sticker.`,
      `Verify which airports or land borders in ${d} issue Visa on Arrival, and check whether applying for an e-Visa online saves queue time.`,
      `Bring accepted payment for the VOA fee (USD/EUR cash or card depending on ${d}'s border counter rules) and a recent passport photo if required.`,
      days
        ? `Plan your itinerary within the ${days}-day permitted stay.`
        : `Confirm the exact Visa on Arrival duration and extension rules with ${d}'s immigration authority.`,
      `Confirmed return/onward ticket, hotel booking, and proof of sufficient funds.`,
    ],
  },
  "eta": {
    key: "eta",
    label: "eTA Required",
    shortLabel: "eTA",
    cssClass: "badge-eta",
    needsVisaHelp: true,
    summary: (p, d, days) =>
      days
        ? `${p} passport holders need an Electronic Travel Authorization (eTA) before traveling to ${d}, typically allowing stays up to ${days} days.`
        : `${p} passport holders must obtain an Electronic Travel Authorization (eTA) online before boarding a flight to ${d}.`,
    actionText: "Apply online for an Electronic Travel Authorization (eTA / ESTA / eVisitor) before departure.",
    checklist: (p, d, days) => [
      `Apply for ${d}'s official Electronic Travel Authorization (eTA) online at least 72 hours (ideally 1–2 weeks) before departure.`,
      `Ensure your ${p} passport is an electronic/biometric passport if required — the eTA is usually linked digitally to your passport number.`,
      days
        ? `Respect the ${days}-day maximum stay per visit under ${d}'s eTA rules.`
        : `Confirm the permitted stay length and validity window on your approved eTA confirmation.`,
      `Airlines check eTA approval at check-in; keep a digital and printed copy of your authorization number.`,
      `Carry return ticket details, accommodation address in ${d}, and travel medical insurance.`,
    ],
  },
  "e-visa": {
    key: "e-visa",
    label: "e-Visa Required",
    shortLabel: "e-Visa",
    cssClass: "badge-evisa",
    needsVisaHelp: true,
    summary: (p, d, days) =>
      days
        ? `${p} passport holders must obtain an electronic visa (e-Visa) online before traveling to ${d} (permitted stay up to ${days} days).`
        : `${p} passport holders must apply for and receive an electronic visa (e-Visa) online before traveling to ${d}.`,
    actionText: "Submit an online e-Visa application and wait for approval before traveling.",
    checklist: (p, d, days) => [
      `Submit your ${d} e-Visa application online well in advance (recommended 2–4 weeks before departure to allow for processing delays).`,
      `Prepare digital copies of your ${p} passport bio page, a compliant passport photo, travel itinerary, and accommodation booking.`,
      `Print a physical copy of your approved e-Visa PDF to present at airline check-in and ${d} border control.`,
      days
        ? `Verify both the e-Visa entry window and the ${days}-day stay limit once you arrive.`
        : `Verify the approved entry window, single vs. multiple entry terms, and permitted stay on your e-Visa.`,
      `Ensure your port of arrival in ${d} is an approved e-Visa entry point.`,
    ],
  },
  "visa required": {
    key: "visa required",
    label: "Visa Required",
    shortLabel: "Visa Required",
    cssClass: "badge-vr",
    needsVisaHelp: true,
    summary: (p, d, days) =>
      days
        ? `${p} passport holders need a visa obtained before travel to enter ${d} (typical stay up to ${days} days once approved).`
        : `${p} passport holders must apply for a visa in advance through an embassy, consulate, or authorized visa center before traveling to ${d}.`,
    actionText: "Apply for a visa in advance via an embassy, consulate, or authorized visa application center.",
    checklist: (p, d, days) => [
      `Contact the nearest embassy, consulate, or authorized visa application center for ${d} to confirm current document requirements and appointment wait times.`,
      `Start the application 4–8 weeks before travel — embassy visas may require biometric appointments and original passport submission.`,
      `Typical supporting documents include: valid ${p} passport (6+ months validity), completed application form, photos, bank statements, flight reservation, and hotel or invitation letter.`,
      days
        ? `Note that approved tourist stays are commonly up to ${days} days, subject to the consulate's decision.`
        : `Check the exact validity dates and single/multiple entry conditions printed on your visa sticker before flying.`,
      `Many embassies require proof of travel medical insurance covering your entire stay in ${d}.`,
    ],
  },
  "no admission": {
    key: "no admission",
    label: "No Admission",
    shortLabel: "No Admission",
    cssClass: "badge-na",
    needsVisaHelp: false,
    summary: (p, d) =>
      `Entry to ${d} is currently listed as not permitted for ${p} passport holders under standard travel rules.`,
    actionText: "Entry is generally restricted. Contact official diplomatic or immigration authorities directly for any special exemptions.",
    checklist: (p, d) => [
      `Do not book non-refundable flights to ${d} using a ${p} passport without written confirmation from ${d}'s official immigration or foreign ministry.`,
      `Check whether diplomatic, humanitarian, dual-citizenship, or transit exemptions apply to your situation.`,
      `Consult your own government's official travel advisory for ${d}.`,
    ],
  },
};

export function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function slugify(name) {
  return name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatDateReadable(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${months[(m || 1) - 1]} ${d}, ${y}`;
}

export function partnerHref(partner) {
  return partner.affiliateUrl && partner.affiliateUrl.trim() ? partner.affiliateUrl.trim() : partner.url;
}

export function renderGa4(site) {
  const id = (site.ga4MeasurementId || "").trim();
  if (!id) return "";
  return `
  <script async src="https://www.googletagmanager.com/gtag/js?id=${esc(id)}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${esc(id)}');
  </script>`;
}

export function renderSiteVerification(site) {
  const token = (site.googleSiteVerification || "").trim();
  if (!token) return "";
  return `\n  <meta name="google-site-verification" content="${esc(token)}" />`;
}

export function renderCloudflareAnalytics(site) {
  const token = (site.cloudflareAnalyticsToken || "").trim();
  if (!token) return "";
  return "\n  <script defer src=\"https://static.cloudflareinsights.com/beacon.min.js\" data-cf-beacon='{\"token\": \"" + esc(token) + "\"}'></script>";
}

export function renderTravelpayoutsDrive(site) {
  const snippet = (site.travelpayoutsDriveScript || "").trim();
  if (!snippet) return "";
  return "\n  " + snippet;
}

export function renderJsonLd(objects) {
  return objects
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join("\n  ");
}

export function breadcrumbSchema(site, items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${site.baseUrl}${item.path}`,
    })),
  };
}

export function renderAffiliatesBlock({ status, destinationName, affiliates }) {
  if (status === "no admission") {
    return `
    <section class="card advisory-box" aria-label="Travel Advisory">
      <h2>Important Entry Restriction Notice</h2>
      <p>Because entry to ${esc(destinationName)} is currently listed as restricted for this passport, we do not recommend standard tourist visa services. Please verify directly with official government or consular authorities.</p>
    </section>`;
  }

  const meta = STATUS_META[status] || STATUS_META["visa required"];
  const p = affiliates.partners;
  const cards = [];

  if (meta.needsVisaHelp && p.ivisa?.enabled) {
    cards.push({
      ...p.ivisa,
      featured: true,
      contextNote: `Recommended for ${meta.label.toLowerCase()} routes to ${destinationName}.`,
    });
  }
  if (p.airalo?.enabled) {
    cards.push({
      ...p.airalo,
      featured: false,
      contextNote: `Instant mobile data when you land in ${destinationName}.`,
    });
  }
  if (p.saily?.enabled) {
    cards.push({
      ...p.saily,
      featured: false,
      contextNote: `Compare prepaid eSIM data options for ${destinationName}.`,
    });
  }
  if (p.safetywing?.enabled) {
    cards.push({
      ...p.safetywing,
      featured: false,
      contextNote: `Medical & travel protection for international trips to ${destinationName}.`,
    });
  }

  if (!cards.length) return "";

  return `
  <section class="card affiliate-section" aria-label="Travel Preparation Resources">
    <div class="section-head">
      <h2>Next Steps for Your Trip to ${esc(destinationName)}</h2>
      <p class="disclosure">${esc(affiliates.disclosureShort)}</p>
    </div>
    <div class="partner-grid">
      ${cards
        .map(
          (c) => `
      <article class="partner-card${c.featured ? " partner-featured" : ""}">
        <span class="partner-badge">${esc(c.badge)}</span>
        <h3>${esc(c.name)}</h3>
        <p>${esc(c.description)}</p>
        <p class="partner-note">${esc(c.contextNote)}</p>
        <a class="btn ${c.featured ? "btn-primary" : "btn-secondary"}" href="${esc(partnerHref(c))}" target="_blank" rel="noopener noreferrer sponsored nofollow">${esc(c.cta)} &rarr;</a>
      </article>`
        )
        .join("")}
    </div>
  </section>`;
}

export function renderLayout({
  site,
  title,
  description,
  canonicalPath,
  bodyHtml,
  jsonLd = [],
  includeAppScript = false,
  ogType = "website",
}) {
  const canonicalUrl = `${site.baseUrl}${canonicalPath}`;
  const ogImage = `${site.baseUrl}${site.defaultOgImage}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">${renderSiteVerification(site)}
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonicalUrl)}">
  <meta property="og:type" content="${esc(ogType)}">
  <meta property="og:site_name" content="${esc(site.brandName)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonicalUrl)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <link rel="stylesheet" href="/assets/styles.css">
  ${jsonLd.length ? renderJsonLd(jsonLd) : ""}${renderGa4(site)}${renderCloudflareAnalytics(site)}${renderTravelpayoutsDrive(site)}
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <a class="brand" href="/">
        <span class="brand-mark" aria-hidden="true">&#9992;</span>
        <span>${esc(site.brandName)}</span>
      </a>
      <nav class="site-nav" aria-label="Primary Navigation">
        <a href="/">Visa Checker</a>
        <a href="/passports/">Passports</a>
        <a href="/destinations/">Destinations</a>
        <a href="/guides/">Guides</a>
        <a href="/about/">About</a>
      </nav>
    </div>
  </header>
  <main class="container main-content">
    ${bodyHtml}
  </main>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <strong>${esc(site.brandName)}</strong>
        <p class="footer-note">Informational travel visa requirements compiled from <a href="${esc(site.dataSourceUrl)}" target="_blank" rel="noopener noreferrer">${esc(site.dataSourceName)}</a> (snapshot: ${esc(formatDateReadable(site.datasetUpdated))}). Always verify current entry rules with official government or embassy sources before traveling.</p>
      </div>
      <div class="footer-links">
        <a href="/passports/">All 199 Passports</a>
        <a href="/destinations/">All 199 Destinations</a>
        <a href="/guides/">Travel Guides (ESTA, ETA, ETIAS &amp; more)</a>
        <a href="/about/">About &amp; Methodology</a>
        <a href="/disclaimer/">Disclaimer &amp; Affiliate Disclosure</a>
        <a href="/privacy/">Privacy Policy</a>
      </div>
    </div>
  </footer>
  ${includeAppScript ? '<script src="/assets/visa-data.js" defer></script>\n  <script src="/assets/app.js" defer></script>' : '<script src="/assets/app.js" defer></script>'}
</body>
</html>
`;
}
