import type { Metadata } from 'next';
import ReferencePage from '@/components/ReferencePage';
export const metadata: Metadata = { title: "Docs · Quickstart" };
export default function Page() {
  return <><div className="network-preview"><div className="wrap">ELYSIUM EDITION · UI PREVIEW · Contracts and live services are not deployed.</div></div><ReferencePage path="/docs/quickstart" /></>;
}
