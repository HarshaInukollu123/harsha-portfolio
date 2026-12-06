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
    "I'm Harsha, a Senior React Developer at Bank of America moving into agentic AI: LangGraph, multi-agent systems, hybrid RAG and observability.",
};

export const contact = {
  email: "harshainukollu3@gmail.com",
  linkedin: "www.linkedin.com/in/harsha-inukollu-a0ab82156",
  github: "https://github.com/HarshaInukollu123",
  resume: "[RESUME]",
};

export const projects: Project[] = [
  {
    name: "Finance Assistant Agent",
    status: "In progress",
    summary: "[ONE LINE: what it helps people do]",
    stack: "[TECH STACK]",
  },
  {
    name: "Ask Harsha",
    status: "In progress",
    summary: "A RAG chatbot that answers questions about my work and experience.",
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
  "What agents have you built?",
  "How do you use LangGraph?",
  "What is your fintech background?",
];

export const skills = [
  { group: "Agents", items: ["LangGraph", "Multi-agent systems", "Human-in-the-loop with Redis"] },
  { group: "Retrieval", items: ["Hybrid RAG pipelines"] },
  { group: "Observability", items: ["Prometheus", "Grafana"] },
  { group: "Frontend", items: ["React"] },
];

export const experience = [
  {
    period: "07/23/2025 to now",
    role: "Senior React Developer, Bank of America",
    detail: "[2–3 public-safe achievements]",
  },
  {
    period: "[YEARS]",
    role: "[PREVIOUS ROLE, COMPANY]",
    detail: "[What you delivered]",
  },
];
