import parse, {
  Element,
  domToReact,
  type HTMLReactParserOptions,
} from "html-react-parser";
import pages from "@/content/pages.json";
import CostEstimator from "./CostEstimator";
import PilotForm from "./PilotForm";
import Architecture from "./Architecture";
import ForgeMap from "./ForgeMap";
import PageRuntime from "./PageRuntime";
import { WalletButton } from "./Wallet";
import MemoryInspector from './MemoryInspector';
import TokenAddress from './TokenAddress';
import TokenDetails from './TokenDetails';
import { tokenExplorerUrl } from '@/lib/network';

export const routes = Object.keys(pages);
export default function ReferencePage({ path }: { path: string }) {
  if (path === "/map") return <ForgeMap />;
  if (path === '/token') return <TokenDetails />;
  const html = (pages as Record<string, string>)[path];
  const options: HTMLReactParserOptions = {
    replace(node) {
      if (!(node instanceof Element)) return;
      const { id, class: className, href } = node.attribs;
      if (id === "calc") return <CostEstimator />;
      if (id === "pf") return <PilotForm />;
      if (id === "arch") return <Architecture />;
      if (id === 'verify-yourself') return <MemoryInspector />;
      if (path === '/' && node.attribs['data-swarm-card'] === 'token-8') return <article className="card"><span className="cap hot">OFFICIAL TOKEN CONTRACT</span><b style={{ display: 'block', marginBlock: 8 }}>$MECHRA on Elysium</b><a href={tokenExplorerUrl} target="_blank" rel="noopener noreferrer">View official contract ↗</a></article>;
      if (className?.includes("hero-ca-bar")) return <TokenAddress />;
      if (node.name === "button") {
        const textOf = (item: typeof node): string => item.children.map(c => 'data' in c ? c.data : c instanceof Element ? textOf(c) : '').join('');
        const label = textOf(node);
        if (/connect.*wallet/i.test(label))
          return <WalletButton className={className}>{label}</WalletButton>;
      }
      if (node.name === "a" && href?.includes("DEPLOYMENT_PENDING"))
        return (
          <a href="/token" className={className}>
            {domToReact(
              node.children as Parameters<typeof domToReact>[0],
              options,
            )}
          </a>
        );
    },
  };
  return <PageRuntime>{parse(html, options)}</PageRuntime>;
}
