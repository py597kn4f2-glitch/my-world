"use client";

import { useMemo, useState } from "react";

const spaces = [
  { id: "studio", no: "01", name: "App Studio", line: "Your ideas, in motion.", copy: "A command centre for every product taking shape.", symbol: "◫", tone: "ink", meta: "5 projects" },
  { id: "academy", no: "02", name: "CIOB Academy", line: "Learning with direction.", copy: "Courses, progress, milestones and your next step.", symbol: "↗", tone: "blue", meta: "Learning" },
  { id: "life", no: "03", name: "Life OS", line: "Make room for what matters.", copy: "Priorities, routines, goals and the moving parts of life.", symbol: "◷", tone: "sage", meta: "Personal" },
  { id: "daily", no: "04", name: "The Daily Edit", line: "A clearer view of today.", copy: "Your daily briefing, reading edit and family logistics.", symbol: "✳", tone: "sand", meta: "Daily briefing" },
];
const products = [
  { name: "Wonderfield", type: "Children’s learning ecosystem", stage: "Product definition", progress: 24 },
  { name: "Nursery & School Finder", type: "Education discovery platform", stage: "Research", progress: 18 },
  { name: "LANGROWINTEL", type: "Property intelligence", stage: "Product architecture", progress: 31 },
  { name: "CORE / CoreFlow", type: "Beauty business SaaS", stage: "Concept", progress: 10 },
  { name: "MY WORLD", type: "Personal platform", stage: "Foundation", progress: 42 },
];

