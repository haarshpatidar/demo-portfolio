import type { MouseEvent } from "react";
import { experience } from "../data/resume";
import type { Job } from "../data/resume";
import { useReveal } from "../hooks/useReveal";

function JobCard({ job }: { job: Job }) {
  const ref = useReveal<HTMLDivElement>();

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <article ref={ref} className="repo-card reveal" onMouseMove={onMove}>
      <div className="repo-title">
        <span>{job.emoji}</span>
        <span className="name">{job.company}</span>
        <span className="visibility">{job.period}</span>
      </div>
      <p className="repo-desc">{job.role}</p>
      <ul className="repo-highlights">
        {job.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <div className="topic-row">
        {job.stack.map((t) => (
          <span key={t} className="topic">{t}</span>
        ))}
      </div>
    </article>
  );
}

export default function Experience() {
  return (
    <section id="experience">
      <h2 className="section-title">
        <span className="hash">##</span> git log --work
        <span className="line" />
      </h2>
      <div className="repo-grid">
        {experience.map((job) => (
          <JobCard key={job.company} job={job} />
        ))}
      </div>
    </section>
  );
}
