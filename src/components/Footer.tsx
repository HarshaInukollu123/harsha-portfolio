import { contact, profile } from "@/content/site";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="flex flex-wrap justify-between gap-5 border-t border-ink pt-8 pb-14"
    >
      <div>
        <div className="text-2xl font-semibold">Let&apos;s talk.</div>
        <div className="text-muted">{profile.location}</div>
      </div>
      <div>
        {contact.email} · {contact.linkedin} · {contact.github} · {contact.resume}
      </div>
    </footer>
  );
}
