import Link from 'next/link';
import brand from '@/content/brand.json';
import { network, tokenExplorerUrl } from '@/lib/network';
import TokenAddress from './TokenAddress';

export default function TokenDetails() {
  return <main className="view on">
    <div className="wrap page" style={{ maxWidth: 1040 }}>
      <Link href="/" className="cap">RETURN TO PROTOCOL HOME</Link>
      <div style={{ marginBlock: '32px' }}>
        <span className="cap hot">OFFICIAL TOKEN REGISTRY · ELYSIUM · CHAIN {network.id}</span>
        <h1 style={{ font: '900 clamp(48px,7vw,84px)/1.05 var(--d)', textTransform: 'uppercase', marginTop: 12 }}>$MECHRA on Elysium</h1>
        <p className="lead" style={{ marginTop: 20 }}>The token for MECHRA’s machine economy. Verify the official contract address before interacting with any token using our name or ticker.</p>
      </div>
      <section className="card" style={{ padding: 28, borderLeft: '4px solid var(--hot)' }}>
        <h2 style={{ font: '900 28px var(--d)', textTransform: 'uppercase', margin: '0 0 16px' }}>Official contract address</h2>
        <TokenAddress />
        <p className="preview-note">Official announcements: <a href={brand.xUrl} target="_blank" rel="noopener noreferrer">{brand.xHandle}</a> and <a href={brand.url}>mechra.xyz</a>. We will never DM you first or ask for your seed phrase.</p>
      </section>
      <div className="g" style={{ marginTop: 28 }}>
        <section className="card"><span className="cap">TOKEN</span><h3 style={{ font: '900 32px var(--d)' }}>$MECHRA</h3><p>The contract address above is the project’s official token identifier.</p></section>
        <section className="card"><span className="cap">NETWORK</span><h3 style={{ font: '900 32px var(--d)' }}>Elysium</h3><p>Chain ID {network.id}. <a href={tokenExplorerUrl} target="_blank" rel="noopener noreferrer">Inspect the contract on the explorer.</a></p></section>
        <section className="card"><span className="cap">FLEET INTEGRATIONS</span><h3 style={{ font: '900 32px var(--d)' }}>Coming next</h3><p>Machine registry, staking, and BurnVault deployments are configured separately. Fleet operations remain in preview.</p></section>
      </div>
      <div className="pills" style={{ marginTop: 28 }}><Link className="btn ghost" href="/docs">Protocol docs</Link><a className="btn ghost" href={brand.xUrl} target="_blank" rel="noopener noreferrer">Follow {brand.xHandle}</a></div>
    </div>
  </main>;
}
