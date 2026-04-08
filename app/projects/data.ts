export type Project = {
  slug: string;
  title: string;
  category: string;
  heroImage: string;
  gallery: string[];
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
};

export const projectDetails: Record<string, Project> = {
  beverage: {
    slug: "beverage",
    title: "Beverage Production Line Automation",
    category: "PLC + SCADA",
    heroImage: "/projects/beverage-1.jpg",
    gallery: [
      "/projects/beverage-1.jpg",
      "/projects/beverage-2.jpg",
      "/projects/beverage-3.jpg",
    ],
    summary:
      "Complete automation of a beverage production line including process tanks, piping, conveyor coordination, and filling line control.",
    challenge:
      "The facility needed stable and synchronized control across process preparation, transfer systems, and bottling operations while improving monitoring and reducing downtime.",
    solution:
      "A.Sy.B delivered PLC programming, process sequencing, equipment integration, and commissioning support to create a more reliable and easier-to-monitor production environment.",
    results: [
      "Improved production stability across the full line",
      "Better operator visibility and process monitoring",
      "More efficient coordination between tanks, transfer, and line equipment",
    ],
    technologies: ["PLC Programming", "HMI / SCADA", "Process Control", "Conveyor Integration"],
  },
  process: {
    slug: "process",
    title: "Process & Utility System Integration",
    category: "System Integration",
    heroImage: "/projects/process-1.jpg",
    gallery: [
      "/projects/process-1.jpg",
      "/projects/process-2.jpg",
    ],
    summary:
      "Integration of industrial pumps, dosing units, piping infrastructure, and utility control into a centralized automation system.",
    challenge:
      "The site required reliable control for utility and support systems, with better coordination between mechanical equipment, instrumentation, and control panels.",
    solution:
      "A.Sy.B developed the control logic, connected field instrumentation, and supported startup to unify system behavior and improve reliability.",
    results: [
      "Centralized monitoring of process utilities",
      "Safer and more predictable operation",
      "Improved maintainability and system visibility",
    ],
    technologies: ["PLC Integration", "Instrumentation", "Control Panels", "Industrial Communications"],
  },
  packaging: {
    slug: "packaging",
    title: "Automated Packaging & Handling System",
    category: "Industrial Automation",
    heroImage: "/projects/packaging-1.jpg",
    gallery: [
      "/projects/packaging-1.jpg",
      "/projects/packaging-2.jpg",
      "/projects/packaging-3.jpg",
    ],
    summary:
      "Automation and commissioning support for packaging, conveying, and handling systems with integrated safety and operator control.",
    challenge:
      "The system needed dependable machine coordination, safe operation, and a cleaner operator workflow across packaging and downstream handling equipment.",
    solution:
      "A.Sy.B implemented PLC logic, machine integration, and operator-focused automation to improve consistency and line performance.",
    results: [
      "Higher operational consistency",
      "Better safety integration",
      "More efficient packaging flow and operator control",
    ],
    technologies: ["Machine Automation", "Safety Integration", "HMI Panels", "Conveyor Logic"],
  },
};

export const projects = Object.values(projectDetails);
