// All entries below are backed by real files under public/certificates/,
// inspected directly (PDF text extraction + visual check) — nothing invented.
//
// type: "pdf" | "image" — determines how CertificateModal renders the full view.
// thumbnail: always a JPG/PNG for the grid (PDFs get a generated first-page thumbnail).
// file: the original certificate (PDF or the full-res image) — used for the
//       full viewer and the "Open in new tab" action.
//
// HOW TO ADD A CERTIFICATE:
// 1. Drop the file in public/certificates/<category>/ (pdf, png, jpg, or jpeg).
// 2. If it's a PDF, generate a thumbnail: pdftoppm -jpeg -r 120 -f 1 -l 1 file.pdf thumbs/file
// 3. Add one object below. It renders automatically — no component changes needed.

export const certificateCategories = ["Global", "Virtual Internship", "Extracurricular"];

export const certificates = [
  // ---------------- Global ----------------
  {
    category: "Global",
    type: "pdf",
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services",
    date: "April 2026",
    thumbnail: "/certificates/global/thumbs/aws-certified-ai-practitioner.jpg",
    file: "/certificates/global/aws-certified-ai-practitioner.pdf",
  },
  {
    category: "Global",
    type: "pdf",
    title: "SAP Certified — Back-End Developer, ABAP Cloud",
    issuer: "SAP",
    date: "2024",
    thumbnail: "/certificates/global/thumbs/sap-certified-backend-developer-abap-cloud.jpg",
    file: "/certificates/global/sap-certified-backend-developer-abap-cloud.pdf",
  },
  {
    category: "Global",
    type: "pdf",
    title: "MongoDB Certified Associate Developer",
    issuer: "MongoDB",
    date: "April 2026",
    thumbnail: "/certificates/global/thumbs/mongodb-certified-associate-developer.jpg",
    file: "/certificates/global/mongodb-certified-associate-developer.pdf",
  },
  {
    category: "Global",
    type: "pdf",
    title: "CCNA 200-301: Network Fundamentals",
    issuer: "Online course completion",
    date: "February 2025",
    thumbnail: "/certificates/global/thumbs/ccna-200-301-network-fundamentals.jpg",
    file: "/certificates/global/ccna-200-301-network-fundamentals.pdf",
  },

  // ---------------- Virtual Internship ----------------
  {
    category: "Virtual Internship",
    type: "pdf",
    title: "Gen AI Virtual Internship",
    issuer: "EduSkills & AWS Academy",
    date: "Jan – Mar 2026 · 10 weeks",
    thumbnail: "/certificates/virtual-internship/thumbs/gen-ai-virtual-internship.jpg",
    file: "/certificates/virtual-internship/gen-ai-virtual-internship.pdf",
  },
  {
    category: "Virtual Internship",
    type: "pdf",
    title: "Data Science Master Virtual Internship",
    issuer: "EduSkills & Altair",
    date: "Oct – Dec 2025 · 10 weeks",
    thumbnail: "/certificates/virtual-internship/thumbs/data-science-master-virtual-internship-altair.jpg",
    file: "/certificates/virtual-internship/data-science-master-virtual-internship-altair.pdf",
  },
  {
    category: "Virtual Internship",
    type: "pdf",
    title: "AI-ML Virtual Internship",
    issuer: "EduSkills & Google for Developers",
    date: "Jul – Sep 2025 · 10 weeks",
    thumbnail: "/certificates/virtual-internship/thumbs/ai-ml-virtual-internship-google.jpg",
    file: "/certificates/virtual-internship/ai-ml-virtual-internship-google.pdf",
  },
  {
    category: "Virtual Internship",
    type: "pdf",
    title: "Network Security Associates Virtual Internship",
    issuer: "EduSkills & Fortinet",
    date: "Apr – Jun 2025 · 10 weeks",
    thumbnail: "/certificates/virtual-internship/thumbs/network-security-virtual-internship-fortinet.jpg",
    file: "/certificates/virtual-internship/network-security-virtual-internship-fortinet.pdf",
  },
  {
    category: "Virtual Internship",
    type: "pdf",
    title: "Cloud Virtual Internship",
    issuer: "EduSkills, AWS Academy & AICTE NEAT",
    date: "Jan – Mar 2025 · 10 weeks",
    thumbnail: "/certificates/virtual-internship/thumbs/cloud-virtual-internship-aws-academy.jpg",
    file: "/certificates/virtual-internship/cloud-virtual-internship-aws-academy.pdf",
  },
  {
    category: "Virtual Internship",
    type: "pdf",
    title: "Java Full Stack Internship",
    issuer: "8-week internship credential",
    date: "",
    thumbnail: "/certificates/virtual-internship/thumbs/java-fullstack-internship.jpg",
    file: "/certificates/virtual-internship/java-fullstack-internship.pdf",
  },

  // ---------------- Extracurricular ----------------
  {
    category: "Extracurricular",
    type: "pdf",
    title: "IEEE CS Semifinal — ICT Oral Quiz",
    issuer: "IEEE Computer Society, SRMIST CTECH",
    date: "April 2025",
    thumbnail: "/certificates/extracurricular/thumbs/ieee-cs-ict-quiz-semifinal.jpg",
    file: "/certificates/extracurricular/ieee-cs-ict-quiz-semifinal.pdf",
  },
  {
    category: "Extracurricular",
    type: "image",
    title: "Graph Theory Programming Camp",
    issuer: "AlgoUniversity",
    date: "",
    thumbnail: "/certificates/extracurricular/algouniversity-graph-theory-camp.jpeg",
    file: "/certificates/extracurricular/algouniversity-graph-theory-camp.jpeg",
  },
  {
    category: "Extracurricular",
    type: "pdf",
    title: "Study Tour — Satish Dhawan Space Centre (SHAR)",
    issuer: "Explore The Space",
    date: "August 2025",
    thumbnail: "/certificates/extracurricular/thumbs/isro-shar-study-tour.jpg",
    file: "/certificates/extracurricular/isro-shar-study-tour.pdf",
  },
  {
    category: "Extracurricular",
    type: "pdf",
    title: "Activity Based Learning Skills — 3rd Prize",
    issuer: "Dept. of Mechanical Engineering, SRMIST",
    date: "April 2024",
    thumbnail: "/certificates/extracurricular/thumbs/mechanical-dept-activity-based-learning.jpg",
    file: "/certificates/extracurricular/mechanical-dept-activity-based-learning.pdf",
  },
  {
    category: "Extracurricular",
    type: "pdf",
    title: "NEP Saarthi 2025 — Quiz on National Education Policy",
    issuer: "Directorate of Learning & Development, SRMIST",
    date: "2025",
    thumbnail: "/certificates/extracurricular/thumbs/nep-saarthi-2025-quiz.jpg",
    file: "/certificates/extracurricular/nep-saarthi-2025-quiz.pdf",
  },
  {
    category: "Extracurricular",
    type: "image",
    title: "VBYLD 2026 — Online Quiz",
    issuer: "Ministry of Youth Affairs & Sports (MyBharat)",
    date: "October 2025",
    thumbnail: "/certificates/extracurricular/vbyld-2026-online-quiz.png",
    file: "/certificates/extracurricular/vbyld-2026-online-quiz.png",
  },
  {
    category: "Extracurricular",
    type: "image",
    title: "Online Quiz — National Standardization & Conformity Assessment Ecosystem",
    issuer: "Bureau of Indian Standards (BIS)",
    date: "May 2025",
    thumbnail: "/certificates/extracurricular/bis-nscae-online-quiz.jpg",
    file: "/certificates/extracurricular/bis-nscae-online-quiz.jpg",
  },
  {
    category: "Extracurricular",
    type: "pdf",
    title: "Plantation Drive — Certificate of Appreciation",
    issuer: "NGO environmental initiative (21 hrs, Jun–Jul 2025)",
    date: "July 2025",
    thumbnail: "/certificates/extracurricular/thumbs/ngo-plantation-drive.jpg",
    file: "/certificates/extracurricular/ngo-plantation-drive.pdf",
  },
];
