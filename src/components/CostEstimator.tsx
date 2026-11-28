"use client";
import { useState } from "react";
const fees = { Bronze: 0.003, Silver: 0.0015, Gold: 0.0005 };
const money = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
export default function CostEstimator() {
  const [tier, setTier] = useState<keyof typeof fees>("Bronze");
  const [count, setCount] = useState(100);
  const [pro, setPro] = useState(true);
  const volume = count * 50 * 30;
  const lp = volume * fees[tier];
  const protocol = volume * 0.0005;
  const facilitator = count * 10 * 30 * 0.001;
  const total = lp + protocol + count + facilitator + (pro ? 99 : 0);
  const rows: [string, number][] = [
    ["Swap volume", volume],
    [`LP fee ${(fees[tier] * 100).toFixed(2)}% (to liquidity providers)`, lp],
    ["Protocol fee 0.05%", protocol],
    ["Forge SDK $1 / device", count],
    ["Facilitator 0.1%", facilitator],
    ["Fleet Pro", pro ? 99 : 0],
    ["One-time registration $2 / device", count * 2],
  ];
  return (
    <div className="card" id="calc" style={{ marginTop: 32 }}>
      <div className="cap">
        FLEET COST ESTIMATOR · 30 DAYS · ASSUMES $50 SWAPPED AND $10 PAID PER
        MACHINE PER DAY
      </div>
      <div className="pills" role="group" aria-label="Reputation tier">
        {(Object.keys(fees) as (keyof typeof fees)[]).map((t) => (
          <button
            className="pill"
            key={t}
            aria-pressed={tier === t}
            onClick={() => setTier(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="pills" role="group" aria-label="Fleet size">
        {[10, 100, 1000].map((n) => (
          <button
            className="pill"
            key={n}
            aria-pressed={count === n}
            onClick={() => setCount(n)}
          >
            {n}
          </button>
        ))}
        <button
          className="pill"
          aria-pressed={pro}
          onClick={() => setPro((v) => !v)}
        >
          Fleet Pro $99
        </button>
      </div>
      {rows.map(([label, amount]) => (
        <div className="kv" key={label}>
          <span>{label}</span>
          <span>{money(amount)}</span>
        </div>
      ))}
      <div className="estimator-total" aria-live="polite">
        <div className="big hot">
          {money(total)}
          <span className="cap"> / month recurring</span>
        </div>
        <span className="cap">+ {money(count * 2)} one-time setup</span>
      </div>
    </div>
  );
}
