export interface ExperienceEntry {
  id: string;
  period: string;
  title: string;
  organization: string;
  current: boolean;
  description?: string;
  highlights?: string[];
}

export const experience: ExperienceEntry[] = [
  {
    id: "oncor",
    period: "2026 - Present",
    title: "Software Engineer",
    organization: "Oncor Cable Inc., Mississauga, ON",
    current: true,
    highlights: [
      "Built and maintain the company website and internal CRM, inventory, and pricing applications using React, TypeScript, Vite, Supabase, and PostgreSQL.",
      "Integrated QuickBooks and Bank of Canada APIs to synchronize business data and support USD/CAD pricing workflows.",
      "Created scheduled n8n automations to keep external data synchronized and reduce manual work.",
      "Manage production applications with Git and GitHub, troubleshooting issues and delivering new functionality as requirements evolve.",
    ],
  },
  {
    id: "york",
    period: "2026",
    title: "B.Sc. Computer Science",
    organization: "York University, Toronto, ON",
    current: false,
    description:
      "Bachelor's degree in Computer Science with a strong foundation in programming, software development, algorithms, databases, and computer systems.",
  },
  {
    id: "dhl",
    period: "2021 - 2026",
    title: "Warehouse Associate & Courier",
    organization: "DHL Express, Scarborough, ON",
    current: false,
    description:
      "Responsible for receiving, organizing, and delivering goods while ensuring accurate inventory handling, timely shipments, and safe transportation of packages.",
  },
  {
    id: "brampton",
    period: "2018 - 2021",
    title: "Swim Instructor & Lifeguard",
    organization: "City of Brampton, Brampton, ON",
    current: false,
    description:
      "Taught swimming techniques to individuals of all ages while ensuring water safety, monitoring pool activities, and responding effectively to emergencies.",
  },
];
