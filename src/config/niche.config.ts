export interface CalculatorOption {
  id: string;
  label: string;
  exemptThreshold: number;
  multiplierMin: number;
  multiplierMax: number;
  bonificationRate: number;
  useAndalusiaScale: boolean;
  notes: string;
}

const siteUrl = (
  process.env.SITE_URL || "https://andalusiainheritancetax.com"
).replace(/\/+$/, "");

export const nicheConfig = {
  brandName: "Andalusia Inheritance Tax Guide",
  domain: siteUrl,
  language: "en",
  locale: "en_GB",
  tagline:
    "Independent guide & non-resident inheritance tax calculator for Andalusia and the Costa del Sol",
  description:
    "2026 guide for UK, EU, and international heirs inheriting property in Andalusia: 99% bonification rules, Modelo 650 deadlines, Group I–IV rates, and Costa del Sol legal support.",
  author: {
    name: "Andalusia Inheritance Tax Editorial",
    role: "Cross-border Spanish succession & non-resident tax research team",
    url: `${siteUrl}/`,
  },
  areaServed: [
    "Marbella",
    "Estepona",
    "Mijas",
    "Benahavís",
    "Sotogrande",
    "Málaga",
    "Nerja",
  ],
  monetization: {
    mode: "lead-gen" as "lead-gen" | "affiliate",
    webhookUrl: process.env.LEAD_WEBHOOK_URL || "",
    whatsappNumber: process.env.WHATSAPP_NUMBER || "34600000000",
    ctaTitle: "Request a non-resident inheritance tax review",
    ctaSubtitle:
      "Connect with bilingual Spanish succession lawyers and wealth advisers on the Costa del Sol. Written assessment within 24 hours.",
    ctaButtonText: "Get a tailored legal quote",
  },
  calculator: {
    title: "Andalusia Non-Resident Inheritance Tax Calculator (2026)",
    unitLabel: "EUR estate share per heir",
    minUnits: 100000,
    maxUnits: 3000000,
    stepUnits: 25000,
    defaultUnits: 500000,
    options: [
      {
        id: "group-1-2-andalusia",
        label: "Group I & II — Spouse, children, parents (Andalusia 99% bonification)",
        exemptThreshold: 1000000,
        multiplierMin: 1.0,
        multiplierMax: 1.0,
        bonificationRate: 0.99,
        useAndalusiaScale: true,
        notes:
          "Applies €1,000,000 regional allowance per heir plus 99% tax relief on the excess (EU/EEA & non-EU heirs electing Andalusia law).",
      },
      {
        id: "group-1-2-state-trap",
        label: "Group I & II — Non-resident State default (no regional election)",
        exemptThreshold: 15957,
        multiplierMin: 1.0,
        multiplierMax: 1.05,
        bonificationRate: 0,
        useAndalusiaScale: false,
        notes:
          "Illustrates the State default (€15,957 allowance, no 99% relief) if Modelo 650 fails to elect Andalusia regional rules.",
      },
      {
        id: "group-3",
        label: "Group III — Siblings, nieces, nephews, aunts/uncles",
        exemptThreshold: 7993,
        multiplierMin: 1.5882,
        multiplierMax: 1.747,
        bonificationRate: 0,
        useAndalusiaScale: true,
        notes:
          "No €1M exemption and no 99% bonification. Only €7,993.46 allowance plus 1.5882x–1.747x wealth coefficient.",
      },
      {
        id: "group-4",
        label: "Group IV — Unmarried (unregistered) partners, cousins, friends",
        exemptThreshold: 0,
        multiplierMin: 2.0,
        multiplierMax: 2.2,
        bonificationRate: 0,
        useAndalusiaScale: true,
        notes:
          "€0 personal exemption and 2.0x–2.2x coefficient. Registering as pareja de hecho in Andalusia avoids Group IV rates.",
      },
    ] satisfies CalculatorOption[],
  },
  navLinks: [
    { label: "Tax Calculator", href: "/calculator/andalusia-inheritance-tax-non-residents/" },
    { label: "99% Bonification", href: "/guides/99-percent-bonification-andalusia-expats/" },
    { label: "Modelo 650", href: "/guides/modelo-650-non-resident-deadlines-penalties/" },
    { label: "UK & EU Heirs", href: "/guides/uk-irish-scandinavian-heirs-spain/" },
    { label: "Marbella", href: "/areas/marbella/" },
    { label: "Blog", href: "/blog/" },
  ],
};
