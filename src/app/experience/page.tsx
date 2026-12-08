import { education, experience } from "@/content/site";

export const metadata = { title: "Experience | Harsha" };

// Newest first: current role, then the Master's degree, then earlier roles.
const timeline = [
  { ...experience[0] },
  {
    period: education.period,
    role: education.degree,
    company: education.school,
    bullets: [] as string[],
  },
  ...experience.slice(1),
];

export default function Experience() {
  return (
    <section className="flex flex-col gap-5">
      <h1 className="font-serif text-5xl leading-[1.1] font-medium">Experience</h1>
      {timeline.map((e) => (
        <div key={e.role + e.period} className="flex flex-wrap gap-4 border-t border-line pt-5">
          <span className="flex-[0_0_180px] text-sm text-muted">{e.period}</span>
          <div className="min-w-[280px] flex-[1_1_420px]">
            <h2 className="text-xl font-medium">{e.role}</h2>
            <div className="mb-2 text-muted">{e.company}</div>
            {e.bullets.length > 0 && (
              <ul className="list-disc space-y-1 pl-5">
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
