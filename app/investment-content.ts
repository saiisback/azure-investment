export type Strategy = {
  name:
    | "Real Estate"
    | "Private Companies"
    | "Public Markets"
    | "Strategic Opportunities";
  eyebrow: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
};

export type Pillar = {
  title: string;
  description: string;
  icon: "compass" | "layers" | "horizon";
};

export type ProofPoint = {
  value: string;
  title: string;
  description: string;
};

export const navigation = [
  { label: "About", href: "#about" },
  { label: "Investments", href: "#investments" },
  { label: "Approach", href: "#approach" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
] as const;

export const strategies: Strategy[] = [
  {
    name: "Real Estate",
    eyebrow: "Tangible value",
    title: "Places built to endure",
    description:
      "We pursue well-located assets where thoughtful stewardship can create durable value for communities and capital partners.",
    metric: "01",
    metricLabel: "A long-horizon view of property",
  },
  {
    name: "Private Companies",
    eyebrow: "Patient partnership",
    title: "Backing ambitious operators",
    description:
      "We partner with resilient businesses and capable leadership teams at pivotal stages of growth.",
    metric: "02",
    metricLabel: "Aligned with enterprise builders",
  },
  {
    name: "Public Markets",
    eyebrow: "Disciplined access",
    title: "Opportunity with liquidity",
    description:
      "We seek quality, resilience, and asymmetric opportunity across listed markets through a research-led lens.",
    metric: "03",
    metricLabel: "Research before reaction",
  },
  {
    name: "Strategic Opportunities",
    eyebrow: "Selective conviction",
    title: "Capital for uncommon moments",
    description:
      "We evaluate distinctive situations that sit beyond traditional mandates while maintaining clear downside discipline.",
    metric: "04",
    metricLabel: "Flexible where insight matters",
  },
];

export const pillars: Pillar[] = [
  {
    title: "Disciplined Strategy",
    description:
      "Every decision begins with clear underwriting and a defined margin of safety.",
    icon: "compass",
  },
  {
    title: "Diversified Exposure",
    description:
      "Multiple asset classes create a broader foundation for long-term value.",
    icon: "layers",
  },
  {
    title: "Long-Term Alignment",
    description:
      "Patient capital keeps our interests connected to enduring outcomes.",
    icon: "horizon",
  },
];

export const proofPoints: ProofPoint[] = [
  {
    value: "04",
    title: "Investment pillars",
    description:
      "A focused mandate spanning real assets, enterprise, listed markets, and selective situations.",
  },
  {
    value: "Long view",
    title: "Patient capital",
    description: "We prefer durable progress over short-term noise.",
  },
  {
    value: "One lens",
    title: "Aligned decisions",
    description:
      "A consistent process connects each opportunity to the wider portfolio.",
  },
];

export const sectors = [
  "Property",
  "Growth Equity",
  "Listed Markets",
  "Infrastructure",
  "Strategic Capital",
] as const;
