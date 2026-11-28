'use client';

import { useEffect, useRef, useState } from 'react';
import { contracts, tokenExplorerUrl } from '@/lib/network';

export default function TokenAddress() {
  const [status, setStatus] = useState('COPY');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  async function copy(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(contracts.token);
      setStatus('COPIED');
    } catch {
      setStatus('SELECT ADDRESS TO COPY');
    }
    timer.current = setTimeout(() => setStatus('COPY'), 2500);
  }

  return <div className="hero-ca-bar" title="Official $MECHRA contract on Elysium">
    <div className="hero-ca-left">
      <span className="hero-ca-label">$MECHRA · CA:</span>
      <span className="hero-ca-address" style={{ overflowWrap: 'anywhere', userSelect: 'all' }}>{contracts.token}</span>
    </div>
    <div className="hero-ca-actions">
      <button type="button" className="hero-ca-btn" onClick={copy} aria-label="Copy official MECHRA contract address" aria-live="polite">{status}</button>
      <a className="hero-ca-btn" href={tokenExplorerUrl} target="_blank" rel="noopener noreferrer">EXPLORER ↗</a>
    </div>
  </div>;
}
