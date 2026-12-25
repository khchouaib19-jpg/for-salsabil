// Draws the plush envelope (original artwork) and saves each moving piece as a transparent PNG.
// node src/letter/render_envelope.mjs <outDir>   then convert to webp with ffmpeg/PIL
import fs from 'node:fs'; import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const out=process.argv[2], W=800,H=1080;
const fur='data:image/png;base64,'+fs.readFileSync(new URL('./fur-tile.png',import.meta.url)).toString('base64');
// scalloped edge between two points
const lace=(a,b,n)=>{const dx=(b[0]-a[0])/n,dy=(b[1]-a[1])/n,r=Math.hypot(dx,dy)*.56;return Array.from({length:n},()=>`a${r} ${r} 0 0 1 ${dx} ${dy}`).join('');};
const top=`M0 0 H${W} V26 ${lace([W,26],[W/2+40,585],8)} a48 48 0 0 1 -80 0 ${lace([W/2-40,585],[0,26],8)}Z`;
const bottom=`M0 ${H} V${H-26} ${lace([0,H-26],[W/2-40,510],8)} a48 48 0 0 1 80 0 ${lace([W/2+40,510],[W,H-26],8)} V${H}Z`;
const left=`M0 0 H10 ${lace([10,0],[395,H/2-36],8)} a44 44 0 0 1 0 72 ${lace([395,H/2+36],[10,H],8)} H0Z`;
const tulip=(x,y,s,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" class="${c}"><path class="stem" d="M0 20C-4 55 6 80 0 118"/><path class="leaf" d="M0 104C-34 96-46 62-42 36C-20 50-4 74 0 104Z"/><path class="leaf" d="M1 112C30 106 46 78 44 52C22 62 6 84 1 112Z"/><path class="pet2" d="M-15-34C-6-50 6-50 15-34L8 6H-8Z"/><path class="pet" d="M0 26C-32 26-38-8-27-40C-10-32 2-12 0 26Z"/><path class="pet" d="M0 26C32 26 38-8 27-40C10-32-2-12 0 26Z"/></g>`;
const heart=(x,y,s,r=0)=>`<path class="heart" transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 14C-24-2-18-20-8-20C-3-20 0-16 0-12C0-16 3-20 8-20C18-20 24-2 0 14Z"/>`;
const vine=d=>`<path class="vine" d="${d}"/>`;
const deco={
 top:tulip(400,250,1.15,180,'p')+tulip(290,205,.85,150,'l')+tulip(510,205,.85,210,'l')+heart(400,400,1.5)+heart(345,350,.8,-15)+heart(455,350,.8,15)+vine('M130 70C190 150 240 90 290 110S360 80 400 70S470 90 510 110S610 150 670 70')+heart(160,62,.8)+heart(640,62,.8),
 bottom:vine('M130 1010C190 930 240 990 290 970S360 1000 400 1010S470 1000 510 970S610 930 670 1010')+heart(160,1018,.8)+heart(640,1018,.8)+heart(400,962,1.1),
 left:tulip(150,470,1.1,100,'p')+tulip(140,610,.9,60,'l')+heart(262,540,1.4,-90)+vine('M50 240C120 300 60 360 110 410')+vine('M50 840C120 780 60 720 110 670')+heart(60,220,.9)+heart(60,866,.9)
};
const svg=(d,art,lining,flip)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>
<pattern id="fur" width="190" height="182" patternUnits="userSpaceOnUse"><image href="${fur}" width="190" height="182" preserveAspectRatio="none"/></pattern>
<pattern id="dots" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M16 22C4 14 8 6 12 6Q15 6 16 10Q17 6 20 6C24 6 28 14 16 22Z" fill="#fff" opacity=".5"/><path transform="translate(32 32)" d="M16 22C4 14 8 6 12 6Q15 6 16 10Q17 6 20 6C24 6 28 14 16 22Z" fill="#fff" opacity=".5"/></pattern>
<linearGradient id="sheen" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".34"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#b4506f" stop-opacity=".2"/></linearGradient>
<linearGradient id="satin" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e6d6f5"/><stop offset=".5" stop-color="#cdb4e8"/><stop offset="1" stop-color="#dcc6f0"/></linearGradient>
<filter id="puff" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="b"/><feSpecularLighting in="b" surfaceScale="4" specularConstant=".55" specularExponent="16" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="48"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s"/><feDropShadow in="SourceGraphic" dx="1.500" dy="3" stdDeviation="2.500" flood-color="#8d3553" flood-opacity=".45" result="d"/><feMerge><feMergeNode in="d"/><feMergeNode in="s"/></feMerge></filter>
<filter id="lift" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="6" stdDeviation="9" flood-color="#7c2f4a" flood-opacity=".5"/></filter>
<clipPath id="c"><path d="${d}"/></clipPath></defs>
<style>.stem,.vine{fill:none;stroke:#fff3e6;stroke-width:6;stroke-linecap:round;stroke-dasharray:9 5}.vine{stroke-width:5}.leaf{fill:#f7dcd0;stroke:#fff3e6;stroke-width:3}.p .pet{fill:#ee86a6}.p .pet2{fill:#dd6a8f}.l .pet{fill:#c3a3e2}.l .pet2{fill:#a985cf}.pet,.pet2{stroke:#fff3e6;stroke-width:3}.heart{fill:#ee86a6;stroke:#fff3e6;stroke-width:2.500}</style>
<g ${flip?`transform="translate(${W} 0) scale(-1 1)"`:''} filter="url(#lift)"><path d="${d}" fill="${lining?'url(#satin)':'url(#fur)'}"/>${lining?`<path d="${d}" fill="url(#dots)"/>`:''}<path d="${d}" fill="url(#sheen)"/>
<g clip-path="url(#c)"><path d="${d}" fill="none" stroke="#fff3e6" stroke-width="13"/><path d="${d}" fill="none" stroke="#d3a75c" stroke-width="3.500"/><path d="${d}" fill="none" stroke="#fff3e6" stroke-width="42" stroke-dasharray="0" opacity="0"/></g>
${lining?'':`<g filter="url(#puff)">${art}</g>`}</g></svg>`;
const seal=`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="-150 -150 300 300"><defs><radialGradient id="w" cx=".35" cy=".3"><stop stop-color="#ffc3d4"/><stop offset=".6" stop-color="#ee86a6"/><stop offset="1" stop-color="#d4618a"/></radialGradient>
<filter id="e" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="4" result="b"/><feSpecularLighting in="b" surfaceScale="6" specularConstant=".7" specularExponent="18" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="45"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s"/><feDropShadow in="SourceGraphic" dx="1" dy="6" stdDeviation="6" flood-color="#6d2440" flood-opacity=".5" result="d"/><feMerge><feMergeNode in="d"/><feMergeNode in="s"/></feMerge></filter></defs>
<path filter="url(#e)" fill="url(#w)" d="M-8-118C40-128 62-104 88-86C118-64 116-36 120-4C126 34 104 62 84 84C60 112 26 112-4 118C-44 124-66 100-90 78C-120 50-112 24-120-8C-124-46-98-66-78-88C-56-112-36-112-8-118Z"/>
<circle r="86" fill="#e57a9c" stroke="#ffd0dc" stroke-width="4" opacity=".75"/>
<g filter="url(#e)" fill="#ffe3ea"><path d="M-6 14C-20 40-34 54-46 62L-30 62L-24 74C-10 58 0 38 4 16Z"/><path d="M6 14C20 40 34 54 46 62L30 62L24 74C10 58 0 38-4 16Z"/><path d="M-6 0C-30-34-58-44-68-34C-78-20-76 20-66 32C-54 40-28 26-6 6Z"/><path d="M6 0C30-34 58-44 68-34C78-20 76 20 66 32C54 40 28 26 6 6Z"/><rect x="-14" y="-15" width="28" height="34" rx="12" fill="#fff3e6"/></g></svg>`;
const jobs={top:svg(top,deco.top),bottom:svg(bottom,deco.bottom),left:svg(left,deco.left),right:svg(left,deco.left,0,1),
 'top-in':svg(top,'',1),'bottom-in':svg(bottom,'',1),'left-in':svg(left,'',1),'right-in':svg(left,'',1,1),seal};
const b=await chromium.launch(),p=await b.newPage({viewport:{width:W,height:H}});
for(const [n,s] of Object.entries(jobs)){await p.setContent(`<style>*{margin:0}svg{display:block}</style>${s}`);await p.waitForTimeout(150);await (await p.$('svg')).screenshot({path:`${out}/${n}.png`,omitBackground:true});}
await b.close();
