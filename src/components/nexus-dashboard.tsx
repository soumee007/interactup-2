"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight, Bell, BookOpen, BriefcaseBusiness, CalendarDays, Check, ChevronDown,
  Compass, GraduationCap, Lightbulb, MapPin, Menu, Network, Search, Send, Sparkles,
  Target, Users, X, Rocket, Leaf, FlaskConical, WandSparkles,
} from "lucide-react";
import NexusNetwork from "@/components/nexus-network";
import NexCompanion from "@/components/nex-companion";
import NexusWorld, { type NexEmotion, type WorldId } from "@/components/nexus-world";

const networkNodes = [
  { title: "Skills", description: "Your interests and capabilities form the starting point for a personal growth path." },
  { title: "Projects", description: "Turn what you learn into visible work and evidence of your abilities." },
  { title: "Challenges", description: "Put your skills to work on real-world problems and innovation challenges." },
  { title: "Mentors", description: "Learn from experienced people who can help you navigate your next step." },
  { title: "Opportunities", description: "Find competitions, learning programmes and experiences aligned to your goals." },
  { title: "Growth path", description: "Connect learning, projects and opportunities into a journey you can shape." },
];

const sampleOpportunities = [
  { title: "National Innovation Challenge", type: "Challenge", detail: "Build a practical solution with a multidisciplinary team.", tag: "Team-friendly", icon: Lightbulb },
  { title: "Youth Leadership Lab", type: "Learning", detail: "A guided programme for communication and leadership practice.", tag: "Skill-building", icon: GraduationCap },
  { title: "Community Impact Sprint", type: "Project", detail: "Collaborate on a focused community project and document outcomes.", tag: "Portfolio-ready", icon: Users },
];

const locations = [
  { name: "Delhi", x: 63, y: 29 },
  { name: "Mumbai", x: 46, y: 56 },
  { name: "Bengaluru", x: 57, y: 76 },
  { name: "Kolkata", x: 76, y: 47 },
  { name: "Hyderabad", x: 60, y: 60 },
  { name: "Jaipur", x: 52, y: 40 },
  { name: "Guwahati", x: 86, y: 39 },
];

const worlds: { id: WorldId; title: string; subtitle: string; href: string; color: string }[] = [
  { id: "campus", title: "Campus", subtitle: "People, clubs & events", href: "/community", color: "mint" },
  { id: "innovation", title: "Innovation", subtitle: "Challenges & startups", href: "#innovation-arena", color: "coral" },
  { id: "growth", title: "Growth", subtitle: "Skills & pathways", href: "/programs", color: "lime" },
  { id: "ai", title: "AI Intelligence", subtitle: "Your opportunity graph", href: "#opportunity-graph", color: "violet" },
  { id: "impact", title: "Impact", subtitle: "Community action & change", href: "#innovation-arena", color: "gold" },
];

const arenaChallenges = [
  { id: "climate", icon: Leaf, category: "SUSTAINABILITY", title: "Cooler campus, greener future", description: "Design a practical idea to make campus spaces more climate-friendly.", color: "mint" },
  { id: "access", icon: WandSparkles, category: "SOCIAL INNOVATION", title: "Make learning more accessible", description: "Prototype a tool or experience that helps more young people learn.", color: "coral" },
  { id: "tech", icon: FlaskConical, category: "AI & TECHNOLOGY", title: "AI for everyday impact", description: "Explore a responsible, human-centred use of AI for a local need.", color: "violet" },
];

const workspaceTasks = [
  "Describe who experiences this problem",
  "Sketch one possible solution",
  "Choose a first thing to test",
];

const eventConcepts = [
  { id: "project-brief", format: "PROJECT STUDIO", title: "Build your first project brief", description: "A guided activity to turn a community question into a clear project starting point.", color: "mint" },
  { id: "campus-collab", format: "CAMPUS CONNECT", title: "Campus collaboration studio", description: "Explore how student groups and institutions could work together on shared ideas.", color: "violet" },
  { id: "opportunity-map", format: "CAREER EXPLORATION", title: "Map your next opportunity", description: "Connect an interest with skills, projects and possible learning pathways.", color: "coral" },
];

