import Link from "next/link";
import ChatBox from "@/components/ChatBox";
import Reveal from "@/components/Reveal";
import Typewriter from "@/components/Typewriter";
import { contact, profile, projects } from "@/content/site";

export default function Home() {
  return (
    <>
      <header className="flex flex-col gap-7">
        <div className="rise inline-flex w-fit items-center gap-3 rounded-full border border-line px-4 py-1.5 text-sm">
          <span
            aria-hidden
            className="live-dot h-2.5 w-2.5 rounded-full bg-ink"
          />
          Open to Agentic AI Engineer roles
        </div>
        <h1 className="max-w-[900px] font-serif text-[68px] leading-[1.05] font-medium">
          <Typewriter text={profile.headline} />
        </h1>
        <p className="rise max-w-[680px] text-xl text-muted [animation-delay:2100ms]">
          {profile.intro}
        </p>
        <ul className="rise flex flex-wrap gap-x-8 gap-y-2 text-sm font-semibold [animation-delay:2220ms]">
          <li>6+ years in enterprise engineering</li>
          <li>Fintech domain</li>
          <li>{profile.location}</li>
        </ul>
        <div className="rise flex flex-wrap gap-4 [animation-delay:2340ms]">
          <Link
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.22)]"
          >
            View the work
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-y-1"
            >
              ↓
            </span>
          </Link>
          <a
            href={contact.resume}
            download="Harsha_Inukollu_Resume.pdf"
            className="rounded-full border border-ink px-7 py-3 font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:text-white"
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
              className={i > 0 ? "border-t border-line" : ""}
            >
              <Reveal delay={i * 70}>
                <article className="group flex flex-wrap gap-x-6 gap-y-3 px-3 py-7 transition-colors hover:bg-tile">
                  <span
                    className={`h-fit rounded-full px-3 py-1 text-xs font-semibold tracking-[.02em] ${
                      p.status === "Completed"
                        ? "bg-ink text-white"
                        : "border border-ink text-ink"
                    }`}
                  >
                    {p.status}
                  </span>
                  <h3 className="min-w-60 flex-1 text-[22px] font-medium">
                    {p.name}
                  </h3>
                  <div className="flex min-w-[280px] flex-[2_1_360px] flex-col gap-4">
                    <p className="text-muted">{p.summary}</p>
                    {p.tags && (
                      <ul className="flex flex-wrap gap-2">
                        {p.tags.map((t) => (
                          <li
                            key={t}
                            className="rounded-full bg-tile px-3 py-1 text-sm text-ink transition-colors group-hover:bg-white"
                          >
                            {t}
                          </li>
                        ))}
                      </ul>
                    )}
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 w-fit items-center gap-2 rounded-full border border-ink px-5 text-sm font-semibold transition-colors hover:bg-ink hover:text-white"
                      >
                        View on GitHub
                        <span
                          aria-hidden
                          className="transition-transform group-hover:translate-x-1"
                        >
                          ↗
                        </span>
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <Reveal>
        <ChatBox />
      </Reveal>
    </>
  );
}
