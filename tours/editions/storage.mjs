// Read flat, uncompressed ZIPs in place. Only image records present in the signed-off inventory are exposed.
import {readFileSync,existsSync,openSync,readSync,closeSync,realpathSync} from 'node:fs';
import {stat} from 'node:fs/promises';
import {join,resolve,dirname,sep} from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createReadStream} from 'node:fs';
export const here=fileURLToPath(new URL('./',import.meta.url));
export const data=file=>JSON.parse(readFileSync(join(here,file),'utf8'));
export const projects=data('projects.json');
if(!existsSync(join(here,'source'))){
 console.error('Die privaten Projektdateien fehlen. Swisseroo-28-39.zip entpacken und im entpackten Ordner starten.');
 process.exit(1);
}
const root=realpathSync(join(here,'source'));
export const digest=b=>createHash('sha256').update(b).digest('hex');
const optional=existsSync(join(here,'packages.json'))?data('packages.json'):[];
const assets=new Map();
function indexZip(file){
  const fd=openSync(file,'r'), hdr=Buffer.alloc(30);
  const entries=[];
  try{
    let pos=0;
    while(readSync(fd,hdr,0,30,pos)===30&&hdr.readUInt32LE()===0x04034b50){
      if(hdr.readUInt16LE(8)!==0 || hdr.readUInt16LE(6)&9)throw Error('ZIP format');
      const size=hdr.readUInt32LE(18), len=hdr.readUInt16LE(26), extra=hdr.readUInt16LE(28);
      const buf=Buffer.alloc(len);
      if(readSync(fd,buf,0,len,pos+30)!==len)throw Error('Short ZIP');
      const name=buf.toString('utf8').replace(/^Swisseroo\/source\//,'');
      pos+=30+len+extra;
      if(!/^\d\d\/(?:build|tour|portfolio\/full)\/[\w./-]+\.(?:jpg|webp)$/.test(name)||name.includes('..'))throw Error(name);
      entries.push([name,{file,start:pos,size}]);pos+=size;
    }
  } finally{closeSync(fd)}
  for(const [k,v]of entries)assets.set(k,v);
}
export const skipped=[];
const dirs=new Set([here,dirname(resolve(here)),dirname(dirname(resolve(here))),join(here,'Medien'),join(dirname(resolve(here)),'Medien')]);
for(const pack of optional){
  if(existsSync(join(root,pack.first))&&existsSync(join(root,pack.last)))continue;
  let loaded=false;
  for(const dir of dirs){
    const path=join(dir,pack.name);
    if(!existsSync(path))continue;
    if(digest(readFileSync(path))!==pack.sha256){console.error('Ungültige Prüfsumme · '+pack.name);continue}
    indexZip(path);loaded=true;break;
  }
  if(!loaded)skipped.push(pack);
}
const folders=new Map();
function findRecord(name){
  if(!/^(?:2[89]|3\d)\//.test(name)||/[\\:\x00]/.test(name)||name.split('/').some(x=>!x||x.startsWith('.')))return;
  const packed=assets.get(name);
  if(packed)return packed;
  const target=resolve(root,name);
  if(!target.startsWith(root+sep)||!existsSync(target))return;
  const path=realpathSync(target);
  if(!path.startsWith(root+sep))return;
  return {file:path,start:0};
}
export async function lookup(name,substitute=false){
  let ref=findRecord(name),approx=false;
  if(!ref && substitute){
    // When a supplement has not been installed, use the nearest true frame of this exact shot.
    const m=name.match(/^(\d+\/(?:build|tour)\/[\w/-]+\/)(\d{4})(\.webp|\.jpg)$/);
    if(m){
      const [,folder,id,ext]=m;
      if(!folders.has(folder)){
        const track=projects.flatMap(p=>p.sequences.map(seq=>[p.index+seq.src.split('{i}')[0],seq.count])).find(([path])=>path===folder);
        const ids=[];
        for(let i=1;i<=(track?.[1]||0);i++)if(findRecord(folder+String(i).padStart(4,'0')+ext))ids.push(i);
        folders.set(folder,ids);
      }
      const ids=folders.get(folder);
      if(ids.length){
        const idx=ids.reduce((a,b)=>Math.abs(a-id)<=Math.abs(b-id)?a:b);
        ref=findRecord(folder+String(idx).padStart(4,'0')+ext);
      }
    } else if(/^35\/portfolio\/full\/[\da-f]+\.webp$/.test(name))ref=findRecord(name.replace('/full/','/thumb/'));
    approx=!!ref;
  }
  if(!ref)return;
  if(ref.size===undefined){
    const info=await stat(ref.file);
    if(!info.isFile())return;
    ref.size=info.size;
  }
  return {...ref,approx};
}
export async function check(){
  const inventory=data('checks.json');
  const filter=process.argv[process.argv.indexOf('--verify')+1];
  const selected=filter?projects.filter(p=>String(p.index)===filter):projects;
  if(!selected.length)throw Error('Projekt 28 bis 39 auswählen');
  let total=0,errors=0;
  for(const p of selected){
    let ok=0,issues=0;
    for(const [key,hash]of Object.entries(inventory[p.index])){
      const r=await lookup(p.index+'/'+key);
      if(!r){issues++;continue}
      const h=createHash('sha256');
      for await (const chunk of createReadStream(r.file,{start:r.start,end:r.start+r.size-1}))h.update(chunk);
      if(h.digest('hex')!==hash){issues++;console.error('Abweichung',key)}else ok++;
    }
    total+=ok;errors+=issues;console.log(p.index,p.title,ok,'OK ·',issues,'offen');
  }
  console.log(total,'OK ·',errors,'offen');
  if(errors)process.exitCode=1;
}
