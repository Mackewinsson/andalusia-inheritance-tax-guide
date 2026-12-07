import type { NichePageData } from "@/types/seo";

const SHARED_AREAS = [
  "Marbella",
  "Estepona",
  "Mijas",
  "Benahavís",
  "Sotogrande",
  "Málaga",
  "Nerja",
];

export const homePageData: NichePageData = {
  slug: "",
  title: "Andalusia Inheritance Tax for Non-Residents (2026): 99% Relief & Calculator",
  metaDescription:
    "2026 guide to non-resident inheritance tax in Andalusia. Compare Group I–IV rates, €1M exemption + 99% bonification, Modelo 650 deadlines, and calculate your Spanish ISD liability.",
  kicker: "2026 Non-Resident Tax & Succession Guide · Andalusia & Costa del Sol",
  h1: "Andalusia inheritance tax for non-residents: 99% relief, rates, and calculator",
  keyMetricBadge: "€0 up to €1M (Group I/II) · 6-month filing deadline",
  directAnswer:
    "Non-resident heirs inheriting Andalusian property in Group I or II (spouses, children, parents) pay €0 inheritance tax up to €1,000,000 per heir and receive a 99% bonification above €1,000,000, leaving an effective rate around 0.2% on the excess. This applies to both EU and non-EU heirs (including UK residents) if Modelo 650 is filed within 6 months electing Andalusia regional law.",
  datePublished: "2026-12-01",
  dateModified: "2026-12-06",
  breadcrumbs: [{ label: "Home", href: "/" }],
  showCalculator: true,
  serviceOffer: {
    name: "Andalusia Non-Resident Inheritance Tax & Probate Legal Filing",
    description:
      "End-to-end Spanish probate, NIE procurement, Modelo 650 filing with Andalusia 99% bonification election, and Costa del Sol Land Registry transfer.",
    lowPrice: 1800,
    highPrice: 4800,
    priceCurrency: "EUR",
    unitText: "estate filing",
    areaServed: SHARED_AREAS,
  },
  comparisonTable: {
    caption: "Andalusia Non-Resident Inheritance Tax (ISD) by Heir Group (2026)",
    headers: [
      "Heir Relationship & Regime",
      "Personal Allowance",
      "99% Bonification?",
      "Tax on €500k Share",
      "Tax on €1.5M Share",
      "Tax on €3.0M Share",
    ],
    rows: [
      {
        cells: [
          "Group I & II (Spouse, children, parents — Andalusia law)",
          "€1,000,000",
          "Yes (99% off quota)",
          "€0",
          "~€1,080",
          "~€4,850",
        ],
        highlighted: true,
      },
      {
        cells: [
          "Group I & II (If State default applied by mistake)",
          "€15,957",
          "No",
          "~€104,000",
          "~€436,000",
          "~€946,000",
        ],
      },
      {
        cells: [
          "Group III (Siblings, nieces, nephews, aunts/uncles)",
          "€7,993",
          "No (1.5882x–1.747x)",
          "~€168,000",
          "~€585,000",
          "~€1,200,000",
        ],
      },
      {
        cells: [
          "Group IV (Unmarried partners, cousins, friends)",
          "€0",
          "No (2.0x–2.2x)",
          "~€216,000",
          "~€745,000",
          "~€1,520,000",
        ],
      },
    ],
    footnote:
      "Estimates assume Tier 1 pre-existing Spanish wealth under €402,678. Excludes municipal Plusvalía, notary, and Land Registry fees.",
  },
  howTo: {
    title: "How to settle a non-resident inheritance in Andalusia in 4 steps",
    totalTimeIso: "P90D",
    steps: [
      {
        name: "Obtain Spanish NIE numbers and apostilled certificates",
        text: "Secure Spanish NIE tax IDs for all non-resident heirs, plus the death certificate, last will, and Grant of Probate / certificate of last wills apostilled under the Hague Convention and sworn-translated into Spanish.",
        duration: "P21D",
      },
      {
        name: "Verify the Catastro Reference Value (Valor de Referencia)",
        text: "Spanish tax authorities require declaring at least the official Valor de Referencia Catastral for Costa del Sol properties, not below-market estimates, to prevent automatic tax surcharges.",
        duration: "P7D",
      },
      {
        name: "Sign the Deed of Acceptance and file Modelo 650 within 6 months",
        text: "Execute the Escritura de Adjudicación de Herencia before a Spanish notary and submit Modelo 650 explicitly electing Andalusia regional rules (or request a 6-month extension before month 5).",
        duration: "P30D",
      },
      {
        name: "Settle Plusvalía Municipal and register title",
        text: "Pay the local town hall Plusvalía tax (typically €1,500–€9,500 on Costa del Sol villas) and file the deed at the Registro de la Propiedad.",
        duration: "P30D",
      },
    ],
  },
  faqs: [
    {
      question: "Do non-residents get the 99% inheritance tax exemption in Andalusia?",
      answer:
        "Yes. Under Spanish Supreme Court case law and Law 11/2021, both EU/EEA and non-EU non-residents (including UK, US, and Swiss heirs) qualify for Andalusia's €1,000,000 personal allowance and 99% bonification if the highest-value Spanish assets are located in Andalusia and regional law is elected on Modelo 650.",
    },
    {
      question: "How much inheritance tax do UK heirs pay on a €750,000 Marbella villa?",
      answer:
        "For Group I or II heirs (spouse or children), Spanish Inheritance Tax in Andalusia is €0 because each heir's share falls under the €1,000,000 regional allowance. However, non-resident heirs still pay notary, Land Registry, legal fees (roughly €2,500–€4,500), and municipal Plusvalía tax, plus potential UK IHT on worldwide assets.",
    },
    {
      question: "What is the deadline for filing Modelo 650 as a non-resident?",
      answer:
        "Modelo 650 must be filed within 6 months from the date of death. If probate abroad is delayed, heirs can request a 6-month extension (prórroga) only during the first 5 months after death; missing both windows triggers automatic surcharges of 1% per month up to 15% plus statutory interest.",
    },
    {
      question: "Do siblings, nieces, nephews, or unmarried partners get the 99% bonification?",
      answer:
        "No. Andalusia's €1,000,000 exemption and 99% bonification apply strictly to Group I and Group II relatives (spouses, registered pareja de hecho partners, children, grandchildren, and parents). Siblings and nieces/nephews (Group III) or unregistered partners (Group IV) face effective tax rates from 18% to over 48%.",
    },
    {
      question: "What other costs apply besides Andalusian inheritance tax?",
      answer:
        "Even when ISD tax is €0, estates in Andalusia must pay municipal Plusvalía (IIVTNU) on urban land value growth since purchase, notary fees (€600–€1,800), Land Registry fees (€400–€1,200), Hague apostilles, sworn translations, and bilingual probate legal fees.",
    },
  ],
  relatedSlugs: [
    "calculator/andalusia-inheritance-tax-non-residents",
    "guides/99-percent-bonification-andalusia-expats",
    "guides/modelo-650-non-resident-deadlines-penalties",
    "guides/uk-irish-scandinavian-heirs-spain",
    "areas/marbella",
  ],
};

