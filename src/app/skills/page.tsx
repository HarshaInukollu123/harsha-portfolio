import { skills } from "@/content/site";

export const metadata = { title: "Skills | Harsha" };

export default function Skills() {
  return (
    <section className="flex flex-col gap-5">
      <h1 className="font-serif text-5xl leading-[1.1] font-medium">Skills</h1>
      <div className="flex flex-wrap gap-4">
        {skills.map((s) => (
          <div key={s.group} className="min-w-[220px] flex-1 bg-tile p-6">
            <h2 className="mb-2 text-[17px] font-semibold">{s.group}</h2>
            <ul>
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
