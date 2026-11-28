"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { useWallet } from "./Wallet";
const pillars = [
  [
    "A passport",
    "Every machine gets a verifiable onchain identity, tied to the chip inside it.",
    "verifiable hardware ID · ERC-8004",
  ],
  [
    "A capped wallet",
    "The operator sets per-transaction and daily limits. The machine cannot spend beyond them.",
    "session keys · ERC-4337",
  ],
  [
    "A kill switch",
    "Freeze one machine or an entire fleet in a single transaction.",
    "operator control · Talos policy",
  ],
  [
    "A machine pool",
    "Only registered machines enter. Every swap passes identity, policy, freeze, and reputation checks.",
    "Uniswap v4 · HephHook architecture",
  ],
];
export default function PageRuntime({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const { open } = useWallet();
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cards = el.querySelectorAll<HTMLElement>("[data-tilt]");
    const tilt = (event: PointerEvent) => {
      if (reduced || event.pointerType === "touch") return;
      const card = event.currentTarget as HTMLElement;
      const r = card.getBoundingClientRect();
      card.style.transform = `perspective(900px) rotateX(${(-(event.clientY - r.top - r.height / 2) / r.height) * 5}deg) rotateY(${((event.clientX - r.left - r.width / 2) / r.width) * 5}deg)`;
    };
    const reset = (event: PointerEvent) => {
      (event.currentTarget as HTMLElement).style.transform = "";
    };
    cards.forEach((card) => {
      card.addEventListener("pointermove", tilt);
      card.addEventListener("pointerleave", reset);
    });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
      },
      { threshold: 0.06 },
    );
    el.querySelectorAll(".sec h2,.sec .g,.sec .lead,.road,.cta h2").forEach(
      (node) => {
        if (!reduced) node.classList.add("reveal-on-scroll");
        observer.observe(node);
      },
    );
    let lastPillar = -1;
    const scroll = () => {
      const section = el.querySelector<HTMLElement>("#forge");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(
          0.999,
          (-rect.top + 80) / Math.max(1, section.offsetHeight - innerHeight),
        ),
      );
      const index = Math.floor(progress * 4);
      const bar = section.querySelector<HTMLElement>(".bar i");
      if (bar) bar.style.width = `${progress * 100}%`;
      if (index !== lastPillar) {
        lastPillar = index;
        for (const [id, text] of [
          ["pk", `PILLAR 0${index + 1} OF 04`],
          ["pt", pillars[index][0]],
          ["pp", pillars[index][1]],
          ["pn", pillars[index][2]],
        ]) {
          const node = el.querySelector("#" + id);
          if (node) node.textContent = text;
        }
      }
    };
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    const move = (event: PointerEvent) => {
      document.documentElement.style.setProperty(
        "--mx",
        `${(event.clientX / innerWidth) * 100}%`,
      );
      document.documentElement.style.setProperty(
        "--my",
        `${(event.clientY / innerHeight) * 100}%`,
      );
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pointermove", move);
      cards.forEach((card) => {
        card.removeEventListener("pointermove", tilt);
        card.removeEventListener("pointerleave", reset);
      });
    };
  }, []);
  async function click(event: React.MouseEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    const button = target.closest("button");
    if (!button) return;
    const text = button.textContent?.trim() || "";
    if (/connect.*wallet/i.test(text)) {
      open();
      return;
    }
    if (/copy/i.test(text)) {
      const container = button.closest(
        ".terminal-shell,pre,.code,.card,.panel",
      );
      const content = container
        ?.querySelector("pre,code,.terminal-shell-body")
        ?.textContent?.trim();
      if (content) {
        try {
          await navigator.clipboard.writeText(content);
          const old = button.innerHTML;
          button.textContent = "COPIED";
          setTimeout(() => {
            button.innerHTML = old;
          }, 1600);
        } catch {
          button.textContent = "COPY UNAVAILABLE";
        }
      }
      return;
    }
    if (
      button.classList.contains("pill") &&
      button.parentElement?.getAttribute("role") === "tablist"
    ) {
      button.parentElement
        .querySelectorAll("button")
        .forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      const terminal = root.current?.querySelector(".terminal-shell-body");
      if (terminal) {
        if (!terminal.getAttribute("data-original"))
          terminal.setAttribute("data-original", terminal.textContent || "");
        terminal.textContent = text.includes("Python")
          ? "pip install heph-forge\n# Elysium adapter: deployment configuration pending"
          : text.includes("ROS2")
            ? "# ROS2 Humble / Iron\nros2 run heph_forge machine_node --ros-args -p chain_id:=99901"
            : terminal.getAttribute("data-original");
      }
      return;
    }
    if (/simulate init/i.test(text)) {
      const terminal = root.current?.querySelector(".terminal-shell-body");
      if (terminal)
        terminal.textContent =
          "[PREVIEW] Hardware key check → Machine identity → Elysium configuration\nContract deployment pending. No transaction submitted.";
      return;
    }
    if (
      /run check|notify me|start recording/i.test(text)
    ) {
      const id = "preview-action-status";
      let status = root.current?.querySelector("#" + id);
      if (!status) {
        status = document.createElement("p");
        status.id = id;
        status.setAttribute("role", "status");
        status.className = "preview-note";
        button.parentElement?.appendChild(status);
      }
      status.textContent =
        "This integration requires the Elysium deployment. Explore the reference protocol in Docs.";
    }
  }
  return (
    <div ref={root} className="page-runtime" onClick={click} onSubmit={event=>{event.preventDefault();const form=event.target as HTMLFormElement;if(form.id==='pf')return;let status=form.querySelector('[role="status"]');if(!status){status=document.createElement('p');status.setAttribute('role','status');status.className='preview-note';form.append(status);}status.textContent='Submissions open after the Elysium deployment. Your details have not been sent.';}}>
      {children}
    </div>
  );
}
