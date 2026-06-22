"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    {
      href: "/archive",
      label: "ARCHIVE",
    },
    {
      href: "/timeline",
      label: "TIMELINE",
    },
    {
      href: "/graph",
      label: "GRAPH",
    },
    {
      href: "/search",
      label: "SEARCH",
    },
    {
      href: "/insights",
      label: "INSIGHTS",
    },
  ];

  return (
    <header className="w-full px-24 py-10 border-b border-[#ECEAE4] bg-[#FCFCFA]">
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="text-xs tracking-[0.35em] text-slate-500"
        >
          MEMORYGRAPH AI
        </Link>

        <nav className="flex gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs tracking-[0.25em] transition-colors ${
                pathname === link.href
                  ? "text-[#89956D]"
                  : "text-slate-400 hover:text-[#89956D]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}