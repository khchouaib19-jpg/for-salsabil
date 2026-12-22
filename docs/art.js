/* Original artwork, drawn as inline SVG: bows, hearts and flowers. */
(() => {
const HEART='M50 88C20 64 2 46 2 26C2 10 14 2 26 2C37 2 46 8 50 18C54 8 63 2 74 2C86 2 98 10 98 26C98 46 80 64 50 88Z';
const heart=`<svg viewBox="0 0 100 90"><path d="${HEART}" fill="var(--h,#e5395b)"/><path d="M18 30C17 19 23 13 32 13" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="6" stroke-linecap="round"/></svg>`;
const loop='<path d="M98 52C72 10 24 2 11 20C2 36 4 72 17 86C33 98 76 80 98 60Z" fill="#ff9dbb"/><path d="M98 52C72 10 24 2 11 20C32 22 70 36 98 56Z" fill="#ffc0d3"/><path d="M92 56C70 52 50 54 34 62M90 52C74 40 60 34 46 32" fill="none" stroke="#e8648b" stroke-width="3" stroke-linecap="round" opacity=".55"/>';
const tail='<path d="M94 56C82 84 64 106 42 124L68 119L79 132C94 108 102 84 105 60Z" fill="#f583a6"/>';
const mir=(s,w=200)=>`<g transform="translate(${w} 0) scale(-1 1)">${s}</g>`;
const bowIn=`<g class="tails">${tail}${mir(tail)}</g><g class="loop l">${loop}</g>${mir(`<g class="loop r">${loop}</g>`)}<ellipse cx="100" cy="56" rx="15" ry="17" fill="#ef6f96"/><path d="M93 48c4-4 9-4 12-1" stroke="#ffd5e1" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const bow=`<svg viewBox="0 0 200 134">${bowIn}</svg>`;

const art={
 heart, bow,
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
