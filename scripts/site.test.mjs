import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {parseDocument} from 'htmlparser2';
import pages from '../src/content/pages.json' with {type:'json'};
const routes=Object.keys(pages);
const output=path.resolve('out');
const walk=(node,fn)=>{fn(node);for(const child of node.children||[])walk(child,fn);};
const fileFor=route=>route==='/'?path.join(output,'index.html'):path.join(output,route.slice(1)+'.html');
test('all 22 source routes export and identify the Elysium edition',async()=>{
  assert.equal(routes.length,22);
  for(const route of routes){const html=await fs.readFile(fileFor(route),'utf8');assert.match(html,/ELYSIUM|Elysium/,route);assert.doesNotMatch(html,/robinhood|46630|\b4663\b/i,route);}
});
test('rendered internal page links and local assets resolve',async()=>{
  const failures=[];
  for(const route of routes){const html=await fs.readFile(fileFor(route),'utf8');const doc=parseDocument(html);const targets=[];
    walk(doc,node=>{const a=node.attribs;if(!a)return;if(node.name==='a'&&a.href?.startsWith('/'))targets.push([a.href,'link']);if(['script','img','link'].includes(node.name)){const uri=a.src||a.href;if(uri?.startsWith('/'))targets.push([uri,'asset']);}});
    for(const [uri,type] of targets){const pathname=uri.split(/[?#]/)[0];if(!pathname)continue;const options=type==='link'?[fileFor(pathname),path.join(output,pathname.slice(1))]:[path.join(output,pathname.slice(1))];let exists=false;for(const f of options){try{await fs.access(f);exists=true;break;}catch{}}if(!exists)failures.push(`${route} → ${uri}`);}
  }
  assert.deepEqual([...new Set(failures)],[]);
});
test('hero and account views do not expose original-chain deployed addresses',async()=>{
  for(const route of ['/','/token','/fleet','/stake','/burn']){const html=await fs.readFile(fileFor(route),'utf8');assert.doesNotMatch(html,/0x3B6E95B2|0x3b9905a7/i);assert.match(html,/PREVIEW|pending|PENDING/i);}
});
test('Next.js browser prefetch payload URLs resolve on static hosting',async()=>{
  for(const route of routes.filter(r=>r!=='/')){
    await fs.access(path.join(output,route.slice(1),'__next.'+route.slice(1).replaceAll('/','.')+'.__PAGE__.txt'));
  }
});

test('homepage and token page publish the exact official CA and matching explorer link',async()=>{
  const address='0xB1BB14B077690995cDcA7EE3886f15415A72ad52';
  for(const route of ['/','/token']){
    const html=await fs.readFile(fileFor(route),'utf8');
    assert.ok(html.includes(address),route);
    assert.ok(html.includes(`href="https://elysium.kinetiq.xyz/address/${address}"`),route);
    assert.ok(html.includes('Copy official MECHRA contract address'),route);
    assert.doesNotMatch(html,/CONTRACT DEPLOYMENT PENDING|TOKEN DEPLOYMENT PENDING/);
  }
});
