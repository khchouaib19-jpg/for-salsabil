/* Original artwork, drawn as inline SVG. Loulou is a blush-pink lop-eared bunny made for this letter. */
(() => {
const HEART='M50 88C20 64 2 46 2 26C2 10 14 2 26 2C37 2 46 8 50 18C54 8 63 2 74 2C86 2 98 10 98 26C98 46 80 64 50 88Z';
const heart=`<svg viewBox="0 0 100 90"><path d="${HEART}" fill="var(--h,#e5395b)"/><path d="M18 30C17 19 23 13 32 13" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="6" stroke-linecap="round"/></svg>`;
const loop='<path d="M98 52C72 10 24 2 11 20C2 36 4 72 17 86C33 98 76 80 98 60Z" fill="#ff9dbb"/><path d="M98 52C72 10 24 2 11 20C32 22 70 36 98 56Z" fill="#ffc0d3"/><path d="M92 56C70 52 50 54 34 62M90 52C74 40 60 34 46 32" fill="none" stroke="#e8648b" stroke-width="3" stroke-linecap="round" opacity=".55"/>';
const tail='<path d="M94 56C82 84 64 106 42 124L68 119L79 132C94 108 102 84 105 60Z" fill="#f583a6"/>';
const mir=(s,w=200)=>`<g transform="translate(${w} 0) scale(-1 1)">${s}</g>`;
const bowIn=`<g class="tails">${tail}${mir(tail)}</g><g class="loop l">${loop}</g>${mir(`<g class="loop r">${loop}</g>`)}<ellipse cx="100" cy="56" rx="15" ry="17" fill="#ef6f96"/><path d="M93 48c4-4 9-4 12-1" stroke="#ffd5e1" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const bow=`<svg viewBox="0 0 200 134">${bowIn}</svg>`;

/* ---- Loulou ---- */
const ear='<path d="M88 62C62 34 22 56 15 104C10 146 24 184 46 180C68 175 70 130 90 92Z" fill="#ffc2d2"/><path d="M72 72C48 62 30 88 27 116C25 144 32 166 44 163C56 159 58 122 72 92Z" fill="#ff9fb9"/>';
const daisy=`<g transform="translate(166 66)"><g class="spin">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-11" rx="7.500" ry="10" fill="#fffaf4" transform="rotate(${a})"/>`).join('')}</g><circle r="6" fill="#ffc65c"/></g>`;
const face=`<ellipse cx="120" cy="114" rx="70" ry="60" fill="#ffd3de"/>
<path d="M112 57C110 44 118 40 121 48C125 38 134 44 129 57Z" fill="#ffd3de"/>
<path d="${HEART}" fill="#ff9fb9" transform="translate(112 70) scale(.16)"/>
<ellipse cx="78" cy="134" rx="15" ry="10" fill="#ff8fae" opacity=".7"/><ellipse cx="162" cy="134" rx="15" ry="10" fill="#ff8fae" opacity=".7"/>
<ellipse cx="120" cy="136" rx="27" ry="20" fill="#fff4ee"/>
<g class="eyes"><g><ellipse cx="91" cy="113" rx="8" ry="10.500" fill="#5b1a30"/><circle cx="94" cy="109" r="3.200" fill="#fff"/><path d="M83 106l-6-5M85 102l-4-6" stroke="#5b1a30" stroke-width="2.600" stroke-linecap="round"/></g><g><ellipse cx="149" cy="113" rx="8" ry="10.500" fill="#5b1a30"/><circle cx="152" cy="109" r="3.200" fill="#fff"/><path d="M157 106l6-5M155 102l4-6" stroke="#5b1a30" stroke-width="2.600" stroke-linecap="round"/></g></g>
<path d="M112 126Q120 121 128 126Q126 134 120 135Q114 134 112 126Z" fill="#e5395b"/>
<path d="M120 135v5M120 140q-7 8-14 1M120 140q7 8 14 1" fill="none" stroke="#5b1a30" stroke-width="3" stroke-linecap="round"/>`;
const head=`<g class="head">${face}<g class="ear">${ear}</g>${mir(`<g class="ear r">${ear}</g>`,240)}${daisy}</g>`;
const body='<ellipse cx="120" cy="228" rx="50" ry="46" fill="#ffc9d7"/><ellipse cx="120" cy="236" rx="31" ry="32" fill="#fff4ee"/><ellipse cx="92" cy="268" rx="22" ry="12" fill="#ffd9e3"/><ellipse cx="148" cy="268" rx="22" ry="12" fill="#ffd9e3"/>';
const neck=`<g transform="translate(84 164) scale(.36)">${bowIn}</g>`;
const arm='<path d="M80 204C66 210 58 224 62 236C66 244 78 242 84 232Z" fill="#ffd3de"/>';
const S=s=>`<svg viewBox="0 0 240 284" class="bun">${s}</svg>`;
const tulip=(x,y,r,c,d)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 14V46" stroke="#8fbf9a" stroke-width="5"/><path d="M0 16C-19 14-18-8-13-19C-8-15-3-11 0-5C3-11 8-15 13-19C18-8 19 14 0 16Z" fill="${c}"/><path d="M0 16C-10 9-9-11 0-22C9-11 10 9 0 16Z" fill="${d}"/></g>`;
const posy=`<g class="posy"><path d="M84 214C70 206 66 194 68 186C80 190 90 200 94 212ZM156 214C170 206 174 194 172 186C160 190 150 200 146 212Z" fill="#a9d1b0"/>${tulip(88,190,-26,'#e5597f','#ff86a7')}${tulip(152,190,26,'#e5597f','#ff86a7')}${tulip(104,180,-10,'#ffb3c8','#ffd9e3')}${tulip(136,180,10,'#ffb3c8','#ffd9e3')}${tulip(120,186,0,'#cf2547','#e5597f')}<path d="M74 212Q97 224 120 212Q143 224 166 212L132 274Q120 280 108 274Z" fill="#fff4ee"/><path d="M89 217L116 277M105 217L122 278M135 217L118 278M151 217L124 277" stroke="#ff9dbb" stroke-width="3" opacity=".7"/><g transform="translate(98 232) scale(.22)">${bowIn}</g></g>`;
const art={
 'bunny-tulips':S(`${body}${head}${neck}${posy}<ellipse cx="86" cy="236" rx="15" ry="12" fill="#ffd3de"/><ellipse cx="154" cy="236" rx="15" ry="12" fill="#ffd3de"/>`),
 heart, bow,
 'bunny-wave':S(`${body}${arm}<g class="wave"><path d="M156 210C176 206 196 190 200 172C200 160 186 158 182 168C176 184 162 190 150 196Z" fill="#ffd3de"/></g>${head}${neck}`),
 'bunny-peek':S(`${body}${head}${neck}`),
 'bunny-heart':S(`${body}${head}<ellipse cx="54" cy="224" rx="16" ry="13" fill="#ffd3de"/><ellipse cx="186" cy="224" rx="16" ry="13" fill="#ffd3de"/>`),
 glowheart:`<svg viewBox="0 0 100 90"><defs><radialGradient id="gh" cx=".35" cy=".28" r=".85"><stop offset="0" stop-color="#ffb3c8"/><stop offset=".45" stop-color="#ff5f8a"/><stop offset="1" stop-color="#d92b4b"/></radialGradient></defs><path d="${HEART}" fill="url(#gh)"/><path d="M16 32C14 20 21 12 32 12" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="5" stroke-linecap="round"/></svg>`
};

/* ---- flowers ---- */
const petals=(n,r,rx,ry,f,o=0)=>Array.from({length:n},(_,i)=>`<g transform="rotate(${360/n*i+o})"><ellipse class="petal" style="--p:${i}" cx="0" cy="${-r}" rx="${rx}" ry="${ry}" fill="${f}"/></g>`).join('');
const stem='<path d="M60 70C56 110 64 140 60 200" stroke="#8fbf9a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M60 150C36 146 26 128 24 116C44 118 58 130 60 150ZM61 168C84 162 94 146 96 134C78 136 64 148 61 168Z" fill="#a9d1b0"/>';
const F=s=>`<svg viewBox="0 0 120 200">${stem}<g class="bloom">${s}</g></svg>`;
const flowers=[
 F(`<g transform="translate(60 58)">${petals(9,28,15,22,'#ff9dbb')}${petals(7,17,12,16,'#ffc0d3',20)}${petals(5,8,8,10,'#ffe3ea')}<circle r="6" fill="#ffc65c"/></g>`),
 F(`<g transform="translate(60 62)"><path class="petal" d="M0 30C-34 26-32-14-24-34C-14-28-6-20 0-8C6-20 14-28 24-34C32-14 34 26 0 30Z" fill="#e5597f"/><path class="petal" style="--p:3" d="M0 30C-18 18-16-20 0-40C16-20 18 18 0 30Z" fill="#ff86a7"/></g>`),
 F(`<g transform="translate(60 58)">${petals(6,24,14,20,'#fffaf4')}<circle r="10" fill="#ffc65c"/></g>`)];
window.Art={art,flowers,HEART,fill(root=document){
  root.querySelectorAll('[data-art]').forEach(e=>{ if(!e.dataset.done){ e.innerHTML=art[e.dataset.art]; e.dataset.done=1; e.querySelectorAll('svg').forEach(s=>s.setAttribute('aria-hidden','true')); }});
  root.querySelectorAll('[data-garden]').forEach(g=>{ const n=+g.dataset.garden;
    g.innerHTML=Array.from({length:n},(_,i)=>{ const t=i/(n-1), edge=Math.abs(t-.5)*2;
      return `<button class="flower" data-whisper aria-label="Flower" style="--i:${i};left:${(t*100).toFixed(1)}%;--s:${(.62+edge*.5+(i%2?-.12:.06)).toFixed(2)};--r:${((t-.5)*16).toFixed(1)}deg">${flowers[i%3]}</button>`;}).join('');});
}};
})();
