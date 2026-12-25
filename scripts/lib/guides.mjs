// High-intent English SEO guides (/guides/) for VisaCheck Guide.
// Facts below were checked against official government sources on December 25, 2026 (see "sources" of each guide).

import { breadcrumbSchema, esc, partnerHref, renderAffiliatesBlock, renderLayout } from "./templates.mjs";

export const GUIDES_REVIEWED = "2026-12-25";
const REVIEWED_LABEL = "December 25, 2026";

const REL_AFF = 'target="_blank" rel="noopener noreferrer sponsored nofollow"';
const REL_EXT = 'target="_blank" rel="noopener noreferrer"';

function ext(url, label) {
  return '<a href="' + esc(url) + '" ' + REL_EXT + ">" + esc(label) + "</a>";
}

function table(rows) {
  return (
    '<table class="facts-table"><tbody>' +
    rows.map(([k, v]) => "<tr><th>" + k + "</th><td>" + v + "</td></tr>").join("") +
    "</tbody></table>"
  );
}

function checklist(items) {
  return '<ul class="checklist">' + items.map((i) => "<li>" + i + "</li>").join("") + "</ul>";
}

function chips(links) {
  return (
    '<div class="link-grid">' +
    links
      .map(([href, label]) => '<a class="link-chip" href="' + esc(href) + '"><span>' + label + "</span><span>&rarr;</span></a>")
      .join("") +
    "</div>"
  );
}

function sourcesList(sources) {
  return (
    '<ul class="checklist">' +
    sources.map(([url, label]) => "<li>" + ext(url, label) + "</li>").join("") +
    "</ul>"
  );
}

function esimComparison(affiliates) {
  const p = affiliates.partners;
  const saily = partnerHref(p.saily);
  const airalo = partnerHref(p.airalo);
  return (
    '<div class="table-wrap"><table class="data-table"><thead><tr><th>Feature</th><th>Saily</th><th>Airalo</th></tr></thead><tbody>' +
    "<tr><td>Who is behind it</td><td>Built by the company behind NordVPN</td><td>Airalo, an eSIM marketplace selling local, regional and global data plans</td></tr>" +
    "<tr><td>Plan types</td><td>Local, regional (e.g. Europe) and global data plans, from 1 GB to unlimited plans</td><td>Local, regional and global data packages for individual destinations and regions</td></tr>" +
    "<tr><td>Reusing the eSIM</td><td>One Saily eSIM can be topped up and reused: add new destinations without installing a new eSIM each trip</td><td>Buy packages on the Airalo website or in the Airalo app; validity depends on the package and usually starts when the eSIM connects to a supported network at the destination</td></tr>" +
    "<tr><td>Extras</td><td>Optional US phone number for calls and texts (identity verification required after purchase)</td><td>In-app and web purchase, help center with iOS/Android setup guides</td></tr>" +
    "<tr><td>Check plans</td><td>" +
    '<a href="' + esc(saily) + '" ' + REL_AFF + ">See Saily plans</a>" +
    "</td><td>" +
    '<a href="' + esc(airalo) + '" ' + REL_AFF + ">See Airalo plans</a>" +
    "</td></tr>" +
    "</tbody></table></div>"
  );
}

