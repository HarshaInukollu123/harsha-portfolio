import Link from "next/link";
import ChatBox from "@/components/ChatBox";
import { contact, profile, projects } from "@/content/site";

export default function Home() {
  return (
    <>
      <header className="flex flex-col gap-7">
        <h1 className="max-w-[900px] font-serif text-[68px] leading-[1.05] font-medium">
          {profile.headline}
        </h1>
        <p className="max-w-[680px] text-xl text-muted">{profile.intro}</p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="#work"
            className="rounded-full bg-ink px-7 py-3.5 font-semibold text-white"
          >
            View the work
          </Link>
          <a
            href={contact.resume}
            download="Harsha_Inukollu_Resume.pdf"
            className="rounded-full border border-ink px-7 py-3 font-semibold"
          >
            Resume
          </a>
        </div>
      </header>

      <section id="work" className="flex scroll-mt-6 flex-col">
        <h2 className="mb-5 font-serif text-3xl font-medium">Agentic AI use cases</h2>
        <ul className="border-y border-ink">
          {projects.map((p, i) => (
            <li
              key={p.name}
              className={`flex flex-wrap gap-4 py-6 ${i > 0 ? "border-t border-line" : ""}`}
            >
              <span className="flex-[0_0_140px] text-sm tracking-[.02em] text-muted">
                {p.status}
              </span>
              <h3 className="min-w-60 flex-1 text-[22px] font-medium">{p.name}</h3>
              <p className="min-w-[280px] flex-[2_1_360px] text-muted">
                {p.summary}
                {p.stack ? ` · ${p.stack}` : ""}
                {p.github && (
                  <>
                    {" · "}
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link underline underline-offset-4"
                    >
                      GitHub
                    </a>
                  </>
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <ChatBox />
    </>
  );
}