export default function Home() {
  const [active, setActive] = useState("Overview");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const filtered = useMemo(() => products.filter(p => (p.name + p.type + p.stage).toLowerCase().includes(search.toLowerCase())), [search]);
  const nav = ["Overview", ...spaces.map(s => s.name)];
  const chosen = products.find(p => p.name === selected);
  return <div className="shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark">MW</span><span><b>MY WORLD</b><small>PERSONAL OPERATING SYSTEM</small></span></a>
      <div className="side-label">WORKSPACE</div>
      <nav>{nav.map((item, i) => <button key={item} onClick={() => { setActive(item); setSelected(null); }} className={active === item ? "nav-item active" : "nav-item"}><span>{["⌂","◫","↗","◷","✳"][i]}</span>{item}{item === "App Studio" && <i>5</i>}</button>)}</nav>
      <div className="sidebar-note"><small>A NOTE TO SELF</small><p>Build a life that feels as good as it looks.</p><span>YOUR SPACE. YOUR PACE.</span></div>
      <div className="profile"><span>TD</span><div><b>Your workspace</b><small>Private · Personal</small></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><div className="crumb">PERSONAL WORKSPACE <span>/</span> <b>{active.toUpperCase()}</b></div><div className="date">Wednesday, 10 December 2026 <span className="avatar">TD</span></div><div className="mobile-brand">MY WORLD</div></header>
      <div className="content">
        {active === "Overview" ? <>
          <section className="hero"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="eyebrow"><i/> YOUR PERSONAL COMMAND CENTRE</div><h1>A more considered<br/>way to run your world.</h1><p>One home for the things you are building, the things you are learning, and the life you are shaping.</p><div className="hero-actions"><button className="primary" onClick={() => setActive("App Studio")}>Open App Studio ↗</button><button className="secondary" onClick={() => setActive("The Daily Edit")}>View today’s edit</button></div><div className="hero-stats"><div><b>04</b><small>SPACES</small></div><div><b>05</b><small>PRODUCTS</small></div><div><b>01</b><small>HOME BASE</small></div></div></section>
          <section className="section"><div className="section-head"><div><div className="eyebrow muted">THE WORKSPACE</div><h2>Your four spaces</h2></div><span>A place for every part of your world</span></div><div className="space-grid">{spaces.map(s => <button className="space-card" key={s.id} onClick={() => setActive(s.name)}><div className="card-top"><small>{s.no} / 04</small><span>{s.symbol}</span></div><div className={"space-icon " + s.tone}>{s.symbol}</div><h3>{s.name}</h3><b>{s.line}</b><p>{s.copy}</p><div className="card-foot"><small>{s.meta}</small><span>→</span></div></button>)}</div></section>
          <section className="lower-grid"><div><div className="section-head"><div><div className="eyebrow muted">IN THE MAKING</div><h2>Your product portfolio</h2></div><button className="text-link" onClick={() => setActive("App Studio")}>Open App Studio →</button></div><div className="portfolio">{products.slice(0, expanded ? 5 : 3).map((p, i) => <button key={p.name} className="product-row" onClick={() => { setSelected(p.name); setActive("App Studio"); }}><span className={"product-mark mark-" + i}>{p.name[0]}</span><span className="product-info"><b>{p.name}</b><small>{p.type}</small><span className="progress"><i style={{ width: p.progress + "%" }}/></span></span><span className="percent">{p.progress}%</span><span>→</span></button>)}<button className="show-more" onClick={() => setExpanded(!expanded)}>{expanded ? "Show less" : "View all 5 projects"}</button></div></div>
            <div><div className="section-head"><div><div className="eyebrow muted">A LITTLE STRUCTURE</div><h2>Your day, at a glance</h2></div></div><div className="day-card"><div className="day-title"><b>Daily rhythm</b><span>READY TO SET UP</span></div>{[["08:40","School drop-off","Kam"],["09:00","Your priorities","Life OS"],["15:10","School pick-up","Kam"],["Evening","Reset & prepare","Home"]].map((x,i)=><div className="timeline" key={x[0]}><time>{x[0]}</time><div><b>{x[1]}</b><small>{x[2]}</small></div></div>)}<button className="outline-wide" onClick={() => setActive("Life OS")}>Personalise your day →</button><p className="fine-print">School times are a starting point. Calendar, term dates and events can be connected when configured.</p></div></div></section>
        </> : active === "App Studio" ? <><button className="back-link" onClick={() => setActive("Overview")}>← Back to overview</button><div className="page-heading"><div><div className="eyebrow muted">01 / PRODUCT PORTFOLIO</div><h1>App Studio</h1><p>A single view of the products, experiments and digital businesses taking shape.</p></div><div className="count-box"><b>05</b><small>PORTFOLIO PROJECTS</small></div></div><div className="search-row"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search your projects…"/><small>{filtered.length} projects</small></div>{chosen && <div className="selected-project"><button onClick={() => setSelected(null)}>×</button><small>PROJECT OVERVIEW</small><h2>{chosen.name}</h2><p>{chosen.type} · {chosen.stage} · {chosen.progress}% progress</p></div>}<div className="project-grid">{filtered.map((p,i)=><button className="project-card" key={p.name} onClick={() => setSelected(p.name)}><small>{p.type}</small><h3>{p.name}</h3><p>{p.stage}</p><div className="project-progress"><span>{p.progress}%</span><i><b style={{width:p.progress+"%"}}/></i></div></button>)}</div></> : <><button className="back-link" onClick={() => setActive("Overview")}>← Back to overview</button><div className="eyebrow muted">MY WORLD / {active.toUpperCase()}</div><h1 className="module-title">{active}</h1><div className="module-panel"><b>Your space is ready for its foundations.</b><p>{active === "CIOB Academy" ? "Your course tracker will hold courses, modules, learning hours, evidence, milestones and completion progress. Actual course content and deadlines will be added from your CIOB materials." : active === "Life OS" ? "Your personal operating space will bring together priorities, routines, goals, calendar, home and family logistics." : "The Daily Edit will bring together a personalised news and ideas briefing with a practical family schedule, school dates, activities and reminders."}</p><div>No course records, news subscriptions, calendar events or school data have been fabricated. These features will be connected during implementation.</div></div></>}
        <footer>MY WORLD · A PERSONAL OPERATING SYSTEM <span>Designed around the life you are building.</span></footer>
      </div>
    </main>
  </div>;
}
