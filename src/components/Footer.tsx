import { contact, profile } from "@/content/site";

// Icon shapes from Feather icons (MIT licence).
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const icons = {
  Email: (
    <g {...stroke}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </g>
  ),
  LinkedIn: (
    <g {...stroke}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </g>
  ),
  GitHub: (
    <g {...stroke}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </g>
  ),
} as const;

const items = [
  { label: "Email", href: contact.email ? `mailto:${contact.email}` : "" },
  { label: "LinkedIn", href: contact.linkedin },
  { label: "GitHub", href: contact.github },
] as const;

export default function Footer() {
  return (
    <footer
      id="contact"
      className="flex flex-col gap-8 border-t border-ink pt-10 pb-14"
    >
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <div className="font-serif text-2xl font-medium">Let&apos;s talk.</div>
          <div className="text-muted">
            Open to Agentic AI Engineer roles · {profile.location}
          </div>
        </div>
        <ul className="flex flex-wrap gap-3">
          {items.map((i) =>
            i.href ? (
              <li key={i.label}>
                <a
                  href={i.href}
                  {...(i.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group inline-flex min-h-11 items-center gap-2.5 rounded-full border border-ink px-5 font-semibold transition-colors hover:bg-ink hover:text-white"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    aria-hidden
                    className="transition-transform duration-300 group-hover:-translate-y-0.5"
                  >
                    {icons[i.label]}
                  </svg>
                  {i.label}
                </a>
              </li>
            ) : null
          )}
        </ul>
      </div>
      <p className="text-sm text-muted">
        © Harsha Inukollu
      </p>
    </footer>
  );
}
