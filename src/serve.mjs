// Local preview server: node src/serve.mjs [port]
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../docs',import.meta.url)),T={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',webp:'image/webp',woff2:'font/woff2',mp4:'video/mp4',m4a:'audio/mp4'};
http.createServer((q,s)=>{let f=path.join(root,decodeURIComponent(q.url.split('?')[0]));if(!f.startsWith(root))return s.writeHead(403).end();if(f.endsWith(path.sep))f+='index.html';
 fs.stat(f,(e,st)=>{if(e||!st.isFile())return s.writeHead(404).end();const h={'content-type':T[f.split('.').pop()]||'application/octet-stream','accept-ranges':'bytes','cache-control':'no-store'},m=/bytes=(\d+)-(\d*)/.exec(q.headers.range||'');
  if(m){const a=+m[1],b=m[2]?+m[2]:st.size-1;s.writeHead(206,{...h,'content-range':`bytes ${a}-${b}/${st.size}`,'content-length':b-a+1});fs.createReadStream(f,{start:a,end:b}).pipe(s);}else{s.writeHead(200,{...h,'content-length':st.size});fs.createReadStream(f).pipe(s);}});}).listen(+process.argv[2]||4189,'127.0.0.1');
