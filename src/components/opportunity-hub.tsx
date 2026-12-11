"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bookmark, Check, Compass, GraduationCap, Lightbulb, Search, Users } from "lucide-react";

const pathways = [
  { id: "ai-project", category: "Project", icon: Lightbulb, title: "AI for everyday impact", summary: "Explore a responsible idea that addresses a need in your community.", detail: "Start by defining who the problem affects, explore one human-centred approach and sketch a small test. This is a self-guided project prompt, not an open competition." },
  { id: "leadership", category: "Learning", icon: GraduationCap, title: "Youth leadership practice", summary: "Build communication and teamwork through a small group activity.", detail: "Pick one leadership skill, practise it in a real activity and reflect on what changed. This demo does not represent a scheduled programme." },
  { id: "community", category: "Community", icon: Users, title: "Community impact sprint", summary: "Turn a local observation into a practical collaboration idea.", detail: "Listen to people affected by the challenge, invite collaborators with their consent and document a small, measurable next step." },
  { id: "career", category: "Career", icon: Compass, title: "Career exploration map", summary: "Connect an interest with skills and projects to explore next.", detail: "Choose an interest, identify skills you want to practise and create a small portfolio project. This is guidance, not a job or internship listing." },
];

const filters = ["All", "Project", "Learning", "Community", "Career"];

export default function OpportunityHub() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  const visiblePathways = useMemo(() => {
    const term = search.trim().toLowerCase();
    return pathways.filter((pathway) => {
      const matchesFilter = filter === "All" || pathway.category === filter;
      const matchesSearch = !term || `${pathway.title} ${pathway.summary} ${pathway.category}`.toLowerCase().includes(term);
      return matchesFilter && matchesSearch;
    });
  }, [filter, search]);

  function toggleSaved(id: string) {
    setSaved((current) => current.includes(id)
      ? current.filter((savedId) => savedId !== id)
      : [...current, id]);
  }

  return (
    <div className="opportunity-hub-content">
      <div className="opportunity-demo-banner">
        <span><Compass size={17} /> INTERACTIVE CONCEPT DIRECTORY</span>
        <p>These are sample pathways to demonstrate discovery. They are not verified or live opportunities.</p>
        <small><Bookmark size={13} /> {saved.length} saved in this page session</small>
      </div>
      <label className="community-search">
        <Search size={18} />
        <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search projects, learning, community..." aria-label="Search demo pathways" />
      </label>
      <div className="program-filters mt-5" aria-label="Filter demo pathways">
        {filters.map((item) => (
          <button type="button" key={item} onClick={() => setFilter(item)} className={filter === item ? "is-active" : ""} aria-pressed={filter === item}>
            {item}
          </button>
        ))}
      </div>
      {visiblePathways.length ? (
        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {visiblePathways.map((pathway) => {
            const Icon = pathway.icon;
            const isSaved = saved.includes(pathway.id);
            const isExpanded = expanded === pathway.id;
            return (
              <article key={pathway.id} className={`program-card opportunity-card ${isExpanded ? "is-expanded" : ""}`}>
                <div className="program-card-top">
                  <span className="program-icon"><Icon size={22} /></span>
                  <span className="program-category">{pathway.category} · Sample</span>
                </div>
                <h2>{pathway.title}</h2>
                <p>{pathway.summary}</p>
                {isExpanded && <div className="program-detail">{pathway.detail}</div>}
                <div className="program-card-actions">
                  <button type="button" onClick={() => setExpanded(isExpanded ? null : pathway.id)}>
                    {isExpanded ? "Hide details" : "View pathway"} <ArrowUpRight size={14} />
                  </button>
                  <button type="button" className={isSaved ? "is-saved" : ""} onClick={() => toggleSaved(pathway.id)} aria-pressed={isSaved}>
                    {isSaved ? <><Check size={14} /> Saved</> : <><Bookmark size={14} /> Save</>}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-slate-400">No sample pathways match that search. Try another word or category.</p>
      )}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/programs" className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold transition hover:bg-blue-500">Explore learning pathways <ArrowUpRight size={15} /></Link>
        <Link href="/nexus#opportunity-graph" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/50 hover:text-cyan-100">Open the opportunity graph <ArrowUpRight size={15} /></Link>
      </div>
    </div>
  );
}