export const GUIDES = [
  {
    slug: "us-esta",
    navTitle: "US ESTA Travel Authorization",
    title: "US ESTA Guide 2026: Fee, Validity & Visa Waiver Program Rules",
    h1: "US ESTA Travel Authorization Guide (2026)",
    description:
      "How the US ESTA works in 2026: the $40.62 fee, two-year validity, 90-day Visa Waiver Program stays, e-Passport rules, and how to avoid third-party fees.",
    summary: "Fee, validity, eligibility and application tips for the Electronic System for Travel Authorization.",
    affiliateStatus: "eta",
    affiliateDest: "the United States",
    sections: () => [
      [
        "What is ESTA?",
        "<p>The Electronic System for Travel Authorization (ESTA) is the automated system used by U.S. Customs and Border Protection (CBP) to decide whether a traveler from a Visa Waiver Program (VWP) country may travel to the United States without a visa. The VWP lets citizens of 42 countries visit the U.S. for business or tourism for stays of up to 90 days without a visa.</p>" +
          "<p>An approved ESTA is <strong>not a visa</strong> and does not guarantee admission: a CBP officer decides admissibility when you arrive. Eligible travelers must have ESTA approval before boarding a carrier to the United States. Travelers who already hold a valid U.S. visa generally do not need an ESTA.</p>",
      ],
      [
        "ESTA at a glance (2026)",
        table([
          ["Official fee (FY 2027)", "<strong>US$40.62</strong> per approved travel authorization (a US$10.62 processing fee plus a US$30 authorization fee)"],
          ["If the application is denied", "US$10.62 (the processing / cost-recovery portion only)"],
          ["Validity", "Generally <strong>2 years</strong>, or until your passport expires, whichever comes first"],
          ["Permitted stay", "Multiple visits of up to <strong>90 days</strong> each under the Visa Waiver Program"],
          ["Passport", "Must be an <strong>e-Passport</strong> with an embedded electronic chip"],
          ["When to apply", "Any time before travel; CBP recommends applying as soon as you start planning, preferably before buying tickets"],
        ]),
      ],
      [
        "How much does ESTA cost in 2026?",
        "<p>Under the fee schedule set by H.R. 1, CBP adjusts part of the ESTA fee for inflation each fiscal year. In its notice of FY 2027 inflation adjustments, CBP set the ESTA fee at <strong>US$40.62</strong> per travel authorization (US$17 + US$10.62 + US$13), effective for FY 2027 from October 2026. If the application is denied, only the US$10.62 cost-recovery fee applies. CBP's ESTA FAQ describes the same amounts as a US$10.62 processing fee plus an additional US$30 authorization fee if approved.</p>" +
          "<p>CBP warns that third-party websites charge extra fees to submit ESTA applications on your behalf. If you used one, CBP suggests checking your application number on the official U.S. government site to confirm the authorization is in its system.</p>",
      ],
      [
        "Who needs an ESTA?",
        checklist([
          "Citizens of the 42 Visa Waiver Program countries traveling to the U.S. for business or tourism for 90 days or less.",
          "You need an e-Passport (look for the international e-Passport symbol on the cover).",
          "For UK citizens, only passports indicating <em>British Citizen</em> qualify for the VWP.",
          "Each traveler needs an approved authorization for the passport they will use; a new passport means a new ESTA application.",
          "If you are not eligible for the VWP, you generally need a visa from a U.S. embassy or consulate instead.",
        ]),
      ],
      [
        "When do you need a new ESTA?",
        checklist([
          "You are issued a new passport.",
          "You change your name.",
          "Your country of citizenship changes.",
          "Your circumstances change in a way that affects your answers to the ESTA eligibility questions.",
        ]),
      ],
    ],
    faqs: [
      { q: "How much is the US ESTA fee in 2026?", a: "For FY 2027, CBP set the ESTA fee at US$40.62 per approved travel authorization: a US$10.62 processing fee plus a US$30 authorization fee. If the application is denied, the fee is US$10.62." },
      { q: "How long is an ESTA valid?", a: "An approved ESTA is generally valid for two years, or until the passport expires, whichever comes first, and allows multiple visits of up to 90 days each." },
      { q: "Is an ESTA a visa?", a: "No. An ESTA is a travel authorization for Visa Waiver Program travel. It is not a visa and does not guarantee admission; a CBP officer decides admissibility on arrival." },
      { q: "Do I need an e-Passport for ESTA?", a: "Yes. To travel under the Visa Waiver Program you must have an electronic passport with an embedded chip containing biometric information." },
    ],
    related: [
      ["/destination/united-states/", "Entry rules for the United States"],
      ["/visa/uruguay-to-united-states/", "Uruguay to United States"],
      ["/visa/argentina-to-united-states/", "Argentina to United States"],
      ["/visa/brazil-to-united-states/", "Brazil to United States"],
      ["/visa/united-kingdom-to-united-states/", "United Kingdom to United States"],
      ["/guides/uk-eta/", "UK ETA guide"],
      ["/guides/international-esim-guide/", "International travel eSIM guide"],
    ],
    sources: [
      ["https://www.cbp.gov/travel/international-visitors/esta", "CBP — Electronic System for Travel Authorization (ESTA)"],
      ["https://www.cbp.gov/travel/international-visitors/esta/frequently-asked-questions-about-visa-waiver-program-vwp-and-electronic-system-travel", "CBP — FAQ about the Visa Waiver Program and ESTA"],
      ["https://www.cbp.gov/travel/international-visitors/visa-waiver-program", "CBP — Visa Waiver Program"],
      ["https://www.cbp.gov/sites/default/files/2026-10/26_1014_bulletin_vol_60_no_32.pdf", "CBP Bulletin — FY 2027 adjustments for inflation to HR-1 fees (ESTA)"],
      ["https://esta.cbp.dhs.gov/", "Official ESTA application website"],
    ],
  },
  {
    slug: "uk-eta",
    navTitle: "UK Electronic Travel Authorisation (ETA)",
    title: "UK ETA Guide 2026: £20 Fee, Who Needs It & How to Apply",
    h1: "UK Electronic Travel Authorisation (ETA) Guide (2026)",
    description:
      "UK ETA explained for 2026: the £20 fee, 2-year validity, stays up to 6 months, who needs one (including airside-exit transit), decision times, and recent nationality changes.",
    summary: "Cost, validity, eligibility, transit rules and application steps for the UK ETA.",
    affiliateStatus: "eta",
    affiliateDest: "the United Kingdom",
    sections: () => [
      [
        "What is the UK ETA?",
        "<p>An electronic travel authorisation (ETA) lets eligible visitors travel to the UK, Jersey, Guernsey or the Isle of Man for up to 6 months, for tourism, visiting family or certain other reasons. Most visitors need an ETA or a visa, depending on nationality and the purpose of the trip. An ETA does not guarantee entry.</p>",
      ],
      [
        "UK ETA at a glance (2026)",
        table([
          ["Fee", "<strong>£20</strong> to apply online or through the UK ETA app (non-refundable)"],
          ["Validity", "<strong>2 years</strong>, or until your passport expires, whichever is sooner; multiple trips allowed"],
          ["Permitted stay", "Up to <strong>6 months</strong> per visit"],
          ["Decision time", "Usually by email within a day, but it can take up to <strong>3 working days</strong>"],
          ["Linked to", "The passport you applied with; you only need to show that passport when you travel"],
          ["Who", "Each traveler, including babies and children, needs their own ETA"],
        ]),
      ],
      [
        "Who needs a UK ETA?",
        "<p>You usually need an ETA rather than a visa if you are from Europe, the USA, Australia, Canada or certain other countries. GOV.UK publishes the list of nationalities that can apply for an ETA (last updated April 9, 2026). You do <strong>not</strong> need an ETA if, for example, you are a British or Irish citizen, you have a UK visa, or you have permission to live, work or study in the UK.</p>" +
          checklist([
            "<strong>Transit:</strong> you need an ETA if you pass through UK passport control before continuing your journey. You do not need one if you transit without passing through border control (airside) — check with your airline if unsure.",
            "<strong>Recent changes:</strong> nationals of Nicaragua and St Lucia can no longer get an ETA (since March 5, 2026); Nauru (December 2025), Botswana (October 2025), Trinidad and Tobago (March 2025) and Colombia (November 2024) were also removed.",
            "<strong>Crown Dependencies:</strong> since April 9, 2026, an ETA can be used to travel to Jersey, Guernsey and the Isle of Man as well as the UK.",
            "Dual British or Irish citizens cannot get an ETA and should travel with proof of their British or Irish citizenship.",
          ]),
      ],
      [
        "How to apply",
        checklist([
          "Apply only through the official GOV.UK website or the official UK ETA app. GOV.UK warns that other websites may charge more and that some imitate government services.",
          "Have ready: the passport you will travel with, an email address, and a credit/debit card, Apple Pay or Google Pay.",
          "You will upload or take a photo of the passport and a photo of the applicant's face.",
          "Wait for the confirmation email with your 16-digit ETA reference number before traveling to the UK.",
          "There is no refund after you apply; if an application is rejected or details change, you need to apply again.",
        ]),
      ],
    ],
    faqs: [
      { q: "How much does a UK ETA cost in 2026?", a: "GOV.UK lists the ETA fee as £20, payable online or through the UK ETA app. The fee is not refundable, and other websites may charge more." },
      { q: "How long is a UK ETA valid?", a: "An ETA lasts for 2 years or until your passport expires, whichever is sooner. You can travel to the UK as many times as you want while it is valid, for stays of up to 6 months." },
      { q: "How long does a UK ETA decision take?", a: "You will usually get a decision by email within a day, but it can take up to 3 working days. You must wait for the confirmation email before traveling." },
      { q: "Do I need a UK ETA to transit through a UK airport?", a: "You need an ETA if you pass through passport control at a UK airport before continuing your onward journey. You do not need one if you transit without passing through border control." },
    ],
    related: [
      ["/destination/united-kingdom/", "Entry rules for the United Kingdom"],
      ["/visa/uruguay-to-united-kingdom/", "Uruguay to United Kingdom"],
      ["/visa/argentina-to-united-kingdom/", "Argentina to United Kingdom"],
      ["/visa/united-states-to-united-kingdom/", "United States to United Kingdom"],
      ["/visa/canada-to-united-kingdom/", "Canada to United Kingdom"],
      ["/guides/us-esta/", "US ESTA guide"],
      ["/guides/etias-europe/", "ETIAS Europe guide"],
    ],
    sources: [
      ["https://www.gov.uk/eta", "GOV.UK — Get an ETA to visit the UK (overview)"],
      ["https://www.gov.uk/eta/apply", "GOV.UK — Apply for an ETA"],
      ["https://www.gov.uk/guidance/check-when-you-can-get-an-electronic-travel-authorisation-eta", "GOV.UK — Check if you can get an ETA (nationality list)"],
      ["https://www.gov.uk/eta/when-not-need-eta", "GOV.UK — When you do not need an ETA"],
    ],
  },
  {
    slug: "etias-europe",
    navTitle: "ETIAS Europe Travel Authorization",
    title: "ETIAS Europe 2026: Current Status, €20 Fee & Who Will Need It",
    h1: "ETIAS Europe Travel Authorization Guide (2026 Status)",
    description:
      "ETIAS status as of December 2026: the official EU site says ETIAS is not yet in operation. Planned €20 fee, 3-year validity, 90/180-day stays, and the 30 European countries covered.",
    summary: "Current launch status, planned fee, validity and eligibility for the European travel authorization.",
    affiliateStatus: "eta",
    affiliateDest: "Europe's ETIAS countries",
    sections: () => [
      [
        "Current status: ETIAS is not in operation yet",
        '<section class="card advisory-box" aria-label="ETIAS status notice"><p style="margin:0;"><strong>Status checked on ' +
          REVIEWED_LABEL +
          ':</strong> the official EU ETIAS website states that <em>"ETIAS is currently not in operation and no applications for travel authorisations are collected at this point"</em> and that the European Union will announce the specific start date several months before launch. Until then, visa-exempt travelers do not need an ETIAS to visit Europe. Be wary of third-party sites offering to sell ETIAS applications now.</p></section>' +
          "<p>An earlier official ETIAS news item (July 20, 2025) said visa-exempt travelers would be required to apply for ETIAS starting from the last quarter of 2026. As of December 25, 2026, the official site still reports that ETIAS is not operating and gives no start date.</p>",
      ],
      [
        "What is ETIAS?",
        "<p>The European Travel Information and Authorisation System (ETIAS) is the travel authorization for visa-exempt nationals entering 30 European countries for short stays. It is linked to the traveler's passport and does not guarantee entry; border guards verify that you meet the entry conditions on arrival.</p>",
      ],
      [
        "ETIAS at a glance (planned rules)",
        table([
          ["Status (Dec 25, 2026)", "<strong>Not in operation</strong>; no applications collected; start date to be announced months in advance"],
          ["Fee", "<strong>EUR 20</strong>; applicants under 18 or over 70 are exempt, as are qualifying family members of EU nationals"],
          ["Validity", "Up to <strong>3 years</strong>, or until the passport used in the application expires, whichever comes first"],
          ["Permitted stay", "Short stays of up to <strong>90 days in any 180-day period</strong>"],
          ["Processing", "Most applications within minutes; otherwise a decision within 4 days (extendable to 14 or 30 days in specific cases)"],
          ["Where to apply", "The official ETIAS website or the official ETIAS mobile app (once launched)"],
        ]),
      ],
      [
        "Which countries require ETIAS?",
        "<p>30 European countries: Austria, Belgium, Bulgaria, Croatia, Cyprus, Czechia, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Italy, Latvia, Liechtenstein, Lithuania, Luxembourg, Malta, Netherlands, Norway, Poland, Portugal, Romania, Slovakia, Slovenia, Spain, Sweden and Switzerland.</p>" +
          "<p>Nationals of visa-exempt countries and territories — including Argentina, Australia, Brazil, Canada, Chile, Colombia, Japan, Mexico, New Zealand, Paraguay, Singapore, South Korea, the United Arab Emirates, the United Kingdom, the United States and Uruguay — will need an ETIAS for short stays once it starts. Nationals of the European countries requiring ETIAS, and of Ireland, do not need one.</p>",
      ],
      [
        "What you will need to apply",
        checklist([
          "A valid travel document to which a visa may be affixed; it should not expire in less than three months and should not be older than 10 years.",
          "A payment card for the EUR 20 fee (unless exempt).",
          "Personal information, travel document details, education and occupation, intended travel, and answers about criminal convictions, travel to conflict zones and recent orders to leave a country.",
          "Applications for minors must be submitted by a parent or legal guardian.",
        ]),
      ],
    ],
    faqs: [
      { q: "Is ETIAS in operation in December 2026?", a: "No. As of December 25, 2026, the official EU ETIAS website states that ETIAS is currently not in operation and no applications are collected. The EU will announce the start date several months before launch." },
      { q: "How much will ETIAS cost?", a: "The ETIAS application fee is EUR 20. Applicants under 18 or above 70 years of age are exempt from payment, as are qualifying family members of EU nationals." },
      { q: "How long will an ETIAS be valid?", a: "An ETIAS travel authorization is valid for up to three years or until the travel document used in the application expires, whichever comes first, for short stays of up to 90 days in any 180-day period." },
      { q: "Do Uruguayans or Argentines need ETIAS?", a: "Uruguay and Argentina are on the official list of visa-exempt countries whose nationals will need an ETIAS for short stays in the 30 European countries once ETIAS starts operating. Until then, no ETIAS is required." },
    ],
    related: [
      ["/destination/spain/", "Entry rules for Spain"],
      ["/destination/france/", "Entry rules for France"],
      ["/destination/italy/", "Entry rules for Italy"],
      ["/visa/uruguay-to-spain/", "Uruguay to Spain"],
      ["/visa/argentina-to-france/", "Argentina to France"],
      ["/visa/argentina-to-italy/", "Argentina to Italy"],
      ["/guides/schengen-travel-insurance/", "Schengen travel insurance requirements"],
      ["/guides/uk-eta/", "UK ETA guide"],
    ],
    sources: [
      ["https://travel-europe.europa.eu/etias", "Official ETIAS website — European Union"],
      ["https://travel-europe.europa.eu/etias/what-etias_en", "Official ETIAS website — What is ETIAS"],
      ["https://travel-europe.europa.eu/etias/who-should-apply_en", "Official ETIAS website — Who should apply"],
      ["https://travel-europe.europa.eu/etias/what-you-need-apply", "Official ETIAS website — What you need to apply (fee and exemptions)"],
      ["https://travel-europe.europa.eu/etias/about-etias/news-corner/ETIAS-will-cost-EUR-20", "Official ETIAS website — ETIAS will cost EUR 20 (July 2025)"],
    ],
  },
  {
    slug: "japan-evisa",
    navTitle: "Japan eVisa",
    title: "Japan eVisa Guide 2026: Eligibility, Fees After July 2026 & How It Works",
    h1: "Japan eVisa Guide (2026)",
    description:
      "Japan eVisa explained for 2026: who can apply online, single-entry tourism stays up to 90 days, the visa issuance notice rule, and visa fees revised on July 1, 2026.",
    summary: "Eligibility by residence, visa types, fees and the online application flow for the JAPAN eVISA.",
    affiliateStatus: "e-visa",
    affiliateDest: "Japan",
    sections: () => [
      [
        "What is the JAPAN eVISA?",
        "<p>Foreign nationals who wish to travel to Japan for tourism for a short-term period can apply for a visa online and receive an electronic visa (eVISA) through the JAPAN eVISA system, operated under the Ministry of Foreign Affairs of Japan (MOFA). Many nationalities are exempt from short-term visas for Japan and do not need an eVisa at all — use the visa checker to see the rule for your passport.</p>",
      ],
      [
        "Japan eVisa at a glance (2026)",
        table([
          ["Visa type", "Single-entry short-term stay visa for <strong>tourism</strong>, up to <strong>90 days</strong> (shorter periods apply to some nationalities)"],
          ["Who can apply", "Depends on your nationality and country/region of residence (list updated May 15, 2026)"],
          ["Passport", "Only ordinary passport holders can apply through the JAPAN eVISA website"],
          ["Arrival", "By air, or by sea only on international scheduled passenger ferries between Japan and Busan or Shanghai"],
          ["Fee (from July 1, 2026)", "Single-entry visa: about <strong>¥15,000</strong>; multiple-entry: about <strong>¥30,000</strong> (Japanese-yen equivalent, paid in local currency)"],
          ["At the airport", "Show the \"Visa issuance notice\" online; PDF, screenshot or printed copies are not accepted"],
        ]),
      ],
      [
        "Who can use the JAPAN eVISA system?",
        "<p>As of May 15, 2026, according to MOFA:</p>" +
          checklist([
            "<strong>Apply directly on the JAPAN eVISA website:</strong> foreign nationals residing in Australia, Brazil, Cambodia, Canada, Saudi Arabia, South Africa, Taiwan, the United Kingdom or the U.S.A., except those exempt from short-term visas.",
            "<strong>Apply through an accredited agency:</strong> Chinese nationals residing in China; Philippine nationals residing in the Philippines and Vietnamese nationals residing in Vietnam on packaged tours by designated agencies; and residents of Hong Kong, India, Indonesia, Macau, Mongolia, the Republic of Korea (except the jurisdiction of the Consulate General in Jeju), Singapore and the United Arab Emirates.",
            "Applicants may be asked to appear in person for an interview at the Japanese overseas establishment responsible for their place of residence.",
            "For other purposes or long-term stays, apply at the Japanese embassy or consulate with jurisdiction over your residence; in that case a visa sticker is placed in your passport.",
          ]),
      ],
      [
        "Visa fees since July 1, 2026",
        "<p>MOFA states that the government ordinance on consular fees was revised effective July 1, 2026. For applications accepted on or after that date, the fee is about <strong>¥15,000</strong> for a single-entry visa and about <strong>¥30,000</strong> for a multiple-entry visa (Japanese-yen equivalent), paid in the currency of the country where the embassy or consulate is located. Fees may be waived or differ depending on the purpose of visit and nationality, and no fee is charged if the visa is not issued.</p>" +
          "<p>On the eVISA website, the fee is paid online by credit card after you receive the examination result and fee notification; the eVISA is issued after payment (or automatically if no fee applies).</p>",
      ],
      [
        "How the online application works",
        checklist([
          "Verify which visa you need and the documents to submit (tourism: up to 90 days, no paid activities).",
          "Enter your application information on the JAPAN eVISA website.",
          "Receive the examination result at your registered email address.",
          "Pay the visa fee online by credit card if required.",
          "Complete the eVISA issuance procedure and be ready to display the Visa issuance notice online on arrival.",
          "Beware of fraudulent websites imitating the JAPAN eVISA website; incomplete applications are cancelled without processing.",
        ]),
      ],
    ],
    faqs: [
      { q: "How much does a Japan visa cost in 2026?", a: "For applications accepted on or after July 1, 2026, MOFA lists the fee as about ¥15,000 for a single-entry visa and about ¥30,000 for a multiple-entry visa (Japanese-yen equivalent), paid in local currency. Fees can be waived or differ by nationality and purpose." },
      { q: "What type of visa is issued through the JAPAN eVISA?", a: "A single-entry short-term stay visa for tourism, for up to 90 days. Shorter stays apply to some nationalities, such as Chinese nationals residing in China (15 or 30 days) and Vietnamese or Philippine nationals on packaged tours (15 days)." },
      { q: "Can I print my Japan eVisa?", a: "Travelers with an eVISA must display the Visa issuance notice at the airport while online. MOFA states that PDF data, screenshots and printed copies are not accepted." },
      { q: "Do visa-exempt visitors need a Japan eVisa?", a: "No. The eVISA is for travelers who need a visa. MOFA excludes people who are exempt from short-term visas from the eVISA application route; check your passport's rule with the visa checker." },
    ],
    related: [
      ["/destination/japan/", "Entry rules for Japan"],
      ["/visa/uruguay-to-japan/", "Uruguay to Japan"],
      ["/visa/argentina-to-japan/", "Argentina to Japan"],
      ["/visa/united-states-to-japan/", "United States to Japan"],
      ["/visa/brazil-to-japan/", "Brazil to Japan"],
      ["/guides/international-esim-guide/", "International travel eSIM guide"],
      ["/guides/us-esta/", "US ESTA guide"],
    ],
    sources: [
      ["https://www.mofa.go.jp/j_info/visit/visa/visaonline.html", "MOFA Japan — The JAPAN eVISA system (electronic visa)"],
      ["https://www.evisa.mofa.go.jp/", "JAPAN eVISA official website"],
      ["https://www.mofa.go.jp/mofaj/toko/visa/tetsuzuki/pagew_000001_02672.html", "MOFA Japan — Visa fees (revised July 1, 2026)"],
      ["https://www.mofa.go.jp/j_info/visit/visa/procedure/fee.html", "MOFA Japan — Visa Fees (English)"],
    ],
  },
  {
    slug: "schengen-travel-insurance",
    navTitle: "Schengen Visa Travel Insurance Requirements",
    title: "Schengen Visa Travel Insurance Requirements 2026: The €30,000 Rule",
    h1: "Schengen Visa Travel Insurance Requirements Guide",
    description:
      "What travel medical insurance a Schengen visa requires: minimum €30,000 coverage, validity across all Member States, repatriation and emergency care, plus visa fees and processing times.",
    summary: "The €30,000 minimum coverage rule, required coverage, and document checklist for Schengen visa applicants.",
    affiliateStatus: "visa required",
    affiliateDest: "the Schengen Area",
    sections: () => [
      [
        "Is travel insurance mandatory for a Schengen visa?",
        "<p>Yes. The European Commission's guidance for Schengen visa applicants lists <em>medical insurance covering emergency medical care, hospitalisation and repatriation (including in the event of death)</em> among the required documents. This applies to travelers who need a short-stay Schengen visa; visa-exempt visitors are not applying for a visa, but travel medical cover is still strongly advisable.</p>",
      ],
      [
        "The €30,000 minimum coverage rule",
        "<p>Article 15 of the EU Visa Code (Regulation (EC) No 810/2009) sets the insurance requirements:</p>" +
          checklist([
            "The insurance must cover expenses for <strong>repatriation for medical reasons, urgent medical attention and/or emergency hospital treatment, or death</strong> during the stay.",
            "It must be valid <strong>throughout the territory of the Member States</strong> and cover the <strong>entire period</strong> of the intended stay or transit.",
            "The <strong>minimum coverage is EUR 30,000</strong>.",
            "Applicants for a visa with more than two entries must prove insurance for the period of their first intended visit and sign a statement that they know they need insurance for later stays.",
            "For a visa with limited territorial validity covering more than one Member State, cover must be valid at least in the Member States concerned.",
          ]),
      ],
      [
        "Schengen visa facts (2026)",
        table([
          ["Minimum insurance coverage", "<strong>EUR 30,000</strong>"],
          ["Insurance must cover", "Emergency medical care, hospitalisation, repatriation (including in case of death)"],
          ["Visa fee", "EUR 90 for adults; EUR 45 for children aged 6–12 (reduced fees for some nationalities)"],
          ["Passport validity", "At least 3 months after the planned departure from the Schengen area"],
          ["Processing time", "Normally 15 days; up to 45 days if further examination is needed"],
        ]),
      ],
      [
        "Checklist before you buy a policy",
        checklist([
          "Confirm the certificate states coverage of at least EUR 30,000.",
          "Check that it is valid in all Schengen Member States, not just your main destination.",
          "Make sure the coverage dates include every day of your intended stay or transit.",
          "Check that emergency medical care, hospitalisation and repatriation (including repatriation of remains) are included.",
          "Ask the consulate or its visa application center which documents it accepts, since additional documents may be requested.",
          "Read the policy wording carefully: not every travel policy automatically meets Schengen visa requirements.",
        ]),
      ],
    ],
    faqs: [
      { q: "What is the minimum travel insurance coverage for a Schengen visa?", a: "The EU Visa Code requires a minimum coverage of EUR 30,000. The insurance must be valid throughout the Member States and cover the entire period of the intended stay or transit." },
      { q: "What must Schengen visa insurance cover?", a: "It must cover expenses for repatriation for medical reasons, urgent medical attention and/or emergency hospital treatment, or death during the stay." },
      { q: "How much does a Schengen visa cost?", a: "The European Commission lists EUR 90 for adults and EUR 45 for children aged 6 to 12, with reduced fees for some nationalities. Visa service centers may charge an additional fee." },
      { q: "How long does a Schengen visa application take?", a: "The normal processing time is 15 days, which may be extended to up to 45 days if a more detailed examination or additional documents are required." },
    ],
    related: [
      ["/destination/spain/", "Entry rules for Spain"],
      ["/destination/france/", "Entry rules for France"],
      ["/destination/germany/", "Entry rules for Germany"],
      ["/visa/brazil-to-spain/", "Brazil to Spain"],
      ["/visa/india-to-france/", "India to France"],
      ["/guides/etias-europe/", "ETIAS Europe guide"],
      ["/guides/international-esim-guide/", "International travel eSIM guide"],
    ],
    sources: [
      ["https://home-affairs.ec.europa.eu/policies/schengen-borders-and-visa/visa-policy/applying-schengen-visa_en", "European Commission — Applying for a Schengen visa"],
      ["https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32009R0810", "EUR-Lex — Regulation (EC) No 810/2009 (Visa Code), Article 15"],
    ],
  },
  {
    slug: "international-esim-guide",
    navTitle: "International Travel eSIM Guide",
    title: "International Travel eSIM Guide: Saily vs Airalo Compared (2026)",
    h1: "International Travel eSIM Guide: Saily vs Airalo",
    description:
      "How travel eSIMs work, how to check your phone is compatible, and an honest comparison of Saily and Airalo for international trips, plus tips to avoid roaming charges.",
    summary: "How eSIMs work, compatibility checks, and a side-by-side look at Saily and Airalo.",
    affiliateStatus: "visa free",
    affiliateDest: "your destination",
    sections: (affiliates) => [
      [
        "What is a travel eSIM?",
        "<p>An eSIM is a digital SIM built into many modern phones. It lets you use a mobile data plan without inserting a physical SIM card, so you can buy data for your destination before you fly and connect when you land, instead of paying roaming charges or looking for a local SIM shop.</p>" +
          "<p>An eSIM only solves connectivity. It does not replace any visa, travel authorization or arrival form required for your trip — check those first with the visa checker.</p>",
      ],
      [
        "Before you buy: compatibility checklist",
        checklist([
          "Confirm your phone supports eSIM (check the manufacturer's specifications or your phone settings).",
          "Make sure your phone is <strong>network unlocked</strong>; carrier-locked phones may not accept another provider's eSIM.",
          "Install the eSIM over a stable Wi-Fi connection, ideally before departure.",
          "Check when the plan's validity starts — for many travel eSIMs it starts when the eSIM connects to a supported network at the destination.",
          "Check whether the plan is data-only or includes a phone number, and whether hotspot/tethering is allowed.",
        ]),
      ],
      [
        "Saily vs Airalo: side-by-side",
        "<p>Both are established travel eSIM providers with local, regional and global data plans. Prices and coverage change often, so compare the plan for your specific destination and trip length before buying.</p>" +
          esimComparison(affiliates) +
          '<p class="disclosure">Some links in this table are affiliate links. If you buy through them, we may earn a commission at no extra cost to you.</p>',
      ],
      [
        "Which one should you choose?",
        checklist([
          "<strong>Frequent travelers:</strong> Saily lets you keep one eSIM and add new destinations or top up for later trips, which avoids reinstalling.",
          "<strong>Need a phone number:</strong> Saily offers an optional US phone number for calls and texts (identity verification required after purchase).",
          "<strong>Prefer an app marketplace:</strong> Airalo sells packages through its website and app, with setup guides for iOS and Android.",
          "<strong>Multi-country trips:</strong> compare regional plans (for example Europe) from both providers against buying separate local plans.",
        ]),
      ],
    ],
    faqs: [
      { q: "Do I need an unlocked phone to use a travel eSIM?", a: "Yes. Your device must support eSIM and be network unlocked so it can use a plan from another provider." },
      { q: "When does a travel eSIM plan start?", a: "It depends on the provider and package. For example, Airalo states that most of its eSIMs activate when the installed eSIM connects to a supported network at the destination." },
      { q: "Can I reuse an eSIM on my next trip?", a: "Saily states that you can add new destinations to your existing Saily eSIM and top up, without installing a new eSIM for every trip. Check each provider's terms for reuse and top-ups." },
      { q: "Does an eSIM replace a visa or travel authorization?", a: "No. An eSIM only provides mobile data. You still need any visa, eTA, ESTA or arrival form required for your passport and destination." },
    ],
    related: [
      ["/", "Visa checker"],
      ["/destinations/", "All destinations"],
      ["/guides/us-esta/", "US ESTA guide"],
      ["/guides/japan-evisa/", "Japan eVisa guide"],
      ["/guides/etias-europe/", "ETIAS Europe guide"],
      ["/guides/schengen-travel-insurance/", "Schengen travel insurance requirements"],
    ],
    sources: [
      ["https://saily.com/", "Saily — official website"],
      ["https://www.airalo.com/", "Airalo — official website"],
    ],
  },
];

