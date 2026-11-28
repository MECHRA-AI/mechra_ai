"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
const tiers = ["Bronze", "Silver", "Gold"];
const types = ["Delivery robot", "Charging dock", "Drone", "Sensor node"];
const colors: Record<string, string> = {
  Bronze: "#9a5323",
  Silver: "#64748b",
  Gold: "#b47818",
};
const machines = Array.from({ length: 38 }, (_, i) => ({
  id: `MECHRA-${String(i + 1).padStart(3, "0")}`,
  type: types[i % 4],
  tier: tiers[i % 3],
  cap: 50,
  used: (i * 7) % 50,
  lat: Math.asin(1 - (2 * (i + 0.5)) / 38),
  lon: i * 2.399963,
  frozen: i === 11,
}));
type Machine = (typeof machines)[number];
export default function ForgeMap() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const points = useRef<{ x: number; y: number; machine: Machine }[]>([]);
  const rotation = useRef(0);
  const [tier, setTier] = useState("All");
  const [type, setType] = useState("All");
  const [view, setView] = useState("cluster");
  const [selected, setSelected] = useState<Machine | null>(null);
  const visible = machines.filter(
    (m) =>
      (tier === "All" || m.tier === tier) &&
      (type === "All" || m.type === type),
  );
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const context = el.getContext("2d");
    if (!context) return;
    let frame = 0;
    let last = 0;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function draw(time: number) {
      if (!el || !context) return;
      const { width, height } = el.getBoundingClientRect();
      const ratio = Math.min(devicePixelRatio, 2);
      if (
        el.width !== Math.floor(width * ratio) ||
        el.height !== Math.floor(height * ratio)
      ) {
        el.width = width * ratio;
        el.height = height * ratio;
      }
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width, height);
      const css = getComputedStyle(document.documentElement);
      const ink = css.getPropertyValue("--ink").trim();
      const hot = css.getPropertyValue("--hot").trim();
      context.strokeStyle = css.getPropertyValue("--ln").trim();
      context.lineWidth = 1;
      const radius = Math.min(width * 0.37, height * 0.38);
      const cx = width / 2;
      const cy = height / 2;
      if (view === "globe") {
        for (let r = 1; r <= 4; r++) {
          context.beginPath();
          context.ellipse(cx, cy, (radius * r) / 4, radius, 0, 0, Math.PI * 2);
          context.stroke();
          context.beginPath();
          context.ellipse(cx, cy, radius, (radius * r) / 4, 0, 0, Math.PI * 2);
          context.stroke();
        }
      } else {
        for (let c = 0; c < 4; c++) {
          const x = width * (c % 2 ? 0.72 : 0.28),
            y = height * (c < 2 ? 0.29 : 0.72);
          for (let r = 1; r <= 3; r++) {
            context.beginPath();
            context.arc(x, y, 18 + r * 16, 0, Math.PI * 2);
            context.stroke();
          }
          context.fillStyle = ink;
          context.font = "10px monospace";
          context.textAlign = "center";
          context.fillText(types[c].toUpperCase(), x, y + 83);
        }
      }
      points.current = [];
      for (const m of visible) {
        const i = machines.indexOf(m);
        let x,
          y,
          z = 1;
        if (view === "globe") {
          const a = m.lon + rotation.current;
          z = Math.cos(m.lat) * Math.cos(a);
          x = cx + Math.cos(m.lat) * Math.sin(a) * radius;
          y = cy - Math.sin(m.lat) * radius;
        } else {
          const c = types.indexOf(m.type);
          const a = i * 2.4 + rotation.current * 0.15;
          const r = 34 + tiers.indexOf(m.tier) * 16;
          x = width * (c % 2 ? 0.72 : 0.28) + Math.cos(a) * r;
          y = height * (c < 2 ? 0.29 : 0.72) + Math.sin(a) * r;
        }
        context.globalAlpha = view === "globe" && z < 0 ? 0.18 : 1;
        context.fillStyle = m.frozen ? "#e03e3e" : colors[m.tier];
        context.beginPath();
        context.arc(x, y, selected?.id === m.id ? 7 : 4, 0, Math.PI * 2);
        context.fill();
        if (selected?.id === m.id) {
          context.strokeStyle = hot;
          context.beginPath();
          context.arc(x, y, 11, 0, Math.PI * 2);
          context.stroke();
        }
        if (z > 0 || view === "cluster")
          points.current.push({ x, y, machine: m });
      }
      context.globalAlpha = 1;
      if (!reduced) rotation.current += Math.min(time - last, 40) * 0.00005;
      last = time;
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [tier, type, view, selected]);
  function select(event: React.PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left,
      y = event.clientY - rect.top;
    const nearest = points.current.find(
      (p) => Math.hypot(p.x - x, p.y - y) < 16,
    );
    if (nearest) setSelected(nearest.machine);
  }
  return (
    <main id="v-map" className="view on">
      <div className="wrap page">
        <div className="terminal-status-strip">
          <span className="cap">
            FORGE SURVEILLANCE RADAR / ELYSIUM 99901 / ILLUSTRATIVE DATA
          </span>
        </div>
        <span className="cap">MACHINE NETWORK · INTERACTIVE PREVIEW</span>
        <h2>
          The <span className="hot">Forge Map</span>
        </h2>
        <p className="lead">
          Every machine, coloured by tier. Explore the cluster view or globe,
          then select a node for its passport summary.
        </p>
        <div className="stats">
          {[
            ["DEMO MACHINES", 38],
            ["SHOWING", visible.length],
            ["FROZEN", 1],
          ].map(([label, n]) => (
            <div key={label}>
              <span className="cap">{label}</span>
              <b>{n}</b>
            </div>
          ))}
        </div>
        <div className="pills" role="group" aria-label="Filter by tier">
          {["All", ...tiers].map((t) => (
            <button
              key={t}
              className="pill"
              aria-pressed={tier === t}
              onClick={() => setTier(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="pills" role="group" aria-label="Filter by machine type">
          {["All", ...types].map((t) => (
            <button
              key={t}
              className="pill"
              aria-pressed={type === t}
              onClick={() => setType(t)}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="split">
          <div className="mapbox map-radar-frame">
            <div className="mapbar">
              <span className="cap">
                {view === "cluster"
                  ? "CLUSTERED BY MACHINE TYPE"
                  : "ORBITAL VIEW · ELYSIUM"}
              </span>
              <div className="seg">
                {["cluster", "globe"].map((v) => (
                  <button
                    key={v}
                    aria-pressed={view === v}
                    onClick={() => setView(v)}
                  >
                    {v === "cluster" ? "Clusters" : "Globe"}
                  </button>
                ))}
              </div>
            </div>
            <canvas
              ref={canvas}
              id="cl"
              onPointerMove={(e) => {
                if (e.buttons) rotation.current += e.movementX * 0.008;
              }}
              onPointerDown={select}
              aria-label="Interactive illustrative machine map. Use the machine list below to select a node."
            />
            <div className="map-machine-list" aria-label="Select a machine">
              {visible.map((m) => (
                <button
                  className="pill"
                  key={m.id}
                  aria-pressed={selected?.id === m.id}
                  onClick={() => setSelected(m)}
                >
                  {m.id}
                </button>
              ))}
            </div>
          </div>
          <div className="panel" aria-live="polite">
            <div className="cap">MACHINE PASSPORT · DEMO</div>
            <div className="map-selected">
              {selected?.id || "Select a node"}
            </div>
            {selected ? (
              <>
                <div className="kv">
                  <span>Type</span>
                  <span>{selected.type}</span>
                </div>
                <div className="kv">
                  <span>Tier</span>
                  <span style={{ color: colors[selected.tier] }}>
                    {selected.tier}
                  </span>
                </div>
                <div className="kv">
                  <span>Daily cap</span>
                  <span>${selected.cap}</span>
                </div>
                <div className="kv">
                  <span>Daily usage</span>
                  <span>${selected.used}</span>
                </div>
                <div className="kv">
                  <span>Status</span>
                  <span>{selected.frozen ? "Frozen" : "Active"}</span>
                </div>
                <Link
                  className="btn ghost"
                  href="/passport/heph-ref-001"
                  style={{ marginTop: 24 }}
                >
                  Explore a reference passport
                </Link>
              </>
            ) : (
              <p className="preview-note">
                Select a point or machine identifier to inspect its policy.
              </p>
            )}
            <div className="cap" style={{ marginTop: 32 }}>
              LEGEND
            </div>
            {tiers.map((t) => (
              <div className="kv" key={t}>
                <span style={{ color: colors[t] }}>{t}</span>
                <span>{visible.filter((m) => m.tier === t).length}</span>
              </div>
            ))}
            <p className="preview-note">
              38 illustrative machines. No Elysium registry contract is
              configured.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
