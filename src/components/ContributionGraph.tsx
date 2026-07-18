import { useMemo, useState } from "react";

const WEEKS = 52;
const DAYS = 7;

/** 5-row × 3-col pixel font for the letters we need. */
const FONT: Record<string, number[][]> = {
  H: [
    [1, 0, 1],
    [1, 0, 1],
    [1, 1, 1],
    [1, 0, 1],
    [1, 0, 1],
  ],
  A: [
    [0, 1, 0],
    [1, 0, 1],
    [1, 1, 1],
    [1, 0, 1],
    [1, 0, 1],
  ],
  R: [
    [1, 1, 0],
    [1, 0, 1],
    [1, 1, 0],
    [1, 0, 1],
    [1, 0, 1],
  ],
  S: [
    [0, 1, 1],
    [1, 0, 0],
    [0, 1, 0],
    [0, 0, 1],
    [1, 1, 0],
  ],
};

const WORD = "HARSH";

/** Deterministic PRNG so the graph looks the same every render. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildGrid(): number[][] {
  const rand = mulberry32(20250518);
  // grid[week][day] = level 0..4
  const grid: number[][] = Array.from({ length: WEEKS }, () =>
    Array.from({ length: DAYS }, () => {
      const r = rand();
      if (r < 0.5) return 0;
      if (r < 0.82) return 1;
      return 2;
    })
  );

  // stamp the word in bright green, rows 1..5, centered horizontally
  const wordCols = WORD.length * 3 + (WORD.length - 1);
  let col = Math.floor((WEEKS - wordCols) / 2);
  for (const ch of WORD) {
    const glyph = FONT[ch];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 3; c++) {
        if (glyph[r][c]) grid[col + c][r + 1] = 4;
        else grid[col + c][r + 1] = 0;
      }
    }
    // clear the gap column so letters stay readable
    if (col + 3 < WEEKS) for (let r = 1; r <= 5; r++) grid[col + 3][r] = 0;
    col += 4;
  }
  return grid;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function ContributionGraph() {
  const grid = useMemo(buildGrid, []);
  const [tip, setTip] = useState<string>("Hover the graph — the green says hello 👀");

  const total = useMemo(
    () => grid.flat().reduce((sum, lvl) => sum + lvl * 3, 137),
    [grid]
  );

  return (
    <div className="gh-box">
      <div className="gh-box-header">
        <div className="traffic-lights"><span /><span /><span /></div>
        {total.toLocaleString()} contributions in the last year
      </div>
      <div className="contrib-wrap">
        <div className="contrib-grid">
          {grid.map((week, w) =>
            week.map((level, d) => (
              <div
                key={`${w}-${d}`}
                className={`contrib-cell l${level}`}
                style={{ ["--delay" as string]: `${(w * 7 + d) * 0.004}s` }}
                onMouseEnter={() =>
                  setTip(
                    `${level * 3 || "No"} contribution${level * 3 === 1 ? "" : "s"} · ${
                      MONTHS[Math.floor((w / WEEKS) * 12)]
                    } · level ${level}`
                  )
                }
              />
            ))
          )}
        </div>
      </div>
      <div className="contrib-footer">
        <span>{tip}</span>
        <span className="contrib-legend">
          Less
          <i style={{ background: "#161b22" }} />
          <i style={{ background: "#0e4429" }} />
          <i style={{ background: "#006d32" }} />
          <i style={{ background: "#26a641" }} />
          <i style={{ background: "#39d353" }} />
          More
        </span>
      </div>
    </div>
  );
}
