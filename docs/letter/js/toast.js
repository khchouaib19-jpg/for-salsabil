const el=document.getElementById('toast');let t;
export function toast(s){el.textContent=s;el.classList.add('on');clearTimeout(t);t=setTimeout(()=>el.classList.remove('on'),2600);}
