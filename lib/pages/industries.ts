export type IndustrySector = {
  abbr: string;
  name: string;
  listLabel: string;
  items: string[];
  applications: string[];
  value: string;
};

export const industriesPage = {
  heroImage: "/pages/industries.png",
  heroAlt: "Industries CHEMIFOR serves across modern manufacturing",
  eyebrow: "Industries We Serve",
  title: "Applied Chemistry & Engineering Across Modern Manufacturing",
  intro: [
    "Manufacturing industries rely extensively on industrial process chemicals throughout product design, production, assembly, maintenance, quality assurance and process improvement. While the products manufactured may differ, the engineering challenges associated with chemical selection, chemical safety, environmental protection, process efficiency and sustainability remain remarkably similar.",
    "CHEMIFOR supports engineering and manufacturing organizations where chemistry plays a vital role in manufacturing performance, product reliability, operational efficiency and responsible manufacturing.",
  ],
  sectors: [
    {
      abbr: "Au",
      name: "Automotive OEMs",
      listLabel: "Typical Applications",
      items: [
        "Passenger Vehicles",
        "Commercial Vehicles",
        "Electric Vehicles",
        "Two-Wheelers",
        "Three-Wheelers",
        "Off-Highway Vehicles",
      ],
      applications: [
        "Component cleaning",
        "Surface preparation",
        "Corrosion protection",
        "Metal working fluids",
        "Assembly chemistry",
      ],
      value:
        "Independent evaluation of process chemistry for quality, safety and line efficiency across vehicle platforms.",
    },
    {
      abbr: "Ac",
      name: "Automotive Components",
      listLabel: "Includes",
      items: [
        "Engine Components",
        "Transmission Components",
        "Steering Systems",
        "Brake Systems",
        "Bearings",
        "Fasteners",
        "Rubber Components",
        "Plastic Components",
        "Aluminum Components",
        "Precision Machined Parts",
      ],
      applications: [
        "Precision cleaning",
        "Machining fluid optimization",
        "Pre-treatment",
        "Temporary corrosion protection",
      ],
      value:
        "Process-specific chemistry guidance that protects dimensional accuracy, surface finish and assembly reliability.",
    },
    {
      abbr: "Ee",
      name: "Electrical Equipment Manufacturing",
      listLabel: "Includes",
      items: [
        "Motors",
        "Transformers",
        "Switchgear",
        "Control Panels",
        "Power Distribution Equipment",
        "Industrial Electrical Systems",
      ],
      applications: [
        "Thermal management",
        "Vibration damping",
        "Surface preparation",
        "Maintenance chemistry",
      ],
      value:
        "Engineering support for heat, noise and surface challenges that affect equipment life and performance.",
    },
    {
      abbr: "Em",
      name: "Electronics Manufacturing",
      listLabel: "Includes",
      items: [
        "PCB Assembly",
        "LED Lighting",
        "Consumer Electronics",
        "Industrial Electronics",
        "Power Electronics",
        "Electronic Modules",
      ],
      applications: [
        "Thermal interface materials",
        "Precision cleaning",
        "Solvent replacement",
        "Product development support",
      ],
      value:
        "Safer, higher-performance chemistry choices for thermal control, cleanliness and product reliability.",
    },
    {
      abbr: "Ha",
      name: "Home Appliances & Consumer Durables",
      listLabel: "Includes",
      items: [
        "Refrigerators",
        "Washing Machines",
        "Air Conditioners",
        "Water Purifiers",
        "Kitchen Appliances",
        "Small Domestic Appliances",
      ],
      applications: [
        "Thermal management",
        "Product development",
        "Surface preparation & protection",
      ],
      value:
        "Application-focused chemistry that supports durability, finish quality and manufacturing consistency.",
    },
    {
      abbr: "Im",
      name: "Industrial Machinery & Equipment",
      listLabel: "Includes",
      items: [
        "Pumps",
        "Compressors",
        "Machine Tools",
        "Material Handling Equipment",
        "Packaging Machinery",
        "Textile Machinery",
        "Printing Machinery",
      ],
      applications: [
        "Metal working fluids",
        "Component cleaning",
        "Corrosion protection",
        "Maintenance chemistry",
      ],
      value:
        "Practical process optimization that reduces downtime, fluid waste and recurring surface issues.",
    },
    {
      abbr: "He",
      name: "Heavy Engineering",
      listLabel: "Includes",
      items: [
        "Construction Equipment",
        "Mining Equipment",
        "Agricultural Machinery",
        "Industrial Fabrication",
        "Process Equipment",
      ],
      applications: [
        "Surface preparation",
        "Corrosion engineering",
        "Fabrication cleaning",
        "Protective coatings chemistry",
      ],
      value:
        "Robust chemical strategies for large-scale fabrication, protection and field reliability.",
    },
    {
      abbr: "Ad",
      name: "Aerospace & Defense Manufacturing",
      listLabel: "Typical Applications",
      items: [
        "Aircraft Components",
        "Defense Equipment",
        "Precision Assemblies",
      ],
      applications: [
        "Precision cleaning",
        "Surface activation",
        "Material compatibility review",
        "Process validation",
      ],
      value:
        "Disciplined technical evaluation where process control, documentation and reliability are non-negotiable.",
    },
    {
      abbr: "Md",
      name: "Medical Device Manufacturing",
      listLabel: "Includes",
      items: [
        "Surgical Instruments",
        "Diagnostic Equipment",
        "Medical Components",
      ],
      applications: [
        "Precision cleaning",
        "Surface preparation",
        "Safer chemical alternatives",
        "Process validation",
      ],
      value:
        "Cleanliness and chemistry guidance aligned with quality systems and controlled manufacturing environments.",
    },
    {
      abbr: "Re",
      name: "Renewable Energy Equipment",
      listLabel: "Includes",
      items: [
        "Solar Equipment",
        "Wind Energy Components",
        "Battery Manufacturing Equipment",
        "Energy Storage Systems",
      ],
      applications: [
        "Surface preparation",
        "Corrosion protection",
        "Thermal management",
        "Sustainable process chemistry",
      ],
      value:
        "Engineering support for cleaner processes and more durable energy-hardware manufacturing.",
    },
    {
      abbr: "Ge",
      name: "General Engineering Manufacturing",
      listLabel: "Includes",
      items: [
        "Precision Engineering",
        "CNC Machining",
        "Fabrication",
        "Sheet Metal",
        "Metal Components",
        "Plastic Components",
        "Rubber Components",
        "Die Casting",
        "Investment Casting",
        "Forging",
        "Extrusion",
      ],
      applications: [
        "Metal working fluids",
        "Industrial cleaning",
        "Surface engineering",
        "Process troubleshooting",
      ],
      value:
        "Broad manufacturing chemistry support for shops that need practical, measurable process improvement.",
    },
    {
      abbr: "Ot",
      name: "Other Engineering & Manufacturing Industries",
      listLabel: "Focus",
      items: [
        "Specialty manufacturing",
        "Multi-process facilities",
        "Contract manufacturing",
        "Emerging industrial sectors",
      ],
      applications: [
        "Chemical selection",
        "Process review",
        "Safety & sustainability",
        "Technical problem solving",
      ],
      value:
        "CHEMIFOR also supports numerous other manufacturing sectors where engineering chemistry contributes to safer, more sustainable and operationally efficient manufacturing processes.",
    },
  ] satisfies IndustrySector[],
  challengesIntro: "We commonly support organizations seeking to:",
  challenges: [
    "Replace hazardous chemicals with safer alternatives",
    "Improve chemical safety and environmental performance",
    "Optimize manufacturing processes involving industrial chemicals",
    "Improve component cleanliness and surface quality",
    "Enhance corrosion protection",
    "Improve thermal management",
    "Reduce water and solvent consumption",
    "Support new product development",
    "Improve manufacturing sustainability",
    "Improve process reliability and operational efficiency",
  ],
  ctaTitle: "Is your process chemistry-critical?",
  ctaBody:
    "If your manufacturing process depends on industrial process chemicals, engineering chemistry or specialty chemical applications, CHEMIFOR would be pleased to understand your technical challenges and explore practical, implementation-focused solutions.",
};
