import { profile } from "../data/resume";
import { useReveal } from "../hooks/useReveal";

const CARDS = [
  {
    icon: "📬",
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: "📞",
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/[^+\d]/g, "")}`,
  },
  {
    icon: "🐙",
    label: "GitHub",
    value: `@${profile.username}`,
    href: profile.github,
  },
  {
    icon: "💼",
    label: "LinkedIn",
    value: "harsh-patidar",
    href: profile.linkedin,
  },
];

export default function Contact() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="contact">
      <h2 className="section-title">
        <span className="hash">##</span> git remote add contact
        <span className="line" />
      </h2>
      <div ref={ref} className="contact-grid reveal">
        {CARDS.map((c) => (
          <a
            key={c.label}
            className="contact-card"
            href={c.href}
            target={c.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
          >
            <div className="icon-wrap">{c.icon}</div>
            <div>
              <div className="label">{c.label}</div>
              <div className="value">{c.value}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
