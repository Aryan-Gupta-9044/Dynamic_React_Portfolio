// Verified projects: Shield and AI Solver Hub come directly from the resume's
// "Projects" section, with GitHub links taken from the hyperlinks embedded in
// the resume PDF itself. Ledger, Customer Voice Intelligence Agent, and
// Universal File Toolkit are additional repos supplied directly and verified
// by cloning each one and reading its actual README.
//
// `roles` powers the role filter in the Projects section — values match
// src/data/roles.js ids ("sde", "ai-ml", "fullstack", "dsa").
// `demo` is optional — a live deployed link shown alongside the GitHub button.
//
// Add a new project by adding an object here — no component changes needed.
export const projects = [
  {
    title: "Universal File Toolkit",
    description:
      "Single-page, no-backend toolkit for documents, images, audio, video, and archives — everything converts and edits entirely in the browser via WebAssembly/JS libraries (pdf-lib, pdf.js, mammoth.js, ffmpeg.wasm, JSZip). Nothing uploaded ever leaves the device; deployable as a static site anywhere.",
    technologies: ["JavaScript", "WebAssembly", "ffmpeg.wasm", "pdf.js", "JSZip"],
    roles: ["sde", "fullstack"],
    github: "https://github.com/Aryan-Gupta-9044/Universal-File-Toolkit",
    demo: "https://aryan-gupta-9044.github.io/Universal-File-Toolkit/",
  },
  {
    title: "Ledger — AI Budget & Investment Advisor",
    description:
      "Client-side financial planning app that forecasts next-month spending per category by blending a small neural network, a linear trend, and a recency-weighted moving average — with an 80% confidence range instead of a single misleading number. Includes budget-limit checks, a savings-goal planner, emergency-fund tracking, and a financial health score. Runs entirely in the browser, no backend.",
    technologies: ["JavaScript", "TensorFlow.js", "HTML", "CSS"],
    roles: ["ai-ml", "fullstack"],
    github: "https://github.com/Aryan-Gupta-9044/Ledger-AI_Budget_Advisor",
    demo: "https://aryan-gupta-9044.github.io/Ledger-AI_Budget_Advisor/",
    note: "An improved rebuild of the financial-advisory app named on the resume.",
  },
  {
    title: "Customer Voice Intelligence Agent",
    description:
      "Streamlit app for analyzing customer reviews at scale — ingests review CSVs, scores sentiment, extracts themes, charts trends over time, and answers business questions through evidence-backed retrieval over the review corpus.",
    technologies: ["Python", "Streamlit", "ChromaDB", "scikit-learn", "Plotly"],
    roles: ["ai-ml", "sde"],
    github: "https://github.com/Aryan-Gupta-9044/Customer-Voice-Intelligence-Agent",
    demo: "https://aryan-gupta-9044.github.io/Customer-Voice-Intelligence-Agent/",
  },
  {
    title: "Shield — Banking Application",
    description:
      "Secure banking system for managing banks, branches, customers, accounts, and transactions. Implements role-based authentication, encrypted PIN validation, and loan-management and transaction modules.",
    technologies: ["Java", "Swing", "JDBC", "MySQL"],
    roles: ["sde"],
    github:
      "https://github.com/Aryan-Gupta-9044/bankmanagement_project-_java_swing_multiple_tables",
  },
  {
    title: "AI Solver Hub",
    description:
      "Interactive AI desktop application featuring a Wumpus World simulation, a cryptarithmetic solver, Tic-Tac-Toe AI, and Minimax with Alpha-Beta Pruning, with visualization modules for logic-based reasoning and game-theoretic algorithms.",
    technologies: ["Python", "Tkinter"],
    roles: ["ai-ml", "dsa"],
    github: "https://github.com/Aryan-Gupta-9044/ai_solver_hub",
  },

  {
    title: "CampusDesk V2",
    description:
      "Cloud-based student management platform with Student, Teacher, Parent and Admin roles. Features account approval workflow, role-based dashboards, fee verification with receipts, attendance/results analytics and printable academic reports. Rules enforced in PostgreSQL with Row Level Security.",
    technologies: ["React 18", "Vite", "Supabase", "PostgreSQL", "Recharts", "GitHub Actions"],
    roles: ["fullstack"],
    github: "https://github.com/Aryan-Gupta-9044/CampusDesk-V2",
  },
  {
    title: "StudentHub",
    description:
      "Student productivity platform with JWT auth, task and deadline tracking, a live dashboard and subject-wise statistics. Deployed through a full DevOps pipeline: Docker, Jenkins CI/CD, Terraform and AWS EC2 with automatic rollback.",
    technologies: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL", "Docker", "Jenkins", "Terraform", "AWS"],
    roles: ["fullstack", "sde"],
    github: "https://github.com/Aryan-Gupta-9044/StudentHub",
  },
  {
    title: "Task Manager (Spring Boot)",
    description:
      "Full-stack task manager with REST API, dashboard stats, filters, CSV export and a quote-of-the-day feature that calls an external API through the backend. Containerised with Docker and deployed on Render, with CI on GitHub Actions.",
    technologies: ["Spring Boot", "Spring MVC", "JPA", "PostgreSQL", "Docker", "GitHub Actions"],
    roles: ["fullstack", "sde"],
    github: "https://github.com/Aryan-Gupta-9044/Spring_Boot_project",
  },
  {
    title: "AR Flashcards",
    description:
      "Android AR app: point at a printed animal card to see a 3D model with its name, a fact, sound, voice in English/Hindi/Tamil and a quiz. Falls back to a 3D viewer when AR is unavailable.",
    technologies: ["Unity 6", "Vuforia", "C#", "Android"],
    roles: ["sde"],
    github: "https://github.com/Aryan-Gupta-9044/ARFlashcards",
  },
    {
    title: "Personal Vault",
    description:
      "Secure document vault to organize and categorize personal files, with direct access to your Google Drive behind proper authentication.",
    technologies: ["React", "Vite", "JavaScript", "Google Drive"],
    roles: ["fullstack"],
    github: "https://github.com/Aryan-Gupta-9044/Personal-Vault",
  },
];

