import { useEffect, useState } from "react";
import { profile } from "../data/resume";

const PHRASES = [
  "Frontend Developer @ Bestpeers",
  "React · Next.js · TypeScript",
  "Atomic Design + clean components",
  "DSA problem solver — 100+ on LeetCode",
];

const CHIPS = [
  "TypeScript", "React.js", "Next.js", "Node.js", "Express.js", "MongoDB",
  "NextAuth.js", "Zustand", "TanStack Query", "Tailwind CSS", "Zod", "Firebase",
];

export default function Readme() {
  const [text, setText] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const phrase = PHRASES[phraseIdx % PHRASES.length];
    let delay = deleting ? 35 : 70;
    if (!deleting && text === phrase) delay = 1800;
    else if (deleting && text === "") delay = 350;

    const t = setTimeout(() => {
      if (!deleting && text === phrase) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setPhraseIdx((i) => i + 1);
      } else {
        setText(phrase.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, phraseIdx]);

  return (
    <div className="gh-box">
      <div className="gh-box-header">
        <div className="traffic-lights"><span /><span /><span /></div>
        {profile.username} / README.md
      </div>
      <div className="readme-body">
        <h2 className="readme-h1">
          Hi there <span className="wave">👋</span> I'm {profile.name.split(" ")[0]}
        </h2>
        <div className="typed-line">
          <span className="prompt">~ $</span> {text}
          <span className="cursor-blink" />
        </div>
        <p className="readme-text">
          I'm a <strong>Frontend Developer at Bestpeers</strong> and a{" "}
          <strong>B.Tech Information Technology</strong> graduate from Acropolis
          Institute of Technology and Research, Indore. I build{" "}
          <strong>scalable, production-grade web apps</strong> with Next.js, React and
          TypeScript — from secure authentication and <strong>role-based access
          control</strong> to reusable, <strong>Atomic-Design</strong> component systems.
        </p>
        <p className="readme-text">
          On the <strong>LoanBook Agency Portal</strong> I engineered role-based
          financial workflows for PowerUser, Admin and NormalUser, with audit tracking,
          PDF reporting, and performance tuning via code-splitting and lazy loading.
        </p>
        <p className="readme-text">
          When I'm not shipping features, I'm grinding <strong>Data Structures &
          Algorithms</strong> — 100+ LeetCode problems and counting.
        </p>
        <div className="chip-row">
          {CHIPS.map((c) => (
            <span key={c} className="chip">{c}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
