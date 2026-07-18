import { useEffect, useState } from "react";
import { profile } from "../data/resume";

const PHRASES = [
  "Full-Stack MERN Developer",
  "React + Next.js Enthusiast",
  "DSA Problem Solver — 100+ on LeetCode",
  "Building things people actually use",
];

const CHIPS = [
  "C++", "Java", "JavaScript", "TypeScript", "React.js", "Next.js",
  "Node.js", "Express.js", "MongoDB", "SQL", "Tailwind CSS", "Firebase",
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
          I'm a <strong>B.Tech Information Technology</strong> graduate from Acropolis
          Institute of Technology and Research, Indore. I build{" "}
          <strong>full-stack web applications</strong> end to end — from designing
          responsive UIs in React and Tailwind, to shipping secure Node.js APIs backed
          by MongoDB. My projects have served <strong>100+ job seekers</strong>,
          handled <strong>1,000+ products</strong>, and listed{" "}
          <strong>50+ rental properties</strong>.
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
