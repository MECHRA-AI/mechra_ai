import type { Metadata } from 'next';
import ReferencePage from '@/components/ReferencePage';
export const metadata: Metadata = { title: "Changelog" };
export default function Page() {
  return <><div className="network-preview"><div className="wrap">ELYSIUM EDITION · UI PREVIEW · Fleet contracts and live fleet services are not deployed.</div></div><ReferencePage path="/changelog" /></>;
}
