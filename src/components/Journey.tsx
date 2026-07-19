import { education, certifications } from "../data/resume";
import { useReveal } from "../hooks/useReveal";
import { ZapIcon } from "./Icons";

export default function Journey() {
  const eduRef = useReveal<HTMLDivElement>();
  const certRef = useReveal<HTMLDivElement>();

  return (
    <>
      <section id="journey">
        <h2 className="section-title">
          <span className="hash">##</span> git log --education
          <span className="line" />
        </h2>
        <div ref={eduRef} className="timeline reveal">
          {education.map((item) => (
            <div key={item.hash} className="commit">
              <div>
                <span className="commit-hash">{item.hash}</span>
                <span className="commit-branch">{item.branch}</span>
              </div>
              <div className="commit-title">{item.title}</div>
              <div className="commit-place">{item.place}</div>
              <div className="commit-meta">
                {item.meta} · {item.date}
              </div>
            </div>
          ))}
          <div className="commit">
            <div>
              <span className="commit-hash">HEAD</span>
              <span className="commit-branch">career</span>
            </div>
            <div className="commit-title">Frontend Developer @ Bestpeers 🚀</div>
            <div className="commit-meta">Sept 2025 – Present · building production apps with Next.js</div>
          </div>
        </div>
      </section>

      <section id="certifications">
        <h2 className="section-title">
          <span className="hash">##</span> Releases <ZapIcon />
          <span className="line" />
        </h2>
        <div ref={certRef} className="release-list reveal">
          {certifications.map((cert, i) => (
            <div key={cert.tag} className="release">
              <span className="release-emoji">{cert.emoji}</span>
              <span className="release-tag">{cert.tag}</span>
              <div>
                <div className="release-name">{cert.name}</div>
                <div className="release-issuer">Issued by {cert.issuer}</div>
              </div>
              {i === 0 && <span className="latest">Latest</span>}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
