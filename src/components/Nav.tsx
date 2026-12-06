"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/content/site";

const links = [
  { href: "/#work", label: "Use cases" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/#ask", label: "Ask Harsha" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="flex flex-wrap items-center justify-between gap-6 border-b border-ink py-6">
      <Link href="/" className="font-serif text-2xl font-medium">
        {profile.name} / Agentic AI
      </Link>
      <div className="flex flex-wrap gap-7 text-[15px]">
        {links.map((l) => {
          const active = l.href === pathname;
          return (
            <Link
              key={l.label}
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={
                active
                  ? "border-b-[3px] border-ink font-semibold"
                  : "hover:underline"
              }
            >
              {l.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
