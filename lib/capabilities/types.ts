export type CapabilityService = {
  title: string;
  tagline: string;
  body: string;
  capabilities: string[];
  extra?: {
    heading: string;
    items: string[];
  }[];
};

export type CapabilityContent = {
  slug: string;
  title: string;
  intro: string[];
  heroImage: string;
  heroAlt: string;
  services: CapabilityService[];
  whyChoose?: string[];
  industries?: string[];
  cta?: {
    title: string;
    body: string;
  };
};

export const capabilityNav = [
  {
    href: "/technical-capabilities/process-design",
    title: "Process Design",
    fullTitle: "Chemical Process Design & Optimization",
  },
  {
    href: "/technical-capabilities/safety-ehs",
    title: "Safety & EHS",
    fullTitle: "Chemical Safety, EHS & Sustainability",
  },
  {
    href: "/technical-capabilities/manufacturing",
    title: "Manufacturing",
    fullTitle: "Chemistry for Manufacturing",
  },
  {
    href: "/technical-capabilities/product-development",
    title: "Product Development",
    fullTitle: "Product Development & Technical Support",
  },
  {
    href: "/technical-capabilities/problem-solving",
    title: "Problem Solving",
    fullTitle: "Chemical Challenges & Problem Solving",
  },
] as const;
