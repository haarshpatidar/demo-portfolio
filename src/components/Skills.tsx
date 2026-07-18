import { skillGroups } from "../data/resume";
import { useReveal } from "../hooks/useReveal";
import type { SkillGroup } from "../data/resume";

function SkillCard({ group }: { group: SkillGroup }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className="skill-group-card reveal">
      <div className="skill-group-title">
        <span>{group.icon}</span> {group.title}
      </div>
      {group.skills.map((s) => (
        <div key={s.name} className="skill-row">
          <div className="skill-row-top">
            <span>{s.name}</span>
            <span className="pct">{s.level}%</span>
          </div>
          <div className="skill-track">
            <div
              className="skill-fill"
              style={{
                ["--sc" as string]: s.color,
                ["--w" as string]: `${s.level}%`,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills">
      <h2 className="section-title">
        <span className="hash">##</span> Languages &amp; Tools
        <span className="line" />
      </h2>
      <div className="skills-grid">
        {skillGroups.map((g) => (
          <SkillCard key={g.title} group={g} />
        ))}
      </div>
    </section>
  );
}
