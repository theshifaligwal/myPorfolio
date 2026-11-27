"use client";

import { useState } from "react";
import type { Project } from "@/data/content";

type Filter = "All" | Project["kind"];

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const kinds: Filter[] = ["All", "Design", "Engineering"];
  const count = (k: Filter) => (k === "All" ? projects.length : projects.filter((p) => p.kind === k).length);
  const shown = projects.filter((p) => filter === "All" || p.kind === filter);

  return (
    <div className="grid-2">
      <div className="chips-nav" role="group" aria-label="Filter projects">
        {kinds.map((k) => (
          <button key={k} type="button" className="filter-chip" aria-pressed={filter === k} onClick={() => setFilter(k)}>
            {k} <span className="count">{count(k)}</span>
          </button>
        ))}
      </div>
      <div className="grid">
        {shown.map((p, i) => (
          <article key={p.id} className="card">
            <div className="card-media">
              <span className={`card-index ${i % 2 ? "even" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className="card-period">{p.period}</span>
            </div>
            <div className="card-body">
              <p className="card-org">{p.org}</p>
              <h3 className="card-title">{p.title}</h3>
              <p className="card-text">{p.summary}</p>
              <ul className="points">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <ul className="tags" aria-label="Tools">
                <li className="tag kind">{p.kind}</li>
                {p.stack.map((s) => <li key={s} className="tag">{s}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
