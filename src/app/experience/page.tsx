import Reveal from "@/components/Reveal";
import { education, experience } from "@/content/site";

export const metadata = { title: "Experience | Harsha" };

export default function Experience() {
  return (
    <div className="flex flex-col gap-16">
      <header className="rise flex flex-col gap-4">
        <h1 className="font-serif text-5xl leading-[1.1] font-medium">
          Experience
        </h1>
        <p className="max-w-[640px] text-xl text-muted">
          Six years of enterprise engineering across banking, telecom and HR
          platforms, now moving into agentic AI.
        </p>
      </header>

      <section aria-labelledby="work" className="flex flex-col gap-6">
        <h2 id="work" className="font-serif text-3xl font-medium">
          Work experience
        </h2>
        <ol className="relative flex flex-col gap-10 border-l border-ink pl-8">
          {experience.map((e, i) => (
            <li key={e.role + e.period} className="relative">
              <span
                aria-hidden
                className={`absolute top-2 -left-[39px] h-3.5 w-3.5 rounded-full border-2 border-ink ${
                  i === 0 ? "bg-ink" : "bg-white"
                }`}
              />
              <Reveal delay={i * 70}>
                <article className="group rounded-3xl p-6 transition-colors hover:bg-tile md:-m-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-sm text-muted">{e.period}</span>
                    {i === 0 && (
                      <span className="rounded-full bg-ink px-3 py-0.5 text-xs font-semibold text-white">
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 text-2xl font-medium">{e.role}</h3>
                  <div className="mb-4 text-muted">{e.company}</div>
                  <ul className="list-disc space-y-1.5 pl-5 marker:text-muted">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  {e.tech && (
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {e.tech.map((t) => (
                        <li
                          key={t}
                          className="rounded-full bg-tile px-3 py-1 text-sm transition-colors group-hover:bg-white"
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="edu" className="flex flex-col gap-6">
        <h2 id="edu" className="font-serif text-3xl font-medium">
          Education
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((d, i) => (
            <Reveal key={d.degree} delay={i * 80}>
              <div className="h-full rounded-2xl bg-tile p-6 transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
                <div className="text-sm text-muted">{d.period}</div>
                <h3 className="mt-1 text-xl font-medium">{d.degree}</h3>
                <div className="text-muted">{d.school}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
