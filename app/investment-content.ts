export type Strategy = {
  name:
    | "Real Estate"
    | "Private Companies"
    | "Public Markets"
    | "Private Credit"
    | "Infrastructure"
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

export type OpportunityFocus = {
  category: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

export type InvestmentProcessItem = {
  title: "Originate" | "Test" | "Commit" | "Steward";
  description: string;
};

export type PerspectiveFeature = {
  title: string;
  description: string;
  image: string;
  alt: string;
};

export type PerspectiveLink = {
  title: string;
  label: string;
  href: "#investments" | "#approach";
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
    name: "Private Credit",
    eyebrow: "Structured income",
    title: "Income with discipline",
    description:
      "We evaluate asset-backed and cash-flow lending where thoughtful structure can support resilient income and protect capital.",
    metric: "04",
    metricLabel: "Structure before scale",
  },
  {
    name: "Infrastructure",
    eyebrow: "Essential systems",
    title: "Systems that move economies",
    description:
      "We seek durable infrastructure connected to energy, transport, water, and the long-term needs of growing communities.",
    metric: "05",
    metricLabel: "Built around essential demand",
  },
  {
    name: "Strategic Opportunities",
    eyebrow: "Selective conviction",
    title: "Capital for uncommon moments",
    description:
      "We evaluate distinctive situations that sit beyond traditional mandates while maintaining clear downside discipline.",
    metric: "06",
    metricLabel: "Flexible where insight matters",
  },
];

export const opportunityFocus: OpportunityFocus[] = [
  {
    category: "Real Estate",
    title: "Cities shaped for lasting demand",
    description:
      "Places where design, access, and active stewardship can strengthen value over time.",
    image: "/images/azure-focus-real-estate.png",
    alt: "Coastal mixed-use district with contemporary architecture",
  },
  {
    category: "Private Companies",
    title: "Backing the people who build",
    description:
      "Founder-led businesses with capable teams, durable advantages, and room to grow.",
    image: "/images/azure-focus-private-company.png",
    alt: "Operators collaborating inside an advanced manufacturing facility",
  },
  {
    category: "Public Markets",
    title: "Research before reaction",
    description:
      "Listed opportunities examined through quality, resilience, and disciplined valuation.",
    image: "/images/azure-focus-public-markets.png",
    alt: "Investment researchers reviewing market information",
  },
];

export const investmentProcess: InvestmentProcessItem[] = [
  {
    title: "Originate",
    description:
      "Find situations where access, timing, and insight create a genuine edge.",
  },
  {
    title: "Test",
    description:
      "Challenge the thesis through research, underwriting, and downside scenarios.",
  },
  {
    title: "Commit",
    description:
      "Allocate with conviction when risk, structure, and alignment meet our standard.",
  },
  {
    title: "Steward",
    description:
      "Stay engaged, measure progress, and protect long-term value after investment.",
  },
];

export const perspectiveFeature: PerspectiveFeature = {
  title: "Perspective across markets",
  description:
    "Property, enterprise, credit, listed markets, and infrastructure behave differently. We study how they connect before capital moves.",
  image: "/images/azure-perspectives-infrastructure.png",
  alt: "Modern energy and water infrastructure in a coastal landscape",
};

export const perspectiveLinks: PerspectiveLink[] = [
  {
    title: "Why diversification needs one investment lens",
    label: "Investment perspective",
    href: "#investments",
  },
  {
    title: "What patient capital changes",
    label: "Decision framework",
    href: "#approach",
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
    value: "06",
    title: "Investment areas",
    description:
      "A connected mandate spanning real assets, enterprise, credit, listed markets, infrastructure, and selective situations.",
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
  "Private Credit",
  "Infrastructure",
  "Strategic Capital",
] as const;
