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
  resume: "resume.pdf",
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
    { value: "8.17", label: "CGPA (sem 3)" }
  ],
  links: [
    { label: "GitHub",   url: "https://github.com/balamurugangethub" },   // TODO
    { label: "LinkedIn", url: "https://www.linkedin.com/in/bala-murugan-a41007374" }, // TODO
    { label: "YouTube",  url: "https://www.youtube.com/@balavelmurugan-27" },
    { label: "Email",    url: "mailto:bm20061027@gmail.com" }
  ],
  projects: [
    {
      title: "Ad Budget AI Agent",
      summary: "Decides which ads to fund, where, and for how much. Python does the maths, Gemini makes the plan, and a strict checker sends bad plans back with the exact error. Built in 24 hours for HackerRank Orchestrate: 500 requests answered with 0 failures, all 37 official samples matched, $0 spent.",
      tags: ["AI"],
      stack: ["Python", "SQLite", "Gemini API"],
      year: "Dec 2026",
      code: "https://github.com/balamurugangethub/ad-budget-allocation-agent"
    },
    {
      title: "Retail Sales Data Platform",
      summary: "End-to-end data pipeline on 1M+ retail sales rows: Airflow orchestration, dbt star-schema models with 51 tests, DuckDB/MotherDuck warehouse, automated data-quality checks with quarantine and alerts, and a Flask dashboard with a SQL workbench. Backed by 175+ automated tests.",
      tags: ["Data Engineering", "App"],
      stack: ["Python", "Airflow", "dbt", "DuckDB", "Flask", "Docker", "GitHub Actions"],
      year: "Oct – Nov 2026",
      live: "https://retail-sales-dashboard-sigma.vercel.app",
      docs: "https://balamurugangethub.github.io/retail-sales-dashboard/",
      code: "https://github.com/balamurugangethub/retail-sales-dashboard"
    },
    {
      title: "Ghost Data Audit",
      summary: "Checks whether personal data is really gone after a deletion request. A Python pipeline reads 94 evidence files (databases, logs, PDFs, screenshots), audits 518 requests, and loads a DuckDB warehouse with SQL analyses and data-quality checks. 165 of 254 deletions marked complete still had data left. Built on fictional hackathon data, with 26 automated tests.",
      tags: ["Data Engineering"],
      stack: ["Python", "SQL", "DuckDB", "SQLite", "Data quality", "Gemini API", "GitHub Actions"],
      year: "Oct 2026",
      code: "https://github.com/balamurugangethub/ghost-data-audit"
    },
    {
      title: "Macro AI",
      summary: "A learning platform where an AI tutor answers only from the class's own material and links to the exact source. Built by a team of three for the Multimodal AI Hackathon 2026. I led the backend: an 18-table Supabase Postgres database with row-level security, role-based sign-in, server-side quiz grading, search, and the AI tutor function.",
      tags: ["App", "AI"],
      stack: ["PostgreSQL", "Supabase", "SQL", "TypeScript", "React", "Claude API", "Vercel"],
      year: "Oct 2026",
      live: "https://macro-ai-coral.vercel.app/",
      code: "https://github.com/lalithAdithya03/Pandora-AI",
      devpost: "https://devpost.com/software/macro-ai"
    },
    {
      title: "Sakhi Saathi",
      summary: "A voice-first, offline-capable PWA that helps first-time, non-English-speaking rural women use government services (LPG booking, Jan Dhan, welfare schemes) in 11 languages. Gemini-powered answers and speech, on-device privacy, a zero-dependency Node.js server on Cloud Run, CI and 33 automated tests.",
      tags: ["App", "AI"],
      stack: ["JavaScript", "Node.js", "Gemini API", "Web Speech API", "PWA", "Docker", "Cloud Run", "GitHub Actions"],
      year: "Oct 2026",
      live: "https://sakhi-saathi-567566086238.asia-south1.run.app",
      code: "https://github.com/balamurugangethub/-sakhi-saathi"
    }
  ],
  experience: [
    {
      when: "2024 — Present",
      title: "B.Tech, CSE (Data Science – AI)",
      org: "Dr. M.G.R. Educational and Research Institute",
      points: ["IBM-collaborated curriculum: a dedicated IBM subject each semester, taught by IBM trainers, with hands-on labs and a project every semester.", "Worked with IBM Cloud and IBM Cognos Analytics.", "CGPA 8.17 after semester 3."]
    },
    {
      when: "Dec 2026",
      title: "HackerRank Orchestrate, December",
      org: "24-hour hackathon · Built Ad Budget AI Agent",
      points: ["Built an AI agent that plans ad budgets and has every plan checked by strict rules. It answered all 500 requests with 0 failures in my own evaluator, at $0 cost."]
    },
    {
      when: "Oct 2026",
      title: "HackerRank Orchestrate, October",
      org: "24-hour hackathon · Built Ghost Data Audit",
      points: ["Built a pipeline that checks 518 deletion requests against 94 evidence files to find personal data that was never really deleted."]
    },
    {
      when: "Oct 2026",
      title: "Multimodal AI Hackathon 2026",
      org: "Devpost · Team of three · Built Macro AI",
      link: { label: "View on Devpost", url: "https://devpost.com/software/macro-ai" },
      points: ["Led the backend and infrastructure: database design, sign-in and roles, quiz grading, search and the AI tutor function."]
    },
    {
      when: "2026",
      title: "PromptWars × HackArena Hackathon",
      org: "Finished 9th · Built Sakhi Saathi",
      points: ["Built Sakhi Saathi for the challenge \"The Invisible Woman\": a voice-first app helping rural women access government services."]
    },
    {
      when: "Jul – Aug 2026",
      title: "Python for Data Science",
      org: "NPTEL · IIT Madras (Swayam)",
      points: ["4-week certified course with a proctored exam; 2 credits recommended."]
    },
    {
      when: "Feb 2026",
      title: "Technical Support Fundamentals",
      org: "Google IT Support Professional Certificate · Coursera",
      link: { label: "Verify certificate", url: "https://coursera.org/verify/970VT81DFUM8" },
      points: ["Completed the first of six courses in the certificate."]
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
