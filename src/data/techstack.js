// Verified from the "Skills & Abilities" section of the resume.
// `roles` links a skill to the role filter used elsewhere (Hero role selector,
// Projects filter) so the tech-stack section can softly highlight relevant
// items when a role is active — purely additive, safe to omit.
export const techStack = [
  {
    category: "Languages",
    items: [
      { name: "Java", roles: ["sde", "fullstack"] },
      { name: "Python", roles: ["sde", "ai-ml", "dsa"] },
      { name: "C++", roles: ["sde", "dsa"] },
      { name: "JavaScript", roles: ["fullstack"] },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "HTML", roles: ["fullstack"] },
      { name: "CSS", roles: ["fullstack"] },
      { name: "React", roles: ["fullstack"] },
      { name: "Angular", roles: ["fullstack"] },
    ],
  },
  {
    category: "Databases",
    items: [
      { name: "MySQL", roles: ["sde", "fullstack"] },
      { name: "Oracle", roles: ["sde"] },
      { name: "MongoDB", roles: ["fullstack"] },
    ],
  },
  {
    category: "AI / ML",
    items: [
      { name: "Scikit-learn", roles: ["ai-ml"] },
      { name: "Flask", roles: ["ai-ml", "fullstack"] },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", roles: ["sde", "fullstack", "ai-ml", "dsa"] },
      { name: "VS Code", roles: ["sde", "fullstack", "ai-ml", "dsa"] },
      { name: "Eclipse", roles: ["sde"] },
      { name: "IntelliJ IDEA", roles: ["sde"] },
    ],
  },
];

// Certifications with no accompanying image on file (see src/data/achievements.js
// for how they're surfaced) — kept here for reference only, not rendered directly.
export const certifiedIn = [
  "AWS Certified AI Practitioner",
  "SAP Certified — Back-End Developer, ABAP Cloud",
  "MongoDB Certified Associate Developer",
];