// Coursework / DSA & DAA lab work carried over from the original portfolio so
// nothing valid gets lost. Shown as two collapsible groups under Projects.
export const dsaWork = [
  { title: "Matrix Multiplier", description: "Multiplies two matrices using nested loops and 2D array manipulation." },
  { title: "Infix to Postfix Converter", description: "Converts infix expressions to postfix notation using the Shunting Yard algorithm." },
  { title: "Linked List Operations", description: "Insertion, deletion, and traversal on singly linked lists." },
  { title: "Array Operations", description: "Insertion, deletion, and searching on arrays." },
  { title: "Stack Operations", description: "Push, pop, and peek using array and linked-list backed stacks." },
  { title: "Queue Operations", description: "Enqueue, dequeue, and front retrieval using array and linked-list backed queues." },
  { title: "Tree Traversal", description: "In-order, pre-order, and post-order binary tree traversal." },
  { title: "Binary Search Tree Operations", description: "Insertion, deletion, and traversal on a binary search tree." },
];

export const daaWork = [
  { title: "Insertion Sort", description: "Classic insertion sort implementation." },
  { title: "Bubble Sort", description: "Classic bubble sort implementation." },
  { title: "Linear & Binary Search", description: "Both search strategies implemented and compared." },
  { title: "Merge Sort", description: "Divide-and-conquer sorting via merge sort." },
  { title: "Quick Sort", description: "Divide-and-conquer sorting via quick sort." },
  { title: "Strassen's Matrix Multiplication", description: "Sub-cubic matrix multiplication using Strassen's algorithm." },
  { title: "Max/Min in an Array", description: "Finds maximum and minimum elements in a single pass." },
  { title: "Convex Hull", description: "Computational-geometry solution to the convex hull problem." },
  { title: "Huffman Coding", description: "Greedy data compression via Huffman coding." },
  { title: "0/1 Knapsack (Greedy)", description: "Greedy approach to the knapsack problem." },
  { title: "Longest Common Subsequence", description: "Dynamic-programming LCS between two sequences." },
  { title: "N-Queens", description: "Backtracking solution to the N-Queens problem." },
  { title: "Travelling Salesman Problem", description: "Classic TSP explored with multiple algorithmic approaches." },
  { title: "Randomized Quick Sort", description: "Quick sort with randomized pivot selection." },
  { title: "String Matching Algorithms", description: "Multiple pattern-matching algorithms implemented and compared." },
];
