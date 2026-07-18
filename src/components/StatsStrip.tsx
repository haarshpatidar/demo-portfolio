import { useEffect, useRef, useState } from "react";
import { stats } from "../data/resume";

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started.current) return;
        started.current = true;
        const duration = 1400;
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          setValue(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="stat-value">
      {value.toLocaleString()}
      {suffix}
    </div>
  );
}

export default function StatsStrip() {
  return (
    <div className="stats-strip">
      {stats.map((s) => (
        <div key={s.label} className="stat-tile">
          <CountUp target={s.value} suffix={s.suffix} />
          <div className="stat-label">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
