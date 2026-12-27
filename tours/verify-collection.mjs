// Local HTTP smoke test for the six new entries. Use alongside install.mjs --verify.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';
import { strict as assert } from 'node:assert';
import { projects } from './projects.mjs';
const here=fileURLToPath(new URL('./',import.meta.url));
const args=process.argv.slice(2);
const launcher=spawn(process.execPath,['preview.mjs','--offline'],{cwd:here,env:{...process.env,PORT:'0'},stdio:['ignore','pipe','inherit']});
const quit=once(launcher,'exit');
const timeout=setTimeout(()=>launcher.kill(),65000);
try{
 const out=createInterface({input:launcher.stdout});
 const line=await Promise.race([once(out,'line').then(x=>x[0]),quit.then(()=>'')]);
 const base=line.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
 assert(base,'No server');
 async function read(path,method='GET'){
   const r=await fetch(base+path,{method,redirect:'error'});
   assert.equal(r.status,200,path+' HTTP '+r.status);
   return r;
 }
 const ui=JSON.parse(readFileSync(here+'locales.json','utf8'));
 assert(Object.values(ui).every(a=>a.length===3&&a.every(s=>s.trim())));
 const list=await (await read('/projects.json')).json();
 const installed=projects.filter(p=>p.index>=14&&p.index<=19&&list.some(q=>q.index===p.index)&&(!args.length||args.includes(p.group)));
 assert(installed.length,'None of the chosen groups are installed');
 for(const p of installed){
   for(const lang of ['de','fr','it','en']){
     const body=await (await read(p.publicPath+'?lang='+lang)).text();
     assert(body.includes(p.title)&&body.includes('data-language="'+lang+'"'));
     assert(body.includes(p.group==='ink'?'tattooshopink.lovable.app/#preview':'id="experience"'));
   }
   await read(p.image,'HEAD');
   if(p.group!=='ink'){
     const html=await (await read(p.path)).text();
     assert(html.includes('/swisseroo/language.js'));
     assert(!html.includes('src="./track.js"'));
     assert(!html.includes('src="https://cdnjs.cloudflare.com'));
   }
   if(p.group==='apartment'){
     for(const f of ['mirror/room.m60k.sog','B/room.sog','C/room.v2.sog','D/room.sog']){
       const r=await read('/apartment/rooms/'+f,'HEAD'); assert(Number(r.headers.get('content-length'))>20000000,f);
     }
   }
   if(p.group==='the-helix')assert.equal((await (await read('/the-helix/media/floors.json')).json()).levels.length,29);
   if(p.group==='the-canyon-house'){
     assert.equal((await (await read('/the-canyon-house/media/wings.json')).json()).levels.length,4);
     assert((await (await read('/the-canyon-house/tour')).text()).includes('Swisseroo'));
   }
   if(p.group==='yacht'){
     const r=await fetch(base+'/yacht/views/bay/water.mp4',{headers:{Range:'bytes=20-39'}});
     assert.equal(r.status,206);assert.equal((await r.arrayBuffer()).byteLength,20);
     await read('/yacht/views/cabin360/base_hi.webp','HEAD');
   }
   if(p.group==='snowline-house'){
     for(const f of ['frames/f0246','phone/f0123','lite/f0123'])await read('/snowline-house/media/clips/'+f+'.jpg','HEAD');
   }
   console.log('OK',p.index,p.title,'DE FR IT EN');
 }
 assert((await (await read('/swisseroo/language.js')).text()).includes('SwLocale'));
 assert((await (await read('/swisseroo/toolbar.css')).text()).includes('iframe'));
 console.log('Checked '+installed.length+' projects, '+Object.keys(ui).length+' multilingual text keys.');
}finally{
 clearTimeout(timeout);
 launcher.kill();
 await quit;
}
