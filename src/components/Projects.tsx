import { useState } from "react";
import type { MouseEvent } from "react";
import { repos } from "../data/resume";
import type { Repo } from "../data/resume";
import { StarIcon, StarFillIcon, RepoForkedIcon } from "./Icons";
import { useReveal } from "../hooks/useReveal";

function RepoCard({ repo }: { repo: Repo }) {
  const [starred, setStarred] = useState(false);
  const ref = useReveal<HTMLDivElement>();

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <article ref={ref} className="repo-card reveal" onMouseMove={onMove}>
      <div className="repo-title">
        <span>{repo.emoji}</span>
        <span className="name">{repo.name}</span>
        <span className="visibility">{repo.visibility}</span>
      </div>
      <p className="repo-desc">{repo.description}</p>
      <ul className="repo-highlights">
        {repo.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
      <div className="topic-row">
        {repo.tech.map((t) => (
          <span key={t} className="topic">{t}</span>
        ))}
      </div>
      <div className="repo-footer">
        <span className="meta-item">
          <span className="lang-dot" style={{ background: repo.langColor }} />
          {repo.language}
        </span>
        <span className="meta-item">
          <StarIcon size={14} /> {repo.stars + (starred ? 1 : 0)}
        </span>
        <span className="meta-item">
          <RepoForkedIcon size={14} /> {repo.forks}
        </span>
        <button
          className={`star-btn ${starred ? "starred" : ""}`}
          onClick={() => setStarred((s) => !s)}
        >
          {starred ? <StarFillIcon size={14} /> : <StarIcon size={14} />}
          {starred ? "Starred" : "Star"}
        </button>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects">
      <h2 className="section-title">
        <span className="hash">##</span> Pinned Repositories
        <span className="line" />
      </h2>
      <div className="repo-grid">
        {repos.map((repo) => (
          <RepoCard key={repo.name} repo={repo} />
        ))}
      </div>
    </section>
  );
}
