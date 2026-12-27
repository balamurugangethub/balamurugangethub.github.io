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
      title: "Sakhi Saathi",
      summary: "A voice-first, offline-capable PWA that helps first-time, non-English-speaking rural women use government services (LPG booking, Jan Dhan, welfare schemes) in 11 languages. Gemini-powered answers and speech, on-device privacy, a zero-dependency Node.js server on Cloud Run, CI and 33 automated tests.",
      tags: ["App", "AI"],
      stack: ["JavaScript", "Node.js", "Gemini API", "Web Speech API", "PWA", "Docker", "Cloud Run", "GitHub Actions"],
      year: "2026",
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
