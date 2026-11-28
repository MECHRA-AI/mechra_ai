// Keep concrete App Router routes for portable static-export navigation.
import fs from 'node:fs/promises';
import pages from '../src/content/pages.json' with {type:'json'};
for(const route of Object.keys(pages).filter(r=>r!=='/')){
  const dir='src/app'+route;await fs.mkdir(dir,{recursive:true});
  const title=route.slice(1).split('/').map(s=>s[0].toUpperCase()+s.slice(1)).join(' · ');
  await fs.writeFile(dir+'/page.tsx',`import type { Metadata } from 'next';\nimport ReferencePage from '@/components/ReferencePage';\nexport const metadata: Metadata = { title: ${JSON.stringify(title)} };\nexport default function Page() {\n  return <><div className="network-preview"><div className="wrap">ELYSIUM EDITION · UI PREVIEW · Fleet contracts and live fleet services are not deployed.</div></div><ReferencePage path=${JSON.stringify(route)} /></>;\n}\n`);
}