function renderGuidePage(guide, { site, affiliates }) {
  const path = "/guides/" + guide.slug + "/";
  const sections = guide.sections(affiliates);
  const others = GUIDES.filter((g) => g.slug !== guide.slug);

  const bodyHtml = [
    '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="/guides/">Guides</a> &rsaquo; <span>' + esc(guide.navTitle) + "</span></nav>",
    '<article class="card guide-article">',
    "<h1>" + esc(guide.h1) + "</h1>",
    '<p class="muted small">Last reviewed: <strong>' + REVIEWED_LABEL + "</strong> &middot; Informational only — rules and fees change; always confirm with the official sources linked below.</p>",
    '<p style="font-size:1.05rem;">' + esc(guide.description) + "</p>",
    sections.map(([h, html]) => "<h2>" + esc(h) + "</h2>" + html).join("\n"),
    "</article>",
    renderAffiliatesBlock({ status: guide.affiliateStatus, destinationName: guide.affiliateDest, affiliates }),
    '<section class="card"><h2>Frequently Asked Questions</h2>' +
      guide.faqs.map((f) => '<div class="faq-item"><h3>' + esc(f.q) + "</h3><p>" + esc(f.a) + "</p></div>").join("") +
      "</section>",
    '<section class="card"><h2>Check Your Visa Requirements</h2><p>Use the free <a href="/">VisaCheck Guide visa checker</a> to see whether your passport needs a visa, eTA, e-Visa or nothing at all for your destination.</p>' +
      chips(guide.related) +
      "</section>",
    '<section class="card"><h2>Official Sources</h2>' + sourcesList(guide.sources) + "</section>",
    '<section class="card"><h2>More Travel Guides</h2>' +
      chips(others.map((g) => ["/guides/" + g.slug + "/", esc(g.navTitle)]).concat([["/guides/", "All travel guides"]])) +
      "</section>",
  ].join("\n");

  const pageUrl = site.baseUrl + path;
  return {
    path,
    relPath: "guides/" + guide.slug + "/index.html",
    html: renderLayout({
      site,
      title: guide.title + " | " + site.brandName,
      description: guide.description,
      canonicalPath: path,
      bodyHtml,
      ogType: "article",
      jsonLd: [
        breadcrumbSchema(site, [
          { name: "Home", path: "/" },
          { name: "Guides", path: "/guides/" },
          { name: guide.navTitle, path },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: guide.h1,
          description: guide.description,
          inLanguage: "en",
          datePublished: GUIDES_REVIEWED,
          dateModified: GUIDES_REVIEWED,
          mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
          author: { "@type": "Organization", name: site.brandName, url: site.baseUrl + "/" },
          publisher: { "@type": "Organization", name: site.brandName, url: site.baseUrl + "/" },
          image: site.baseUrl + site.defaultOgImage,
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      ],
    }),
  };
}

function renderGuidesHub({ site }) {
  const path = "/guides/";
  const bodyHtml = [
    '<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <span>Guides</span></nav>',
    '<section class="card">',
    "<h1>Travel Authorization &amp; Visa Guides (2026)</h1>",
    '<p class="muted">Practical, source-linked guides to the travel authorizations, e-Visas, insurance rules and connectivity options travelers ask about most. Last reviewed: <strong>' +
      REVIEWED_LABEL +
      '</strong>. For passport-specific rules, use the <a href="/">visa checker</a>.</p>',
    '<div class="partner-grid">',
    GUIDES.map(
      (g) =>
        '<article class="partner-card"><span class="partner-badge">Guide</span><h2 style="font-size:1.15rem;"><a href="/guides/' +
        g.slug +
        '/">' +
        esc(g.navTitle) +
        "</a></h2><p>" +
        esc(g.summary) +
        '</p><a class="btn btn-secondary" href="/guides/' +
        g.slug +
        '/">Read the guide &rarr;</a></article>'
    ).join("\n"),
    "</div>",
    "</section>",
  ].join("\n");

  return {
    path,
    relPath: "guides/index.html",
    html: renderLayout({
      site,
      title: "Travel Authorization & Visa Guides (2026): ESTA, UK ETA, ETIAS, Japan eVisa | " + site.brandName,
      description:
        "Guides to US ESTA, UK ETA, ETIAS Europe, Japan eVisa, Schengen travel insurance requirements and international travel eSIMs, with official sources and 2026 fees.",
      canonicalPath: path,
      bodyHtml,
      jsonLd: [
        breadcrumbSchema(site, [
          { name: "Home", path: "/" },
          { name: "Guides", path },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Travel Authorization & Visa Guides",
          url: site.baseUrl + path,
          hasPart: GUIDES.map((g) => ({
            "@type": "Article",
            headline: g.h1,
            url: site.baseUrl + "/guides/" + g.slug + "/",
          })),
        },
      ],
    }),
  };
}

export function renderFeaturedGuidesSection() {
  return (
    '<section class="card" aria-label="Featured Travel Guides"><h2>Featured Travel Guides (2026)</h2>' +
    '<p class="muted small">Step-by-step guides to popular travel authorizations, e-Visas and trip essentials, checked against official sources — or <a href="/guides/">see all guides</a>.</p>' +
    chips(GUIDES.map((g) => ["/guides/" + g.slug + "/", esc(g.navTitle)])) +
    "</section>"
  );
}

export async function buildGuides({ site, affiliates, writePage }) {
  const pages = [renderGuidesHub({ site }), ...GUIDES.map((g) => renderGuidePage(g, { site, affiliates }))];
  for (const p of pages) await writePage(p.relPath, p.html);
  return pages.map((p) => ({ path: p.path, freq: "weekly", prio: p.path === "/guides/" ? "0.8" : "0.8" }));
}
