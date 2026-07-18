import { useEffect, useRef, useState } from "react";

interface TermEntry {
  cmd: string;
  out: string[];
}

const SCRIPT: TermEntry[] = [
  {
    cmd: "whoami",
    out: ["harsh-patidar — Full-Stack Developer (MERN) · Indore, India"],
  },
  {
    cmd: "cat education.txt",
    out: [
      "B.Tech IT @ Acropolis Institute of Technology and Research (2021–2025)",
      "Senior Secondary @ Agarwal Public School (2021) — 67.83%",
    ],
  },
  {
    cmd: "git log --oneline --author=harsh",
    out: [
      "f3a9c21 feat: career-growth — job platform for 100+ seekers",
      "b7e04d8 feat: estate — rentals platform, 50+ properties",
      "1c5f6aa feat: mern-ecommerce — 1,000+ products, full checkout",
    ],
  },
  {
    cmd: "leetcode --stats",
    out: ["✔ 100+ problems solved · DSA · C++ · still counting…"],
  },
  {
    cmd: "npx hire-harsh",
    out: ["📬 harshpatidar2452004@gmail.com  📞 +91-6265300768", "Status: OPEN TO WORK ✅"],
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
            hl: o.includes("OPEN TO WORK"),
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
