"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { network } from "@/lib/network";

type Provider = {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
  on?: (event: string, listener: (...args: unknown[]) => void) => void;
  removeListener?: (
    event: string,
    listener: (...args: unknown[]) => void,
  ) => void;
};
declare global {
  interface Window {
    ethereum?: Provider;
  }
}
const WalletContext = createContext({ address: "", open: () => {} });
export const useWallet = () => useContext(WalletContext);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [address, setAddress] = useState("");
  const [opened, setOpened] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (opened) dialog.current?.showModal();
    else dialog.current?.close();
  }, [opened]);
  useEffect(() => {
    const provider = window.ethereum;
    const changed = (accounts: unknown) =>
      setAddress(Array.isArray(accounts) ? String(accounts[0] || "") : "");
    provider?.on?.("accountsChanged", changed);
    return () => provider?.removeListener?.("accountsChanged", changed);
  }, []);
  async function connect() {
    const provider = window.ethereum;
    if (!provider) {
      setError(
        "No browser wallet detected. Install MetaMask, Rabby, or another EVM wallet, then reload.",
      );
      return;
    }
    setPending(true);
    setError("");
    try {
      const accounts = (await provider.request({
        method: "eth_requestAccounts",
      })) as string[];
      const chain = await provider.request({ method: "eth_chainId" });
      if (chain !== network.hexId) {
        try {
          await provider.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: network.hexId }],
          });
        } catch (e) {
          if ((e as { code?: number }).code !== 4902) throw e;
          await provider.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: network.hexId,
                chainName: network.name,
                nativeCurrency: network.nativeCurrency,
                rpcUrls: [network.rpcUrl],
                blockExplorerUrls: [network.explorerUrl],
              },
            ],
          });
        }
      }
      setAddress(accounts[0] || "");
      setOpened(false);
    } catch (e) {
      setError(
        (e as { code?: number }).code === 4001
          ? "Connection cancelled in your wallet."
          : e instanceof Error
            ? e.message
            : "Unable to connect wallet.",
      );
    } finally {
      setPending(false);
    }
  }
  return (
    <WalletContext.Provider value={{ address, open: () => setOpened(true) }}>
      {children}
      <dialog
        ref={dialog}
        className="forge-dialog"
        onCancel={() => setOpened(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpened(false);
        }}
      >
        <button
          className="dialog-close"
          aria-label="Close wallet dialog"
          onClick={() => setOpened(false)}
        >
          ×
        </button>
        <span className="cap hot">ELYSIUM · CHAIN {network.id}</span>
        <h3>{address ? "Wallet connected." : "Connect to the forge."}</h3>
        <p>
          {address ||
            "Connect your browser wallet to explore the Elysium experience."}
        </p>
        <p className="preview-note">
          Fleet contract deployment is pending. Fleet management, staking, and burns
          are previews.
        </p>
        {error && (
          <p role="alert" className="wallet-error">
            {error}
          </p>
        )}
        <div className="dialog-actions">
          {address ? (
            <button
              className="btn ghost"
              onClick={() => {
                setAddress("");
                setOpened(false);
              }}
            >
              Disconnect from site
            </button>
          ) : (
            <button className="btn" disabled={pending} onClick={connect}>
              {pending ? "Waiting for wallet…" : "Browser wallet"}
            </button>
          )}
          <button className="btn ghost" onClick={() => setOpened(false)}>
            Keep exploring
          </button>
        </div>
      </dialog>
    </WalletContext.Provider>
  );
}

export function WalletButton({
  className = "btn ghost",
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  const { address, open } = useWallet();
  return (
    <button type="button" className={className} onClick={open}>
      {address
        ? `${address.slice(0, 6)}…${address.slice(-4)}`
        : children || "Connect wallet"}
    </button>
  );
}
