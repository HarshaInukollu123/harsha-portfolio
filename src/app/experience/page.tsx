import { experience } from "@/content/site";

export const metadata = { title: "Experience | Harsha" };

export default function Experience() {
  return (
    <section className="flex flex-col gap-5">
      <h1 className="font-serif text-5xl leading-[1.1] font-medium">Experience</h1>
      {experience.map((e) => (
        <div key={e.role} className="flex flex-wrap gap-4 border-t border-line pt-5">
          <span className="flex-[0_0_180px] text-sm text-muted">{e.period}</span>
          <div className="min-w-[280px] flex-[1_1_420px]">
            <strong>{e.role}</strong>
            <div className="text-muted">{e.detail}</div>
          </div>
        </div>
      ))}
    </section>
  );
}
