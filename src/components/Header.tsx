"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { WalletButton } from "./Wallet";
import brand from '@/content/brand.json';

const links = [
  ["/#rules", "Protocol"],
  ["/#tiers", "Tiers"],
  ["/token", "$MECHRA"],
  ["/map", "Map"],
  ["/passport", "Passport"],
  ["/anamnesis", "Memory"],
  ["/partners", "Partners"],
  ["/fleet", "Fleet Pro"],
  ["/stake", "Stake"],
  ["/burn", "Burn"],
  ["/docs", "Docs"],
];
export const themes = [
  "light",
  "dark",
  "brass",
  "ash",
  "maiden",
  "sage",
  "slag",
  "ledger",
  "volt",
  "aurum",
  "abyss",
  "ichor",
  "hazard",
  "receipt",
  "phosphor",
  "pcb",
  "chart",
  "verdigris",
  "velvet",
  "mission",
  "drafting",
  "copper",
  "ticker",
  "switchboard",
  "hologram",
  "marble",
  "cleanroom",
  "flir",
  "quench",
  "corten",
  "lemnia",
];
export default function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [theme, setTheme] = useState("light");
  const picker = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    setMenu(false);
  }, [path]);
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || "light");
  }, []);
  useEffect(() => {
    if (!menu) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [menu]);
  function choose(value: string) {
    setTheme(value);
    document.documentElement.dataset.theme = value;
    document.documentElement.style.colorScheme = [
      "dark",
      "abyss",
      "ichor",
      "phosphor",
      "pcb",
      "verdigris",
      "velvet",
      "mission",
      "switchboard",
      "hologram",
      "flir",
      "quench",
    ].includes(value)
      ? "dark"
      : "light";
    try {
      localStorage.setItem("heph-theme", value);
    } catch {}
    picker.current?.close();
  }
  return (
    <>
      <header id="hd" className={`heph-header ${menu ? "open" : ""}`}>
        <div className="wrap">
          <Link href="/" className="logo" aria-label="MECHRA home">
            <div className="logo-badge">
              <img
                src="/brand/heph-mark.png"
                width="24"
                height="24"
                alt=""
                className="logo-mark"
              />
            </div>
            <span>MECHRA</span>
          </Link>
          <nav
            id="nv"
            className={`heph-nav ${menu ? "open" : ""}`}
            aria-label="Main navigation"
          >
            {links.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenu(false)}
                aria-current={path === href ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
            <a href={brand.xUrl} target="_blank" rel="noopener noreferrer" aria-label={`Follow ${brand.xHandle} on X`}>X</a>
          </nav>
          <div className="acts">
            <WalletButton />
            <Link className="btn apply" href="/pilot">
              Apply for pilot
            </Link>
            <button
              className="btn-icon theme-toggle"
              aria-label="Select visual theme"
              onClick={() => picker.current?.showModal()}
            >
              <span className="theme-dots">
                <i />
                <i />
                <i />
              </span>
            </button>
            <button
              className="burger"
              aria-label="Toggle navigation menu"
              aria-expanded={menu}
              aria-controls="nv"
              onClick={() => setMenu((v) => !v)}
            >
              ≡
            </button>
          </div>
        </div>
      </header>
      {menu && (
        <button
          className="mobile-backdrop"
          aria-label="Close navigation"
          onClick={() => setMenu(false)}
        />
      )}
      <dialog
        ref={picker}
        className="forge-dialog theme-dialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) picker.current?.close();
        }}
      >
        <button
          className="dialog-close"
          aria-label="Close theme picker"
          onClick={() => picker.current?.close()}
        >
          ×
        </button>
        <span className="cap hot">THE FINISHING SHOP</span>
        <h3>Choose your material.</h3>
        <p>The same forge. A different atmosphere.</p>
        <div className="theme-options">
          {themes.map((t) => (
            <button
              key={t}
              data-theme={t}
              className="theme-option"
              aria-pressed={t === theme}
              onClick={() => choose(t)}
            >
              <span className="theme-swatch">
                <i />
                <i />
                <i />
              </span>
              {t}
              {t === theme && <span aria-hidden="true"> ✓</span>}
            </button>
          ))}
        </div>
      </dialog>
    </>
  );
}
