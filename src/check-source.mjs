// Usage: node src/check-source.mjs <reference file>. Confirms every poem paragraph appears verbatim in the reference.
import fs from 'node:fs';
const ref=fs.readFileSync(process.argv[2],'utf8');
const p=fs.readFileSync(new URL('./poem.txt',import.meta.url),'utf8').trim().split(/\r?\n/);
const miss=p.filter(x=>!ref.includes(x));
console.log(p.length+' paragraphs, '+miss.length+' missing',miss);
// contiguous check
const nl=ref.includes(p.join('\\n'))||ref.includes(p.join('\n'));
console.log('contiguous match with original:',nl);
