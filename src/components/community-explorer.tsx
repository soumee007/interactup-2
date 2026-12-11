"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Building2, Lightbulb, Search, Users } from "lucide-react";

const spaces = [
  { id: "campus", type: "Campus", icon: Building2, title: "Campus Creators", detail: "A concept space for student clubs, campus events and peer-led initiatives.", tags: ["Student clubs", "Events"] },
  { id: "makers", type: "Innovation", icon: Lightbulb, title: "Young Makers Network", detail: "A place for early ideas, project teams and community problem-solving.", tags: ["Projects", "Startups"] },
  { id: "learning", type: "Learning", icon: BookOpen, title: "Peer Learning Circle", detail: "A concept for sharing skills, resources and learning accountability with peers.", tags: ["Skills", "Peer support"] },
  { id: "mentors", type: "Mentorship", icon: Users, title: "Mentor Connect", detail: "A future-facing space to help young people find guidance from willing professionals.", tags: ["Guidance", "Careers"] },
];

const filters = ["All", "Campus", "Innovation", "Learning", "Mentorship"];

export default function CommunityExplorer() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [interests, setInterests] = useState<string[]>([]);

  const visibleSpaces = useMemo(() => {
    const search = query.trim().toLowerCase();
    return spaces.filter((space) => {
      const matchesFilter = filter === "All" || space.type === filter;
      const matchesSearch = !search || `${space.title} ${space.detail} ${space.tags.join(" ")}`.toLowerCase().includes(search);
      return matchesFilter && matchesSearch;
    });
  }, [filter, query]);

  function toggleInterest(id: string) {
    setInterests((current) => current.includes(id)
      ? current.filter((interest) => interest !== id)
      : [...current, id]);
  }

  return (
    <div className="mt-14">
      <label className="community-search">
        <Search size={17} />
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search communities and interests..." aria-label="Search community spaces" />
      </label>
      <div className="program-explorer-toolbar mt-5">
        <div className="program-filters" aria-label="Filter community spaces">
          {filters.map((item) => (
            <button type="button" key={item} onClick={() => setFilter(item)} className={filter === item ? "is-active" : ""} aria-pressed={filter === item}>
              {item}
            </button>
          ))}
        </div>
        <span className="program-plan-count"><Users size={14} /> {interests.length} saved interests</span>
      </div>
      {visibleSpaces.length ? (
        <div className="grid gap-4 md:grid-cols-2">
          {visibleSpaces.map((space) => {
            const Icon = space.icon;
            const interested = interests.includes(space.id);
            return (
              <article key={space.id} className="program-card community-card">
                <div className="program-card-top">
                  <span className="program-icon"><Icon size={22} /></span>
                  <span className="program-category">{space.type}</span>
                </div>
                <h2>{space.title}</h2>
                <p>{space.detail}</p>
                <div className="community-tags">{space.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <button type="button" className={`community-interest ${interested ? "is-saved" : ""}`} onClick={() => toggleInterest(space.id)} aria-pressed={interested}>
                  {interested ? "Saved to my interests" : "Save this interest"} <ArrowUpRight size={14} />
                </button>
              </article>
            );
          })}
        </div>
      ) : (
        <p className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-slate-400">No community concepts match this search. Try another term or category.</p>
      )}
      <p className="program-demo-note">These are illustrative community concepts, not live groups or member listings. Saving an interest stays in this page session.</p>
      <Link href="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold transition hover:bg-blue-500">
        Discuss a community partnership <ArrowUpRight size={16} />
      </Link>
    </div>
  );
}
