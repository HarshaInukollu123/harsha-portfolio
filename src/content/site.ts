// All site copy lives here. Items in [BRACKETS] are placeholders to fill in.

export type Project = {
  name: string;
  status: "Completed" | "In progress";
  summary: string;
  stack?: string;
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
      "A LangGraph expense tracker you chat with in plain language. It answers questions over a Postgres transactions database using tool calling and structured output, with streaming, middleware, persistence (checkpointers and stores), evaluations, observability and guardrails, plus an MCP server and a Chainlit chat UI.",
    stack: "LangGraph, Postgres, MCP, Chainlit, LangSmith",
    github: "https://github.com/HarshaInukollu123/expense-agent",
  },
  {
    name: "Ask Harsha",
    status: "In progress",
    summary:
      "The RAG chatbot on this site. It answers questions about my work, skills, education and job interests from curated notes. A LangGraph flow classifies each question, then retrieves with hybrid search (keyword plus embeddings, merged with reciprocal rank fusion) and answers only from what it finds. Guardrails refuse private topics and prompt-injection attempts, and a resume request returns a download button. Built with FastAPI and OpenAI, traced with LangSmith, and deployed on Render.",
    stack: "LangGraph, FastAPI, OpenAI, hybrid RAG, LangSmith",
    github: "https://github.com/HarshaInukollu123/ask-harsha-api",
  },
  {
    name: "support-ticket-classifier",
    status: "Completed",
    summary: "This project is a production-aware AI support ticket classifier. It takes a raw customer support ticket as input and returns a structured classification: what type of issue it is, which team should handle it, how urgent it is, and how the customer is feeling.In any company receiving hundreds or thousands of support tickets per day, manually routing each ticket to the right team wastes time. This system automates that routing using a Large Language Model (LLM), while layering in production-grade reliability features: PII redaction, injection protection, output validation, cost tracking, versioned prompts, and automatic fallback when the LLM misbehaves.",
    github: "https://github.com/HarshaInukollu123/support-ticket-classifier",
  },
  {
    name: "incident-response-agent",
    status: "Completed",
    summary: "The LangGraph Incident Response Agent is a fully autonomous AI system that: Receives incoming alerts from monitoring tools (PagerDuty, Datadog, custom webhooks ,Classifies incident severity (P1–P4) using GPT-4o-mini,Investigates root causes in parallel across four specialized worker agents (logs, metrics, database, network ,Routes based on confidence — if the analysis confidence is low (<0.7), it re-investigates (up to 2 rounds) Pauses for human approval on P1/P2 incidents via Slack buttons before resolving Notifies stakeholders via Slack and creates Jira tickets",
    github: "https://github.com/HarshaInukollu123/incident-response-agent",
  },
  {
    name: "researcher-agent",
    status: "Completed",
    summary: "Autonomous research and summarization agent built with LangChain + LangGraph",
    github: "https://github.com/HarshaInukollu123/researcher-agent",
  },
];

export const suggestedQuestions = [
  "Give me his resume",
  "What is his current location?",
  "What is his current work experience?",
];

export const skills = [
  {
    group: "Agentic AI",
    items: ["LangGraph", "LangChain", "Agent orchestration", "Multi-agent systems", "Human-in-the-loop (HITL)", "Model Context Protocol (MCP)", "Prompt engineering"],
  },
  {
    group: "Agent design",
    items: ["Tool calling", "Structured outputs", "Agent state", "Conditional routing", "Human approval", "Guardrails"],
  },
  {
    group: "RAG and retrieval",
    items: ["RAG", "Agentic RAG", "Hybrid RAG", "Document ingestion", "Text chunking", "Embeddings", "Semantic search", "Keyword search (BM25)", "Hybrid search", "Reranking", "Metadata filtering", "Context retrieval"],
  },
  {
    group: "Observability",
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
    group: "CI/CD and version control",
    items: ["Jenkins", "GitHub Actions", "Git", "Bitbucket", "GitLab"],
  },
  {
    group: "Testing and security",
    items: ["Jest", "Cypress", "Postman", "Unit testing", "OAuth", "JWT", "RBAC"],
  },
  {
    group: "Architecture",
    items: ["Microservices", "Event-driven features", "Caching", "Workflow automation", "Agile", "Scrum", "TDD"],
  },
];

export const experience = [
  {
    period: "Jul 2025 – Present",
    role: "Application Programmer",
    company: "Bank of America, New Jersey, United States",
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
    company: "Wml It solutions",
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
    bullets: [
      "Built a self-service claims portal with JavaScript, HTML, CSS, jQuery and AJAX, with validation, search, document uploads and notifications.",
      "Cut front-end load times by 40%.",
      "Supported the Angular-to-React migration and built Django REST services for procurement workflows and supplier dashboards.",
      "Implemented RBAC and Jenkins and GitHub Actions CI/CD, and designed dashboards for claim status, supplier performance and purchase order tracking.",
    ],
  },
];

export const education = {
  period: "May 2023 – May 2025", // adjust to your exact start and end dates
  degree: "Master of Science, Computer Science",
  school: "University of Central Missouri, Lee's Summit, MO, USA",
};
