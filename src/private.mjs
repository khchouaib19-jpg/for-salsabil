// Builds private/For-Salsabil.html: one self-contained file using private/our-song.m4a. Personal copy only, never published.
import fs from 'node:fs';import {execFileSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
const P=f=>fileURLToPath(new URL('../'+f,import.meta.url)),rd=f=>fs.readFileSync(P(f),'utf8'),uri=(f,t)=>`data:${t};base64,`+fs.readFileSync(P(f)).toString('base64');
const cut=(s,a,b,n)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error('marker '+a);return s.slice(0,i)+n+s.slice(j);};
// same audio, only the first and last moments softened so the loop has no click
execFileSync('ffmpeg',['-v','error','-y','-i',P('private/our-song.m4a'),'-af','afade=t=in:d=0.25,afade=t=out:st=26.2:d=1','-c:a','aac','-b:a','160k','-movflags','+faststart',P('private/our-song-loop.m4a')]);
let js=rd('docs/main.js').replace('location.origin+location.pathname',"'https://khchouaib19-jpg.github.io/for-salsabil/'");
const css=rd('docs/styles.css').replace(/url\(fonts\/([\w-]+\.woff2)\)/g,(_,f)=>`url(${uri('docs/fonts/'+f,'font/woff2')})`);
let h=rd('docs/index.html');
h=h.replace('<audio id="oursong"',()=>`<audio id="oursong" src="${uri('private/our-song-loop.m4a','audio/mp4')}"`);
h=h.replace(/<link rel="(preload|apple-touch-icon)"[^>]*>\n?/g,'').replace(/<meta property="og:[^>]*>\n?/g,'').replace('href="icon.svg"',()=>`href="${uri('docs/icon.svg','image/svg+xml')}"`)
 .replace('<link rel="stylesheet" href="styles.css">',()=>`<style>${css}</style>`)
 .replaceAll('media/tulip-picture.webp',uri('docs/media/tulip-picture.webp','image/webp')).replace('media/silk.jpg',uri('docs/media/silk.jpg','image/jpeg')).replace('media/silk.mp4',uri('docs/media/silk.mp4','video/mp4'))
 .replace(/<script src="(\w+)\.js"><\/script>/g,(_,n)=>`<script>${n==='main'?js:rd(`docs/${n}.js`)}</script>`);
if(/youtu|src="(?!data:)/i.test(h))throw Error('external reference left');
fs.writeFileSync(P('private/For-Salsabil.html'),h);console.log((h.length/1e6).toFixed(2)+' MB');
