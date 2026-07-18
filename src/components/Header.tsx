import { useEffect, useState } from "react";
import { profile } from "../data/resume";
import {
  MarkGithubIcon,
  BookIcon,
  RepoIcon,
  CodeIcon,
  RocketIcon,
  TagIcon,
  MailIcon,
} from "./Icons";
import { repos, certifications } from "../data/resume";

const TABS = [
  { id: "overview", label: "Overview", icon: <BookIcon /> },
  { id: "projects", label: "Repositories", icon: <RepoIcon />, count: repos.length },
  { id: "skills", label: "Skills", icon: <CodeIcon /> },
  { id: "journey", label: "Journey", icon: <RocketIcon /> },
  { id: "certifications", label: "Releases", icon: <TagIcon />, count: certifications.length },
  { id: "contact", label: "Contact", icon: <MailIcon /> },
];

export default function Header() {
  const [active, setActive] = useState("overview");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? (doc.scrollTop / max) * 100 : 0);

      let current = "overview";
      for (const tab of TABS) {
        const el = document.getElementById(tab.id);
        if (el && el.getBoundingClientRect().top <= 140) current = tab.id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <header className="gh-header">
        <div className="gh-header-inner">
          <a className="gh-logo" href="#overview">
            <MarkGithubIcon size={32} />
          </a>
          <span className="gh-breadcrumb">
            {profile.username} / <span className="repo-name">portfolio</span>
          </span>
          <nav className="gh-nav">
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </nav>
          <div className="search-box">
            <span>🔍</span>
            <span>Search this portfolio…</span>
            <kbd>/</kbd>
          </div>
        </div>
      </header>
      <div className="gh-tabs">
        <div className="gh-tabs-inner">
          {TABS.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              className={`gh-tab ${active === tab.id ? "active" : ""}`}
            >
              {tab.icon}
              {tab.label}
              {tab.count != null && <span className="counter">{tab.count}</span>}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