export const nichePages: NichePageData[] = [
  {
    slug: "calculator/andalusia-inheritance-tax-non-residents",
    title: "Andalusia Inheritance Tax Calculator for Non-Residents (2026)",
    metaDescription:
      "Calculate Spanish inheritance tax in Andalusia for estates from €100,000 to €3,000,000. Compare Group I/II 99% bonification against Group III, Group IV, and State default rates.",
    kicker: "Interactive 2026 Estimator · Estates €100k – €3M",
    h1: "Andalusia non-resident inheritance tax calculator and rate breakdown",
    keyMetricBadge: "€100k – €3M estates · Group I–IV",
    directAnswer:
      "Under Andalusia's 2026 regional scale, a Group I or II non-resident heir pays €0 on inheritances up to €1,000,000, roughly €1,080 on a €1,500,000 share, and around €4,850 on a €3,000,000 share thanks to the 99% bonification. By contrast, Group III siblings pay ~€168,000 on €500,000, and unregistered Group IV heirs pay ~€216,000.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Tax Calculator", href: "/calculator/andalusia-inheritance-tax-non-residents/" },
    ],
    showCalculator: true,
    serviceOffer: homePageData.serviceOffer,
    comparisonTable: {
      caption: "Worked Andalusia Inheritance Tax (ISD) by Estate Share per Heir (2026)",
      headers: [
        "Net Share per Heir",
        "Group I/II (Andalusia 99% Relief)",
        "Group I/II (State Default Trap)",
        "Group III (Siblings / Nieces)",
        "Group IV (Unmarried / Unrelated)",
      ],
      rows: [
        { cells: ["€100,000", "€0", "~€9,900", "~€18,300", "~€25,100"] },
        { cells: ["€250,000", "€0", "~€40,100", "~€61,900", "~€81,100"] },
        { cells: ["€500,000", "€0", "~€104,000", "~€168,000", "~€216,000"], highlighted: true },
        { cells: ["€1,000,000", "€0", "~€266,000", "~€376,000", "~€479,000"], highlighted: true },
        { cells: ["€1,500,000", "~€1,080", "~€436,000", "~€585,000", "~€745,000"] },
        { cells: ["€3,000,000", "~€4,850", "~€946,000", "~€1,200,000", "~€1,520,000"] },
      ],
      footnote:
        "Calculations use Andalusia Ley 5/2021 rates (7%–26%) and State Ley 29/1987 rates (7.65%–34%) assuming Tier 1 pre-existing Spanish wealth (<€402,678).",
    },
    sections: [
      {
        heading: "How the Andalusia €1,000,000 threshold works per heir",
        paragraphs: [
          "Spanish Inheritance Tax (Impuesto sobre Sucesiones y Donaciones) is levied per individual beneficiary rather than on the total estate. If a €1,800,000 Costa del Sol villa passes equally to two adult children (€900,000 each), both shares fall below €1,000,000 and total regional ISD is €0.",
          "Any share above €1,000,000 is taxed on the excess using Andalusia's 7%–26% scale and then reduced by the 99% bonification, keeping effective tax below 0.25% even on €3,000,000 estates.",
        ],
      },
    ],
    faqs: homePageData.faqs.slice(0, 4),
    relatedSlugs: [
      "guides/99-percent-bonification-andalusia-expats",
      "guides/modelo-650-non-resident-deadlines-penalties",
      "areas/marbella",
    ],
  },
  {
    slug: "guides/99-percent-bonification-andalusia-expats",
    title: "Andalusia 99% Inheritance Tax Bonification for Expats & Non-Residents (2026)",
    metaDescription:
      "How Andalusia's €1,000,000 allowance and 99% inheritance tax bonification work for UK, EU, and non-EU expats, registered partners, and Group I/II vs III/IV heirs.",
    kicker: "Regional Relief Rules · Decree-Law 1/2018 & Law 5/2021",
    h1: "Andalusia 99% inheritance tax bonification for expats and non-residents",
    keyMetricBadge: "99% quota relief + €1M allowance",
    directAnswer:
      "Andalusia's Law 5/2021 grants Group I and II heirs a €1,000,000 personal reduction plus a 99% bonification on any remaining inheritance tax quota. Since Law 11/2021 and 2018 Supreme Court rulings, non-resident heirs in both EU and non-EU countries such as the UK or US claim the exact same relief when Andalusian assets represent the estate's main value.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "99% Bonification Guide", href: "/guides/99-percent-bonification-andalusia-expats/" },
    ],
    showCalculator: false,
    serviceOffer: homePageData.serviceOffer,
    comparisonTable: {
      caption: "Eligibility for Andalusia's 99% Inheritance Tax Relief vs Exceptions",
      headers: [
        "Beneficiary Profile",
        "Tax Group",
        "€1M Allowance",
        "99% Bonification",
        "Key Legal Requirement",
      ],
      rows: [
        {
          cells: ["Married spouse / child / parent (EU or UK)", "Group I / II", "Yes (€1,000,000)", "Yes (99%)", "Elect Andalusia law on Modelo 650"],
          highlighted: true,
        },
        {
          cells: ["Registered pareja de hecho (Andalusia)", "Group II", "Yes (€1,000,000)", "Yes (99%)", "Official regional registration prior to death"],
        },
        {
          cells: ["Unmarried partner (not officially registered)", "Group IV", "€0", "No (0%)", "Treated as unrelated; 2.0x+ multiplier"],
        },
        {
          cells: ["Stepchildren (without formal adoption)", "Group IV", "€0", "No (0%)", "Unless legally adopted or specific will planning"],
        },
        {
          cells: ["Siblings, nieces, nephews", "Group III", "€7,993", "No (0%)", "Subject to 1.5882x–1.9059x multiplier"],
        },
      ],
    },
    sections: [
      {
        heading: "Three traps that disqualify expat families from the 99% relief",
        paragraphs: [
          "Even though Andalusia is one of Spain's most tax-friendly regions for close relatives, three recurring mistakes trigger unexpected six-figure tax bills:",
        ],
        bullets: [
          "Unregistered cohabiting couples: long-term partners who never married or registered in an official EU/Andalusian pareja de hecho registry fall into Group IV with €0 exemption.",
          "Stepchildren and in-laws: UK or Nordic wills leaving Spanish property directly to stepchildren trigger Group IV rates unless formal adoption or alternative structuring occurred.",
          "Asset valuation below Valor de Referencia: declaring a lower probate value than the Catastro Reference Value invites penalties and loss of voluntary relief adjustments.",
        ],
      },
    ],
    howTo: homePageData.howTo,
    faqs: homePageData.faqs,
    relatedSlugs: [
      "calculator/andalusia-inheritance-tax-non-residents",
      "guides/uk-irish-scandinavian-heirs-spain",
      "guides/modelo-650-non-resident-deadlines-penalties",
    ],
  },
  {
    slug: "guides/modelo-650-non-resident-deadlines-penalties",
    title: "Modelo 650 Non-Resident Deadlines, Extensions & Penalties in Andalusia (2026)",
    metaDescription:
      "Everything non-residents need to know about filing Modelo 650 in Spain: 6-month deadline, month-5 extension rule, AEAT ONGT office, late surcharges, and interest.",
    kicker: "Compliance & Filing · AEAT & Junta de Andalucía",
    h1: "Modelo 650 for non-residents: 6-month deadline, extensions, and late penalties",
    keyMetricBadge: "6-month deadline · 5-month extension cutoff",
    directAnswer:
      "Non-resident heirs must file Modelo 650 within 6 months of the date of death, even when the Andalusia 99% bonification reduces tax payable to €0. A 6-month extension (prórroga) can be requested only within the first 5 months. Late filing triggers surcharges of 1% per month up to 12 months, and 15% plus ~4.06% annual interest thereafter.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Modelo 650 Deadlines", href: "/guides/modelo-650-non-resident-deadlines-penalties/" },
    ],
    serviceOffer: homePageData.serviceOffer,
    comparisonTable: {
      caption: "Modelo 650 Filing Deadlines, Extension Window & Late Penalties (Art. 27 LGT)",
      headers: [
        "Filing Window from Date of Death",
        "Status",
        "Tax Surcharge",
        "Late Interest",
        "Fixed Fine if Tax Is €0",
      ],
      rows: [
        {
          cells: ["Months 1 – 5", "Extension (prórroga) eligible", "0%", "0%", "None"],
        },
        {
          cells: ["Up to Month 6 (or Month 12 with extension)", "On-time statutory filing", "0%", "4.0625% p.a. during extension", "None"],
          highlighted: true,
        },
        {
          cells: ["1 to 12 months late (voluntary)", "Late voluntary filing", "1% + 1% per full month", "0%", "€100 – €200 administrative fine"],
        },
        {
          cells: ["Over 12 months late (voluntary)", "Late voluntary filing", "15% of unpaid tax", "4.0625% p.a. from month 13", "€100 – €200 administrative fine"],
        },
        {
          cells: ["After formal tax office demand", "Enforcement / inspection", "50% – 150% penalty", "4.0625% p.a.", "Formal sanction proceedings"],
        },
      ],
      footnote:
        "Non-residents file Modelo 650 with the AEAT Oficina Nacional de Gestión Tributaria (ONGT) in Madrid while electing Andalusia regional law on the return.",
    },
    howTo: {
      title: "How to file Modelo 650 from abroad without delays",
      totalTimeIso: "P45D",
      steps: [
        {
          name: "File a prórroga before month 5 if foreign probate is pending",
          text: "Do not wait for a UK Grant of Probate or Nordic estate inventory to expire month 5. Submit the extension request before day 150 to secure 12 months total.",
          duration: "P3D",
        },
        {
          name: "Appoint a Spanish fiscal representative with a digital certificate",
          text: "Non-residents without a Spanish Cl@ve or FNMT certificate authorize a bilingual Spanish lawyer via apostilled Power of Attorney to file Modelo 650 electronically.",
          duration: "P14D",
        },
        {
          name: "Explicitly elect Andalusia regional rules on the return",
          text: "Confirm that the majority of Spanish asset value sits in Andalusia and mark the regional election boxes on Modelo 650 so the €1M allowance and 99% bonification apply.",
          duration: "P7D",
        },
      ],
    },
    faqs: [
      {
        question: "Do I still have to file Modelo 650 if the tax due is €0?",
        answer:
          "Yes. Even when the €1,000,000 Group I/II allowance reduces Spanish inheritance tax to €0, filing Modelo 650 is mandatory. Spanish banks will not unfreeze accounts and the Land Registry will not transfer the Costa del Sol property title without the stamped Modelo 650 clearance.",
      },
      {
        question: "Where do non-residents submit Modelo 650 for Marbella or Málaga property?",
        answer:
          "When the heir or deceased is non-resident in Spain, Modelo 650 is filed electronically before the State Tax Agency's National Office (AEAT ONGT in Madrid), explicitly opting for Andalusia regional tax law if the deceased's highest-value Spanish assets are in Andalusia.",
      },
      {
        question: "What happens if we miss the 5-month window to ask for an extension?",
        answer:
          "If the extension is not filed within 5 months of death, the 6-month deadline becomes strict. Filing late voluntarily before a tax inspection notice caps surcharges at 1% per month (up to 12%) instead of a 50%–150% inspection penalty.",
      },
    ],
    relatedSlugs: [
      "guides/99-percent-bonification-andalusia-expats",
      "calculator/andalusia-inheritance-tax-non-residents",
      "guides/uk-irish-scandinavian-heirs-spain",
    ],
  },
  {
    slug: "guides/uk-irish-scandinavian-heirs-spain",
    title: "UK, Irish & Scandinavian Heirs Inheriting Property in Andalusia (2026)",
    metaDescription:
      "Cross-border inheritance tax rules for British, Irish, Swedish, Norwegian, and Danish heirs inheriting property on the Costa del Sol. Brussels IV, UK IHT, Irish CAT, and Spanish wills.",
    kicker: "Cross-Border Estate Rules · UK, Ireland & Nordics",
    h1: "UK, Irish, and Scandinavian heirs inheriting property in Andalusia",
    keyMetricBadge: "Brussels IV · Apostille · Double tax relief",
    directAnswer:
      "UK, Irish, and Scandinavian heirs qualify for Andalusia's €1,000,000 allowance and 99% bonification, but still face home-country rules: UK estates over £325,000 remain exposed to 40% UK Inheritance Tax (crediting any Spanish ISD paid via unilateral relief), Irish-resident heirs face 33% CAT above €400,000 for children, and Sweden/Norway charge 0% domestic inheritance tax.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "UK, Irish & Nordic Heirs", href: "/guides/uk-irish-scandinavian-heirs-spain/" },
    ],
    serviceOffer: homePageData.serviceOffer,
    comparisonTable: {
      caption: "Cross-Border Inheritance Comparison: Andalusia vs Home-Country Tax",
      headers: [
        "Heir Nationality / Residency",
        "Andalusia ISD (Group I/II)",
        "Home-Country Tax on Spanish Villa",
        "IHT Treaty with Spain?",
        "Brussels IV Nationality Election",
      ],
      rows: [
        {
          cells: [
            "United Kingdom (UK-domiciled / LTR)",
            "€0 up to €1M · 99% off excess",
            "40% UK IHT above £325k (+ £175k RNRB)",
            "No (UK unilateral credit applies)",
            "Valid if chosen in Spanish will",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Ireland (Irish-resident heir)",
            "€0 up to €1M · 99% off excess",
            "33% Irish CAT above €400k (Group A)",
            "No (Irish unilateral credit applies)",
            "Opt-out state; Spanish will advised",
          ],
        },
        {
          cells: [
            "Sweden (Swedish-resident heir)",
            "€0 up to €1M · 99% off excess",
            "0% (abolished in 2004)",
            "Yes (Nordic/Swedish scope)",
            "Valid under EU Reg. 650/2012",
          ],
        },
        {
          cells: [
            "Norway (Norwegian-resident heir)",
            "€0 up to €1M · 99% off excess",
            "0% (abolished in 2014)",
            "No (non-EU, still gets Andalusia 99%)",
            "Requires explicit Spanish will review",
          ],
        },
        {
          cells: [
            "Denmark (Danish-resident heir)",
            "€0 up to €1M · 99% off excess",
            "15%–36.25% above DKK 346,000",
            "No (unilateral relief rules)",
            "Opt-out state; Spanish will advised",
          ],
        },
      ],
      footnote:
        "Always check UK Long-Term Residence (LTR) rules effective from April 2025 and current Irish Capital Acquisitions Tax (CAT) Group A thresholds.",
    },
    sections: [
      {
        heading: "Why a separate Spanish will saves months of probate delay",
        paragraphs: [
          "Under EU Regulation 650/2012 (Brussels IV), British, Swedish, and other foreign nationals owning property in Andalusia can elect the law of their nationality to govern succession, overriding Spanish forced-heirship (legítima) rules that otherwise reserve two-thirds of the estate for children.",
          "Having a bilingual Spanish will restricted solely to Spanish assets lets heirs start Andalusia probate immediately without waiting 6–12 months for UK Grant of Probate or foreign court translations.",
        ],
      },
    ],
    faqs: [
      {
        question: "Did Brexit stop UK citizens from getting Andalusia's 99% inheritance tax relief?",
        answer:
          "No. Although the UK left the EU in 2020, Spanish Law 11/2021 extended regional inheritance tax allowances and bonificaciones to all non-EU/EEA residents. British heirs receive the exact same €1,000,000 exemption and 99% relief in Andalusia as Spanish residents.",
      },
      {
        question: "If Andalusia charges €0, do UK heirs still pay UK Inheritance Tax on a Spanish home?",
        answer:
          "Yes, if the deceased was UK long-term resident (10 of the last 20 tax years under the post-April 2025 rules), worldwide assets including Costa del Sol villas remain inside the 40% UK IHT net. Because Andalusia tax is €0, there is minimal Spanish ISD credit to offset against HMRC.",
      },
      {
        question: "Do Swedish and Norwegian heirs pay inheritance tax anywhere on Andalusian property?",
        answer:
          "For Group I/II heirs (spouses and children) inheriting up to €1,000,000 per person in Andalusia, both Swedish/Norwegian domestic tax (0%) and Andalusian ISD (€0) are zero. Only municipal Plusvalía, notary, Land Registry, and legal costs apply.",
      },
    ],
    relatedSlugs: [
      "guides/99-percent-bonification-andalusia-expats",
      "guides/modelo-650-non-resident-deadlines-penalties",
      "areas/marbella",
    ],
  },
  {
    slug: "areas/marbella",
    title: "Inheritance Tax in Marbella for Non-Residents (2026 Guide & Calculator)",
    metaDescription:
      "Marbella non-resident inheritance tax guide: €1M Andalusia allowance, 99% relief on luxury villas in Golden Mile & Nueva Andalucía, Plusvalía Municipal, and bilingual probate.",
    kicker: "Costa del Sol Hub · Marbella, Puerto Banús & Nueva Andalucía",
    h1: "Inheritance tax in Marbella for non-residents: 2026 rates and probate costs",
    keyMetricBadge: "Marbella · €0 up to €1M · ~0.2% over €1M",
    directAnswer:
      "Non-resident spouses and children inheriting Marbella property pay €0 Andalusian inheritance tax up to €1,000,000 per heir and 99% off the tax scale above €1,000,000—around €4,850 on a €3,000,000 Golden Mile or Nueva Andalucía villa share. Marbella estates must still budget €3,000–€12,000+ for municipal Plusvalía, notary, Land Registry, and legal filing.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Marbella", href: "/areas/marbella/" },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "Marbella Non-Resident Inheritance Tax & Probate Legal Service",
      lowPrice: 2200,
      highPrice: 5500,
      areaServed: ["Marbella", "Puerto Banús", "Nueva Andalucía", "San Pedro Alcántara", "Elviria"],
    },
    comparisonTable: {
      caption: "Estimated Total Cost to Inherit a Marbella Property (Group I/II Non-Resident, 2026)",
      headers: [
        "Marbella Property Value (1 Heir)",
        "Andalusia ISD Tax",
        "Est. Marbella Plusvalía",
        "Notary, Registry & Legal",
        "Total Estimated Cash Cost",
      ],
      rows: [
        { cells: ["€500,000 apartment (Nueva Andalucía)", "€0", "€1,800 – €4,200", "€2,400 – €3,800", "€4,200 – €8,000"] },
        { cells: ["€1,000,000 townhouse (San Pedro)", "€0", "€3,500 – €7,500", "€2,800 – €4,400", "€6,300 – €11,900"], highlighted: true },
        { cells: ["€2,000,000 villa (Elviria / Las Brisas)", "~€2,300", "€6,000 – €13,500", "€3,600 – €5,800", "€11,900 – €21,600"] },
        { cells: ["€3,000,000 villa (Golden Mile / Sierra Blanca)", "~€4,850", "€8,500 – €18,000", "€4,200 – €7,000", "€17,550 – €29,850"] },
      ],
      footnote:
        "Marbella municipal Plusvalía depends on cadastral land value and years of ownership (capped by current 2026 statutory coefficients). Multiple heirs split the €1M ISD allowance.",
    },
    sections: [
      {
        heading: "High-value Marbella estates: Wealth Tax and multi-heir structuring",
        paragraphs: [
          "Luxury villas in Sierra Blanca, Los Monteros, and La Zagaleta borders frequently exceed €2,000,000–€3,000,000. Splitting title between multiple Group II beneficiaries (for instance, spouse plus two adult children) multiplies the €1,000,000 regional allowance per heir, often reducing Andalusia ISD to €0 even on a €3,000,000 estate.",
          "Heirs inheriting net Spanish assets over €3,000,000 per person should also review Andalusia's Patrimonio and Spain's Solidarity Tax on Large Fortunes (ITSGF) for ongoing annual ownership.",
        ],
      },
    ],
    faqs: homePageData.faqs.slice(0, 4),
    relatedSlugs: [
      "areas/estepona",
      "areas/mijas",
      "guides/99-percent-bonification-andalusia-expats",
    ],
  },
  {
    slug: "areas/estepona",
    title: "Inheritance Tax in Estepona for Non-Residents (2026 Guide & Rates)",
    metaDescription:
      "Non-resident inheritance tax and probate guide for Estepona and the New Golden Mile. Group I–IV rates, €1M regional exemption, Modelo 650, and local Plusvalía costs.",
    kicker: "Costa del Sol Hub · Estepona & New Golden Mile",
    h1: "Inheritance tax in Estepona for non-residents: 2026 rules and probate fees",
    keyMetricBadge: "Estepona · €0 up to €1M · 6-month filing",
    directAnswer:
      "Non-resident Group I and II heirs inheriting property in Estepona pay €0 Andalusian inheritance tax up to €1,000,000 per beneficiary and receive a 99% bonification above €1,000,000. For a typical €450,000–€950,000 New Golden Mile apartment or villa, total probate cash costs usually range from €3,800 to €9,500 covering notary, Registry, legal fees, and Estepona Plusvalía.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Estepona", href: "/areas/estepona/" },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "Estepona Non-Resident Inheritance Tax & Probate Legal Service",
      lowPrice: 1800,
      highPrice: 4500,
      areaServed: ["Estepona", "New Golden Mile", "Cancelada", "Selwo", "Casares Costa"],
    },
    comparisonTable: {
      caption: "Estimated Costs to Inherit Property in Estepona (Group I/II Non-Resident, 2026)",
      headers: [
        "Estepona Property Value (1 Heir)",
        "Andalusia ISD Tax",
        "Est. Estepona Plusvalía",
        "Notary, Registry & Legal",
        "Total Estimated Cash Cost",
      ],
      rows: [
        { cells: ["€350,000 apartment (Estepona Port)", "€0", "€1,200 – €3,000", "€2,100 – €3,300", "€3,300 – €6,300"] },
        { cells: ["€650,000 penthouse (New Golden Mile)", "€0", "€2,200 – €5,200", "€2,400 – €3,900", "€4,600 – €9,100"], highlighted: true },
        { cells: ["€1,500,000 villa (El Paraíso / Atalaya)", "~€1,080", "€4,500 – €9,500", "€3,200 – €5,000", "€8,780 – €15,580"] },
      ],
      footnote:
        "If the deceased held an Estepona property with no gain in market value between purchase and inheritance, Plusvalía Municipal may be €0 under the real-gain method.",
    },
    faqs: homePageData.faqs.slice(0, 4),
    relatedSlugs: [
      "areas/marbella",
      "areas/sotogrande",
      "guides/modelo-650-non-resident-deadlines-penalties",
    ],
  },
  {
    slug: "areas/mijas",
    title: "Inheritance Tax in Mijas & La Cala for Non-Residents (2026 Guide)",
    metaDescription:
      "Mijas Costa, La Cala de Mijas, and Mijas Pueblo inheritance tax rules for UK and EU expat heirs. 99% Andalusia bonification, Group III/IV traps, and probate checklist.",
    kicker: "Costa del Sol Hub · Mijas Costa, La Cala & Mijas Pueblo",
    h1: "Inheritance tax in Mijas for non-residents: 99% relief and probate costs",
    keyMetricBadge: "Mijas · €0 up to €1M · UK & EU heirs",
    directAnswer:
      "UK, Irish, and EU non-resident spouses or children inheriting property in Mijas Costa, La Cala, or Mijas Pueblo pay €0 Andalusia inheritance tax up to €1,000,000 per heir and 99% off any excess. Unregistered partners or siblings (Group III/IV) do not qualify and face 18%–48% effective tax unless prior estate planning is in place.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Mijas", href: "/areas/mijas/" },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "Mijas Non-Resident Inheritance Tax & Probate Legal Service",
      lowPrice: 1800,
      highPrice: 4200,
      areaServed: ["Mijas", "La Cala de Mijas", "Calahonda", "Miraflores", "Mijas Pueblo"],
    },
    comparisonTable: {
      caption: "Estimated Costs to Inherit Property in Mijas (Group I/II Non-Resident, 2026)",
      headers: [
        "Mijas Property Value (1 Heir)",
        "Andalusia ISD Tax",
        "Est. Mijas Plusvalía",
        "Notary, Registry & Legal",
        "Total Estimated Cash Cost",
      ],
      rows: [
        { cells: ["€300,000 apartment (Calahonda / Riviera)", "€0", "€1,100 – €2,800", "€2,000 – €3,200", "€3,100 – €6,000"] },
        { cells: ["€550,000 townhouse (La Cala de Mijas)", "€0", "€1,900 – €4,600", "€2,300 – €3,600", "€4,200 – €8,200"], highlighted: true },
        { cells: ["€1,250,000 villa (Mijas Golf / Pueblo)", "~€540", "€3,800 – €8,200", "€2,900 – €4,600", "€7,240 – €13,340"] },
      ],
    },
    faqs: homePageData.faqs.slice(0, 4),
    relatedSlugs: [
      "areas/marbella",
      "areas/nerja",
      "guides/uk-irish-scandinavian-heirs-spain",
    ],
  },
  {
    slug: "areas/sotogrande",
    title: "Inheritance Tax in Sotogrande for Non-Residents (2026 Andalusia Rules)",
    metaDescription:
      "Sotogrande & San Roque non-resident inheritance tax guide: Andalusia €1M exemption, 99% bonification on high-value villas, Modelo 650, and cross-border probate.",
    kicker: "Andalusia Hub · Sotogrande, La Reserva & San Roque",
    h1: "Inheritance tax in Sotogrande for non-residents: 2026 rules and high-value estates",
    keyMetricBadge: "Sotogrande (Cádiz, Andalusia) · 99% relief",
    directAnswer:
      "Although Sotogrande sits in Cádiz province, it is governed by Andalusia regional tax law: Group I and II non-resident heirs receive the €1,000,000 per-heir allowance plus 99% bonification above €1,000,000. On a €2,500,000 La Reserva or Sotogrande Marina estate passed to one heir, Andalusian ISD is roughly €3,550 instead of ~€775,000 under State rules.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Sotogrande", href: "/areas/sotogrande/" },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "Sotogrande Non-Resident Inheritance Tax & Probate Legal Service",
      lowPrice: 2200,
      highPrice: 5400,
      areaServed: ["Sotogrande", "San Roque", "La Reserva", "Sotogrande Marina", "Alcaidesa"],
    },
    comparisonTable: {
      caption: "Estimated Costs to Inherit Property in Sotogrande (Group I/II Non-Resident, 2026)",
      headers: [
        "Sotogrande Property Value (1 Heir)",
        "Andalusia ISD Tax",
        "Est. San Roque Plusvalía",
        "Notary, Registry & Legal",
        "Total Estimated Cash Cost",
      ],
      rows: [
        { cells: ["€600,000 marina apartment", "€0", "€1,800 – €4,500", "€2,400 – €3,800", "€4,200 – €8,300"] },
        { cells: ["€1,500,000 villa (Sotogrande Alto)", "~€1,080", "€4,200 – €9,500", "€3,200 – €5,000", "€8,480 – €15,580"], highlighted: true },
        { cells: ["€2,500,000 estate (La Reserva / Kings & Queens)", "~€3,550", "€7,000 – €14,500", "€3,900 – €6,400", "€14,450 – €24,450"] },
      ],
    },
    faqs: homePageData.faqs.slice(0, 4),
    relatedSlugs: [
      "areas/marbella",
      "areas/estepona",
      "guides/99-percent-bonification-andalusia-expats",
    ],
  },
  {
    slug: "areas/nerja",
    title: "Inheritance Tax in Nerja for Non-Residents (2026 Guide & Probate Costs)",
    metaDescription:
      "Nerja, Frigiliana, and Axarquía non-resident inheritance tax guide for British and Scandinavian heirs. €1M exemption, Modelo 650, Plusvalía, and Registry transfer.",
    kicker: "Eastern Costa del Sol · Nerja, Frigiliana & Axarquía",
    h1: "Inheritance tax in Nerja for non-residents: 2026 rates and probate guide",
    keyMetricBadge: "Nerja & Axarquía · €0 up to €1M",
    directAnswer:
      "British, Scandinavian, and EU Group I or II heirs inheriting homes in Nerja or Frigiliana pay €0 Andalusian inheritance tax up to €1,000,000 per heir and 99% off the tax scale above €1,000,000. Most Nerja estates (€250,000–€750,000) incur €0 ISD and total probate expenses of €3,200–€7,800 including Plusvalía, notary, Registry, and Modelo 650 legal filing.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-06",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Nerja", href: "/areas/nerja/" },
    ],
    showCalculator: true,
    serviceOffer: {
      ...homePageData.serviceOffer!,
      name: "Nerja Non-Resident Inheritance Tax & Probate Legal Service",
      lowPrice: 1800,
      highPrice: 4000,
      areaServed: ["Nerja", "Frigiliana", "Torrox Costa", "Axarquía"],
    },
    comparisonTable: {
      caption: "Estimated Costs to Inherit Property in Nerja (Group I/II Non-Resident, 2026)",
      headers: [
        "Nerja Property Value (1 Heir)",
        "Andalusia ISD Tax",
        "Est. Nerja Plusvalía",
        "Notary, Registry & Legal",
        "Total Estimated Cash Cost",
      ],
      rows: [
        { cells: ["€250,000 apartment (Burriana / Town)", "€0", "€950 – €2,400", "€1,900 – €3,000", "€2,850 – €5,400"] },
        { cells: ["€450,000 villa (Capistrano / Chimenea)", "€0", "€1,600 – €3,800", "€2,200 – €3,400", "€3,800 – €7,200"], highlighted: true },
        { cells: ["€900,000 finca / sea-view villa", "€0", "€2,800 – €6,500", "€2,600 – €4,200", "€5,400 – €10,700"] },
      ],
    },
    faqs: homePageData.faqs.slice(0, 4),
    relatedSlugs: [
      "guides/uk-irish-scandinavian-heirs-spain",
      "guides/modelo-650-non-resident-deadlines-penalties",
      "areas/mijas",
    ],
  },
  {
    slug: "blog/how-long-spanish-probate-takes-andalusia",
    title: "How Long Does Probate Take in Andalusia for Non-Residents? (2026 Timeline)",
    metaDescription:
      "2026 probate timeline in Andalusia for non-resident heirs: 3–6 months with a Spanish will vs 6–11 months with a foreign will, NIE delays, Modelo 650, and costs.",
    kicker: "Probate Timeline · Andalusia & Costa del Sol",
    h1: "How long does probate take in Andalusia for non-residents? (2026 timeline)",
    keyMetricBadge: "3–6 months (Spanish will) · 6-month tax cutoff",
    directAnswer:
      "Non-resident probate in Andalusia typically takes 3 to 6 months from death to Costa del Sol Land Registry registration when a Spanish will exists, or 6 to 11 months with only a foreign will. Heirs must still file Modelo 650 within 6 months (or request an extension by month 5). Total probate, notary, and Registry fees usually range from €2,400 to €5,500.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Probate Timeline in Andalusia", href: "/blog/how-long-spanish-probate-takes-andalusia/" },
    ],
    showCalculator: false,
    serviceOffer: homePageData.serviceOffer,
    comparisonTable: {
      caption: "Andalusia Non-Resident Probate Timeline: Spanish Will vs Foreign Will Only (2026)",
      headers: [
        "Probate Scenario",
        "Typical Total Duration",
        "Extra Translation & Legalisation",
        "Modelo 650 Extension Needed?",
        "Estimated Legal & Notary Costs",
      ],
      rows: [
        {
          cells: [
            "Spanish will registered in Madrid",
            "3 – 6 months",
            "€350 – €700 (death certificate + power of attorney)",
            "Rarely, unless NIEs delayed",
            "€2,400 – €4,500",
          ],
          highlighted: true,
        },
        {
          cells: [
            "UK / Irish / Nordic will only (no Spanish will)",
            "6 – 11 months",
            "€900 – €1,900 (Grant of Probate + sworn translation)",
            "Yes — apply before Month 5",
            "€3,400 – €6,200",
          ],
        },
        {
          cells: [
            "Intestate estate (no will in any jurisdiction)",
            "9 – 15 months",
            "€1,400 – €2,800 (Letters of Administration + affidavits)",
            "Mandatory before Month 5",
            "€4,200 – €7,800",
          ],
        },
      ],
      footnote:
        "Figures exclude municipal Plusvalía Municipal (€1,200–€9,500 typical) and Spanish ISD tax where applicable.",
    },
    sections: [
      {
        heading: "Month-by-month probate timeline on the Costa del Sol",
        paragraphs: [
          "Unlike UK or US probate, Spanish succession does not pass through a court unless the estate is contested. Instead, heirs sign an Escritura de Adjudicación de Herencia before a Spanish notary once tax certificates and foreign legalisations are in order.",
        ],
        bullets: [
          "Weeks 1–4: Obtain official death certificate, request the Certificado de Últimas Voluntades in Madrid (after 15 working days), and instruct a bilingual succession lawyer.",
          "Weeks 4–10: Secure Spanish NIE numbers for all non-resident heirs, execute apostilled Powers of Attorney, and obtain bank balance certificates as of the date of death.",
          "Weeks 10–18: Verify the Catastro Valor de Referencia, sign the Notary Deed of Acceptance in Marbella, Estepona, or Málaga, and submit Modelo 650 to the AEAT ONGT.",
          "Weeks 18–24: Pay municipal Plusvalía at the local town hall, register title at the Registro de la Propiedad (2–4 weeks), and unfreeze Spanish bank accounts.",
        ],
      },
      {
        heading: "Why foreign wills add 3 to 5 months to Andalusian probate",
        paragraphs: [
          "When the deceased held only a UK, Irish, or Scandinavian will covering worldwide assets, Spanish notaries and Land Registrars cannot transfer title until probate has completed in the home country.",
        ],
        bullets: [
          "UK HMCTS Grants of Probate currently take 12–16 weeks before the sealed document can even be sent to the FCDO Legalisation Office for a Hague Apostille.",
          "Every foreign grant, will, and death certificate must then be translated by a Spanish Ministry-certified Traductor Jurado.",
          "By contrast, a Spanish will limited to Spanish assets bypasses the foreign Grant of Probate entirely and allows immediate notary preparation.",
        ],
      },
      {
        heading: "The 3 bottlenecks that stall non-resident estates",
        paragraphs: [
          "Even straightforward Group I/II estates where Andalusian inheritance tax is €0 frequently hit administrative delays if early filings are missed:",
        ],
        bullets: [
          "Missing the 5-month prórroga window: waiting for foreign probate without requesting a Modelo 650 extension before day 150 triggers late surcharges.",
          "Consulate NIE queues: booking NIE appointments via Spanish consulates in London, Dublin, or Stockholm can take 6–10 weeks; granting a Power of Attorney to apply locally in Málaga is usually faster.",
          "Outdated Land Registry descriptions: unrecorded extensions, pool modifications, or mismatched Catastro square metres must be regularised before a notary deed is registered.",
        ],
      },
    ],
    howTo: {
      title: "How to keep Andalusia non-resident probate under 5 months",
      totalTimeIso: "P120D",
      steps: [
        {
          name: "Request the Spanish Last Wills Certificate immediately",
          text: "Wait the statutory 15 working days post-death and order the Certificado de Últimas Voluntades plus life insurance registry certificate in Madrid.",
          duration: "P21D",
        },
        {
          name: "Apply for NIEs via notarised Power of Attorney",
          text: "Authorise your Costa del Sol lawyer with an apostilled POA so NIE numbers and bank certificates are processed in Spain without waiting on embassy appointments.",
          duration: "P30D",
        },
        {
          name: "File the Modelo 650 extension before Month 5 if needed",
          text: "If UK or home-country probate is still pending at week 18, submit the formal 6-month prórroga request before month 5 expires.",
          duration: "P7D",
        },
        {
          name: "Complete Notary Deed, Modelo 650, Plusvalía & Registry filing",
          text: "Execute the Deed of Acceptance, settle Modelo 650 electing Andalusia regional relief, pay town hall Plusvalía, and lodge at the Land Registry.",
          duration: "P45D",
        },
      ],
    },
    faqs: [
      {
        question: "Can we sell an inherited Marbella property before probate finishes?",
        answer:
          "No. A buyer cannot acquire clean title until the Deed of Acceptance is signed, Modelo 650 is stamped, Plusvalía is declared, and the heirs are registered at the Land Registry. In urgent sales, some families sign the inheritance deed and the sale deed back-to-back on the same day before the same notary.",
      },
      {
        question: "Do all heirs have to travel to Andalusia to sign the probate deed?",
        answer:
          "No. Non-resident heirs routinely grant an apostilled Power of Attorney in their home country (drafted bilingually by a Spanish lawyer), allowing the entire probate, NIE application, Modelo 650 filing, and bank release to complete remotely.",
      },
      {
        question: "What happens to Spanish bank accounts while probate is ongoing?",
        answer:
          "Spanish banks freeze the deceased's share of accounts (50% on joint accounts, 100% on sole accounts) upon notification until they receive the stamped Modelo 650 clearance and notary deed. Direct debits for community fees, IBI, and utilities may also be halted unless funded separately.",
      },
      {
        question: "Is the 6-month Modelo 650 deadline paused while waiting for UK probate?",
        answer:
          "No. The 6-month Spanish tax clock runs from the date of death regardless of UK HMCTS delays. Heirs must formally request a 6-month extension (prórroga) before the end of month 5 to extend the filing deadline to 12 months.",
      },
    ],
    relatedSlugs: [
      "guides/modelo-650-non-resident-deadlines-penalties",
      "guides/uk-irish-scandinavian-heirs-spain",
      "blog/what-happens-if-you-miss-6-month-modelo-650-deadline",
    ],
  },
  {
    slug: "blog/spanish-inheritance-tax-uk-residents-double-taxation",
    title: "Spanish Inheritance Tax for UK Residents: Double Taxation & 99% Relief",
    metaDescription:
      "How Spanish and UK inheritance tax interact for British residents inheriting Andalusian property in 2026: 99% bonification post-Brexit, 40% UK IHT, and HMRC Unilateral Relief.",
    kicker: "UK–Spain Cross-Border Tax · Post-Brexit Rules 2026",
    h1: "Spanish inheritance tax for UK residents: double taxation and 99% relief",
    keyMetricBadge: "€0 Spanish ISD under €1M · 40% UK IHT above £325k",
    directAnswer:
      "UK-resident Group I and II heirs (spouses, children, parents) pay €0 Andalusian inheritance tax up to €1,000,000 per heir and receive a 99% bonification above €1,000,000 despite Brexit. However, UK-domiciled estates remain liable to 40% UK Inheritance Tax above £325,000 (or £500,000 with residence nil-rate band). Any Spanish ISD paid can be offset via HMRC Unilateral Relief, not a UK-Spain IHT treaty.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "UK Residents & Double Taxation", href: "/blog/spanish-inheritance-tax-uk-residents-double-taxation/" },
    ],
    showCalculator: true,
    serviceOffer: homePageData.serviceOffer,
    comparisonTable: {
      caption: "UK vs Andalusia Inheritance Tax Exposure for a British Child Inheriting Alone (2026)",
      headers: [
        "Spanish Estate Share (EUR / GBP approx.)",
        "Andalusia ISD (99% Relief)",
        "UK IHT Exposure (if Nil-Rate Band Used)",
        "HMRC Unilateral Relief Credit",
        "Key Planning Takeaway",
      ],
      rows: [
        {
          cells: [
            "€450,000 (~£385,000)",
            "€0",
            "Up to ~£154,000 (at 40%)",
            "€0 credit (no ISD paid)",
            "UK IHT dominates; Andalusia ISD is zero",
          ],
          highlighted: true,
        },
        {
          cells: [
            "€950,000 (~£810,000)",
            "€0",
            "Up to ~£324,000 (at 40%)",
            "€0 credit (no ISD paid)",
            "Still €0 in Spain; check UK spouse exemption",
          ],
        },
        {
          cells: [
            "€1,800,000 (~£1,535,000)",
            "~€1,760",
            "Up to ~£614,000 (at 40%)",
            "Offsets ~€1,760 ISD against UK IHT on same asset",
            "No double tax, but UK 40% rate applies to net equity",
          ],
        },
      ],
      footnote:
        "Illustrative figures assume deceased was UK-domiciled/long-term UK resident and UK nil-rate bands were exhausted by UK assets. Spouse-to-spouse transfers are generally exempt from UK IHT.",
    },
    sections: [
      {
        heading: "Does Brexit exclude UK residents from Andalusia's 99% relief?",
        paragraphs: [
          "No. Following the 2018 Spanish Supreme Court rulings and Law 11/2021, Spain extended regional inheritance tax allowances equally to non-EU/EEA residents. British citizens and UK tax residents inherit Marbella, Estepona, or Nerja homes under the exact same €1,000,000 per-heir allowance and 99% bonification as Andalusian residents.",
        ],
        bullets: [
          "Applies to Group I (children under 21) and Group II (spouses, registered pareja de hecho, adult children, parents).",
          "Requires the deceased's highest-value Spanish assets to sit in Andalusia and an explicit election on Modelo 650 filed with the AEAT ONGT in Madrid.",
          "Group III (siblings, nieces, nephews) and Group IV (unmarried unregistered partners, stepchildren without adoption) receive NO €1M exemption and face effective Spanish ISD rates of 30%–81%.",
        ],
      },
      {
        heading: "Why there is no UK–Spain inheritance tax treaty (and how Unilateral Relief works)",
        paragraphs: [
          "While the UK and Spain maintain a double taxation treaty for Income and Capital Gains Tax, there is no bilateral Inheritance Tax treaty between the two countries. Instead, double taxation is relieved unilaterally under UK domestic legislation (IHTA 1984 s.159).",
        ],
        bullets: [
          "Spain taxes Spanish-situs assets (property, Spanish bank accounts, vehicles) first via Modelo 650.",
          "HMRC taxes worldwide assets if the deceased was UK-domiciled (or a long-term UK resident under the 2025/2026 residence-based IHT rules) at 40% above the £325,000 nil-rate band.",
          "Under HMRC Unilateral Relief, Spanish ISD paid on the Andalusian property is credited pound-for-pound against the UK IHT attributable to that exact same Spanish asset (note: municipal Plusvalía is not creditable as an inheritance tax).",
        ],
      },
      {
        heading: "Spouse exemption mismatch and the 'Usufruct' vs UK Will trap",
        paragraphs: [
          "Because UK IHT is almost always far higher than Andalusian ISD for Group I/II estates, planning solely for Spain can accidentally trigger an unnecessary 40% UK IHT bill.",
        ],
        bullets: [
          "Inter-spousal gifts are 100% exempt from UK IHT (provided both spouses are UK-domiciled/long-term residents), whereas leaving a Spanish property half to children directly on first death may waste the UK spouse exemption.",
          "Conversely, leaving a classic Spanish life interest (usufructo) to a spouse can be treated by HMRC as an Immediate Post-Death Interest (IPDI) trust, requiring careful UK IHT400 reporting.",
          "Aligning a Spanish-asset will with your UK will prevents accidental revocation and ensures both €1,000,000 Andalusian allowances and UK spouse/residence nil-rate bands work together.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do UK heirs pay both Spanish Inheritance Tax and UK Inheritance Tax?",
        answer:
          "If the deceased was UK-domiciled (or long-term UK resident), HMRC includes the Andalusian property in the worldwide UK estate at 40% above available nil-rate bands. For most Group I/II heirs, Andalusia ISD is €0 (under €1M per heir), so only UK IHT applies; where Spanish ISD is payable above €1M, HMRC Unilateral Relief deducts it from the UK IHT due on that property.",
      },
      {
        question: "Can I offset Marbella Plusvalía Municipal against UK Inheritance Tax?",
        answer:
          "No. HMRC Unilateral Relief applies only to taxes of a similar character to UK Inheritance Tax (Spanish ISD / Modelo 650). Municipal Plusvalía is a local land value appreciation tax and is not directly creditable against UK IHT, though it may be deductible as an administration/debt item depending on circumstances.",
      },
      {
        question: "What if the deceased was a permanent tax resident in Spain and no longer UK-domiciled?",
        answer:
          "If the deceased had severed UK domicile and fell outside the UK's 10-out-of-20-year residence-based IHT tail, HMRC generally taxes only UK-situs assets, leaving the Andalusian estate taxed solely in Andalusia (€0 up to €1M per Group I/II heir + 99% bonification).",
      },
      {
        question: "Should a UK buyer still make a separate Spanish will for Costa del Sol property?",
        answer:
          "Yes. A Spanish will limited strictly to Spanish assets and electing English/Scottish/Northern Irish national law under EU Regulation 650/2012 (Brussels IV) speeds up Andalusian probate by 3 to 5 months and avoids forced Spanish heirship disputes without overriding your UK will.",
      },
    ],
    relatedSlugs: [
      "guides/99-percent-bonification-andalusia-expats",
      "guides/uk-irish-scandinavian-heirs-spain",
      "calculator/andalusia-inheritance-tax-non-residents",
    ],
  },
  {
    slug: "blog/what-happens-if-you-miss-6-month-modelo-650-deadline",
    title: "Missed the 6-Month Modelo 650 Deadline in Spain? Surcharges & Fixes",
    metaDescription:
      "What happens if non-resident heirs miss Spain's 6-month Modelo 650 deadline? Exact 1%/month surcharges, €100–€200 zero-tax fines, 99% relief preservation, and how to regularise.",
    kicker: "Late Filing Recovery · Article 27 LGT & AEAT ONGT",
    h1: "Missed the 6-month Modelo 650 deadline in Spain? Surcharges and how to fix it",
    keyMetricBadge: "1%/month surcharge (1–12m) · €100–€200 fine if €0 tax",
    directAnswer:
      "Missing Spain's 6-month Modelo 650 deadline does not forfeit Andalusia's €1,000,000 allowance or 99% bonification, provided you file voluntarily before an AEAT demand. Under Article 27 LGT, voluntary late filing incurs a 1% surcharge plus 1% per full month late (up to 12%), rising to 15% plus ~4.06% annual interest after 12 months, or €100–€200 fixed fines when tax is €0.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Missed Modelo 650 Deadline", href: "/blog/what-happens-if-you-miss-6-month-modelo-650-deadline/" },
    ],
    showCalculator: true,
    serviceOffer: homePageData.serviceOffer,
    comparisonTable: {
      caption: "Real Cost of Missing the 6-Month Modelo 650 Deadline in Andalusia (2026)",
      headers: [
        "Delay After Month-6 Cutoff",
        "€600k Estate (Group I/II — €0 ISD)",
        "€1.5M Estate (Group I/II — ~€1,080 ISD)",
        "Late Interest (4.0625% p.a.)",
        "99% Bonification Preserved?",
      ],
      rows: [
        {
          cells: ["Filed 2 months late (Month 8)", "€100 – €200 fixed fine", "~€32 surcharge (3%)", "€0", "Yes (100% intact)"],
          highlighted: true,
        },
        {
          cells: ["Filed 6 months late (Month 12)", "€100 – €200 fixed fine", "~€76 surcharge (7%)", "€0", "Yes (100% intact)"],
        },
        {
          cells: ["Filed 14 months late (Month 20)", "€100 – €200 fixed fine", "~€162 surcharge (15%)", "~€7 per month of delay after month 12", "Yes (100% intact)"],
        },
        {
          cells: ["After AEAT formal demand notice", "€200+ formal sanction", "50% – 150% penalty (€540 – €1,620+)", "Accrues from month 7", "Yes if claimed, but enforcement applies"],
        },
      ],
      footnote:
        "Figures illustrate voluntary extemporaneous filing under Art. 27 & Art. 198 Ley General Tributaria (LGT). A 25% prompt-payment discount applies to surcharges/fines paid within the statutory notice window.",
    },
    sections: [
      {
        heading: "Do you lose Andalusia's 99% bonification if you file late?",
        paragraphs: [
          "This is the single biggest fear among non-resident families who discover the 6-month rule too late. Under current AEAT and Andalusian practice, missing the 6-month deadline does NOT disqualify Group I or II heirs from the €1,000,000 personal allowance or the 99% bonification.",
        ],
        bullets: [
          "The surcharge is calculated strictly on the final net tax payable (cuota a ingresar) after applying Andalusia's €1M exemption and 99% relief — not on the gross estate value.",
          "If your net Andalusian ISD is €0, a 1% or 15% percentage surcharge on €0 remains €0; instead, AEAT may issue a modest €100–€200 fixed late-filing sanction under Article 198 LGT (reduced for voluntary prompt payment).",
          "Crucially, voluntary filing BEFORE receiving a formal notification (requerimiento) from AEAT avoids the severe 50%–150% enforcement penalties.",
        ],
      },
      {
        heading: "The 4-year prescription myth vs frozen Costa del Sol assets",
        paragraphs: [
          "Some heirs hear that Spanish Inheritance Tax prescribes after 4 years and 6 months and consider waiting it out. In practice, waiting creates severe legal and financial blockages:",
        ],
        bullets: [
          "You cannot sell, mortgage, or legally transfer title to a Marbella, Estepona, or Nerja property without a stamped Modelo 650 and Land Registry inscription.",
          "Spanish bank accounts remain frozen, and town halls continue charging IBI, rubbish tax, and community fees — risking embargo if unpaid.",
          "If AEAT sends a single registered notification to the Spanish property address (which counts as legal notice even if unread), the 4-year prescription clock resets immediately and 50%–150% penalties trigger.",
        ],
      },
      {
        heading: "Don't forget municipal Plusvalía Municipal deadlines",
        paragraphs: [
          "Modelo 650 is not the only 6-month deadline. Heirs must also declare municipal Plusvalía (IIVTNU) before the local Andalusian town hall within 6 months of death (extendable to 12 months if requested within the first 6 months).",
        ],
        bullets: [
          "Unlike Andalusian ISD, Plusvalía has NO €1M exemption and often costs €1,500–€9,500+ on Costa del Sol villas.",
          "Late town hall surcharges mirror Article 27 LGT (1% per month up to 12 months, then 15% plus interest).",
          "If you missed both deadlines, submitting both Modelo 650 and the town hall Plusvalía return in the same week stops ongoing monthly surcharge escalation.",
        ],
      },
    ],
    howTo: {
      title: "How to regularise a late Modelo 650 filing in 3 steps",
      totalTimeIso: "P30D",
      steps: [
        {
          name: "Check whether AEAT has issued a formal demand notice",
          text: "Your Spanish representative checks the AEAT electronic mailbox (DEHú) and local property correspondence to confirm voluntary filing status (extemporánea sin requerimiento).",
          duration: "P3D",
        },
        {
          name: "Sign the Notary Deed and file Modelo 650 electing Andalusia law",
          text: "Submit Modelo 650 electronically to AEAT ONGT immediately, claiming the €1,000,000 allowance and 99% bonification, and pay any small net ISD principal.",
          duration: "P21D",
        },
        {
          name: "Settle the automated surcharge notice with the 25% prompt discount",
          text: "Weeks later, AEAT issues the Article 27 surcharge (or €100–€200 zero-tax fine); paying within the statutory period qualifies for a 25% reduction.",
          duration: "P7D",
        },
      ],
    },
    faqs: [
      {
        question: "Can I request a Modelo 650 extension after 5 months have passed?",
        answer:
          "No. Under Spanish ISD regulations, the 6-month prórroga request must be filed strictly within the first 5 months from the date of death. Once month 5 passes, no extension can be granted, though you can still file Modelo 650 voluntarily with capped 1%-per-month surcharges.",
      },
      {
        question: "What if we already paid 100% State tax by mistake or missed the Andalusia election?",
        answer:
          "If an earlier Modelo 650 overpaid Spanish ISD by applying State rules instead of Andalusia's 99% bonification, heirs can file an administrative rectification request (rectificación de autoliquidación) within 4 years of the filing deadline to reclaim the overpaid tax plus statutory interest.",
      },
      {
        question: "How much is the late fine if my Andalusia inheritance tax is €0?",
        answer:
          "When voluntary late Modelo 650 shows €0 tax due, percentage surcharges (1%–15%) produce €0. Instead, AEAT typically issues a fixed administrative fine of €100 to €200 under Article 198 LGT, reduced by 25%–40% for prompt payment without appeal.",
      },
    ],
    relatedSlugs: [
      "guides/modelo-650-non-resident-deadlines-penalties",
      "blog/how-long-spanish-probate-takes-andalusia",
      "guides/99-percent-bonification-andalusia-expats",
    ],
  },
  {
    slug: "blog/selling-inherited-property-marbella-capital-gains-plusvalia",
    title: "Selling an Inherited Property in Marbella: Plusvalía & Capital Gains Tax",
    metaDescription:
      "Taxes when selling an inherited Marbella or Costa del Sol property as a non-resident: 19% IRNR Capital Gains Tax, 3% buyer retention, Plusvalía rules, and probate valuation strategy.",
    kicker: "Exit & Sale Strategy · Marbella & Costa del Sol",
    h1: "Selling an inherited property in Marbella: Plusvalía and Capital Gains Tax",
    keyMetricBadge: "19% Non-Resident CGT · 3% buyer retention at completion",
    directAnswer:
      "Selling an inherited Marbella property triggers two main local taxes: 19% Spanish Non-Resident Capital Gains Tax (IRNR Modelo 210) on the net gain above the probate value declared on Modelo 650, plus municipal Plusvalía if sold in a later tax year. Buyers also withhold 3% of the sale price at completion, and choosing too low a probate valuation inflates the 19% CGT bill.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      { label: "Selling Inherited Property in Marbella", href: "/blog/selling-inherited-property-marbella-capital-gains-plusvalia/" },
    ],
    showCalculator: true,
    serviceOffer: homePageData.serviceOffer,
    comparisonTable: {
      caption: "How Probate Valuation on Modelo 650 Impacts 19% Capital Gains Tax on a €920,000 Marbella Sale",
      headers: [
        "Probate Value Declared (1 Group I/II Heir)",
        "Andalusia ISD Paid",
        "Net Sale Proceeds (after €45k fees)",
        "Taxable Capital Gain",
        "19% Non-Resident CGT (Modelo 210)",
      ],
      rows: [
        {
          cells: [
            "€620,000 (Catastro Valor de Referencia only)",
            "€0",
            "€875,000",
            "€255,000",
            "~€48,450 CGT payable",
          ],
        },
        {
          cells: [
            "€900,000 (Certified Market Appraisal)",
            "€0 (still under €1M!)",
            "€875,000",
            "€0 (or minor loss)",
            "€0 CGT (3% retention refunded)",
          ],
          highlighted: true,
        },
      ],
      footnote:
        "Assumes 1 Group I/II heir with full €1,000,000 Andalusia allowance and €45,000 combined agency, notary, and Plusvalía acquisition/sale costs. Always validate market appraisal against AEAT valuation rules.",
    },
    sections: [
      {
        heading: "The probate valuation trap: why declaring low costs you 19%",
        paragraphs: [
          "Historically, families declared the lowest permissible tax value on Modelo 650 to minimise inheritance tax. In Andalusia today, that habit backfires severely whenever a Group I or II heir inherits a home worth under €1,000,000 per heir.",
        ],
        bullets: [
          "Under Andalusia's €1,000,000 allowance, declaring a Marbella apartment at €900,000 market value instead of a €620,000 Valor de Referencia still results in €0 Spanish Inheritance Tax.",
          "However, that higher probate value becomes your CGT acquisition cost basis (valor de adquisición) when you sell.",
          "Every €100,000 of under-valuation on Modelo 650 creates €19,000 of avoidable Spanish Non-Resident Capital Gains Tax at 19% upon sale — or even on shares above €1M where Andalusia ISD is only ~0.2% vs 19% CGT.",
        ],
      },
      {
        heading: "How the 3% non-resident retention works at the Marbella notary",
        paragraphs: [
          "Whenever a non-resident heir sells Spanish real estate, the buyer is legally required to withhold 3% of the gross sale price and pay it directly to AEAT using Modelo 211 within 30 days.",
        ],
        bullets: [
          "On an €850,000 Marbella sale, the buyer retains €25,500 at completion; you receive €824,500 minus mortgage/agency settlements.",
          "Within 3 months following the 1-month Modelo 211 period (4 months total from completion), your lawyer files Modelo 210 calculating the true 19% gain.",
          "If you sold close to your probate valuation and incurred €0 gain (or tax under 3%), you apply for a refund of the excess 3% retention — AEAT normally refunds within 6 to 10 months provided all prior annual IBI and non-resident income tax returns (Modelo 210 imputed rent) are up to date.",
        ],
      },
      {
        heading: "Paying Plusvalía twice? Timing the sale around the inheritance year",
        paragraphs: [
          "An inherited property triggers municipal Plusvalía Municipal (IIVTNU) upon inheritance, and can trigger a second Plusvalía assessment upon resale depending on timing and price appreciation.",
        ],
        bullets: [
          "Inheritance Plusvalía covers the period from when the deceased originally bought the Marbella property until the date of death.",
          "If the heirs sell the property within the same calendar year (or at a price equal to or lower than the probate value), the second Plusvalía is often €0 under Spain's updated real-gain calculation.",
          "Always have a lawyer compare both the objective coefficient method and the real-gain method (método real) before paying Marbella Town Hall.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I deduct Spanish probate legal fees and Plusvalía from Capital Gains Tax?",
        answer:
          "Yes. Under Spanish IRNR rules, notary fees, Land Registry charges, inheritance legal fees directly tied to acquiring the property, and the inheritance Plusvalía Municipal paid by the seller increase your acquisition cost basis, while estate agency commission and sale legal fees reduce your net sale proceeds.",
      },
      {
        question: "Do UK residents also pay UK Capital Gains Tax when selling an inherited Marbella home?",
        answer:
          "Yes, if you are UK tax resident at the time of sale. HMRC taxes any gain above the UK probate market value (at 18% or 24% residential CGT rates for 2026), but under the UK–Spain Double Taxation Treaty you can credit the 19% Spanish CGT paid against your UK CGT liability on the same disposal.",
      },
      {
        question: "Can we inherit and sell a Marbella villa on the exact same day?",
        answer:
          "Yes, provided all heirs have Spanish NIEs, Modelo 650 is prepared ready for filing, and the buyer agrees to coordinate notary completion immediately after the Deed of Acceptance is signed. Even on same-day sales, the 3% buyer retention still applies if the heirs are non-resident.",
      },
      {
        question: "Why would AEAT delay refunding my 3% retention after selling?",
        answer:
          "The most common reason AEAT freezes a 3% Modelo 210 refund is missing annual non-resident imputed income tax returns (Modelo 210) for the years between inheritance and sale, or unpaid tax debts on the deceased's or heirs' NIEs.",
      },
    ],
    relatedSlugs: [
      "areas/marbella",
      "guides/99-percent-bonification-andalusia-expats",
      "blog/spanish-inheritance-tax-uk-residents-double-taxation",
    ],
  },
  {
    slug: "blog/spain-inheritance-tax-spouse-andalusia-rules",
    title: "Spain Inheritance Tax for Spouses in Andalusia: 2026 Non-Resident Rules",
    metaDescription:
      "Is there inheritance tax in Spain for a surviving spouse? Learn how Andalusia's €1,000,000 Group II allowance, 99% bonification, and usufructo rules protect non-resident spouses.",
    kicker: "Spouse & Partner Rules · Andalusia ISD 2026",
    h1: "Spain inheritance tax for spouses in Andalusia: €1M allowance, 99% relief & usufructo",
    keyMetricBadge: "€0 up to €1M per spouse · 99% relief above €1M",
    directAnswer:
      "Yes, Spain levies inheritance tax (ISD), though rules vary sharply by region. In Andalusia, a surviving spouse or registered civil partner (pareja de hecho) sits in Group II, receiving a €1,000,000 allowance plus a 99% bonification above €1,000,000 — even as a non-resident. Unregistered partners pay Group IV rates, while a surviving spouse inheriting a life usufructo lowers taxable share further.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "Spain Inheritance Tax for Spouses",
        href: "/blog/spain-inheritance-tax-spouse-andalusia-rules/",
      },
    ],
    showCalculator: true,
    serviceOffer: homePageData.serviceOffer,
    comparisonTable: {
      caption:
        "Andalusia Inheritance Tax for a Surviving Spouse or Partner (2026 Non-Resident Scenarios)",
      headers: [
        "Relationship & Legal Structure",
        "ISD Group",
        "Personal Allowance",
        "99% Bonification?",
        "Tax on €750k Inherited Share",
        "Tax on €1.5M Inherited Share",
      ],
      rows: [
        {
          cells: [
            "Married Spouse (Andalusia law elected)",
            "Group II",
            "€1,000,000",
            "Yes (99% off quota)",
            "€0",
            "~€1,080",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Registered Civil Partner (Pareja de Hecho)",
            "Group II",
            "€1,000,000",
            "Yes (99% off quota)",
            "€0",
            "~€1,080",
          ],
        },
        {
          cells: [
            "Spouse taking Life Usufructo (age 69 = 20% value)",
            "Group II",
            "€1,000,000",
            "Yes (99% off quota)",
            "€0 (tax base €150k)",
            "€0 (tax base €300k)",
          ],
        },
        {
          cells: [
            "Unmarried Partner (NOT formally registered)",
            "Group IV",
            "€0",
            "No (2.0x–2.2x)",
            "~€335,000–€369,000",
            "~€725,000–€798,000",
          ],
        },
      ],
      footnote:
        "Assumes Modelo 650 is filed on time electing Andalusia regional rules. Unregistered cohabiting partners without official pareja de hecho or equivalent foreign civil partnership registration are treated as legal strangers (Group IV).",
    },
    sections: [
      {
        heading: "Is there inheritance tax in Spain for a surviving spouse?",
        paragraphs: [
          "Unlike the UK — where assets passing between married spouses or civil partners are normally 100% exempt from Inheritance Tax — Spain does not grant a blanket national spouse exemption. Instead, Impuesto sobre Sucesiones y Donaciones (ISD) is calculated per heir, and each Autonomous Community sets its own allowances and reductions.",
          "Under default Spanish State rules, a spouse receives only €15,956.87. However, because non-resident heirs (both EU and non-EU, including UK, US, and Swiss residents) are legally entitled to apply the regional law where the highest-value Spanish asset is located, spouses inheriting property on the Costa del Sol benefit from Andalusia's far more generous regime.",
        ],
        bullets: [
          "Married spouses sit in Group II and receive a €1,000,000 personal reduction per spouse in Andalusia.",
          "Any inherited share above €1,000,000 receives a 99% bonification off the calculated tax quota, reducing the effective marginal rate above €1M to roughly 0.07%–0.26%.",
          "On jointly owned Spanish property (50/50 title), only the deceased spouse's 50% share enters the Spanish inheritance estate — meaning a €1.8M Marbella villa has a €900,000 deceased share, yielding €0 Andalusian ISD.",
        ],
      },
      {
        heading: "Registered civil partners vs unmarried cohabiting partners",
        paragraphs: [
          "Andalusia treats registered civil partners (pareja de hecho inscrita en el Registro de Parejas de Hecho de Andalucía, or an equivalent EU/foreign statutory civil partnership properly apostilled and proven) identically to married spouses in Group II.",
        ],
        bullets: [
          "Formal marriage or statutory civil registration must exist prior to death to claim the €1,000,000 Group II allowance and 99% bonification.",
          "Long-term cohabiting partners who never married or registered a civil partnership fall into Group IV — receiving €0 allowance, no 99% relief, and a 2.0x–2.2x multiplier.",
          "Before buying or holding Andalusian property as an unmarried couple, registering as pareja de hecho (or marrying) eliminates the single largest tax trap in Spanish succession.",
        ],
      },
      {
        heading: "Usufructo vs bare ownership (nuda propiedad): how the 89-minus-age rule works",
        paragraphs: [
          "Many Spanish and cross-border wills leave the surviving spouse a life interest (usufructo vitalicio) in the Andalusian home while passing bare ownership (nuda propiedad) directly to the children. Spanish ISD values a life usufructo using the statutory formula: 89 minus the spouse's age at death, expressed as a percentage (capped at a 70% maximum and 10% minimum).",
        ],
        bullets: [
          "If a spouse aged 69 inherits a life usufructo over a €1,500,000 deceased share, the usufructo is valued at 20% (89 − 69 = 20%), or €300,000 — well inside the €1,000,000 Group II threshold (€0 tax).",
          "The remaining 80% bare ownership (€1,200,000) passes to the children, each receiving their own separate €1,000,000 Andalusia allowance and 99% bonification.",
          "Crucially, when the surviving spouse later passes away, consolidating bare ownership into full ownership for the children only triggers tax on the extinguished usufructo percentage — preventing double taxation of the full property value in high-value estates.",
        ],
      },
      {
        heading: "Why non-resident spouses still must file Modelo 650 within 6 months",
        paragraphs: [
          "Even when a surviving spouse's Andalusian inheritance tax liability is €0, filing Modelo 650 before the 6-month deadline is mandatory to unlock frozen Spanish bank accounts and update the Land Registry title.",
        ],
        bullets: [
          "The €1,000,000 allowance and 99% bonification are not automatic unless the Modelo 650 return explicitly elects Andalusia regional legislation.",
          "Do not overlook municipal Plusvalía Municipal (IIVTNU) at the local town hall: unlike ISD, Plusvalía does not grant a €1,000,000 spouse exemption, although some Andalusian municipalities offer modest primary-residence rebates for resident spouses.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do UK-resident spouses qualify for Andalusia's €1,000,000 allowance after Brexit?",
        answer:
          "Yes. Following Spanish Supreme Court rulings and Spain's 2021 anti-fraud law alignment, non-EU residents — including UK, US, Canadian, and Swiss spouses — have the exact same statutory right as Spanish and EU residents to elect Andalusia regional ISD allowances and the 99% bonification on Modelo 650.",
      },
      {
        question: "If a Spanish home is in joint names, does the surviving spouse pay tax on 100% of it?",
        answer:
          "No. Unlike UK joint tenancy with automatic right of survivorship, Spanish deeds register each co-owner's specific share (typically 50% each). On the first death, only the deceased spouse's 50% share is inherited and declared on Modelo 650.",
      },
      {
        question: "Does a spouse pay Plusvalía Municipal when inheriting in Andalusia?",
        answer:
          "Usually yes, if the inherited asset includes urban land and gained value since the deceased's original purchase. Municipal Plusvalía has no €1,000,000 exemption and must be declared at the local Costa del Sol town hall within 6 months (extendable to 12 months).",
      },
      {
        question: "Can a spouse elect Andalusia rules if they only inherit a Spanish bank account?",
        answer:
          "Yes. If the deceased's highest-value Spanish asset — including sole or joint Spanish bank balances — is held at a branch or real estate located in Andalusia, non-resident spouses apply Andalusia's €1,000,000 allowance and 99% bonification.",
      },
    ],
    relatedSlugs: [
      "guides/99-percent-bonification-andalusia-expats",
      "blog/inheriting-property-spain-non-resident-rates-guide",
      "blog/spanish-inheritance-tax-uk-residents-double-taxation",
    ],
  },
  {
    slug: "blog/spain-inheritance-tax-by-region-andalusia-vs-madrid",
    title: "Spain Inheritance Tax by Region (2026): Andalusia vs Madrid, Valencia & Foreign Assets",
    metaDescription:
      "Compare Spain inheritance tax by region for non-residents in 2026: Andalusia vs Madrid, Valencia, and Catalonia, plus how Spain taxes Spanish-situs vs foreign assets.",
    kicker: "Regional Comparison · Andalusia vs Madrid 2026",
    h1: "Spain inheritance tax by region: Andalusia vs Madrid, Valencia & foreign assets",
    keyMetricBadge: "Andalusia €1M + 99% relief · Spanish-situs assets only",
    directAnswer:
      "Spanish inheritance tax varies dramatically by region, and non-residents only pay tax on Spanish-situs assets rather than worldwide estates. When the highest-value Spanish asset is in Andalusia, non-resident Group I and II heirs get a €1,000,000 allowance plus 99% relief, compared with Madrid's 99% bonification (with €15,957–€16,000 base allowances), Valencia's 99% Group I/II relief, and Catalonia's tiered €100,000 allowances and sliding-scale bonifications.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "Spain Inheritance Tax by Region",
        href: "/blog/spain-inheritance-tax-by-region-andalusia-vs-madrid/",
      },
    ],
    showCalculator: true,
    serviceOffer: homePageData.serviceOffer,
    comparisonTable: {
      caption:
        "Spain Inheritance Tax by Region for Non-Resident Heirs (2026 Comparison)",
      headers: [
        "Spanish Region / Regime",
        "Group I/II Base Allowance",
        "Group I/II Bonification",
        "Group III (Siblings) Relief",
        "Est. ISD on €600k Share (Child)",
      ],
      rows: [
        {
          cells: [
            "Andalusia (Costa del Sol, Málaga, Cádiz)",
            "€1,000,000 per heir",
            "99% above €1,000,000",
            "€7,993 allowance; no bonification",
            "€0",
          ],
          highlighted: true,
        },
        {
          cells: [
            "Madrid",
            "€16,000 (Group II) / €16,000–€48k (Group I)",
            "99% off quota (Group I & II)",
            "25% (siblings) / 50% (expanded reform)",
            "~€1,250",
          ],
        },
        {
          cells: [
            "Valencia (Alicante, Costa Blanca)",
            "€100,000",
            "99% off quota (Group I & II)",
            "No general Group III bonification",
            "~€950",
          ],
        },
        {
          cells: [
            "Catalonia (Barcelona, Costa Brava)",
            "€100,000 (spouse/child)",
            "Sliding scale: 99% spouse; ~60%→20% child",
            "€8,000 allowance; no bonification",
            "~€34,000–€52,000",
          ],
        },
        {
          cells: [
            "State Default (if regional law NOT elected)",
            "€15,957",
            "0% (none)",
            "€7,993 allowance; 1.5882x+",
            "~€132,000",
          ],
        },
      ],
      footnote:
        "Illustrative estimates for an adult child (Group II) inheriting a €600,000 net share. Regional allowances and bonifications are subject to statutory Autonomous Community legislation and proper election on Modelo 650.",
    },
    sections: [
      {
        heading: "How non-residents qualify for regional Spanish inheritance tax rules",
        paragraphs: [
          "Spain's 17 Autonomous Communities (Comunidades Autónomas) set their own ISD reductions, tax scales, and bonifications. Historically, non-residents were forced onto the punitive State scale until the European Court of Justice (Case C-127/12) and Spain's Supreme Court extended regional tax rights to all EU and non-EU heirs.",
        ],
        bullets: [
          "When both the deceased and the heir live outside Spain, the applicable regional law is the Autonomous Community where the highest total value of Spanish assets is located.",
          "If a non-resident owns a €950,000 villa in Marbella (Andalusia) and a €120,000 flat in Madrid, Andalusia's regional law governs the entire Spanish estate on Modelo 650.",
          "If a non-resident owns NO assets in Spain (other than a minor Spanish bank account), the region holding the highest-value Spanish asset still determines the regional tax regime.",
        ],
      },
      {
        heading: "Andalusia vs Madrid, Valencia, and Catalonia in 2026",
        paragraphs: [
          "While Madrid pioneered the 99% ISD bonification in Spain, Andalusia goes one step further for Group I and II heirs (spouses, children, grandchildren, parents) by combining a €1,000,000 tax-free personal allowance with a 99% reduction above €1,000,000.",
        ],
        bullets: [
          "Andalusia: €0 tax up to €1,000,000 per Group I/II heir, and only ~0.2% effective tax on the excess above €1,000,000 — making it Spain's lowest-tax region for estates up to €1M per heir.",
          "Madrid: Applies a 99% bonification from the first euro above a modest ~€16,000 personal allowance (around 1% of the gross quota, or roughly €1,250 on a €600k share), and additionally offers a 25%–50% bonification for siblings, nieces, and nephews (Group III) where Andalusia grants none.",
          "Valencia: Reinstated a 99% Group I/II bonification above a €100,000 allowance, keeping close parity with Madrid for direct family.",
          "Catalonia: Remains significantly higher for children and wider relatives because its Group II child bonification tapers down sharply as the inherited share rises.",
        ],
      },
      {
        heading: "Foreign assets vs Spanish-situs assets: what Spain actually taxes",
        paragraphs: [
          "One of the most frequent worries in Google searches is whether inheriting a Spanish holiday home exposes foreign bank accounts, UK pensions, or overseas property to Spanish Inheritance Tax. The answer depends strictly on the tax residence of the individual heir.",
        ],
        bullets: [
          "Non-resident heirs (obligación real): If you are tax-resident in the UK, Ireland, Scandinavia, Germany, or the US, Spain taxes ONLY Spanish-situs assets (Spanish real estate, Spanish bank balances, Spanish company shares, or Spanish vehicles). Foreign assets are completely outside Spanish ISD.",
          "Spanish tax-resident heirs (obligación personal): If the heir lives in Spain for more than 183 days a year (Spanish tax resident), Spain taxes their worldwide inheritance — including UK or overseas property and accounts — even if the deceased lived abroad, with foreign tax credit relief for inheritance tax paid abroad.",
          "Even when non-residents declare only Spanish assets on Modelo 650, AEAT checks pre-existing Spanish wealth (patrimonio preexistente en España) to verify whether any Group III/IV wealth multiplier applies.",
        ],
      },
      {
        heading: "What if the deceased was resident in Spain, or left assets in two regions?",
        paragraphs: [
          "Connecting factors flip if either party was Spanish tax-resident at the date of death:",
        ],
        bullets: [
          "Deceased Spanish resident (say in Málaga) + non-resident UK child: Andalusia regional rules apply because the deceased's habitual residence over the preceding 5 years was Andalusia.",
          "Deceased non-resident + Spanish assets split between Andalusia and Madrid: whichever region holds more than 50% of the gross Spanish asset value sets the regional ISD law for the non-resident heir.",
          "Filing is always submitted electronically to AEAT's National Tax Office (ONGT) in Madrid whenever the heir is non-resident, even when electing Andalusia's regional legislation.",
        ],
      },
    ],
    faqs: [
      {
        question: "Why does Andalusia beat Madrid for most non-resident families inheriting under €1M?",
        answer:
          "Andalusia gives each Group I or II heir a full €1,000,000 personal allowance before any tax is calculated, resulting in €0 ISD up to €1M. Madrid taxes from ~€16,000 and then deducts 99%, leaving roughly 1% of the gross quota (~€1,250 on €600k or ~€3,100 on €1M).",
      },
      {
        question: "Which region is better if a sibling, niece, or nephew inherits in Spain?",
        answer:
          "Madrid is significantly cheaper for Group III heirs (siblings, nieces, nephews, aunts, uncles) because Madrid grants a Group III bonification (expanded to 50% in Madrid's regional reform), whereas Andalusia offers no bonification for Group III or Group IV.",
      },
      {
        question: "Does a non-resident UK heir have to list UK property or ISAs on Spain's Modelo 650?",
        answer:
          "No. Non-resident heirs are taxed under obligación real and only declare assets located in Spain (Spanish real estate, Spanish bank accounts, Spanish vehicles, or Spanish investments). Foreign assets are excluded from Spanish Modelo 650.",
      },
      {
        question: "What happens if an adviser accidentally files Modelo 650 under State rules instead of Andalusia?",
        answer:
          "The heir is charged punitive State rates (€15,957 allowance and no 99% relief). Fortunately, heirs can file a formal rectification claim (rectificación de autoliquidación) within 4 years of the deadline to recover the overpaid tax plus statutory interest.",
      },
    ],
    relatedSlugs: [
      "guides/99-percent-bonification-andalusia-expats",
      "blog/inheriting-property-spain-non-resident-rates-guide",
      "guides/uk-irish-scandinavian-heirs-spain",
    ],
  },
  {
    slug: "blog/inheriting-property-spain-non-resident-rates-guide",
    title: "Inheriting Property in Spain: 2026 Non-Resident Tax Rates, Multipliers & Calculator",
    metaDescription:
      "Complete 2026 guide to Spain inheritance tax rates when inheriting property as a non-resident or UK resident: Andalusia 7%–26% scale, State 7.65%–34% scale, multipliers, and calculator.",
    kicker: "Rates & Multipliers · Step-by-Step Guide 2026",
    h1: "Inheriting a property in Spain: non-resident tax rates, multipliers & calculator",
    keyMetricBadge: "7%–26% Andalusia scale · 99% relief for Group I/II",
    directAnswer:
      "Inheriting property in Spain as a non-resident triggers Impuesto sobre Sucesiones y Donaciones (ISD) on a progressive scale from 7% to 26% in Andalusia (7.65% to 34% under State rules), multiplied by 1.0x to 2.2x depending on relationship group and pre-existing wealth. For Andalusia properties, Group I and II heirs pay €0 up to €1,000,000 per heir and ~0.2% effective tax above that.",
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Blog", href: "/blog/" },
      {
        label: "Inheriting Property in Spain: Rates & Guide",
        href: "/blog/inheriting-property-spain-non-resident-rates-guide/",
      },
    ],
    showCalculator: true,
    serviceOffer: homePageData.serviceOffer,
    comparisonTable: {
      caption:
        "Andalusia Progressive ISD Tax Brackets & Relationship Multipliers (2026)",
      headers: [
        "Net Taxable Base Bracket (After Allowance)",
        "Andalusia Marginal Rate",
        "State Default Rate (Fallback)",
        "Group I/II Multiplier",
        "Group III / Group IV Multiplier",
      ],
      rows: [
        {
          cells: [
            "€0 – €7,993.46",
            "7.00%",
            "7.65%",
            "1.0000x (then 99% off)",
            "1.5882x–1.747x (III) / 2.0x–2.2x (IV)",
          ],
          highlighted: true,
        },
        {
          cells: [
            "€7,993.46 – €23,980.38",
            "8.00%",
            "8.50% – 9.35%",
            "1.0000x (then 99% off)",
            "1.5882x–1.747x (III) / 2.0x–2.2x (IV)",
          ],
        },
        {
          cells: [
            "€23,980.38 – €39,967.30",
            "9.00%",
            "10.20% – 11.05%",
            "1.0000x (then 99% off)",
            "1.5882x–1.747x (III) / 2.0x–2.2x (IV)",
          ],
        },
        {
          cells: [
            "€39,967.30 – €79,934.61",
            "11.00%",
            "11.90% – 15.30%",
            "1.0000x (then 99% off)",
            "1.5882x–1.747x (III) / 2.0x–2.2x (IV)",
          ],
        },
        {
          cells: [
            "€79,934.61 – €159,869.22",
            "14.00%",
            "16.15% – 18.70%",
            "1.0000x (then 99% off)",
            "1.5882x–1.747x (III) / 2.0x–2.2x (IV)",
          ],
        },
        {
          cells: [
            "€159,869.22 – €398,777.08",
            "18.00%",
            "21.25% – 25.50%",
            "1.0000x (then 99% off)",
            "1.5882x–1.747x (III) / 2.0x–2.2x (IV)",
          ],
        },
        {
          cells: [
            "€398,777.08 – €797,554.15",
            "22.00%",
            "29.75%",
            "1.0000x (then 99% off)",
            "1.5882x–1.747x (III) / 2.0x–2.2x (IV)",
          ],
        },
        {
          cells: [
            "Over €797,554.15",
            "26.00%",
            "34.00%",
            "1.0000x (then 99% off)",
            "1.5882x–1.747x (III) / 2.0x–2.2x (IV)",
          ],
        },
      ],
      footnote:
        "Group I/II heirs (spouses, children, parents) deduct €1,000,000 per heir before entering the Andalusia scale above, then receive a 99% bonification on the resulting quota. Group III (€7,993 allowance) and Group IV (€0 allowance) do not receive the 99% bonification.",
    },
    sections: [
      {
        heading: "How Spain inheritance tax rates work in 2026",
        paragraphs: [
          "Unlike UK Inheritance Tax — which applies a flat 40% rate to the whole estate above the nil-rate band before assets are distributed — Spanish ISD taxes each beneficiary individually on the net value they receive.",
          "In Andalusia, the progressive scale starts at 7% and rises across 8 brackets to a top marginal rate of 26% (compared with 7.65% to 34% under default State law). Before applying the scale, each heir deducts their personal relationship allowance (€1,000,000 for Group I/II, €7,993.46 for Group III, €0 for Group IV).",
        ],
        bullets: [
          "Step 1 — Net Share: Start with the property's fiscal value (at least Catastro Valor de Referencia) plus 3% household contents (ajuar doméstico) where applicable, minus Spanish mortgages, unpaid IBI, and funeral costs.",
          "Step 2 — Personal Allowance: Subtract €1,000,000 per Group I/II heir in Andalusia. If your net share is €1,000,000 or less, your taxable base is €0.",
          "Step 3 — Scale & Multiplier: Apply the 7%–26% progressive brackets to any excess, then multiply by the relationship/wealth coefficient (1.0x for Group I/II, 1.5882x–1.747x+ for Group III, 2.0x–2.2x+ for Group IV).",
          "Step 4 — Regional Bonification: Group I and II heirs deduct 99% of the final tax quota in Andalusia.",
        ],
      },
      {
        heading: "Understanding the wealth and relationship multipliers (Groups I–IV)",
        paragraphs: [
          "After calculating the gross progressive quota (cuota íntegra), Spanish ISD multiplies that figure by a coefficient based on two factors: how closely related you are to the deceased, and your pre-existing net wealth in Spain.",
        ],
        bullets: [
          "Group I (children under 21) and Group II (children 21+, spouses, registered partners, parents): 1.0x multiplier in Andalusia, plus €1,000,000 allowance and 99% bonification.",
          "Group III (siblings, nieces, nephews, aunts, uncles, in-laws): 1.5882x multiplier (rising to 1.747x+ if pre-existing Spanish wealth exceeds €402,678), with only €7,993.46 allowance and NO 99% relief.",
          "Group IV (unmarried unregistered partners, stepchildren outside Group II rules, cousins, friends): 2.0x multiplier (rising to 2.2x+ with higher Spanish wealth), €0 allowance, and NO 99% relief — effective rates can exceed 52%.",
        ],
      },
      {
        heading: "Example calculation for a UK resident inheriting a property in Spain",
        paragraphs: [
          "Suppose two UK-resident adult children inherit a Marbella villa valued at €1,600,000 with no mortgage (€800,000 each), or one UK-resident child inherits a €1,400,000 property alone:",
        ],
        bullets: [
          "Two children inheriting €800,000 each: Each child deducts €1,000,000, leaving €0 taxable base and €0 Spanish ISD (only municipal Plusvalía and notary/registry fees apply).",
          "One child inheriting €1,400,000 alone: Deducts €1,000,000 → €400,000 taxable base → ~€74,000 gross Andalusia quota → 1.0x multiplier → 99% bonification reduces Spanish ISD to roughly €740.",
          "One sibling or unregistered partner inheriting €400,000: Without Group I/II protection, the tax bill escalates into €125,000–€180,000+, making lifetime estate planning essential.",
        ],
      },
      {
        heading: "Other costs when inheriting property in Spain besides ISD",
        paragraphs: [
          "Even when your Andalusia ISD calculator result shows €0, non-resident heirs should budget for statutory transfer and local costs before the property can be registered or sold:",
        ],
        bullets: [
          "Plusvalía Municipal (IIVTNU): Town hall land-value appreciation tax, typically €1,200–€9,500 on Costa del Sol properties depending on holding period.",
          "Notary, Land Registry & Legal Fees: Usually €2,400–€5,500 for a standard uncontested estate, including NIE applications, translations, and Modelo 650 filing.",
          "UK IHT Interaction: UK-domiciled estates remain assessable to 40% UK Inheritance Tax on worldwide assets above £325,000 (or £500,000 with residence nil-rate band), though Spanish ISD paid qualifies for HMRC Unilateral Relief.",
        ],
      },
    ],
    howTo: {
      title: "How to calculate and pay Spanish inheritance tax when inheriting property",
      totalTimeIso: "P150D",
      steps: [
        {
          name: "Check the Catastro Valor de Referencia and debts",
          text: "Confirm the official tax reference value of the Spanish property (or certified market appraisal if planning an immediate resale) and deduct any Spanish mortgage or funeral bills.",
          duration: "P14D",
        },
        {
          name: "Confirm your ISD Group and obtain Spanish NIEs",
          text: "Verify whether each beneficiary qualifies for Group I/II, III, or IV, and obtain Spanish NIE tax numbers for all non-resident heirs.",
          duration: "P30D",
        },
        {
          name: "Calculate ISD using Andalusia's scale and 99% relief",
          text: "Run each heir's share through the calculator above, deducting the €1,000,000 Group I/II allowance and applying the 99% bonification.",
          duration: "P7D",
        },
        {
          name: "Sign the Notary Deed and file Modelo 650 within 6 months",
          text: "Execute the Deed of Acceptance before a Spanish notary, submit Modelo 650 to AEAT ONGT electing Andalusia regional law, pay town hall Plusvalía, and register title.",
          duration: "P90D",
        },
      ],
    },
    faqs: [
      {
        question: "How accurate is an online UK-resident Spanish inheritance tax calculator?",
        answer:
          "A calculator using Andalusia's 7%–26% scale, €1,000,000 Group I/II allowance, and 99% bonification provides an accurate baseline for each heir's share. Final figures on Modelo 650 also factor in the 3% household contents rule (ajuar doméstico), deductible Spanish debts, and any life usufructo split.",
      },
      {
        question: "What is the 3% household contents (ajuar doméstico) rule in Spain?",
        answer:
          "Spanish tax law automatically adds 3% of the deceased's net estate value to represent furniture and personal chattels, though Supreme Court case law restricts this 3% surcharge to assets intended for personal use rather than financial investments or rental real estate.",
      },
      {
        question: "Can a Spanish mortgage reduce the taxable inheritance value of a property?",
        answer:
          "Yes. Any outstanding mortgage balance secured on the Spanish property at the date of death (supported by a bank certificate) is deductible from the property's value before calculating each heir's net share.",
      },
      {
        question: "Do I pay Spanish inheritance tax if I sell the inherited property immediately?",
        answer:
          "Yes — Modelo 650 inheritance tax and municipal Plusvalía must be settled to register the heirs' title before a sale can complete. However, if Group I/II heirs declare a realistic market probate value within their €1,000,000 allowance, they pay €0 ISD and minimise 19% Spanish Capital Gains Tax on the resale.",
      },
    ],
    relatedSlugs: [
      "calculator/andalusia-inheritance-tax-non-residents",
      "blog/spain-inheritance-tax-spouse-andalusia-rules",
      "blog/spain-inheritance-tax-by-region-andalusia-vs-madrid",
    ],
  },
];

export function getPageBySlug(slug: string): NichePageData | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, "");
  return nichePages.find((p) => p.slug === normalized);
}
