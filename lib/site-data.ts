export const navItems = [
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Leadership",
  "Contact"
] as const;

export const stats = [
  { label: "Major Projects", value: 5, suffix: "+" },
  { label: "Leadership Positions", value: 3, suffix: "" },
  { label: "RC Car Racing", value: 1, suffix: " State-Level" },
  { label: "Graduate Status", value: 1, suffix: " Mechanical Engineer" }
];

export const skillGroups = [
  {
    title: "Mechanical Skills",
    items: [
      { name: "Solid Edge", level: 90 },
      { name: "Fusion 360", level: 88 },
      { name: "ANSYS", level: 76 },
      { name: "CNC Programming", level: 80 },
      { name: "Manufacturing Processes", level: 84 },
      { name: "Fixture Design", level: 89 }
    ]
  },
  {
    title: "Software Skills",
    items: [
      { name: "Python", level: 86 },
      { name: "HTML", level: 78 },
      { name: "Java", level: 70 },
      { name: "VS Code", level: 82 }
    ]
  },
  {
    title: "Creative Skills",
    items: [
      { name: "DaVinci Resolve", level: 74 },
      { name: "Video Editing", level: 78 },
      { name: "Content Creation", level: 72 }
    ]
  }
];

export const experience = {
  role: "MFE Engineer Intern",
  company: "Automotive Axles, Mysore",
  responsibilities: [
    "Fixture Design",
    "Manufacturing Support",
    "Engineering Analysis",
    "Process Improvement"
  ],
  achievements: [
    "Built engineering prototypes for practical production use.",
    "Worked on fixture design projects tied to manufacturing improvement.",
    "Collaborated with engineering teams on analysis and execution."
  ]
};

export const projectFilters = ["All", "Mechanical", "Automation", "Design"] as const;

export const projects = [
  {
    title: "Fixture Analysis System",
    category: "Automation",
    tech: ["Python", "Java", "HTML"],
    description:
      "Developed a fixture analysis system that compares fixture data and identifies components requiring replacement.",
    features: [
      "Data comparison",
      "Automated analysis",
      "Maintenance recommendations"
    ],
    achievement: "Created a software-led maintenance workflow for engineering teams.",
    images: [
      "/projects/fixture-analysis-main.svg",
      "/projects/fixture-analysis-data.svg",
      "/projects/fixture-analysis-reports.svg"
    ]
  },
  {
    title: "Reboring Elimination Project",
    category: "Mechanical",
    tech: ["Manufacturing", "Process Study", "Optimization"],
    description:
      "Analyzed manufacturing workflow and identified inefficiencies in reboring operations.",
    features: [
      "Workflow diagnostics",
      "Bottleneck detection",
      "Productivity tracking"
    ],
    achievement: "Improved productivity by 40-60% through process optimization.",
    images: [
      "/projects/reboring-layout.svg",
      "/projects/reboring-flow.svg",
      "/projects/reboring-impact.svg"
    ]
  },
  {
    title: "Bevel Gear Mechanism Design",
    category: "Design",
    tech: ["CAD", "Engineering Calculations", "Analysis"],
    description:
      "Designed and analyzed bevel gear parameters using engineering calculations and CAD tools.",
    features: [
      "Parameter calculations",
      "3D modeling",
      "Mechanical validation"
    ],
    achievement: "Translated theoretical gear geometry into manufacturable design output.",
    images: [
      "/projects/bevel-gear-hero.svg",
      "/projects/bevel-gear-cad.svg",
      "/projects/bevel-gear-math.svg"
    ]
  },
  {
    title: "Wood Turning Lathe with Speed Control",
    category: "Mechanical",
    tech: ["Fabrication", "Electrical Integration", "Controls"],
    description:
      "Designed and fabricated a working wood turning lathe with integrated speed control.",
    features: [
      "Variable speed control",
      "Mechanical fabrication",
      "Electrical integration"
    ],
    achievement: "Delivered a functioning prototype that combined fabrication and controls.",
    images: [
      "/projects/lathe-main.svg",
      "/projects/lathe-control.svg",
      "/projects/lathe-fabrication.svg"
    ]
  },
  {
    title: "RC Car Design and Fabrication",
    category: "Design",
    tech: ["Chassis Design", "Testing", "Fabrication"],
    description:
      "Designed, fabricated, and tested a high-performance RC car for competitive use.",
    features: [
      "Concept to fabrication",
      "Track testing",
      "Performance refinement"
    ],
    achievement: "Represented the team in a state-level competition.",
    images: [
      "/projects/rc-car-main.svg",
      "/projects/rc-car-track.svg",
      "/projects/rc-car-chassis.svg"
    ]
  }
];

export const certifications = [
  "Generative AI and AI Foundation Associate",
  "Srishti Hackathon Participant",
  "State-Level RC Car Robo-Race Representative"
];

export const leadership = [
  {
    title: "ISTE Branch Coordinator",
    org: "Government Engineering College Hassan",
    focus: "Team coordination, workshop support, and student engagement."
  },
  {
    title: "Sports Association Coordinator",
    org: "Government Engineering College Hassan",
    focus: "Event planning, teamwork, and campus activity management."
  },
  {
    title: "VTU Sports Representative",
    org: "VTU University",
    focus: "Representation, communication, and inter-college collaboration."
  }
];

export const achievements = [
  { label: "Productivity Improvement", value: 60, prefix: "", suffix: "%" },
  { label: "State-Level RC Racing", value: 1, prefix: "", suffix: " Event" },
  { label: "Technical Workshops", value: 6, prefix: "", suffix: "+" },
  { label: "Hackathon Participation", value: 1, prefix: "", suffix: "" }
];

export const socialLinks = {
  linkedin: "https://linkedin.com/in/suhas18",
  github: "https://github.com/",
  email: "mailto:suhasdolly700@gmail.com",
  phone: "tel:+918183897135"
};
