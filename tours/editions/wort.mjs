import {readFileSync} from 'node:fs';
const [num,...words]=process.argv.slice(2);
if(!/^(2[89]|3[0-9])$/.test(num)||!words.length)throw Error('node wort.mjs 39 "Back to tower"');
const phrase=words.join(' ').replace(/\s+/g,' ').trim();
let a=2166136261,b=5381;
for(let i=0;i<phrase.length;i++){a=Math.imul(a^phrase.charCodeAt(i),16777619);b=(Math.imul(b,33)^phrase.charCodeAt(i))>>>0}
const id=(a>>>0).toString(36)+'-'+b.toString(36);
const file='locales/'+num+'.json';
const all=JSON.parse(readFileSync(new URL(file,import.meta.url),'utf8'));
console.log(file,id,all[id]||'Kein Eintrag');
