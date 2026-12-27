import {createServer} from 'node:http';
import {readFileSync,createReadStream} from 'node:fs';
import {readFile} from 'node:fs/promises';
import {join,extname} from 'node:path';
import {pipeline} from 'node:stream/promises';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {here,projects,lookup,check,skipped} from './storage.mjs';
const file=name=>readFileSync(join(here,name),'utf8');
const catalog=file('index.html'), shell=file('shell.html'), adapter=file('localize.js'), services=new Map();
const assetsHost='https://kgei2uwo2mrsxd22.public.blob.vercel-storage.com';
const type={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',json:'application/json',woff2:'font/woff2',woff:'font/woff',ttf:'font/ttf',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',svg:'image/svg+xml',ico:'image/x-icon',mp4:'video/mp4',avif:'image/avif'};
const languages=['de','fr','it','en'];
const restricted="default-src 'self' blob: data:; frame-src 'self'; frame-ancestors 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; form-action 'none'; object-src 'none'; base-uri 'self'; connect-src 'self' blob: data:";
const entries=projects.map(({title,index,slug,labels})=>({title,index,path:'/tour/'+slug,subtitle:labels[3],image:'/cover/'+index,localized:labels.slice(0,3),open:['Projekt öffnen','Voir le projet','Apri il progetto'],folio:true}));
function viewSource(s,ext,p){
  if(p.index===35)s=s.replaceAll(assetsHost,'');
  if(ext==='html'){
    if([29,30,34,36,38].includes(p.index))s=s.replace('</main>','</main><script>window.swCalendar?.()</script>');
    s=s.replace(/<link\b[^>]*(?:rel="(?:preconnect|dns-prefetch|canonical|icon|apple-touch-icon)"|property="og:)[^>]*>/gi,'')
       .replace(/href="https:\/\/fonts.googleapis.com\/css2[^"]+"/g,'href="/styles/type.css"')
       .replace(/<script[^>]*?src="https?:\/\/[^>]*>\s*<\/script>/gi,'')
       .replace(/<meta [^>]*(?:property="(?:og:|twitter:)|name="description")[^>]*>/gi,'');
    // Install the outbound action guard before the original application runs.
    s=s.replace('<head>','<head><script src="/local/guard.js"></script>');
  }
  if(ext==='css')s=s.replace(/https:\/\/fonts.gstatic.com\/[^)]+\/([^/)]+)/g,'/styles/$1');
  return s;
}
const guard=file('guard.js');
async function serve(p,req,res){
 const fail=(status=404,heads={})=>res.writeHead(status,heads).end();
 const send=(s,ext='html')=>{
   res.writeHead(200,{'Content-Type':type[ext],'Content-Length':Buffer.byteLength(s),'Cache-Control':'no-store'});
   res.end(req.method==='HEAD'?undefined:s);
 };
 if(!['127.0.0.1','localhost'].includes((req.headers.host||'').split(':')[0]))return fail(400);
 const url=new URL(req.url,'http://127.0.0.1');
 const route=decodeURIComponent(url.pathname);
 if(!route.startsWith('/')||/[\\:\0]/.test(route)||route.includes('..'))return fail(400);
 res.setHeader('Content-Security-Policy',restricted);
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('X-DNS-Prefetch-Control','off');
 if(!['GET','HEAD'].includes(req.method))return fail(405);
 if(route==='/favicon.ico')return fail(204);
 let name;
 if(!p){
   if(route==='/')return send(catalog);
   if(route==='/projects.json')return send(JSON.stringify(entries),'json');
   const pick=projects.find(t=>'/tour/'+t.slug===route.replace(/\/$/,''));
   if(pick){
     const lang=url.searchParams.get('lang');
     return fail(302,{Location:services.get(pick.index)+'/local/?lang='+(languages.includes(lang)?lang:'de')});
   }
   const card=projects.find(t=>'/cover/'+t.index===route);
   if(!card)return fail();
   name=card.index+'/'+card.cover;
 }else{
   if(route==='/local/')return send(shell.replaceAll('%%TITLE%%',p.title).replace('%%BACK%%',home+'/?show='+p.index).replace('%%ID%%',p.index));
   if(route==='/local/guard.js')return send('window.swID='+p.index+';\n'+guard,'js');
   if(route==='/local/adapter.js')return send(adapter,'js');
   if(route==='/local/strings.json')return send(JSON.stringify({title:p.title,id:p.index,dict:JSON.parse(file('locales/'+p.index+'.json')),packs:skipped.filter(q=>q.index===p.index).map(q=>q.name)}),'json');
   if(route==='/api/availability')return send('{"busy":{}}','json');
   if(req.headers.rsc==='1'||url.searchParams.has('_rsc'))return fail(204,{'Cache-Control':'no-store'});
   const path=route.slice(1).replace(/\/$/,'');
   name=p.index+'/'+(!path?'index.html':p.index===35&&['portfolio','pricing','book'].includes(path)?path+'/index.html':path);
   if(p.index===35&&['terms','privacy'].includes(path))return fail(302,{Location:'/local/'});
 }
 const rec=await lookup(name,true);
 if(!rec)return fail();
 const ext=extname(name).slice(1).toLowerCase();
 if(!type[ext])return fail();
 if(ext==='html'||(ext==='css'&&p?.index===39)||(ext==='js'&&p?.index===35))return send(viewSource(await readFile(rec.file,'utf8'),ext,p),ext);
 res.setHeader('Content-Type',type[ext]);
 if(rec.approx)res.setHeader('X-Local-Preview','nearest');
 res.setHeader('Cache-Control','private, max-age=3600');
 const size=rec.size;
 let start=0,end=size-1;
 res.setHeader('Accept-Ranges','bytes');
 if(req.headers.range){
   const r=/^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
   const invalid=()=>fail(416,{'Content-Range':'bytes */'+size});
   if(!r||(!r[1]&&!r[2]))return invalid();
   start=r[1]?Number(r[1]):Math.max(0,size-Number(r[2]));
   if(r[1]&&r[2])end=Math.min(end,Number(r[2]));
   if(start>end||start>=size)return invalid();
   res.statusCode=206;res.setHeader('Content-Range',`bytes ${start}-${end}/${size}`);
 }
 res.setHeader('Content-Length',end-start+1);
 if(req.method==='HEAD'||!size)return res.end();
 await pipeline(createReadStream(rec.file,{start:rec.start+start,end:rec.start+end}),res);
}
async function listen(project,port=0){
 const server=createServer((req,res)=>serve(project,req,res).catch(err=>{
  if(res.destroyed||res.headersSent)return;
  res.writeHead(err instanceof URIError?400:500).end();
  if(process.env.DEBUG)console.error(req.url,err.message);
 }));
 server.listen(port,'127.0.0.1');await once(server,'listening');
 return 'http://127.0.0.1:'+server.address().port;
}
let home='';
if(process.argv.includes('--verify'))await check();
else{
 for(const p of projects)services.set(p.index,await listen(p));
 home=await listen(null,Number(process.env.PORT||0));
 console.log('Swisseroo  '+home+'/');
 if(skipped.length)console.log('Kompaktansicht · Fehlende Medienpakete',skipped.map(x=>x.name).join(', '));
 console.log('Ctrl+C');
 if(process.argv.includes('--open')){
  const [cmd,...args]=process.platform==='win32'?['cmd.exe','/c','start','',home+'/']:process.platform==='darwin'?['open',home+'/']:['xdg-open',home+'/'];
  spawn(cmd,args,{detached:true,stdio:'ignore'}).on('error',()=>console.log(home)).unref();
 }
}
