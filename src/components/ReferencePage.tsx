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

export const routes = Object.keys(pages);
export default function ReferencePage({ path }: { path: string }) {
  if (path === "/map") return <ForgeMap />;
  const html = (pages as Record<string, string>)[path];
  const options: HTMLReactParserOptions = {
    replace(node) {
      if (!(node instanceof Element)) return;
      const { id, class: className, href } = node.attribs;
      if (id === "calc") return <CostEstimator />;
      if (id === "pf") return <PilotForm />;
      if (id === "arch") return <Architecture />;
      if (id === 'verify-yourself') return <MemoryInspector />;
      if (className?.includes("hero-ca-bar"))
        return (
          <div className="hero-ca-bar">
            <div className="hero-ca-left">
              <span className="hero-ca-label">$MECHRA · ELYSIUM</span>
              <span className="hero-ca-address">
                CONTRACT DEPLOYMENT PENDING
              </span>
            </div>
            <a className="hero-ca-btn" href="/token">
              TOKEN DETAILS
            </a>
          </div>
        );
      if (node.name === "button") {
        const textOf = (item: typeof node): string => item.children.map(c => 'data' in c ? c.data : c instanceof Element ? textOf(c) : '').join('');
        const label = textOf(node);
        if (/connect.*wallet/i.test(label))
          return <WalletButton className={className}>{label}</WalletButton>;
        if (/TOKEN LIST SCHEMA/i.test(label) && path === '/token') return <details className="card"><summary className="cap" style={{cursor:'pointer'}}>TOKEN LIST SCHEMA</summary><pre style={{whiteSpace:'pre-wrap',marginTop:16}}>{JSON.stringify({name:'MECHRA Elysium',version:{major:1,minor:0,patch:0},tokens:[],extensions:{chainId:99901,status:'deployment-pending'}},null,2)}</pre></details>;
        if (/ADD \$MECHRA TO WALLET/i.test(label) && path === '/token') return <button className="btn ghost" disabled title="Elysium token deployment pending">TOKEN DEPLOYMENT PENDING</button>;
        if (/COPY ADDRESS|ADD ELYSIUM|COPY$/i.test(label) && path === "/token")
          return <span className="cap hot">DEPLOYMENT PENDING</span>;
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
