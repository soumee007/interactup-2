"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Programs", href: "/programs" },
  { name: "Opportunities", href: "/opportunities" },
  { name: "Nexus", href: "/nexus" },
  { name: "Community", href: "/community" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/[0.08] bg-[#050914]/85 backdrop-blur-xl">
      <nav className="site-container flex h-[76px] items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-400 to-blue-700 font-black text-white shadow-lg shadow-blue-500/25">I</div>
          <div>
            <div className="text-lg font-black tracking-[0.13em]">INTERACT<span className="text-blue-400">UP</span></div>
            <div className="text-[9px] tracking-[0.22em] text-slate-500">CONNECT. CREATE. GROW.</div>
          </div>
        </Link>
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link key={link.name} href={link.href} className="text-[13px] text-slate-300 transition hover:text-cyan-300">{link.name}</Link>
          ))}
        </div>
        <Link href="/opportunities" className="hidden items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500 lg:flex">
          Explore opportunities <ArrowUpRight size={16} />
        </Link>
        <button onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open} className="text-white lg:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-white/10 bg-[#07101f] p-5 lg:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <Link key={link.name} href={link.href} onClick={() => setOpen(false)} className="text-sm text-slate-200">{link.name}</Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
