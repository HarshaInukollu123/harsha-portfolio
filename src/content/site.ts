// All site copy lives here. Items in [BRACKETS] are placeholders to fill in.

export type Project = {
  name: string;
  status: "Completed" | "In progress";
  summary: string;
  tags?: string[];
  github?: string;
};

export const profile = {
  name: "Harsha",
  location: "Plainsboro, NJ",
  headline: "AI agents built with a fintech engineer's discipline.",
  intro:
    "I'm Harsha, an Application Programmer at Bank of America moving into agentic AI: LangGraph, multi-agent systems, hybrid RAG and observability.",
};

export const contact = {
  email: "harshainukollu3@gmail.com", // e.g. "you@example.com"
  linkedin: "https://www.linkedin.com/in/harsha-inukollu-a0ab82156/", // e.g. "https://www.linkedin.com/in/your-name"
  github: "https://github.com/HarshaInukollu123", // e.g. "https://github.com/your-username"
  resume: "/Resume.pdf", // e.g. "/resume.pdf" (put the file in /public)
};

export const projects: Project[] = [
  {
    name: "Expense Assistant Agent",
    status: "In progress",
    summary:
      "A LangGraph expense tracker you chat with in plain language. It answers questions over a Postgres transactions database with tool calling and structured output, and adds persistence, evaluations, guardrails, an MCP server and a Chainlit chat UI.",
    tags: ["LangGraph", "Postgres", "MCP", "Chainlit", "LangSmith"],
    github: "https://github.com/HarshaInukollu123/expense-agent",
  },
  {
    name: "Ask Harsha",
    status: "In progress",
    summary:
      "The RAG chatbot on this site. A LangGraph flow classifies each question, retrieves with hybrid search (BM25 plus embeddings, merged by reciprocal rank fusion) and answers only from curated notes. Guardrails refuse private topics and prompt injection, and a resume request returns a download button.",
    tags: ["LangGraph", "FastAPI", "OpenAI", "Hybrid RAG", "LangSmith"],
    github: "https://github.com/HarshaInukollu123/ask-harsha-api",
  },
  {
    name: "incident-response-agent",
    status: "Completed",
    summary:
      "An autonomous LangGraph agent that triages monitoring alerts. It classifies severity (P1 to P4) with GPT-4o-mini and investigates root causes in parallel with four specialist workers (logs, metrics, database, network). It re-investigates when confidence is below 0.7, and pauses for Slack approval on P1 and P2 incidents before notifying stakeholders and opening Jira tickets.",
    tags: ["LangGraph", "Parallel workers", "Human-in-the-loop", "Slack", "Jira"],
    github: "https://github.com/HarshaInukollu123/incident-response-agent",
  },
  {
    name: "support-ticket-classifier",
    status: "Completed",
    summary:
      "A production-aware classifier that turns a raw support ticket into a structured result: issue type, owning team, urgency and customer sentiment. It adds the safeguards a real system needs, with versioned prompts, cost tracking and automatic fallback when the model misbehaves.",
    tags: ["PII redaction", "Injection protection", "Output validation", "Fallbacks"],
    github: "https://github.com/HarshaInukollu123/support-ticket-classifier",
  },
  {
    name: "researcher-agent",
    status: "Completed",
    summary:
      "An autonomous research and summarization agent that gathers sources and writes a concise summary, built with LangChain and LangGraph.",
    tags: ["LangChain", "LangGraph"],
    github: "https://github.com/HarshaInukollu123/researcher-agent",
  },
];

export const suggestedQuestions = [
  "Give me his resume",
  "What is his current location?",
  "What is his current work experience?",
];

