import type { Metadata } from 'next';
import ReferencePage from '@/components/ReferencePage';
export const metadata: Metadata = { title: "Fleet · Settings" };
export default function Page() {
  return <><div className="network-preview"><div className="wrap">ELYSIUM EDITION · UI PREVIEW · Contracts and live services are not deployed.</div></div><ReferencePage path="/fleet/settings" /></>;
}
