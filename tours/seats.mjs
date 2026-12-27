// Missing seat flights and panorama tiles are fetched only from each demo's public media catalogue.
import { readFileSync, existsSync } from 'node:fs';
import { mkdir, stat, writeFile, rename, rm, realpath } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join, dirname, resolve, sep } from 'node:path';
import { venues } from './projects.mjs';
const here=fileURLToPath(new URL('./',import.meta.url)),root=join(here,'source');
const catalog=new Map(), pending=new Map();
for(const name of venues){
  const file=join(here,'manifests',name+'-media.json');
  if(!existsSync(file))continue;
  for(const [suffix,version] of Object.entries(JSON.parse(readFileSync(file,'utf8')))){
    if(!/^(?:(?:esc|mov)\/(?:[lr]\/)?v[az]r?_[\w-]+\.mp4|pano4?\/p\d+_\d\.webp)$/.test(suffix)||!/^[0-9a-f]{1,12}$/.test(version))throw Error('Invalid seat media entry '+suffix);
    catalog.set('ascenta/'+name+'/'+suffix,'https://'+name+'.ascentastudio.com/'+suffix+'?v='+version);
  }
}
let active=0;
const queued=[];
async function storeMedia(path){
  const file=resolve(root,path);
  try{if((await stat(file)).size>64)return}catch{}
  if(active>=4)await new Promise(start=>queued.push(start));
  active++;
  const temp=file+'.part-'+process.pid;
  try{
    await mkdir(dirname(file),{recursive:true});
    if(!(await realpath(dirname(file))).startsWith((await realpath(root))+sep))throw Error('Bad media directory');
    let last;
    for(let i=0;i<3;i++){
      try{
        const res=await fetch(catalog.get(path),{redirect:'error',signal:AbortSignal.timeout(110000)});
        if(!res.ok)throw Error('HTTP '+res.status);
        const content=Buffer.from(await res.arrayBuffer());
        if(content.length<64||content.length>140*1024*1024)throw Error('Unexpected size');
        const valid=path.endsWith('.mp4')?content.toString('ascii',4,8)==='ftyp':content.toString('ascii',8,12)==='WEBP';
        if(!valid)throw Error('Invalid asset format');
        await writeFile(temp,content,{flag:'wx'});
        await rename(temp,file);
        return;
      }catch(e){
        await rm(temp,{force:true});
        last=e;
        if(i<2)await new Promise(r=>setTimeout(r,900*(i+1)));
      }
    }
    throw last;
  }finally{active--;queued.shift()?.()}
}
export const listed=path=>catalog.has(path);
export function cacheSeat(path){
  if(!catalog.has(path))throw Error('Unknown media path');
  if(!pending.has(path))pending.set(path,storeMedia(path).finally(()=>pending.delete(path)));
  return pending.get(path);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const arg=process.argv.slice(2).filter(x=>venues.includes(x));
  if(!arg.length)throw Error('Specify at least one venue: caldera, ashdown, halden');
  const todo=[...catalog.keys()].filter(p=>arg.includes(p.split('/')[1])&&!existsSync(resolve(root,p)));
  console.log(todo.length+' media files remain. A full set needs several GB. Run with --download to cache.');
  if(process.argv.includes('--download')){
    let count=0,failed=0;
    async function next(){
      for(let path;(path=todo.shift());){
        try{await cacheSeat(path)}catch(e){failed++;console.error(path,e.message)}
        if(++count%20===0)console.log(count+' processed');
      }
    }
    await Promise.all(Array.from({length:4},next));
    console.log(count+' processed, '+failed+' unavailable.');
    if(failed)process.exitCode=1;
  }
}
