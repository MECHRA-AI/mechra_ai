import http from 'node:http';
import path from 'node:path';
import fs from 'node:fs/promises';
const root=path.resolve('out');
const port=Number(process.env.PORT||3000);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.ico':'image/x-icon','.svg':'image/svg+xml','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};
http.createServer(async(req,res)=>{
  try{
    let pathname;try{pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400).end();return;}
    if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405).end();return;}
    const candidate=path.resolve(root,'.'+pathname);
    if(candidate!==root&&!candidate.startsWith(root+path.sep)){res.writeHead(403).end();return;}
    const choices=pathname==='/'?[path.join(root,'index.html')]:[candidate,candidate+'.html',path.join(candidate,'index.html')];
    let file,data;for(const choice of choices){try{data=await fs.readFile(choice);file=choice;break;}catch{}}
    if(!file){res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(req.method==='HEAD'?undefined:await fs.readFile(path.join(root,'404.html')));return;}
    res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:data);
  }catch{res.writeHead(500).end('Unable to serve this page.');}
}).listen(port,'127.0.0.1',()=>console.log(`HEPH Elysium: http://127.0.0.1:${port}`));
