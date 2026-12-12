import Reveal from "@/components/Reveal";
import { skills } from "@/content/site";

export const metadata = { title: "Skills | Harsha" };

export default function Skills() {
  const featured = skills.filter((s) => s.featured);
  const rest = skills.filter((s) => !s.featured);

  return (
    <div className="flex flex-col gap-16">
      <header className="rise flex flex-col gap-4">
        <h1 className="font-serif text-5xl leading-[1.1] font-medium">Skills</h1>
        <p className="max-w-[640px] text-xl text-muted">
          What I build agents with, and the enterprise engineering underneath
          them.
        </p>
      </header>

      <section aria-labelledby="focus" className="flex flex-col gap-6">
        <h2 id="focus" className="font-serif text-3xl font-medium">
          Agentic AI focus
        </h2>
        <div className="grid gap-5 md:grid-cols-2">
          {featured.map((s, i) => (
            <Reveal key={s.group} delay={i * 80}>
              <div className="group h-full rounded-3xl border border-ink p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-tile">
                <span className="text-sm font-semibold tracking-[.04em] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium">
                  {s.group}
                </h3>
                {s.blurb && <p className="mt-1 text-muted">{s.blurb}</p>}
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-tile px-3.5 py-1.5 text-sm transition-colors group-hover:bg-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="foundations" className="flex flex-col gap-6">
        <h2 id="foundations" className="font-serif text-3xl font-medium">
          Engineering foundations
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((s, i) => (
            <Reveal key={s.group} delay={(i % 3) * 70}>
              <div className="h-full rounded-2xl bg-tile p-6 transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
                <h3 className="mb-3 text-[17px] font-semibold">{s.group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-white px-3 py-1 text-sm"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
