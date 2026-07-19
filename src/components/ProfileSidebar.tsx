import { useState } from "react";
import { profile } from "../data/resume";
import { LocationIcon, MailIcon, LinkIcon, PeopleIcon } from "./Icons";

const BADGES = [
  { emoji: "🎯", tip: "100+ LeetCode solved" },
  { emoji: "⚛️", tip: "React & Next.js Developer" },
  { emoji: "🔐", tip: "RBAC + 2FA Auth (NextAuth)" },
  { emoji: "🧩", tip: "Atomic Design Systems" },
  { emoji: "🤖", tip: "Salesforce AI Associate" },
];

export default function ProfileSidebar() {
  const [following, setFollowing] = useState(false);
  const [imgOk, setImgOk] = useState(true);

  return (
    <aside className="profile-card">
      <div className="avatar-wrap">
        <div className="avatar-ring" />
        {imgOk ? (
          <img
            className="avatar"
            src={profile.avatar}
            alt={profile.name}
            onError={() => setImgOk(false)}
          />
        ) : (
          <div className="avatar-fallback">HP</div>
        )}
        <div className="status-badge" title="Building at Bestpeers">💻</div>
      </div>

      <h1 className="profile-name">{profile.name}</h1>
      <div className="profile-login">{profile.username}</div>
      <p className="profile-bio">{profile.bio}</p>

      <button
        className={`follow-btn ${following ? "following" : ""}`}
        onClick={() => setFollowing((f) => !f)}
      >
        {following ? "✓ Following" : "Follow"}
      </button>

      <div className="followers-row">
        <PeopleIcon />
        <span><b>Bestpeers</b> · Frontend Dev</span>
        <span>·</span>
        <span><b>100+</b> LeetCode solved</span>
      </div>

      <ul className="profile-meta">
        <li><LocationIcon /> {profile.location}</li>
        <li>
          <MailIcon />
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li>
          <LinkIcon />
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            linkedin.com/in/harsh-patidar
          </a>
        </li>
        <li>
          <LinkIcon />
          <a href={profile.github} target="_blank" rel="noreferrer">
            github.com/{profile.username}
          </a>
        </li>
        <li>📞 {profile.phone}</li>
      </ul>

      <div className="badges-row">
        {BADGES.map((b) => (
          <div key={b.tip} className="badge-circle" data-tip={b.tip}>
            {b.emoji}
          </div>
        ))}
      </div>
    </aside>
  );
}
