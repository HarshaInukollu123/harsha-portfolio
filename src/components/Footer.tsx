import { contact, profile } from "@/content/site";

const items = [
  { label: "Email", href: contact.email ? `mailto:${contact.email}` : "" },
  { label: "LinkedIn", href: contact.linkedin },
  { label: "GitHub", href: contact.github },
  { label: "Resume", href: contact.resume, download: "Harsha_Inukollu_Resume.pdf" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="flex flex-wrap justify-between gap-5 border-t border-ink pt-8 pb-14"
    >
      <div>
        {/* <div className="text-2xl font-semibold">Let&apos;s talk.</div>
        <div className="text-muted">{profile.location}</div> */}
      </div>
      <ul className="flex flex-wrap gap-6">
        {items.map((i) => (
          <li key={i.label}>
            {i.href ? (
              <a
                href={i.href}
                download={i.download}
                {...(i.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="text-link underline underline-offset-4 hover:no-underline"
              >
                {i.label}
              </a>
            ) : (
              <span className="text-muted">{i.label} (add link)</span>
            )}
          </li>
        ))}
      </ul>
    </footer>
  );
}
