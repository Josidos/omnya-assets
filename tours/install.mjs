import { pictureTrack } from './folios/visual.mjs';
// Fetch only the published resources listed in the manifests. No API keys or npm modules.
import { readFile, lstat, mkdir, writeFile, unlink, link } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve, dirname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
const here=fileURLToPath(new URL('./',import.meta.url));
const root=join(here,'source');
const groups=['residences','fisher','watsi','omnya','caldera','ashdown','halden','apartment','ink','yacht','the-helix','the-canyon-house','snowline-house','folios'];
const allowed=new Set(['the-residence1.vercel.app','theresidence2.vercel.app','fonts.googleapis.com','fonts.gstatic.com','raw.githubusercontent.com','cdn.jsdelivr.net','mansionsonfisher.com','apartment-tours.smartorange.com.ua','tower-explorer-ten.vercel.app','caldera.ascentastudio.com','halden.ascentastudio.com','ashdown.ascentastudio.com',
  'dtwins-upload.netlify.app','apartment-tour.website.yandexcloud.net','tattooshopink.lovable.app','www.jackkymstudio.com','cdnjs.cloudflare.com','odeinteractive.com']);
const args=process.argv.slice(2);
const verify=args.includes('--verify');
const requested=args.filter(s=>!s.startsWith('-'));
if(requested.some(n=>!groups.includes(n)))throw Error('Select one or more groups from '+groups.join(', '));
const selected=requested.length?requested:groups.filter(k=>existsSync(join(here,'manifests',k+'.json')));
if(!selected.length)throw Error('No manifests found');
const sha=data=>createHash('sha256').update(data).digest('hex');
let stopped=false;
const sleep=ms=>new Promise(done=>setTimeout(done,ms));
async function download(item){
  const url=new URL(item.url);
  if(url.protocol!=='https:'||!allowed.has(url.hostname))throw Error('Unexpected source');
  const method=item.read?'POST':'GET';
  if(item.read && (url.href!=='https://mansionsonfisher.com/wp-admin/admin-ajax.php'||!['action=getFlats','action=getStructureSvg'].includes(item.read)))throw Error('Unrecognised read operation');
  let last;
  for(let attempt=0;attempt<3;attempt++){
    if(attempt)await sleep(1100*attempt);
    try {
      const cfg={method,redirect:'follow',signal:AbortSignal.timeout(90000)};
      if(item.read)cfg.body=new URLSearchParams(item.read);
      const res=await fetch(url,cfg);
      if(!res.ok)throw Error('HTTP '+res.status);
      const payload=Buffer.from(await res.arrayBuffer());
      if(item.sourceSha256 && sha(payload)!==item.sourceSha256)throw Error('Source file does not match the pinned revision');
      const file=item.track==='picture'?pictureTrack(payload):payload;
      if(sha(file)===item.sha256)return file;
      last=Error('The publisher changed this file. Use the saved ZIP for this exact version.');
      break;
    }catch(e){last=e}
  }
  throw last;
}
const seen=new Set();
async function checkedDir(dir){
  if(seen.has(dir))return;
  if(dir!==root)await checkedDir(dirname(dir));
  try{await mkdir(dir)}catch(e){if(e.code!=='EEXIST')throw e}
  if(!(await lstat(dir)).isDirectory())throw Error('Unexpected directory link');
  seen.add(dir);
}
for(const group of selected){
  const {files}=JSON.parse(await readFile(join(here,'manifests',group+'.json'),'utf8'));
  console.log('Swisseroo · '+(selected.indexOf(group)+1)+'/'+selected.length+' · '+files.length+' files');
  let done=0,missing=0,saved=0;
  const tasks=[...files].sort((a,b)=>Number(a.path.endsWith('index.html'))-Number(b.path.endsWith('index.html')));
  async function worker(){
    for(let item; (item=tasks.shift());){
      try{
        const file=resolve(root,item.path);
        if(!file.startsWith(root+sep)||item.path.includes('\\'))throw Error('Invalid file path');
        if(!verify)await checkedDir(dirname(file));
        if(existsSync(file)){
          if(!(await lstat(file)).isFile()||sha(await readFile(file))!==item.sha256)throw Error('Local file differs. Kept it unchanged.');
        }else if(verify)throw Error('Missing');
        else{
          const data=await download(item);
          const tmp=file+'.'+process.pid+'.tmp';
          await writeFile(tmp,data,{flag:'wx'});
          try{await link(tmp,file)}finally{await unlink(tmp)}
          saved++;
        }
      }catch(e){
        missing++;
        if(missing<=12)console.error(item.path+' — '+e.message);
      }finally{
        done++;
        if(done%150===0)console.log('  '+done+'/'+files.length);
      }
    }
  }
  await Promise.all(Array.from({length:5},worker));
  console.log('Verified '+(done-missing)+'/'+done+(verify?'':' · downloaded '+saved));
  if(missing)stopped=true;
}
if(stopped){
  console.error('Some resources are missing or changed. Re-run to resume, or use the corresponding offline ZIP.');
  if(process.argv.includes('--install'))throw Error('Installation incomplete');
  process.exitCode=1;
}
