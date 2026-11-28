import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import brand from "@/content/brand.json";
import { WalletProvider } from "@/components/Wallet";
import "@/styles/reference.css";
import "@/styles/app.css";

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  applicationName: brand.name,
  title: {
    default: "MECHRA · Money for Physical AI on Elysium",
    template: "%s · MECHRA Elysium",
  },
  description:
    "An Elysium edition of MECHRA. Wallets for robots, drones, and EV chargers, with machine identity, hard spending limits, and operator control.",
  openGraph: {
    siteName: brand.name,
    title: `${brand.name} · Money for Physical AI on Elysium`,
    description: 'Machine wallets, identity, and spending policies on Elysium. Powered by $MECHRA.',
    type: 'website',
    images: [{ url: brand.tokenImage, width: 1254, height: 1254, alt: 'MECHRA token logo' }],
  },
  twitter: {
    card: 'summary',
    images: [brand.tokenImage],
    site: brand.xHandle,
    creator: brand.xHandle,
    title: `${brand.name} · Money for Physical AI on Elysium`,
    description: 'Machine wallets, identity, and spending policies on Elysium. Powered by $MECHRA.',
  },
  icons: {
    icon: [
      { url: '/brand/mechra-icon-32.png', type: 'image/png', sizes: '32x32' },
      { url: '/brand/mechra-icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/brand/mechra-icon-32.png',
    apple: { url: '/brand/mechra-apple-touch-icon.png', sizes: '180x180' },
  },
  robots: { index: false, follow: false },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
const themeInit = `try{var t=localStorage.getItem('heph-theme')||'light';if(/^[a-z]+$/.test(t)){document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=['dark','abyss','ichor','phosphor','pcb','verdigris','velvet','mission','switchboard','hologram','flir','quench'].includes(t)?'dark':'light';}}catch(e){}`;
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <div className="spot" aria-hidden="true" />
        <div className="grain" aria-hidden="true" />
        <WalletProvider>
          <Header />
          <div id="main-content">{children}</div>
          <footer className="heph-footer">
            <div className="wrap">
              <div className="footer-row">
                <span className="footer-brand">
                  <img
                    src={brand.tokenImage}
                    width="20"
                    height="20"
                    alt=""
                  />
                  MECHRA · Money for Physical AI · © 2026
                </span>
                <div>
                  {[
                    ["/docs", "Docs"],
                    ["/anamnesis", "Anamnesis"],
                    ["/token", "Token"],
                    ["/pilot", "Pilot"],
                    ["/stake", "Stake"],
                    ["/legal", "Legal"],
                    ["/changelog", "Changelog"],
                    ["/roadmap", "Roadmap"],
                  ].map(([href, label]) => (
                    <Link href={href} key={href}>
                      {label}
                    </Link>
                  ))}
                  <a href={brand.xUrl} target="_blank" rel="noopener noreferrer" aria-label={`Follow ${brand.xHandle} on X`}>X</a>
                </div>
              </div>
              <div className="footer-row footer-meta">
                <span>ELYSIUM · CHAIN 99901 · PREVIEW EDITION</span>
                <span>Signed on the chip. Settled on the chain.</span>
              </div>
            </div>
          </footer>
        </WalletProvider>
      </body>
    </html>
  );
}