export const skills: {
  group: string;
  blurb?: string;
  featured?: boolean;
  items: string[];
}[] = [
  {
    group: "Agentic AI",
    blurb: "Stateful, tool-using agents that pause for human approval.",
    featured: true,
    items: ["LangGraph", "LangChain", "Agent orchestration", "Multi-agent systems", "Human-in-the-loop", "Model Context Protocol (MCP)", "Prompt engineering", "OpenAI API"],
  },
  {
    group: "Agent design",
    blurb: "The patterns that make agents dependable.",
    featured: true,
    items: ["Tool calling", "Structured outputs", "Agent state", "Conditional routing", "Guardrails", "Evaluations"],
  },
  {
    group: "RAG and retrieval",
    blurb: "Grounded answers from your own documents.",
    featured: true,
    items: ["RAG", "Agentic RAG", "Hybrid search (BM25 + embeddings)", "Document ingestion", "Text chunking", "Embeddings", "Reranking", "Metadata filtering"],
  },
  {
    group: "Observability",
    blurb: "Seeing what agents and services actually do.",
    featured: true,
    items: ["LangSmith", "Prometheus", "Grafana", "Splunk"],
  },
  {
    group: "Backend",
    items: ["Python", "FastAPI", "Java", "Spring Boot", "Django", "Node.js", "Express.js", "SQL", "REST APIs", "GraphQL"],
  },
  {
    group: "Frontend",
    items: ["React.js", "TypeScript", "JavaScript", "Redux Toolkit", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Oracle", "DB2", "Redis"],
  },
  {
    group: "Cloud and containers",
    items: ["AWS", "Docker", "Kubernetes", "Red Hat OpenShift"],
  },
  {
    group: "CI/CD and version control",
    items: ["Jenkins", "GitHub Actions", "Git", "Bitbucket", "GitLab"],
  },
  {
    group: "Testing and security",
    items: ["Jest", "Cypress", "pytest", "Postman", "OAuth", "JWT", "RBAC"],
  },
  {
    group: "Architecture",
    items: ["Microservices", "Event-driven features", "Caching", "Workflow automation"],
  },
  {
    group: "Ways of working",
    items: ["Agile", "Scrum", "TDD"],
  },
];

export const experience = [
  {
    period: "Jul 2025 – Present",
    role: "Application Programmer",
    company: "Bank of America, New Jersey, United States",
    tech: ["Java", "Spring Boot", "Angular", "REST APIs", "Oracle", "DB2", "Splunk", "OpenShift", "Jenkins", "GitHub Copilot"],
    bullets: [
      "Use LLMs and GitHub Copilot daily for code analysis, debugging and issue investigation, guided by Markdown-based agent instructions I write.",
      "Build Java, Spring Boot, Angular and REST API features for enterprise retirement benefits and banking applications.",
      "Contribute to legacy application modernization and service migration across Oracle and DB2, with field mapping, validation and detailed error reporting.",
      "Implement progressive form prefill, conditional fields and validation, with document upload and e-signature APIs.",
      "Use Splunk, OpenShift and Jenkins for monitoring and deployments, and contribute to performance testing and caching improvements.",
    ],
  },
  {
    period: "Jun 2022 – May 2023",
    role: "Full Stack Developer, UI React Developer",
    company: "Infinite Computer Solutions (Verizon, OneOps project)",
    tech: ["React", "Node.js", "Express.js", "Redux Toolkit", "Jest", "Tailwind CSS"],
    bullets: [
      "Built an internal portal for database permission requests, approval workflows and request tracking.",
      "Created Node.js and Express.js APIs and React components, using Redux Toolkit for state across approval workflows.",
      "Optimized API performance and database queries, with unit testing in Jest and user acceptance testing.",
      "Integrated logging and monitoring, and worked in Agile with backend and DevOps teams.",
    ],
  },
  {
    period: "Jul 2020 – Jun 2022",
    role: "Full Stack Developer",
    company: "Wml IT Solutions",
    tech: ["React", "Node.js", "GraphQL", "Django REST", "MongoDB", "PostgreSQL", "OAuth", "JWT", "Cypress"],
    bullets: [
      "Built HR and employee benefits applications with React, Node.js, GraphQL, Django REST Framework, MongoDB and PostgreSQL.",
      "Automated leave approval workflows, cutting manual intervention by 40%, and contributed to 30% faster API responses.",
      "Supported a portal serving 100K+ employees, with OAuth and JWT role-based authentication and Jenkins and GitHub Actions CI/CD.",
      "Supported unit and integration testing with Jest and Cypress.",
    ],
  },
  {
    period: "Jun 2018 – Jul 2020",
    role: "Associate Software Engineer",
    company: "Tech Mahindra",
    tech: ["JavaScript", "jQuery", "AJAX", "Angular to React", "Django REST", "RBAC", "Jenkins", "GitHub Actions"],
    bullets: [
      "Built a self-service claims portal with JavaScript, HTML, CSS, jQuery and AJAX, with validation, search, document uploads and notifications.",
      "Cut front-end load times by 40%.",
      "Supported the Angular-to-React migration and built Django REST services for procurement workflows and supplier dashboards.",
      "Implemented RBAC and Jenkins and GitHub Actions CI/CD, and designed dashboards for claim status, supplier performance and purchase order tracking.",
    ],
  },
];

export const education = [
  {
    period: "May 2023 – May 2025", // adjust to your exact start and end dates
    degree: "Master of Science, Computer Science",
    school: "University of Central Missouri, Lee's Summit, MO, USA",
  },
  {
    period: "Completed 2018",
    degree: "Bachelor's degree, Electrical Engineering",
    school: "Bapatla Engineering College, India",
  },
];
