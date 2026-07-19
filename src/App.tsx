import Header from "./components/Header";
import ProfileSidebar from "./components/ProfileSidebar";
import Readme from "./components/Readme";
import StatsStrip from "./components/StatsStrip";
import ContributionGraph from "./components/ContributionGraph";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Terminal from "./components/Terminal";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import Starfield from "./components/Starfield";
import { profile } from "./data/resume";

export default function App() {
  return (
    <>
      <div className="bg-fx" />
      <Starfield />
      <div className="app-shell">
        <Header />
        <div className="page">
          <ProfileSidebar />
          <main className="main-col" id="overview">
            <Readme />
            <StatsStrip />
            <ContributionGraph />
            <Terminal />
            <Experience />
            <Projects />
            <Skills />
            <Journey />
            <Contact />
          </main>
        </div>
        <footer className="gh-footer">
        <p>
          Designed &amp; built with <span className="heart">♥</span> by{" "}
          {profile.name} — inspired by the GitHub UI.
        </p>
        <p>© {new Date().getFullYear()} · React + TypeScript + Vite</p>
        </footer>
      </div>
    </>
  );
}
