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
];

export function getPageBySlug(slug: string): NichePageData | undefined {
  const normalized = slug.replace(/^\/+|\/+$/g, "");
  return nichePages.find((p) => p.slug === normalized);
}
