import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';

const root=resolve('dist');
const port=Number(process.env.PORT||8080);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8','.xml':'application/xml'};
http.createServer(async(req,res)=>{
  try {
    const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    let target=resolve(root,'.'+path);
    if(target!==root&&!target.startsWith(root+sep)){res.writeHead(403).end();return;}
    try{if((await stat(target)).isDirectory())target=resolve(target,'index.html');}catch{target=resolve(root,'404.html');res.statusCode=404;}
    res.setHeader('Content-Type',types[extname(target)]||'application/octet-stream');
    res.setHeader('X-Robots-Tag','noindex, nofollow, noarchive');
    res.end(await readFile(target));
  }catch{res.writeHead(400).end('Bad request');}
}).listen(port,'127.0.0.1',()=>console.log(`COVA preview: http://127.0.0.1:${port}`));
