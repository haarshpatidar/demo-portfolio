import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { profile } from "../data/resume";
import {
  MarkGithubIcon,
  BookIcon,
  RepoIcon,
  CodeIcon,
  RocketIcon,
  TagIcon,
  MailIcon,
  BriefcaseIcon,
  ThreeBarsIcon,
  XIcon,
} from "./Icons";
import { repos, certifications, experience } from "../data/resume";

const TABS = [
  { id: "overview", label: "Overview", icon: <BookIcon /> },
  { id: "experience", label: "Experience", icon: <BriefcaseIcon />, count: experience.length },
  { id: "projects", label: "Repositories", icon: <RepoIcon />, count: repos.length },
  { id: "skills", label: "Skills", icon: <CodeIcon /> },
  { id: "journey", label: "Journey", icon: <RocketIcon /> },
  { id: "certifications", label: "Releases", icon: <TagIcon />, count: certifications.length },
  { id: "contact", label: "Contact", icon: <MailIcon /> },
];

export default function Header() {
  const [active, setActive] = useState("overview");
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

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
      // When scrolled to the very bottom, the last (short) section can never
      // reach the 140px line — force it active so Contact highlights correctly.
      if (doc.scrollTop + doc.clientHeight >= doc.scrollHeight - 4) {
        current = TABS[TABS.length - 1].id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // while the drawer is open: lock background scroll and close on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const activeTab = TABS.find((t) => t.id === active) ?? TABS[0];

  // Deterministic navigation for the mobile menu: closing the menu unmounts
  // the dropdown/backdrop, which can interrupt the browser's native hash
  // smooth-scroll. So we close first, then scroll ourselves (offset for the
  // sticky header) on the next frame.
  const goToSection = (e: MouseEvent, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    requestAnimationFrame(() => {
      const y = el.getBoundingClientRect().top + window.scrollY - 104;
      window.scrollTo({ top: y, behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <header className="gh-header">
        <div className="gh-header-inner">
          <a className="gh-logo" href="#overview" onClick={() => setMenuOpen(false)}>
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
          {/* mobile-only hamburger toggle */}
          <button
            className={`gh-hamburger ${menuOpen ? "open" : ""}`}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <ThreeBarsIcon size={16} />
            <span className="gh-hamburger-label">
              {activeTab.icon}
              {activeTab.label}
            </span>
          </button>

          {/* desktop tab row (hidden on mobile) */}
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

      {/* mobile slide-in left drawer — kept OUTSIDE the backdrop-filtered
          header/tabs so position: fixed anchors to the viewport, not them */}
      {menuOpen && (
        <>
          <div className="gh-menu-backdrop" onClick={() => setMenuOpen(false)} />
          <nav className="gh-drawer" role="dialog" aria-label="Navigation menu">
            <div className="gh-drawer-head">
              <span className="gh-drawer-brand">
                <MarkGithubIcon size={24} />
                {profile.name}
              </span>
              <button
                className="gh-drawer-close"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
              >
                <XIcon size={18} />
              </button>
            </div>
            <div className="gh-drawer-nav">
              {TABS.map((tab) => (
                <a
                  key={tab.id}
                  href={`#${tab.id}`}
                  className={`gh-drawer-item ${active === tab.id ? "active" : ""}`}
                  onClick={(e) => goToSection(e, tab.id)}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                  {tab.count != null && <span className="counter">{tab.count}</span>}
                </a>
              ))}
            </div>
            <div className="gh-drawer-social">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a href={`mailto:${profile.email}`}>Email</a>
            </div>
          </nav>
        </>
      )}
    </>
  );
}
