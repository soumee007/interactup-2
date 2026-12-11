"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import NexusWorld, { type WorldId } from "@/components/nexus-world";

const worlds: { id: WorldId; label: string; href: string }[] = [
  { id: "campus", label: "Campus", href: "/community" },
  { id: "innovation", label: "Innovation", href: "/programs" },
  { id: "growth", label: "Growth", href: "/programs" },
  { id: "ai", label: "AI", href: "/nexus#opportunity-graph" },
  { id: "impact", label: "Impact", href: "/opportunities" },
];

export default function HomeUniverse() {
  const [selected, setSelected] = useState<WorldId>("campus");
  const [focusRequest, setFocusRequest] = useState(0);
  const activeWorld = worlds.find((world) => world.id === selected) ?? worlds[0];

  function focusWorld(id: WorldId) {
    setSelected(id);
    setFocusRequest((current) => current + 1);
  }

  return (
    <div className="home-universe-card">
      <div className="home-universe-heading">
        <div>
          <span><Sparkles size={13} /> INTERACTUP NEXUS</span>
          <strong>Five worlds. One connected future.</strong>
        </div>
        <span className="home-universe-live"><i /> EXPLORE</span>
      </div>
      <div className="home-universe-stage">
        <NexusWorld selected={selected} focusRequest={focusRequest} onSelect={focusWorld} />
        <div className="home-universe-caption" aria-live="polite">
          <span>WORLD 0{worlds.findIndex((world) => world.id === selected) + 1}</span>
          <strong>{activeWorld.label}</strong>
        </div>
      </div>
      <div className="home-universe-footer">
        <div className="home-world-picker" aria-label="Choose a world">
          {worlds.map((world) => (
            <button
              type="button"
              key={world.id}
              onClick={() => focusWorld(world.id)}
              className={selected === world.id ? "is-selected" : ""}
              aria-pressed={selected === world.id}
            >
              {world.label}
            </button>
          ))}
        </div>
        <Link href={activeWorld.href}>Explore {activeWorld.label} <ArrowUpRight size={14} /></Link>
      </div>
      <p className="home-universe-hint">Drag to orbit · Scroll to zoom · Select a world to focus</p>
    </div>
  );
}
