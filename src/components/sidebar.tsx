"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Dashboard", icon: "◷" },
  { href: "/discovery", label: "Discovery", icon: "⌕" },
  { href: "/leads", label: "Leads", icon: "❏" },
  { href: "/decks", label: "Decks", icon: "✦" },
  { href: "/outreach", label: "Outreach", icon: "✉" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <nav className="w-60 shrink-0 min-h-screen border-r border-stone-200 bg-white p-4 flex flex-col gap-1 print:hidden">
      <div className="flex items-center gap-2 px-2 py-3 mb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
        <span className="font-semibold tracking-tight text-stone-900">
          CreatorLeads
        </span>
      </div>

      {links.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
              active
                ? "bg-stone-900 text-white"
                : "text-stone-600 hover:bg-stone-100 hover:text-stone-900"
            }`}
          >
            <span className="w-4 text-center">{link.icon}</span>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
