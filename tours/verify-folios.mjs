// Offline acceptance test for projects 20 through 27. Requires only Node.js 22+.
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { execFileSync, spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';
import { entries,words } from './folios/routes.mjs';
import { projects } from './projects.mjs';
const root=fileURLToPath(new URL('./',import.meta.url));
const json=file=>JSON.parse(readFileSync(root+file,'utf8'));
const manifest=json('manifests/folios.json');
const cues=json('folios/captions.json');
execFileSync(process.execPath,['install.mjs','--verify','folios'],{cwd:root,stdio:'inherit'});
assert(Object.values(words).every(row=>row.length===3 && row.every(x=>x.trim())));
assert.equal(cues.length,19);
assert(cues.every(([start,end,...texts],i)=>start<end && (!i||start>=cues[i-1][1]) && texts.length===4 && texts.every(x=>x.trim())));
const child=spawn(process.execPath,['preview.mjs','--offline'],{cwd:root,env:{...process.env,PORT:'0'},stdio:['ignore','pipe','inherit']});
const done=once(child,'exit');
const timeout=setTimeout(()=>child.kill(),65000);
try {
  const lines=createInterface({input:child.stdout});
  const line=await Promise.race([once(lines,'line').then(([l])=>l),done.then(()=>'')]);
  const origin=line.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];assert(origin);
  const get=async (path,opts={})=>{
    const r=await fetch(origin+path,opts);
    assert.equal(r.status,opts.headers?206:200,path);return r;
  };
  const port=await (await get('/projects.json')).json();
  const all=projects.filter(x=>x.group==='folios');
  assert.equal(all.length,8);
  const langs=['de','fr','it','en'];
  for(const [idx,p] of all.entries()){
    const e=entries[idx];
    assert(port.some(x=>x.path===p.publicPath&&x.index===p.index&&x.title===p.title));
    for(const lang of langs){
      const shell=await (await get(p.publicPath+'?lang='+lang)).text();
      assert(shell.includes('data-language="'+lang+'"')&&shell.includes('id="experience"')&&shell.includes('id="jump-to"'));
    }
    const current=await (await get(p.path)).text();
    assert(!/SW_(ALT|NAME|DESC|LINK|KIND)_/.test(current));
    assert(current.includes('href="'+all[(idx+1)%8].publicPath+'"'));
    assert.equal(current.match(/<img /g).length,e.images+1);
    assert.equal((current.match(/<video /g)||[]).length,e.clips);
    for(let k=1;k<=e.clips;k++){
      assert((await (await get(p.publicPath+'?film='+k)).text()).includes(p.path+'#film-'+k));
      assert(current.includes('id="film-'+k+'"'));
    }
    console.log(p.index,p.title,e.images,'images,',e.clips,'clips');
  }
  let ranges=0;
  for(const f of manifest.files) {
    const path='/folio-media/'+f.path.slice('folios/'.length);
    const res=await get(path,{method:'HEAD'});
    if(!path.endsWith('style.css'))assert.equal(Number(res.headers.get('content-length')),f.bytes,path);
    if(path.endsWith('.mp4')) {
      const part=await get(path,{headers:{Range:'bytes=0-31'}});
      const sample=Buffer.from(await part.arrayBuffer());
      assert.equal(sample.length,32);assert.equal(sample.toString('ascii',4,8),'ftyp');
      assert.equal(part.headers.get('content-range'),'bytes 0-31/'+f.bytes);
      ranges++;
    }
  }
  assert.equal(ranges,14);
  console.log('OK ·',manifest.files.length,'files · 8 projects · 32 language routes ·',ranges,'MP4 byte ranges');
} finally {
  clearTimeout(timeout);child.kill();await done;
}
