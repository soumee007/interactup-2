"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BriefcaseBusiness, Check, Compass, GraduationCap, Lightbulb, Sparkles } from "lucide-react";

const programs = [
  { id: "leadership", category: "Leadership", icon: Compass, title: "Leadership Lab", subtitle: "Practice leading with empathy and purpose.", detail: "Try a short reflection, identify one leadership strength and choose a small team activity where you can practise it. This is a self-guided concept, not a scheduled course." },
  { id: "skills", category: "Skills", icon: GraduationCap, title: "Skills Studio", subtitle: "Turn a skill goal into a weekly learning habit.", detail: "Choose one capability, set a small weekly practice target and add a project that helps you show what you have learned." },
  { id: "innovation", category: "Innovation", icon: Lightbulb, title: "Innovation Sprint", subtitle: "Take a community problem from question to prototype.", detail: "Start with a real need, listen to the people affected, sketch possible approaches and test one simple idea before building more." },
  { id: "career", category: "Careers", icon: BriefcaseBusiness, title: "Career Pathfinder", subtitle: "Explore roles and build evidence of your strengths.", detail: "Map interests to possible career directions, identify a skill to practise and create a small portfolio piece to discuss in future applications." },
];

const categories = ["All", "Leadership", "Skills", "Innovation", "Careers"];

export default function ProgramExplorer() {
  const [category, setCategory] = useState("All");
  const [openProgram, setOpenProgram] = useState<string | null>(null);
  const [savedPrograms, setSavedPrograms] = useState<string[]>([]);

  const visiblePrograms = useMemo(
    () => category === "All" ? programs : programs.filter((program) => program.category === category),
    [category],
  );

  function toggleSaved(id: string) {
    setSavedPrograms((current) => current.includes(id)
      ? current.filter((savedId) => savedId !== id)
      : [...current, id]);
  }

  return (
    <div className="mt-14">
      <div className="program-explorer-toolbar">
        <div className="program-filters" aria-label="Filter programs">
          {categories.map((item) => (
            <button type="button" key={item} onClick={() => setCategory(item)} className={category === item ? "is-active" : ""} aria-pressed={category === item}>
              {item}
            </button>
          ))}
        </div>
        <span className="program-plan-count"><Check size={14} /> {savedPrograms.length} in your local plan</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {visiblePrograms.map((program) => {
          const Icon = program.icon;
          const expanded = openProgram === program.id;
          const saved = savedPrograms.includes(program.id);
          return (
            <article key={program.id} className={`program-card ${expanded ? "is-expanded" : ""}`}>
              <div className="program-card-top">
                <span className="program-icon"><Icon size={22} /></span>
                <span className="program-category">{program.category}</span>
              </div>
              <h2>{program.title}</h2>
              <p>{program.subtitle}</p>
              {expanded && <div className="program-detail">{program.detail}</div>}
              <div className="program-card-actions">
                <button type="button" onClick={() => setOpenProgram(expanded ? null : program.id)}>
                  {expanded ? "Hide details" : "Explore pathway"} <ArrowUpRight size={14} />
                </button>
                <button type="button" className={saved ? "is-saved" : ""} onClick={() => toggleSaved(program.id)} aria-pressed={saved}>
                  {saved ? <><Check size={14} /> Added</> : <><Sparkles size={14} /> Add to plan</>}
                </button>
              </div>
            </article>
          );
        })}
      </div>
      <p className="program-demo-note">Program pathways are interactive concept previews, not live enrolment or scheduled courses.</p>
      <Link href="/nexus#copilot" className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold transition hover:bg-blue-500">
        Build a personal roadmap <ArrowUpRight size={16} />
      </Link>
    </div>
  );
}
