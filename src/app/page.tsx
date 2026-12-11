"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles, Users, Lightbulb, Globe2, GraduationCap, Building2, Rocket, Compass, MoveUpRight, Network } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import HomeUniverse from "@/components/home-universe";

const ecosystem = [
  { icon: Compass, number: "01", title: "Discover Opportunities", description: "Explore competitions, learning experiences, events and career opportunities.", href: "/opportunities" },
  { icon: Lightbulb, number: "02", title: "Develop Your Potential", description: "Build practical skills, leadership capabilities and professional confidence.", href: "/programs" },
  { icon: Rocket, number: "03", title: "Build Something", description: "Turn ideas into initiatives through entrepreneurship and collaboration.", href: "/programs" },
  { icon: Globe2, number: "04", title: "Connect With People", description: "Build meaningful relationships across communities and industries.", href: "/community" },
];

const audiences = [
  { icon: GraduationCap, title: "Students", text: "Discover experiences that take you beyond the classroom." },
  { icon: Users, title: "Young Professionals", text: "Expand your network and develop your capabilities." },
  { icon: Building2, title: "Institutions", text: "Create meaningful opportunities for your students." },
  { icon: Globe2, title: "Companies & Partners", text: "Connect with emerging talent and collaborate on initiatives." },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Navbar />
      <section className="relative flex min-h-[780px] items-center pt-28">
        <div className="grid-pattern absolute inset-0 opacity-60" />
        <div className="glow-orb absolute -right-40 top-10 h-[650px] w-[650px]" />
        <div className="glow-orb absolute -left-60 bottom-0 h-[500px] w-[500px]" />
        <div className="site-container relative z-10 grid items-center gap-16 py-20 lg:grid-cols-[1.15fr_.85fr]">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="eyebrow mb-8"><Sparkles size={14} /> A NEW ERA OF CONNECTION</div>
            <h1 className="max-w-3xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-[76px]">
              Your ambition.<br />Your community.<br /><span className="glow-text">Your next move.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
              Discover opportunities. Build capabilities. Connect with people who move ideas forward. Welcome to the next generation of InteractUp.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/opportunities" className="group flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold shadow-xl shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500">
                Explore opportunities <ArrowUpRight size={18} />
              </Link>
              <Link href="/about" className="flex items-center gap-3 rounded-full border border-white/15 px-7 py-4 text-sm font-semibold transition hover:border-blue-400 hover:bg-blue-500/10">
                Discover InteractUp <ArrowRight size={17} />
              </Link>
              <Link href="/nexus" className="flex items-center gap-3 rounded-full border border-cyan-300/25 bg-cyan-300/[0.06] px-7 py-4 text-sm font-semibold text-cyan-100 transition hover:border-cyan-300/60 hover:bg-cyan-300/10">
                Enter NEXUS <Network size={17} />
              </Link>
            </div>
            <div className="mt-12 flex items-center gap-3 text-xs text-slate-500">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_12px_#42d9ff]" /> CONNECTING IDEAS WITH OPPORTUNITIES
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative mx-auto w-full max-w-[560px]">
            <HomeUniverse />
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-[#091324] py-24">
        <div className="site-container">
          <div className="max-w-3xl">
            <div className="eyebrow mb-5">THE INTERACTUP ECOSYSTEM</div>
            <h2 className="text-4xl font-bold leading-tight sm:text-5xl">More than a platform.<br /><span className="glow-text">A place to move forward.</span></h2>
            <p className="mt-6 leading-8 text-slate-400">We envision an ecosystem where ambition meets access, learning meets experience, and people turn ideas into meaningful action.</p>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ecosystem.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.number} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }}>
                  <Link href={item.href} className="group block h-full rounded-2xl border border-white/10 bg-[#0b1729] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400/50 hover:bg-[#10213a]">
                    <div className="flex items-center justify-between"><Icon className="text-cyan-400" size={29} /><span className="text-xs text-slate-600">{item.number}</span></div>
                    <h3 className="mt-9 text-lg font-bold">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-slate-400">{item.description}</p>
                    <div className="mt-7 flex items-center gap-2 text-xs font-bold text-blue-400">EXPLORE <MoveUpRight size={15} /></div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="site-container py-24">
        <div className="eyebrow mb-5">BUILT FOR EVERY AMBITION</div>
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="max-w-2xl text-4xl font-bold sm:text-5xl">Different journeys.<br /><span className="glow-text">One connected ecosystem.</span></h2>
          <p className="max-w-sm text-sm leading-7 text-slate-400">Designed to create value for people, institutions and organizations working toward a better future.</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {audiences.map((audience) => {
            const Icon = audience.icon;
            return (
              <div key={audience.title} className="glass group rounded-2xl p-8 transition hover:border-blue-400/50">
                <Icon className="text-cyan-400" size={32} />
                <h3 className="mt-6 text-xl font-bold">{audience.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">{audience.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#091324] py-24">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <div className="eyebrow mb-5">YOUR NEXT MOVE STARTS HERE</div>
              <h2 className="text-4xl font-bold sm:text-5xl">The Opportunity <span className="glow-text">Hub.</span></h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-slate-400">A unified place to discover competitions, events, learning programs and professional experiences.</p>
            </div>
            <Link href="/opportunities" className="flex items-center gap-2 text-sm font-bold text-cyan-400">Explore the hub <ArrowUpRight size={18} /></Link>
          </div>
          <div className="mt-12 rounded-3xl border border-dashed border-blue-400/30 bg-[#0b1729] px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10"><Sparkles className="text-cyan-400" size={27} /></div>
            <h3 className="mt-6 text-xl font-bold">Your next opportunity awaits</h3>
            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-400">The verified opportunity directory is being prepared. Check back as verified listings become available.</p>
            <Link href="/opportunities" className="mt-7 inline-flex items-center gap-2 rounded-full border border-blue-400/30 px-6 py-3 text-sm text-blue-300 transition hover:bg-blue-500/10">Visit Opportunity Hub <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="site-container py-24">
        <div className="relative overflow-hidden rounded-[32px] border border-blue-400/20 bg-gradient-to-br from-[#102d55] via-[#0b1931] to-[#080d1b] p-9 sm:p-16">
          <div className="glow-orb absolute -right-20 -top-40 h-96 w-96" />
          <div className="relative z-10 max-w-2xl">
            <div className="eyebrow mb-5">THE FUTURE IS COLLABORATIVE</div>
            <h2 className="text-4xl font-black leading-tight sm:text-6xl">Do not just wait<br />for opportunities.<br /><span className="glow-text">Create them.</span></h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-slate-300">Discover the possibilities, connect with people and start building something meaningful.</p>
            <Link href="/contact" className="mt-9 inline-flex items-center gap-3 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold transition hover:bg-blue-500">Connect with InteractUp <ArrowUpRight size={18} /></Link>
          </div>
        </div>
      </section>
      <section className="site-container pb-20">
        <div className="project-credit-card">
          <span>PROJECT IDEA & LEAD</span>
          <strong>Soumee Maity</strong>
          <p>INTERACTUP NEXUS: connect young people with opportunities, skills, communities and ideas that create impact.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