export default function NexusDashboard() {
  const [activeNav, setActiveNav] = useState("Overview");
  const [selectedNode, setSelectedNode] = useState(20);
  const [query, setQuery] = useState("");
  const [goal, setGoal] = useState("");
  const [roadmap, setRoadmap] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [selectedWorld, setSelectedWorld] = useState<WorldId>("campus");
  const [nexMessage, setNexMessage] = useState("I’m NEX. What would you like to explore today?");
  const [nexEmotion, setNexEmotion] = useState<NexEmotion>("idle");
  const [nexEmotionResetAfter, setNexEmotionResetAfter] = useState<number | undefined>();
  const [pendingNexQuestion, setPendingNexQuestion] = useState<{ question: string; world: WorldId } | null>(null);
  const [activeChallenge, setActiveChallenge] = useState<string | null>(null);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [doneTasks, setDoneTasks] = useState<string[]>([]);
  const [worldFocusRequest, setWorldFocusRequest] = useState(0);
  const [savedEvents, setSavedEvents] = useState<string[]>([]);

  const filteredOpportunities = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return sampleOpportunities;
    return sampleOpportunities.filter((item) =>
      `${item.title} ${item.type} ${item.detail} ${item.tag}`.toLowerCase().includes(normalizedQuery),
    );
  }, [query]);
  const activeWorld = worlds.find((item) => item.id === selectedWorld) ?? worlds[0];

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  useEffect(() => {
    if (nexEmotionResetAfter === undefined) return;
    const timer = window.setTimeout(() => {
      setNexEmotion("idle");
      setNexEmotionResetAfter(undefined);
    }, nexEmotionResetAfter);
    return () => window.clearTimeout(timer);
  }, [nexEmotion, nexEmotionResetAfter]);

  useEffect(() => {
    if (!pendingNexQuestion) return;
    const timer = window.setTimeout(() => {
      const isSurprise = /surpris|wow/i.test(pendingNexQuestion.question);
      setNexMessage(isSurprise
        ? "A new path is waiting in the AI Universe. Pick a connection in the opportunity graph to see how skills can lead to projects and challenges."
        : `A good place to start is ${worlds.find((item) => item.id === pendingNexQuestion.world)?.title}. This is a guided demo; it does not search live opportunities yet.`);
      setNexEmotion(isSurprise ? "surprised" : "happy");
      setNexEmotionResetAfter(3200);
      setPendingNexQuestion(null);
    }, 850);
    return () => window.clearTimeout(timer);
  }, [pendingNexQuestion]);

  function updateNexEmotion(emotion: NexEmotion, resetAfter?: number) {
    setNexEmotion(emotion);
    setNexEmotionResetAfter(resetAfter);
  }

  function createRoadmap(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (goal.trim()) setRoadmap(true);
  }

  function toggleSaved(title: string) {
    setSaved((current) => current.includes(title) ? current.filter((item) => item !== title) : [...current, title]);
  }

  function speakNex(message: string) {
    setNexMessage(message);
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(message);
    updateNexEmotion("speaking");
    utterance.onend = () => updateNexEmotion("happy", 1600);
    utterance.onerror = () => updateNexEmotion("idle");
    window.speechSynthesis.speak(utterance);
  }

  function guideToWorld(id: WorldId) {
    setSelectedWorld(id);
    setWorldFocusRequest((current) => current + 1);
    const world = worlds.find((item) => item.id === id);
    if (world) {
      setNexMessage(`Let’s explore ${world.title}. ${world.subtitle} are waiting in this concept world.`);
      updateNexEmotion("happy", 1800);
    }
  }

  function askNex(question: string) {
    if (nexEmotion === "sleeping") return;
    const lowerQuestion = question.toLowerCase();
    const nextWorld: WorldId = lowerQuestion.includes("impact") || lowerQuestion.includes("volunteer") || lowerQuestion.includes("sustainability") ? "impact"
      : lowerQuestion.includes("startup") || lowerQuestion.includes("challenge") ? "innovation"
      : lowerQuestion.includes("skill") || lowerQuestion.includes("career") ? "growth"
        : lowerQuestion.includes("mentor") || lowerQuestion.includes("campus") ? "campus" : "ai";
    setSelectedWorld(nextWorld);
    setWorldFocusRequest((current) => current + 1);
    updateNexEmotion("scanning");
    setPendingNexQuestion({ question, world: nextWorld });
  }

  function greetNex() {
    if (nexEmotion === "sleeping") {
      setNexMessage("I’m back! What would you like to explore?");
      updateNexEmotion("happy", 1800);
      return;
    }
    updateNexEmotion("waving", 2200);
  }

  function toggleNexRest() {
    if (nexEmotion === "sleeping") {
      setNexMessage("I’m back! What would you like to explore?");
      updateNexEmotion("happy", 1800);
    } else {
      setNexMessage("Taking a quick recharge. Tap the moon again whenever you need me.");
      updateNexEmotion("sleeping");
    }
  }

  function startChallenge(id: string) {
    setActiveChallenge(id);
    setWorkspaceOpen(true);
    setDoneTasks([]);
  }

  function toggleTask(task: string) {
    const updatedTasks = doneTasks.includes(task)
      ? doneTasks.filter((item) => item !== task)
      : [...doneTasks, task];
    setDoneTasks(updatedTasks);
    if (updatedTasks.length === workspaceTasks.length) {
      setNexMessage("Nice work! You checked off all the planning steps for this concept.");
      updateNexEmotion("celebrating", 3200);
    }
  }

  function toggleEventInterest(id: string) {
    setSavedEvents((current) => current.includes(id)
      ? current.filter((eventId) => eventId !== id)
      : [...current, id]);
  }

  const navLinks = [
    { label: "Overview", icon: Compass, target: "nexus-overview" },
    { label: "Opportunity graph", icon: Network, target: "opportunity-graph" },
    { label: "Learning paths", icon: BookOpen, target: "learning-paths" },
    { label: "Community", icon: Users, target: "campus-network" },
    { label: "Events", icon: CalendarDays, target: "nexus-events" },
  ];

  return (
    <main className="nexus-app">
      <aside className={`nexus-sidebar ${mobileMenu ? "is-open" : ""}`}>
        <div className="nexus-brand-row">
          <Link className="nexus-brand" href="/">
            <span className="nexus-brand-mark">N</span>
            <span><strong>NEXUS</strong><small>by InteractUp</small></span>
          </Link>
          <button className="nexus-close" aria-label="Close menu" onClick={() => setMobileMenu(false)}><X size={18} /></button>
        </div>
        <div className="sidebar-label">YOUR SPACE</div>
        <nav className="nexus-nav" aria-label="Nexus sections">
          {navLinks.map(({ label, icon: Icon, target }) => (
            <button key={label} onClick={() => {
              setActiveNav(label);
              setMobileMenu(false);
              const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
              document.getElementById(target)?.scrollIntoView({ behavior, block: "start" });
            }} className={activeNav === label ? "active" : ""}>
              <Icon size={17} />{label}
            </button>
          ))}
        </nav>
        <div className="sidebar-label">YOUR PROGRESS</div>
        <div className="progress-card">
          <div className="progress-icon"><Target size={17} /></div>
          <strong>Growth roadmap</strong>
          <p>Turn your ambition into a set of practical next steps.</p>
          <a href="#copilot" onClick={() => setMobileMenu(false)}>Build your roadmap <ArrowUpRight size={14} /></a>
        </div>
        <div className="sidebar-bottom">
          <span className="status-dot" /> Concept workspace
          <Link href="/" className="back-home">← Back to InteractUp</Link>
        </div>
      </aside>

      <div className="nexus-main">
        <header className="nexus-topbar">
          <button className="nexus-menu" aria-label="Open menu" onClick={() => setMobileMenu(true)}><Menu size={19} /></button>
          <div className="breadcrumb">NEXUS <span>/</span> {activeNav}</div>
          <label className="nexus-search">
            <Search size={16} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search opportunities..." aria-label="Search sample opportunities" />
            <kbd>⌘ K</kbd>
          </label>
          <button className="icon-button" aria-label="Notifications"><Bell size={18} /><i /></button>
          <button className="profile-button"><span className="avatar">Y</span><span className="profile-copy">Your workspace<small>Member preview</small></span><ChevronDown size={15} /></button>
        </header>

        <div className="nexus-content">
          <section className="welcome-row" id="nexus-overview">
            <div>
              <p className="section-overline"><Sparkles size={14} /> YOUR NEXT CHAPTER STARTS HERE</p>
              <h1>Make your ambition <span>actionable.</span></h1>
              <p className="welcome-copy">A connected space to explore opportunities, grow your skills and find people to build with.</p>
            </div>
            <div className="preview-chip"><span /> INTERACTIVE PRODUCT PREVIEW</div>
          </section>

          <section className="world-explorer" aria-labelledby="world-title">
            <div className="world-heading">
              <div>
                <p className="section-overline"><Sparkles size={14} /> YOUR NEXUS, YOUR ADVENTURE</p>
                <h2 id="world-title">Pick a world. <span>Find your next move.</span></h2>
              </div>
              <div className="drag-hint"><span className="drag-hint-icon">↗</span> Click an island to focus <span>·</span> Drag to orbit <span>·</span> Scroll to zoom</div>
            </div>
            <div className="world-stage">
              <div className="world-sky-glow" />
              <NexusWorld selected={selectedWorld} focusRequest={worldFocusRequest} onSelect={guideToWorld} />
              <aside className="world-selection-card" aria-live="polite">
                <span>SELECTED WORLD</span>
                <strong>{activeWorld.title}</strong>
                <small>{activeWorld.subtitle}</small>
                <Link href={activeWorld.href} onClick={() => guideToWorld(activeWorld.id)}>
                  Explore {activeWorld.title} <ArrowUpRight size={13} />
                </Link>
              </aside>
              <div className="world-control-note"><span>✦</span> Worlds are illustrative. Core services remain available below.</div>
            </div>
            <div className="world-destination-row">
              {worlds.map((world, index) => (
                <Link
                  href={world.href}
                  key={world.id}
                  className={`world-destination ${world.color} ${selectedWorld === world.id ? "is-selected" : ""}`}
                  onClick={() => guideToWorld(world.id)}
                >
                  <span className="world-number">0{index + 1}</span>
                  <span className="world-destination-copy"><strong>{world.title}</strong><small>{world.subtitle}</small></span>
                  <ArrowUpRight size={16} />
                </Link>
              ))}
            </div>
          </section>

          <section className="nexus-metrics" aria-label="Platform features">
            <div className="metric-card"><span className="metric-icon blue"><Network size={17} /></span><div><small>Opportunity graph</small><strong>Connect the dots</strong></div><span className="metric-spark">↗</span></div>
            <div className="metric-card"><span className="metric-icon mint"><Target size={17} /></span><div><small>Growth roadmap</small><strong>Plan your next move</strong></div><span className="metric-spark">↗</span></div>
            <div className="metric-card"><span className="metric-icon violet"><Users size={17} /></span><div><small>Campus network</small><strong>Find your community</strong></div><span className="metric-spark">↗</span></div>
            <div className="metric-card"><span className="metric-icon amber"><BriefcaseBusiness size={17} /></span><div><small>Youth passport</small><strong>Show what you can do</strong></div><span className="metric-spark">↗</span></div>
          </section>

          <div className="dashboard-grid">
            <section className="panel graph-panel" id="opportunity-graph">
              <div className="panel-heading">
                <div><p className="panel-kicker">OPPORTUNITY GRAPH</p><h2>One goal. Many next steps.</h2></div>
                <button className="subtle-button" onClick={() => setSelectedNode((current) => (Math.floor(current / 5 + 1) % networkNodes.length) * 5)}>Explore graph <ArrowUpRight size={14} /></button>
              </div>
              <div className="graph-visual">
                <div className="graph-orbit orbit-one" /><div className="graph-orbit orbit-two" />
                <NexusNetwork selected={selectedNode} onSelect={setSelectedNode} />
                <div className="graph-label graph-label-a"><span className="label-dot mint-dot" /> SKILLS</div>
                <div className="graph-label graph-label-b"><span className="label-dot blue-dot" /> PROJECTS</div>
                <div className="graph-label graph-label-c"><span className="label-dot violet-dot" /> MENTORS</div>
                <div className="graph-label graph-label-d"><span className="label-dot amber-dot" /> CHALLENGES</div>
                <div className="graph-center-label"><Network size={17} /><span>YOUR<br />POTENTIAL</span></div>
              </div>
              <div className="graph-caption">
                <div><span className="active-node-dot" /><strong>{networkNodes[Math.floor(selectedNode / 5) % networkNodes.length]?.title}</strong><p>{networkNodes[Math.floor(selectedNode / 5) % networkNodes.length]?.description}</p></div>
                <button className="round-arrow" aria-label="Select next graph connection" onClick={() => setSelectedNode((current) => (Math.floor(current / 5 + 1) % networkNodes.length) * 5)}><ArrowUpRight size={17} /></button>
              </div>
            </section>

            <section className="panel copilot-panel" id="copilot">
              <div className="copilot-title" id="learning-paths"><div className="copilot-avatar"><Sparkles size={18} /></div><div><p className="panel-kicker">NEXUS COPILOT</p><h2>Your goals, mapped.</h2></div><span className="online-label"><i /> READY</span></div>
              <p className="copilot-intro">Tell us what you want to achieve. We’ll shape a simple starting roadmap you can adapt.</p>
              <form className="goal-form" onSubmit={createRoadmap}>
                <label htmlFor="goal-input">What are you working toward?</label>
                <textarea id="goal-input" value={goal} onChange={(event) => setGoal(event.target.value)} placeholder="e.g. Build an AI project and find a mentor..." rows={3} />
                <div className="goal-form-bottom"><span>Demo guidance · no AI service connected</span><button type="submit" disabled={!goal.trim()}>Create roadmap <Send size={14} /></button></div>
              </form>
              {roadmap ? (
                <div className="roadmap-result" aria-live="polite">
                  <div className="roadmap-heading"><Check size={15} /> A first-step roadmap <button aria-label="Dismiss roadmap" onClick={() => setRoadmap(false)}><X size={14} /></button></div>
                  <p className="roadmap-goal">“{goal}”</p>
                  <ol><li>Map the skills and people that can help.</li><li>Choose a small project to make progress visible.</li><li>Browse the sample opportunities below and save a relevant next step.</li></ol>
                </div>
              ) : (
                <div className="prompt-suggestions">
                  <span>Try a prompt</span>
                  {["Find a mentor", "Build my portfolio"].map((item) => <button key={item} onClick={() => setGoal(item)}>{item} <ArrowUpRight size={12} /></button>)}
                </div>
              )}
              <div className="copilot-note"><span>i</span> Suggestions are a product demo, not personalized professional advice.</div>
            </section>
          </div>

          <div className="lower-grid">
            <section className="panel opportunities-panel">
              <div className="panel-heading">
                <div><p className="panel-kicker">CURATED FOR YOUR NEXT MOVE</p><h2>Explore opportunities</h2></div>
                <span className="sample-badge">SAMPLE CONTENT</span>
              </div>
              <div className="opportunity-list">
                {filteredOpportunities.map((item) => {
                  const Icon = item.icon;
                  const isSaved = saved.includes(item.title);
                  return (
                    <article className="opportunity-item" key={item.title}>
                      <div className="opportunity-icon"><Icon size={18} /></div>
                      <div className="opportunity-info"><div className="opportunity-title-row"><h3>{item.title}</h3><span>{item.type}</span></div><p>{item.detail}</p><small>{item.tag}</small></div>
                      <button className={`save-button ${isSaved ? "saved" : ""}`} onClick={() => toggleSaved(item.title)} aria-label={isSaved ? `Unsave ${item.title}` : `Save ${item.title}`}>{isSaved ? <Check size={16} /> : <span>＋</span>}</button>
                    </article>
                  );
                })}
                {filteredOpportunities.length === 0 && <div className="empty-search">No sample opportunities match “{query}”. Try another search.</div>}
              </div>
              <Link className="all-opportunities" href="/opportunities">Go to Opportunity Hub <ArrowUpRight size={15} /></Link>
            </section>

            <section className="panel campus-panel" id="campus-network">
              <div className="panel-heading"><div><p className="panel-kicker">CAMPUS INTELLIGENCE</p><h2>Connect across India</h2></div><button className="icon-button small-icon" aria-label="Map information">i</button></div>
              <div className="india-map" aria-label="Illustrative map of India with sample city markers">
                <svg viewBox="0 0 280 250" role="img" aria-label="Stylized outline of India with city connection lines">
                  <defs><linearGradient id="indiaFill" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#0d83ff" stopOpacity=".22" /><stop offset="1" stopColor="#39e5cf" stopOpacity=".08" /></linearGradient></defs>
                  <path d="M92 12 122 22 143 37 168 43 179 60 196 70 184 86 205 100 197 119 188 130 181 151 166 171 157 194 147 214 136 235 123 218 119 195 104 176 98 157 81 146 69 130 72 112 57 99 68 84 58 68 75 54 72 37Z" fill="url(#indiaFill)" stroke="#2ba8ff" strokeOpacity=".7" strokeWidth="1.5" />
                  <path d="m92 12 22 28 24 20-21 27 19 23-22 24 25 27-9 31M75 54l42 6 36-17m-82 56 48 10 69-9m-86 36 51 9 35-15m-48 38 38 17" fill="none" stroke="#349dff" strokeOpacity=".28" strokeWidth="1" />
                  {locations.map((location) => <g key={location.name} aria-label={`${location.name} illustrative marker`}><circle cx={(location.x / 100) * 280} cy={(location.y / 100) * 250} r="11" fill="#087dff" opacity=".14" /><circle cx={(location.x / 100) * 280} cy={(location.y / 100) * 250} r="3.3" fill="#67ffe3" /></g>)}
                  <path d="M176 72Q155 98 128 140T161 190M128 140Q139 101 176 72M128 140Q111 126 86 100M128 140Q157 121 213 117" fill="none" stroke="#43d5ff" strokeOpacity=".34" strokeDasharray="3 5" />
                </svg>
                {locations.slice(0, 4).map((location) => <span className="map-city" key={location.name} style={{ left: `${location.x}%`, top: `${location.y}%` }}>{location.name}</span>)}
                <div className="map-caption"><MapPin size={13} /> Illustrative locations · not member data</div>
              </div>
              <button className="map-action" onClick={() => {
                setActiveNav("Community");
                document.getElementById("campus-network")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}>Explore campus network <ArrowUpRight size={14} /></button>
            </section>
          </div>

          <section className="panel nexus-events-panel" id="nexus-events">
            <div className="panel-heading">
              <div><p className="panel-kicker">EVENTVERSE</p><h2>Ideas are better together.</h2></div>
              <span className="sample-badge">EVENT CONCEPTS</span>
            </div>
            <p className="events-intro">Explore sample session ideas and save the topics you would like to see. These are not scheduled events or registrations.</p>
            <div className="nexus-events-grid">
              {eventConcepts.map((event) => {
                const isSaved = savedEvents.includes(event.id);
                return (
                  <article className={`nexus-event-card ${event.color}`} key={event.id}>
                    <span className="nexus-event-format"><CalendarDays size={13} /> {event.format}</span>
                    <h3>{event.title}</h3>
                    <p>{event.description}</p>
                    <button type="button" className={isSaved ? "is-saved" : ""} onClick={() => toggleEventInterest(event.id)} aria-pressed={isSaved}>
                      {isSaved ? <><Check size={14} /> Interest saved</> : <>Save interest <ArrowUpRight size={14} /></>}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="innovation-arena" id="innovation-arena">
            <div className="arena-intro">
              <div>
                <p className="section-overline"><Rocket size={14} /> FROM CURIOSITY TO CREATION</p>
                <h2>Innovation Arena <span>✦</span></h2>
                <p>Pick a challenge, sketch a solution and turn a good question into a project you can share.</p>
              </div>
              <div className="arena-stamp"><span>IDEAS</span><strong>IN<br />MOTION</strong><span>CONCEPT SPACE</span></div>
            </div>
            <div className="arena-journey" aria-label="Innovation workflow">
              {[
                { label: "Discover", text: "Choose a challenge", icon: Compass, color: "mint" },
                { label: "Connect", text: "Plan the team roles", icon: Users, color: "coral" },
                { label: "Create", text: "Build a first version", icon: Lightbulb, color: "violet" },
                { label: "Showcase", text: "Share what you learned", icon: Sparkles, color: "lime" },
              ].map((step, index) => {
                const Icon = step.icon;
                return (
                  <div className={`arena-step ${step.color}`} key={step.label}>
                    <span className="arena-step-index">0{index + 1}</span>
                    <span className="arena-step-icon"><Icon size={17} /></span>
                    <strong>{step.label}</strong>
                    <small>{step.text}</small>
                  </div>
                );
              })}
            </div>
            <div className="arena-challenge-heading">
              <div><p className="panel-kicker">OPEN BRIEF COLLECTION</p><h3>Choose a problem worth solving.</h3></div>
              <span className="sample-badge">ILLUSTRATIVE CHALLENGES</span>
            </div>
            <div className="arena-challenges">
              {arenaChallenges.map((challenge) => {
                const Icon = challenge.icon;
                const isActive = activeChallenge === challenge.id;
                return (
                  <article className={`arena-challenge ${challenge.color} ${isActive ? "is-active" : ""}`} key={challenge.id}>
                    <div className="arena-challenge-top"><span className="arena-challenge-icon"><Icon size={18} /></span><span>{challenge.category}</span></div>
                    <h3>{challenge.title}</h3>
                    <p>{challenge.description}</p>
                    <button onClick={() => startChallenge(challenge.id)}>{isActive && workspaceOpen ? "Workspace open" : "Start a concept"} <ArrowUpRight size={14} /></button>
                  </article>
                );
              })}
            </div>
            {workspaceOpen && activeChallenge && (() => {
              const challenge = arenaChallenges.find((item) => item.id === activeChallenge);
              if (!challenge) return null;
              return (
                <div className="arena-workspace" aria-live="polite">
                  <div className="workspace-heading">
                    <div><p className="panel-kicker">YOUR CONCEPT WORKSPACE · LOCAL DEMO</p><h3>{challenge.title}</h3></div>
                    <button onClick={() => setWorkspaceOpen(false)} aria-label="Close concept workspace"><X size={16} /></button>
                  </div>
                  <p className="workspace-disclaimer">A private planning mockup in this browser. No project is submitted or shared.</p>
                  <div className="workspace-grid">
                    <div className="workspace-tasks">
                      {workspaceTasks.map((task) => (
                        <label key={task} className={doneTasks.includes(task) ? "task-done" : ""}>
                          <input type="checkbox" checked={doneTasks.includes(task)} onChange={() => toggleTask(task)} />
                          <span>{task}</span>
                        </label>
                      ))}
                    </div>
                    <div className="team-roles"><strong>Suggested roles</strong><span>Research & user insight</span><span>Design & prototyping</span><span>Build & presentation</span><small>Role suggestions only; no real people are listed or contacted.</small></div>
                  </div>
                </div>
              );
            })()}
          </section>

          <footer className="nexus-footer"><span>INTERACTUP NEXUS <span className="footer-divider">·</span> PROJECT IDEA & LEAD: SOUMEE MAITY</span><span>Sample content shown for demonstration. No user or impact metrics are represented.</span></footer>
        </div>
      </div>
      <NexCompanion
        emotion={nexEmotion}
        message={nexMessage}
        onAsk={askNex}
        onOpen={greetNex}
        onSpeak={() => speakNex(nexMessage)}
        onToggleRest={toggleNexRest}
      />
    </main>
  );
}
