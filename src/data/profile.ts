export const profile = {
  name: "Lavish Singla",
  firstName: "Lavish",
  lastName: "Singla",
  location: "Chandigarh, India",
  email: "mr.singla2005@gmail.com",
  intro:
    "I build backend systems, deployment pipelines and AI agents that hold up in production.",
  summary:
    "Final-year Electronics and Communication Engineering student at Punjab Engineering College, Chandigarh. Most recently a Software Engineering Intern at NatWest Group.",
  links: {
    github: "https://github.com/LS937",
    linkedin: "https://www.linkedin.com/in/lavish-singla21/",
    resume: "/Lavish_Singla_Resume.pdf",
  },
};

export const experience = {
  company: "NatWest Group",
  role: "Software Engineering Intern",
  period: "May – July 2026",
  place: "Gurugram",
  lead: "Built a CI/CD framework that onboards internal applications into standardised, secure deployment pipelines.",
  points: [
    "Wrote reusable GitLab pipeline templates that hand deployments to Ansible Automation Platform.",
    "Implemented secrets management with HashiCorp Vault and worked on GitLab–Vault authentication.",
    "Redesigned SSH credential handling to close gaps in deployment security.",
    "Worked across Red Hat OpenShift hosted runners, REST APIs and enterprise infrastructure automation.",
  ],
  pipeline: [
    { name: "GitLab", detail: "Reusable pipeline templates" },
    { name: "Vault", detail: "Secrets fetched at runtime" },
    { name: "Ansible", detail: "Automated deployment runs" },
    { name: "OpenShift", detail: "Hosted runners" },
  ],
};

export const projects = [
  {
    id: "findal",
    name: "Findal",
    title: "An AI assistant that remembers what you told it.",
    description:
      "A full-stack chat platform that helps people choose electronics. A multi-stage LangGraph agent gathers evidence, ranks options with weighted scoring, and streams its answer and reasoning live. Long-term memory across Qdrant and Neo4j lets recommendations improve with every conversation.",
    highlights: [
      "Redis and RQ queue long-running agent runs away from the API",
      "Server-Sent Events stream tokens and reasoning steps",
      "mem0 memory backed by vector and graph stores",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "LangGraph", "PostgreSQL", "Redis", "Qdrant", "Neo4j"],
    repo: "https://github.com/LS937/findal",
    team: false,
  },
  {
    id: "ayursutra",
    name: "AyurSutra",
    title: "Panchakarma treatment plans, generated and tracked.",
    description:
      "A care platform for Ayurvedic clinics. I built its GenAI core: a retrieval pipeline over structured Ayurvedic knowledge that turns a doctor’s assessment into a schema-validated, day-by-day treatment schedule that doctors and patients can follow, update and annotate.",
    highlights: [
      "Symptom-based semantic retrieval with Qdrant",
      "LangChain, Pydantic and Gemini for validated schedules",
      "Plans flow into notifications and patient feedback",
    ],
    stack: ["React", "FastAPI", "LangChain", "Qdrant", "MongoDB", "Gemini"],
    repo: "https://github.com/suminyol/AyurSutra",
    team: true,
  },
] as const;

export const skills = [
  { group: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript", "SQL"] },
  {
    group: "Backend",
    items: ["Spring Boot", "Spring Security", "Spring Data JPA", "Microservices", "FastAPI", "Node.js", "Express"],
  },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Zustand", "TanStack Query"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "Redis", "Qdrant", "Neo4j"] },
  {
    group: "DevOps & cloud",
    items: ["Docker", "Kubernetes", "GitLab CI/CD", "Red Hat OpenShift", "HashiCorp Vault", "Ansible", "AWS"],
  },
  {
    group: "AI engineering",
    items: ["LangChain", "LangGraph", "RAG", "mem0", "Spring AI", "Agentic workflows", "Human-in-the-loop"],
  },
];

export const education = {
  school: "Punjab Engineering College, Chandigarh",
  degree: "B.Tech, Electronics and Communication Engineering",
  period: "Graduating 2027",
  grade: "CGPA 8.47",
};

export const certifications = [
  {
    title: "Backend engineering with Spring Boot",
    detail: "REST APIs, security, microservices, JPA, cloud deployment",
    href: "https://drive.google.com/file/d/1Hd3PrK1_BVWR4c3AnduadE0QJr2l2eBd/view?usp=drive_link",
  },
  {
    title: "Docker and Kubernetes",
    detail: "Deployments, autoscaling, networking, persistent storage",
    href: "https://drive.google.com/file/d/1MxcAEwztnzjgY0kO_7xtQPvXK6XEhCsZ/view?usp=drive_link",
  },
  {
    title: "Full-stack development with React and Next.js",
    detail: "Authentication, state management, production deployment",
    href: "https://drive.google.com/file/d/1cUNuODxmequqwTu6BEMr0itwX72QL0G-/view?usp=drive_link",
  },
  {
    title: "Generative AI engineering with Python",
    detail: "LangChain, LangGraph, memory, observability, voice agents",
    href: "https://drive.google.com/file/d/1d7jLbVWXb9_JoXUQN7fbGehmTrUwRBZq/view?usp=drive_link",
  },
];
