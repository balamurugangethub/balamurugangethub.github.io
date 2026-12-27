/* ============================================================
   EDIT THIS FILE ONLY. Everything on the site comes from here.
   Items marked TODO are placeholders for you to replace.
   ============================================================ */
window.PORTFOLIO = {
  name: "Balamurugan",
  role: "Aspiring Data Engineer",
  location: "Perambur, Chennai",
  timezone: "Asia/Kolkata",
  email: "bm20061027@gmail.com",       // TODO: confirm this is the email you want public
  resume: "resume.pdf?v=2",
  age: "20",
  available: true,
  tagline: "Third-year CSE (Data Science – AI) student building data-driven apps and working towards a career in data engineering. Trained by IBM through my university curriculum.",
  about: [
    "I'm a third-year B.Tech student in Computer Science (Data Science – AI) at Dr. M.G.R. Educational and Research Institute, Maduravoyal, where IBM trainers teach a dedicated subject every semester as part of the curriculum.",
    "I build practical apps and learn by shipping them. My goal is a career in data engineering, and I am looking for internships where I can work on real data pipelines and keep growing."
  ],
  stats: [
    { value: "3rd", label: "Year, B.Tech" },
    { value: "IBM", label: "Trained by IBM staff" },
    { value: "8.24", label: "CGPA (sem 4)" }
  ],
  links: [
    { label: "GitHub",   url: "https://github.com/balamurugangethub" },   // TODO
    { label: "LinkedIn", url: "https://www.linkedin.com/in/bala-murugan-a41007374" }, // TODO
    { label: "YouTube",  url: "https://www.youtube.com/@balavelmurugan-27" },
    { label: "Email",    url: "mailto:bm20061027@gmail.com" }
  ],
  projects: [
    {
      title: "Retail Sales Data Platform",
      summary: "End-to-end data pipeline on 1M+ retail sales rows: Airflow orchestration, dbt star-schema models with 51 tests, DuckDB/MotherDuck warehouse, automated data-quality checks with quarantine and alerts, and a Flask dashboard with a SQL workbench. Backed by 175+ automated tests.",
      tags: ["Data Engineering", "App"],
      stack: ["Python", "Airflow", "dbt", "DuckDB", "Flask", "Docker", "GitHub Actions"],
      year: "2026",
      live: "https://retail-sales-dashboard-sigma.vercel.app",
      docs: "https://balamurugangethub.github.io/retail-sales-dashboard/",
      code: "https://github.com/balamurugangethub/retail-sales-dashboard"
    },
    {
      title: "Ghost Data Audit",
      summary: "Checks whether personal data is really gone after a deletion request. A Python pipeline reads 94 evidence files (databases, logs, PDFs, screenshots), audits 518 requests, and loads a DuckDB warehouse with SQL analyses and data-quality checks. 165 of 254 deletions marked complete still had data left. Built on fictional hackathon data, with 26 automated tests.",
      tags: ["Data Engineering"],
      stack: ["Python", "SQL", "DuckDB", "SQLite", "Data quality", "Gemini API", "GitHub Actions"],
      year: "2026",
      code: "https://github.com/balamurugangethub/ghost-data-audit"
    },
    {
      title: "Ad Budget AI Agent",
      summary: "Decides which ads to fund, where, and for how much. Python does the maths, Gemini makes the plan, and a strict checker sends bad plans back with the exact error. Built in 24 hours for HackerRank Orchestrate: 500 requests answered with 0 failures, all 37 official samples matched, $0 spent.",
      tags: ["AI"],
      stack: ["Python", "SQLite", "Gemini API"],
      year: "2026",
      code: "https://github.com/balamurugangethub/ad-budget-allocation-agent"
    },
    {
      title: "Macro AI",
      summary: "A learning platform where an AI tutor answers only from the class's own material and links to the exact source. Built by a team of three for the Multimodal AI Hackathon 2026. I led the backend: an 18-table Supabase Postgres database with row-level security, role-based sign-in, server-side quiz grading, search, and the AI tutor function.",
      tags: ["App", "AI"],
      stack: ["PostgreSQL", "Supabase", "SQL", "TypeScript", "React", "Claude API", "Vercel"],
      year: "2026",
      live: "https://macro-ai-coral.vercel.app/",
      code: "https://github.com/lalithAdithya03/Pandora-AI",
      devpost: "https://devpost.com/software/macro-ai"
    },
    {
      title: "Sakhi Saathi",
      summary: "A voice-first, offline-capable PWA that helps first-time, non-English-speaking rural women use government services (LPG booking, Jan Dhan, welfare schemes) in 11 languages. Gemini-powered answers and speech, on-device privacy, a zero-dependency Node.js server on Cloud Run, CI and 33 automated tests.",
      tags: ["App", "AI"],
      stack: ["JavaScript", "Node.js", "Gemini API", "Web Speech API", "PWA", "Docker", "Cloud Run", "GitHub Actions"],
      year: "2026",
      live: "https://sakhi-saathi-567566086238.asia-south1.run.app",
      code: "https://github.com/balamurugangethub/-sakhi-saathi"
    }
  ],
  // newest first
  timeline: [
    { type: "Project", when: "Dec 2026", title: "Ad Budget AI Agent", sub: "Python + Gemini",
      text: "Plans ad budgets, with every plan checked by strict rules." },
    { type: "Hackathon", when: "Dec 2026", title: "HackerRank Orchestrate", sub: "December edition · 24 hours",
      text: "Built the Ad Budget AI Agent." },
    { type: "Project", when: "Oct – Nov 2026", title: "Retail Sales Data Platform", sub: "Airflow + dbt + DuckDB",
      text: "End-to-end pipeline on 1M+ retail sales rows." },
    { type: "Project", when: "Oct 2026", title: "Ghost Data Audit", sub: "Python + DuckDB",
      text: "Checks whether deleted personal data is really gone." },
    { type: "Hackathon", when: "Oct 2026", title: "HackerRank Orchestrate", sub: "October edition · 24 hours",
      text: "Built Ghost Data Audit." },
    { type: "Project", when: "Oct 2026", title: "Macro AI", sub: "Supabase + React",
      text: "An AI tutor that answers only from the class's own material." },
    { type: "Hackathon", when: "Oct 2026", title: "Multimodal AI Hackathon 2026", sub: "Devpost · Team of three",
      text: "Built Macro AI. I led the backend and infrastructure.",
      link: { label: "View on Devpost", url: "https://devpost.com/software/macro-ai" } },
    { type: "Project", when: "Oct 2026", title: "Sakhi Saathi", sub: "Node.js + Gemini",
      text: "A voice-first app that helps rural women use government services." },
    { type: "Hackathon", when: "2026", title: "PromptWars × HackArena", sub: "Finished 9th",
      text: "Built Sakhi Saathi for the challenge \"The Invisible Woman\"." },
    { type: "Certificate", when: "Jul – Aug 2026", title: "Python for Data Science", sub: "NPTEL · IIT Madras (Swayam)",
      text: "4-week certified course with a proctored exam; 2 credits recommended." },
    { type: "Certificate", when: "Feb 2026", title: "Technical Support Fundamentals", sub: "Google IT Support · Coursera",
      text: "First of six courses in the certificate.",
      link: { label: "Verify certificate", url: "https://coursera.org/verify/970VT81DFUM8" } }
  ],
  experience: [
    {
      when: "2024 — Present",
      title: "B.Tech, CSE (Data Science – AI)",
      org: "Dr. M.G.R. Educational and Research Institute",
      points: ["IBM-collaborated curriculum: a dedicated IBM subject each semester, taught by IBM trainers, with hands-on labs and a project every semester.", "Worked with IBM Cloud and IBM Cognos Analytics.", "CGPA 8.24 after semester 4."]
    }
  ],
  skills: {
    "Strengths":     ["Algorithms", "Problem-solving", "Data Structures"],
    "Languages (working knowledge)": ["Python", "Java", "C", "C++", "SQL"],
    "Building":     ["AI-assisted development", "Deployment", "VS Code"],
    "Data Engineering": ["Apache Airflow", "dbt", "DuckDB", "Star-schema modelling", "Data quality", "Docker", "GitHub Actions"],
    "Data & IBM":   ["IBM Cloud", "Cognos Analytics", "Watson"],
    "Design & Office": ["Canva", "Photoshop", "DaVinci Resolve", "Excel", "PowerPoint", "Word", "Figma"],
    "Spoken":       ["English (fluent)", "Tamil (native)", "Spanish (basic)"]
  }
};
