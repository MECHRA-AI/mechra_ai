/** Next's segment export uses OS separators on Windows, while browser
 * prefetch URLs use dots. Keep the originals and add portable URL aliases.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('out');let copied=0;
async function aliases(dir,base,prefix){
  for(const entry of await fs.readdir(dir,{withFileTypes:true})){
    const file=path.join(dir,entry.name);const name=prefix+'.'+entry.name;
    if(entry.isDirectory())await aliases(file,base,name);
    else if(entry.name.endsWith('.txt')){await fs.copyFile(file,path.join(base,name));copied++;}
  }
}
async function walk(dir){
  for(const entry of await fs.readdir(dir,{withFileTypes:true})){
    if(!entry.isDirectory()||entry.name==='_next')continue;
    const file=path.join(dir,entry.name);
    if(entry.name.startsWith('__next.'))await aliases(file,dir,entry.name);
    else await walk(file);
  }
}
await walk(root);console.log(`Prepared ${copied} portable prefetch payload aliases.`);
