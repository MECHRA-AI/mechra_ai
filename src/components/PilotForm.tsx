"use client";
import { useState, type FormEvent } from "react";
const types = [
  ["Charging Stations", "EV DOCKS · POWER GRIDS", "ϟ"],
  ["Delivery Robots", "AUTONOMOUS ROVERS · AMRS", "⊞"],
  ["Drones", "AERIAL SYSTEMS · UAVS", "✣"],
  ["Sensor Networks", "IOT · ENVIRONMENTAL DATA", "◎"],
];
export default function PilotForm() {
  const [type, setType] = useState("Charging Stations");
  const [saved, setSaved] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const blob = new Blob(
      [
        JSON.stringify(
          { ...data, hardware: type, network: "Elysium", chainId: 99901 },
          null,
          2,
        ),
      ],
      { type: "application/json" },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mechra-elysium-pilot.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSaved(true);
  }
  return (
    <form id="pf" style={{ maxWidth: 580, marginTop: 24 }} onSubmit={submit}>
      <label className="field">
        Operator name
        <input
          name="operator"
          autoComplete="organization"
          placeholder="e.g. Aurora Logistics Corp"
          required
        />
      </label>
      <fieldset>
        <legend className="field">Machine type (Fleet Hardware)</legend>
        <div className="pilot-machine-grid">
          {types.map(([name, tag, icon]) => (
            <button
              key={name}
              type="button"
              className={`pilot-machine-card ${type === name ? "is-active" : ""}`}
              aria-pressed={type === name}
              onClick={() => setType(name)}
            >
              <span className="pilot-icon" aria-hidden="true">
                {icon}
              </span>
              <span className="pilot-machine-title">{name}</span>
              <span className="pilot-machine-tag">{tag}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <label className="field">
        Fleet size
        <input
          name="fleetSize"
          type="number"
          min="1"
          max="1000000"
          placeholder="Number of machines"
          required
        />
      </label>
      <label className="field">
        Work email
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          required
        />
      </label>
      <label className="field">
        Tell us about your fleet
        <textarea
          name="details"
          rows={4}
          placeholder="Hardware, use case, and what you want to build."
          required
        />
      </label>
      <p className="preview-note">
        Preview application: download your brief locally. Applications are not
        sent to a server.
      </p>
      <button className="btn" type="submit">
        Download pilot brief
      </button>
      {saved && (
        <p role="status" className="hot" style={{ marginTop: 16 }}>
          Your pilot brief is ready. It has been downloaded to your device.
        </p>
      )}
    </form>
  );
}
