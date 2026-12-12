"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/content/site";

const links = [
  { href: "/#work", label: "Use cases" },
  { href: "/skills", label: "Skills" },
  { href: "/experience", label: "Experience" },
  { href: "/#ask", label: "Ask Harsha" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-ink bg-white/85 py-4 backdrop-blur">
      <Link
        href="/"
        className="relative top-1.5 font-serif text-2xl font-medium transition-opacity hover:opacity-70"
      >
        {profile.name} / Agentic AI
      </Link>
      <div className="-mr-4 flex flex-wrap gap-1 text-[15px]">
        {links.map((l) => {
          const active = l.href === pathname;
          return (
            <Link
              key={l.label}
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-full px-4 py-2 transition-all duration-200 ${
                active
                  ? "bg-ink font-semibold text-white"
                  : "hover:-translate-y-0.5 hover:bg-tile"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
