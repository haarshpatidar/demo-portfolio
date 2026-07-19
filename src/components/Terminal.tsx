import { useEffect, useRef, useState } from "react";

interface TermEntry {
  cmd: string;
  out: string[];
}

const SCRIPT: TermEntry[] = [
  {
    cmd: "whoami",
    out: ["harsh-patidar — Frontend Developer (React · Next · TypeScript) · Indore, India"],
  },
  {
    cmd: "cat experience.txt",
    out: [
      "Bestpeers — Frontend Developer (Sept 2025 – Present)",
      "Next.js · React · TypeScript · NextAuth 2FA · Zustand · React Query",
    ],
  },
  {
    cmd: "git log --oneline --author=harsh",
    out: [
      "f3a9c21 feat(loanbook): RBAC + NextAuth 2FA for 3 user roles",
      "b7e04d8 feat(hexaloop): Next.js service site w/ Atomic Design",
      "1c5f6aa perf: code-splitting + lazy loading for faster loads",
    ],
  },
  {
    cmd: "leetcode --stats",
    out: ["✔ 100+ problems solved · DSA · C++ · still counting…"],
  },
  {
    cmd: "npx contact-harsh",
    out: ["📬 harshpatidar2452004@gmail.com  📞 +91-6265300768", "Status: Frontend Dev @ Bestpeers · open to connect ✅"],
  },
];

type Line =
  | { kind: "cmd"; text: string }
  | { kind: "out"; text: string; hl: boolean };

export default function Terminal() {
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState("");
  const [started, setStarted] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let cancelled = false;
    const timeouts: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((res) => {
        timeouts.push(window.setTimeout(res, ms));
      });

    (async () => {
      for (const entry of SCRIPT) {
        // type the command char by char
        for (let i = 1; i <= entry.cmd.length; i++) {
          if (cancelled) return;
          setTyping(entry.cmd.slice(0, i));
          await wait(45);
        }
        await wait(300);
        if (cancelled) return;
        setTyping("");
        setLines((prev) => [
          ...prev,
          { kind: "cmd", text: entry.cmd },
          ...entry.out.map<Line>((o) => ({
            kind: "out",
            text: o,
            hl: o.includes("Status:"),
          })),
        ]);
        await wait(650);
      }
    })();

    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
    };
  }, [started]);

  return (
    <div ref={wrapRef} className="gh-box">
      <div className="gh-box-header">
        <div className="traffic-lights"><span /><span /><span /></div>
        harsh@dev: ~/portfolio — bash
      </div>
      <div className="terminal-body">
        {lines.map((line, i) =>
          line.kind === "cmd" ? (
            <div key={i} className="term-line">
              <span className="term-prompt">harsh@dev</span>
              <span className="term-path">:~/portfolio$</span>{" "}
              <span className="term-cmd">{line.text}</span>
            </div>
          ) : (
            <div key={i} className={`term-line term-out ${line.hl ? "hl" : ""}`}>
              {line.text}
            </div>
          )
        )}
        <div className="term-line">
          <span className="term-prompt">harsh@dev</span>
          <span className="term-path">:~/portfolio$</span>{" "}
          <span className="term-cmd">{typing}</span>
          <span className="cursor-blink" />
        </div>
      </div>
    </div>
  );
}
