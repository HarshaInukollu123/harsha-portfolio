"use client";

import { useState } from "react";
import { contact, suggestedQuestions } from "@/content/site";

// The API address is public (the browser calls it directly). Local dev uses the
// local server; the deployed site uses Render. NEXT_PUBLIC_API_URL overrides both.
const API_URL =
  process.env.NEXT_PUBLIC_API_URL ??
  (process.env.NODE_ENV === "development"
    ? "http://localhost:8000"
    : "https://ask-harsha-api.onrender.com");

type Message = {
  role: "user" | "bot";
  text: string;
  action?: string | null;
};

export default function ChatBox() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  async function ask(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    setQuestion("");
    setMessages((m) => [...m, { role: "user", text: q }]);
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      if (!res.ok) {
        const detail = (await res.json().catch(() => null))?.detail;
        throw new Error(
          typeof detail === "string" ? detail : "Something went wrong."
        );
      }
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "bot", text: data.answer, action: data.action },
      ]);
    } catch (err) {
      const msg =
        err instanceof TypeError
          ? "I can't reach the Ask Harsha service right now. Please try again shortly."
          : err instanceof Error
            ? err.message
            : "Something went wrong.";
      setMessages((m) => [...m, { role: "bot", text: msg }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="ask"
      className="flex scroll-mt-6 flex-col gap-5 rounded-3xl bg-tile p-10 text-ink"
    >
      <h2 className="font-serif text-3xl font-medium">Ask Harsha</h2>
      <p className="text-muted">Ask about my projects, skills or experience.</p>
      <div className="flex flex-wrap gap-3">
        {suggestedQuestions.map((q) => (
          <button
            key={q}
            type="button"
            disabled={loading}
            onClick={() => ask(q)}
            className="min-h-11 cursor-pointer rounded-full border border-ink bg-transparent px-[18px] transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink hover:text-white disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {messages.length > 0 && (
        <div
          aria-live="polite"
          className="flex max-h-96 flex-col gap-3 overflow-y-auto"
        >
          {messages.map((m, i) => (
            <div
              key={i}
              className={
                m.role === "user"
                  ? "max-w-[85%] self-end rounded-2xl bg-[#d4d4d4] px-5 py-3 text-ink"
                  : "max-w-[85%] self-start rounded-2xl border border-line bg-white px-5 py-3 text-ink"
              }
            >
              <p className="whitespace-pre-wrap">{m.text}</p>
              {m.action === "download_resume" && (
                <a
                  href={contact.resume}
                  download
                  className="mt-3 inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-semibold text-white"
                >
                  Download resume
                </a>
              )}
            </div>
          ))}
          {loading && (
            <p className="self-start px-2 text-muted">Thinking…</p>
          )}
        </div>
      )}

      <form
        className="flex gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          ask(question);
        }}
      >
        <input
          aria-label="Your question"
          placeholder="Type your question"
          maxLength={500}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="min-h-12 min-w-0 flex-1 rounded-full border border-line bg-white px-6 text-ink"
        />
        <button
          type="submit"
          disabled={loading}
          className="min-h-12 cursor-pointer rounded-full bg-ink px-7 font-semibold text-white disabled:opacity-50"
        >
          Ask
        </button>
      </form>
    </section>
  );
}
