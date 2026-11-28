// Port the reference's procedural Three.js scene into a normal React component.
import fs from 'node:fs/promises';
import ts from 'typescript';
const layout = await fs.readFile('reference/layout-e81d519570263ca7.js', 'utf8');
let scene = layout.slice(layout.indexOf('let d=function(e)'), layout.indexOf('},45797:'));
const names = { Q1f:'Color', FV:'ACESFilmicToneMapping', QP0:'PCFSoftShadowMap', Z58:'Scene', ubm:'PerspectiveCamera', dth:'HemisphereLight', ZyN:'DirectionalLight', YJl:'Group', q2:'ShadowMaterial', bdM:'PlaneGeometry', eaF:'Mesh', LoY:'BufferGeometry', THS:'BufferAttribute', 'BH$':'PointsMaterial', EZo:'AdditiveBlending', ONl:'Points', GOR:'CanvasTexture', 'er$':'SRGBColorSpace', jf0:'NoColorSpace', _4j:'MeshStandardMaterial', iNn:'BoxGeometry', Pq0:'Vector3' };
scene = scene.replace(/\bl\.([\w$]+)/g, (all, name) => { if (!names[name]) throw Error('Unknown Three symbol: '+name); return 'THREE.'+names[name]; });
scene = scene.replace('function g(){let e=(0,n.usePathname)(),t=(0,o.useRef)(null),a="/"===e;return((0,o.useEffect)', 'export default function MoltenScene(){const t=useRef(null);const a=true;return(useEffect');
scene = scene.replaceAll('new i.JeP', 'new THREE.WebGLRenderer');
scene = scene.replace(',a)?(0,r.jsx)("canvas",{id:"gl",ref:t,className:"swarm-bg-target","aria-hidden":"true"}):null}', '),<canvas id="gl" ref={t} className="swarm-bg-target swarm-revealed" aria-hidden="true" />)}');
// The scene reads the same normalized narrative progress as the source.
scene = scene.replace('let t=window.HEPH||{};', `const section=document.querySelector('#forge');const start=section?section.getBoundingClientRect().top+window.scrollY:window.innerHeight*3;const duration=section?section.offsetHeight-window.innerHeight:window.innerHeight*3;const end=start+duration;let t={f:Math.max(0,Math.min(1,(window.scrollY-start)/Math.max(1,duration))),after:Math.max(0,Math.min(1,(window.scrollY-end)/window.innerHeight)),on:!document.hidden};`);
const prefix = `'use client';\nimport {useEffect,useRef} from 'react';\nimport * as THREE from 'three';\nconst s={YD:()=>document.documentElement.dataset.theme,g4:()=>['dark','abyss','ichor','phosphor','pcb','verdigris','velvet','mission','switchboard','hologram','flir','quench'].includes(document.documentElement.dataset.theme),yY:()=>({tier:{Gold:'#b47818'}})};\n`;
const source = prefix + scene;
const formatted = ts.createPrinter().printFile(ts.createSourceFile('MoltenScene.jsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JSX));
await fs.writeFile('src/components/MoltenScene.jsx', formatted);
console.log('Ported the original textured stone geometry and scroll transformations.');

