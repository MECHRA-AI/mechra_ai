"use client";
import { useEffect, useRef, useState } from "react";
const fleet = [
  ["NODE-01", "#ff5a1f"],
  ["DRONE-ALPHA", "#d4af37"],
  ["TPM-GATEWAY", "#3be08f"],
  ["TALOS-CORE", "#ede8df"],
];
export default function SwarmFleet() {
  const nodes = useRef<(HTMLDivElement | null)[]>([]);
  const [paused, setPaused] = useState(false);
  const [iteration, setIteration] = useState(0);
  const time = useRef(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0,
      last = performance.now();
    const animate = (now: number) => {
      const delta = Math.min(now - last, 50);
      last = now;
      if (!paused && !document.hidden) time.current += delta;
      const t = time.current / 1000;
      nodes.current.forEach((node, i) => {
        if (!node) return;
        const x =
          innerWidth * (0.18 + i * 0.19) +
          Math.sin(t * 0.13 + i * 2) * innerWidth * 0.12;
        const y =
          innerHeight * (0.4 + (i % 2) * 0.19) +
          Math.cos(t * 0.17 + i * 1.8) * innerHeight * 0.13;
        node.style.transform = `translate3d(${x}px,${y}px,0)`;
      });
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [paused, iteration]);
  function replay() {
    time.current = 0;
    setPaused(false);
    setIteration((v) => v + 1);
    document
      .querySelectorAll<HTMLElement>("[data-swarm-stage]")
      .forEach((node, i) => {
        node.style.animation = "none";
        requestAnimationFrame(() => {
          node.style.animation = `forge-assemble .7s ${Math.min(i * 0.035, 0.7)}s cubic-bezier(.16,1,.3,1) both`;
        });
      });
  }
  return (
    <>
      <div className="forge-swarm" aria-hidden="true">
        {fleet.map(([name, color], i) => (
          <div
            key={name}
            ref={(node) => {
              nodes.current[i] = node;
            }}
            className="forge-agent"
            style={{ "--agent-color": color } as React.CSSProperties}
          >
            <svg width="19" height="22" viewBox="0 0 20 24">
              <path
                d="M2 2L17 9 10 12 6 20Z"
                fill={color}
                stroke="#171715"
                strokeWidth="1.5"
              />
            </svg>
            <span className="forge-agent-label">
              {name}
              <small>{paused ? "STANDBY" : "PATROLLING"}</small>
            </span>
          </div>
        ))}
      </div>
      <div className="swarm-controls">
        <span className={`swarm-light ${paused ? "paused" : ""}`} />
        <span>
          SWARM: <b>{paused ? "PAUSED" : "4 NODES ACTIVE"}</b>
        </span>
        <button onClick={() => setPaused((v) => !v)}>
          {paused ? "[RESUME]" : "[PAUSE]"}
        </button>
        <button onClick={replay} title="Replay the page assembly animation">
          [REPLAY]
        </button>
      </div>
    </>
  );
}
