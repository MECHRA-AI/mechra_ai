import Link from "next/link";
const parts = [
  [
    "Forge SDK",
    "TS, Python, and ROS2 adapters connect physical hardware to its machine account.",
  ],
  [
    "Secure element",
    "Hardware-backed session keys sign machine intent without exposing the operator key.",
  ],
  [
    "Machine Registry",
    "Verifiable identity, ownership, attestation, and reputation for each device.",
  ],
  [
    "Machine Account",
    "An ERC-4337 account with scoped, revocable session permissions.",
  ],
  [
    "Talos Policy",
    "Per-transaction caps, daily budgets, allowlists, and emergency freezes.",
  ],
  [
    "Paymaster",
    "Sponsored gas keeps machines from holding the native gas asset.",
  ],
  [
    "Machine Router + Hook",
    "Registered machines enter a policy-enforced swap path.",
  ],
  [
    "Anamnesis + BurnVault",
    "Tamper-evident action receipts and transparent protocol fee accounting.",
  ],
];
export default function Architecture() {
  return (
    <section id="arch" className="sec">
      <div className="wrap">
        <details className="card architecture">
          <summary>
            <span>
              <span className="cap hot">FOR DEVELOPERS · ARCHITECTURE</span>
              <h3>Eight parts. One machine.</h3>
            </span>
            <span className="cap architecture-toggle">EXPAND DETAILS [+]</span>
          </summary>
          <div className="g">
            {parts.map(([title, body]) => (
              <article className="card" key={title}>
                <h4>{title}</h4>
                <p>{body}</p>
              </article>
            ))}
          </div>
          <p className="preview-note">
            Architecture preview. Elysium fleet contracts are not deployed.
          </p>
          <Link className="btn ghost" href="/docs">
            Read the developer documentation
          </Link>
        </details>
      </div>
    </section>
  );
}
