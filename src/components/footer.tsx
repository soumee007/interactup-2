import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#030711]">
      <div className="site-container py-14">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <Link href="/" className="text-2xl font-black tracking-widest">INTERACT<span className="text-blue-400">UP</span></Link>
            <p className="mt-4 max-w-sm text-sm leading-7 text-slate-400">
              A platform for ambitious people to connect, discover opportunities, develop skills and create meaningful impact.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="mb-4 text-sm font-bold">Explore</h3>
              <div className="flex flex-col gap-3 text-sm text-slate-400">
                <Link href="/about">About</Link>
                <Link href="/programs">Programs</Link>
                <Link href="/opportunities">Opportunities</Link>
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-bold">Community</h3>
              <div className="flex flex-col gap-3 text-sm text-slate-400">
                <Link href="/community">Our community</Link>
                <Link href="/contact">Contact</Link>
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-bold">Connect</h3>
              <a href="https://www.interactup.in/" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-slate-400">
                Official website <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 InteractUp 2.0 · Project idea & lead: Soumee Maity.</p>
          <p>Designed for the next generation of changemakers.</p>
        </div>
      </div>
    </footer>
  );
}
