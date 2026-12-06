"use client";

import { useState } from "react";
import { suggestedQuestions } from "@/content/site";

export default function ChatBox() {
  const [question, setQuestion] = useState("");
  const [note, setNote] = useState("");

  return (
    <section
      id="ask"
      className="flex scroll-mt-6 flex-col gap-5 rounded-3xl bg-ink p-10 text-white"
    >
      <h2 className="font-serif text-3xl font-medium">Ask Harsha</h2>
      <p className="text-[#bbbbbb]">Ask about my projects, skills or experience.</p>
      <div className="flex flex-wrap gap-3">
        {suggestedQuestions.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => setQuestion(q)}
            className="min-h-11 cursor-pointer rounded-full border border-white bg-transparent px-[18px] hover:bg-white hover:text-ink"
          >
            {q}
          </button>
        ))}
      </div>
      <form
        className="flex gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          // Placeholder until the Ask Harsha backend exists.
          setNote("The Ask Harsha bot isn't connected yet.");
        }}
      >
        <input
          aria-label="Your question"
          placeholder="Type your question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="min-h-12 min-w-0 flex-1 rounded-full bg-white px-6 text-ink"
        />
        <button
          type="submit"
          className="min-h-12 cursor-pointer rounded-full bg-white px-7 font-semibold text-ink"
        >
          Ask
        </button>
      </form>
      <p aria-live="polite" className="min-h-6 text-[#bbbbbb]">
        {note}
      </p>
    </section>
  );
}
