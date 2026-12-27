import { rawPlayer, shellFor, innerPage, extraLabels, words } from './folios/routes.mjs';
import { extensionMounts, localPage, localScript, localFont, editionPage } from './collection.mjs';
import { framePage, brandedHTML, brandedScript, brandFisher, logoFor } from './branding.mjs';
// Read-only local edition. No credentials required. All paths stay inside source/.
import { createServer } from 'node:http';
import { createReadStream, realpathSync, existsSync, readFileSync } from 'node:fs';
import { stat, realpath, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, sep, extname } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { spawn } from 'node:child_process';
import { listed, cacheSeat } from './seats.mjs';
import { projects, interiors, slugs, venues, exterior, visit5, visit7 } from './projects.mjs';

const local = name => fileURLToPath(new URL(name, import.meta.url));
if (process.argv.includes('--install')) await import('./install.mjs');
if (!existsSync(local('./source/'))) {
  console.error('No local tours yet. Run node install.mjs or place the extracted source folder alongside preview.mjs.');
  process.exit(1);
}
const root = realpathSync(local('./source/'));
const has = path => existsSync(resolve(root,path));
const present = projects.filter(p=>has(p.entry));
const pages = present.concat(has('tour5.html')?interiors:[]);
const dictionary=JSON.parse(readFileSync(local('./locales.json'),'utf8'));
const seriesDictionary={...dictionary,...extraLabels()};
const types = {
 '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8',
 '.sog':'application/octet-stream','.ply':'application/octet-stream','.webm':'video/webm','.bin':'application/octet-stream','.json':'application/json','.svg':'image/svg+xml','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf','.otf':'font/otf',
 '.mp4':'video/mp4','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.gif':'image/gif','.avif':'image/avif','.webp':'image/webp','.ico':'image/x-icon'
};
const raw = name => readFile(resolve(root,name),'utf8');
const host = 'https://mansionsonfisher.com';
const visitHost = 'https://apartment-tours.smartorange.com.ua';
const localize = s=> s.replaceAll(host,'').replaceAll('https://mansions.vexos.app','')
 .replaceAll(visitHost,'/visits').replaceAll(visitHost.replaceAll('/', '\\/'),'/visits');
const cleanWp = s=>s.replace(/<script[^>]*>\s*window\._wpemojiSettings[\s\S]*?<\/script>/gi,'')
 .replace(/<link\b[^>]*(?:wp-block-library|wp-includes|qtranslate-x|apple-touch-icon|rel="alternate"|rel="canonical"|rel='alternate'|oEmbed|api\.w\.org|rel="mask-icon")[^>]*>/gi,'');
async function fisherPage(){
 const source=await raw('fisher.html');
 // Keep the original stage, SVG symbols, page styling and viewer scripts. Drop advertising, telemetry and the external sales intake.
 return localize(cleanWp(source)).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,
   s=>s.includes('src="/wp-content/themes/3d/assets/s3d/scripts/')?s:'')
   .replace(/<link\b[^>]*(?:video-assistant|192x192)[^>]*>/gi,'');
}
async function visitPage(n){
 let html=localize(cleanWp(await raw('tour'+n+'.html')));
 // Pannellum loaded twice on localhost. Use its native firstScene for the requested room.
 if(n===7)html=html.replace('// "firstScene": defaultSceneId,','"firstScene": defaultSceneId,').replace('panorama.loadScene(defaultSceneId);','');
 return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,
   s=>s.includes('/wp-json/wp/v2/visit') && s.length < 3400 ? '' : s);
}
async function configuration(){
 const config=JSON.parse(localize(await raw('fi/wp-content/themes/3d/assets/s3d/settings.json')));
 for(const group of Object.values(config.flyby))for(const scene of Object.values(group)){
   if(!has('fi/wp-content/themes/3d/assets/images-wp/Mansions Rear trimmed for vexos final-loop.mp4')) scene.video_keyframes={};
 }
 return JSON.stringify(brandFisher(config));
}
const server = createServer(async (req,res)=>{
 const fail = (status, headers={}) => res.writeHead(status,headers).end();
 let currentPath='/';
 const send = (s,extension='.html')=>{
   if(extension==='.html')s=brandedHTML(localPage(s,currentPath),currentPath);
   res.writeHead(200,{'Content-Type':types[extension],'Content-Length':Buffer.byteLength(s),'Cache-Control':'no-store'});
   res.end(req.method==='HEAD'?undefined:s);
 };
 if (!/^127\.0\.0\.1(:\d+)?$|^localhost(:\d+)?$/.test(req.headers.host||'')) return fail(400);
 try {
  const url = new URL(req.url,'http://127.0.0.1');
  const route=currentPath=decodeURIComponent(url.pathname);
  if(!route.startsWith('/') || /[\\\x00]/.test(route) || route.split('/').includes('..'))return fail(400);
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Content-Security-Policy',"default-src 'self' data: blob:; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:; style-src 'self' 'unsafe-inline'; worker-src 'self' blob:; connect-src 'self' blob: data: https://tiles.openfreemap.org https://server.arcgisonline.com; img-src 'self' blob: data: https://tiles.openfreemap.org https://server.arcgisonline.com; form-action 'none'; object-src 'none'; base-uri 'self'");
  if(req.method==='POST' && route==='/wp-admin/admin-ajax.php'){
    let body='';
    for await (const part of req){body+=part;if(body.length>4096)return fail(413)}
    const action=new URLSearchParams(body).get('action');
    if(!['getFlats','getStructureSvg'].includes(action))return fail(405);
    return send(localize(JSON.stringify(JSON.parse(await raw(action+'.json')))),'.json');
  }
  if(!['GET','HEAD'].includes(req.method))return fail(405,{Allow:'GET, HEAD'});
  if(route==='/')return send(await readFile(local('./index.html'),'utf8'));
  if(route==='/swisseroo/language.js' && url.searchParams.has('folios')){
    const program=(await readFile(local('./language.js'),'utf8')).replace('swisseroo.14-19.language','swisseroo.20-27.language');
    return send('window.SwLabels='+JSON.stringify(seriesDictionary)+';\n'+program,'.js');
  }
  if(route==='/swisseroo/folio.js')return send(rawPlayer,'.js');
  if(route==='/folio-media/style.css')return send((await raw('folios/style.css')).replaceAll("url('/fonts/","url('/folio-media/fonts/"),'.css');
  const work=present.find(x=>x.group==='folios'&&x.path===route);
  if(work)return send(innerPage(work,projects));
  if(route==='/swisseroo/language.js')return send('window.SwLabels='+await readFile(local('./locales.json'),'utf8')+';\n'+await readFile(local('./language.js'),'utf8'),'.js');
  if(route==='/swisseroo/toolbar.css')return send(await readFile(local('./toolbar.css'),'utf8'),'.css');
  if(route==='/projects.json')return send(JSON.stringify(present.map(({title,subtitle,publicPath,image,index,group})=>({title,subtitle,path:publicPath,image,index,...(group==='folios'?{localized:words[subtitle],open:words['Explore project'],folio:true}:Object.hasOwn(extensionMounts,group)?{localized:dictionary[subtitle],open:dictionary['Open tour']}:{}),interiors:group==='fisher'?interiors.map(i=>i.publicPath):null}))),'.json');
  if(route.startsWith('/tour/')){
    const page=pages.find(p=>p.publicPath===route.replace(/\/$/,''));
    if(!page)return fail(404);
    if(page.group==='folios')return send(shellFor(page,url.searchParams,editionPage));
    if(Object.hasOwn(extensionMounts,page.group))return send(editionPage(page,url.searchParams));
    return send(framePage(page));
  }
  const logo=logoFor(route);
  if(logo)return send(logo,'.svg');
  if(route==='/favicon.ico')return fail(204);
  if(route==='/3d'||(route==='/3d/'&&!url.search))return fail(302,{Location:exterior});
  if(route==='/3d/')return send(await fisherPage());
  if(route==='/wp-content/themes/3d/assets/s3d/settings.json')return send(await configuration(),'.json');
  if(route===visit5||route===visit5.slice(0,-1))return send(await visitPage(5));
  if(route===visit7.split('?')[0]||route===visit7.split('?')[0].slice(0,-1))return send(await visitPage(7));
  if(route==='/residence-2/'||route==='/residence-2/index.html'){
    const html=await raw('two/index.html');
    return send(html.replace(/<link rel="preconnect"[^>]*>/g,'').replace(/href="https:\/\/fonts.googleapis.com\/css2[^"]+"/,'href="/localfonts/fonts.css"'));
  }
  if(route==='/localfonts/fonts.css')return send((await raw('fonts.css')).replace(/https:\/\/fonts\.gstatic\.com\/[^)]+\/([^/)]+)/g,'./$1'),'.css');
  if(route==='/localfonts/om.css')return send((await raw('om-fonts.css')).replace(/https:\/\/fonts\.gstatic\.com\/[^)]+\/([^/)]+)/g,'./$1'),'.css');
  const om=present.find(x=>x.group==='omnya' && (route===x.path||route===x.path+'index.html'));
  if(om){
    let s=await raw(om.entry);
    // The standalone release excludes the optional center overlay and sales widget.
    s=s.replace(/<script\b[^>]*src="\/demo\/(?:mark|cta)\.js"[^>]*><\/script>/g,'')
      .replace(/<link rel="preconnect"[^>]*>/g,'').replace(/href="https:\/\/fonts.googleapis.com\/css2[^"]+"/,'href="/localfonts/om.css"');
    // This upstream asset was optional, the snapshot has no click track.
    s=s.replace("new Audio('assets/click.mp3')","new Audio()");
    return send(s);
  }
  const arena=present.find(p=>p.group==='ascenta'&&(route===p.path||route===p.path+'index.html'));
  if(arena){
    let html=await raw(arena.entry);
    // Avoid the speculative download of every section video. Foreground clicks still use the publisher's exact player.
    if(url.searchParams.get('prefetch')!=='all')html=html.replace(/function fondo\(\)\s*\{/,m=>m+'return;');
    return send(html);
  }
  const slug=route.split('/')[1];
  if(route==='/ink/')return fail(302,{Location:projects.find(p=>p.group==='ink').publicPath});
  if(route==='/the-canyon-house/tour'||route==='/the-canyon-house/tour.html')return send(await raw('the-canyon-house/tour.html'));
  const mounts={...extensionMounts,'folio-media':'folios','residence-1':'one','residence-2':'two','localfonts':'fonts','visits':'visits'};
  let relative;
  if(slugs.includes(slug))relative='www/'+slug+'/index.html';
  else if(Object.hasOwn(mounts,slug))relative=mounts[slug]+route.slice(1+slug.length);
  else if (route.startsWith('/wp-content/themes/3d/assets/tour-v2/'))relative='visits'+route;
  else if(slug==='ascenta'&&venues.includes(route.split('/')[2]))relative=route.slice(1);
  else if (slug==='demo'||route==='/favicon.svg')relative='omnya'+route;
  else if(slug==='wp-content')relative='fi'+route;
  else if(['fonts','buildings','assets','brand','assistant'].includes(slug))relative='www'+route;
  else return fail(404);
  if(listed(relative)&&!has(relative)){
    if(process.argv.includes('--offline'))return fail(404);
    try{await cacheSeat(relative)}catch(err){console.error('Unavailable '+relative+' — '+err.message);return fail(502)}
  }
  let file=await realpath(resolve(root,relative));
    if (file !== root && !file.startsWith(root + sep)) return fail(403);
    let info = await stat(file);
    if (info.isDirectory()) {
      if (!url.pathname.endsWith('/')) return fail(308, {Location: url.pathname + '/' + url.search});
      file = await realpath(resolve(file, 'index.html'));
      if (!file.startsWith(root + sep)) return fail(403);
      info = await stat(file);
    }
    if (!info.isFile()) return fail(404);
    if(Object.hasOwn(extensionMounts,slug)){
      if(route==='/apartment/index.js'||route==='/apartment/gart-viewer.js')return send(localScript(await readFile(file,'utf8'),route),'.js');
      if(/\/(archivo|fonts)\.css$/.test(route))return send(localFont(await readFile(file,'utf8')),'.css');
    }
    if(file.endsWith('.html')) return send(await readFile(file,'utf8'));
    if(['/residence-1/content.js','/residence-2/assets/index-DNyPpxqG.js','/assets/index-Cnv_pQpt.js'].includes(route)){
      return send(brandedScript(await readFile(file,'utf8'),route),'.js');
    }
    res.setHeader('Content-Type', types[extname(file).toLowerCase()] || 'application/octet-stream');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Accept-Ranges', 'bytes');
    const size = info.size;
    let start = 0, end = size - 1;
    if (req.headers.range) {
      const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
      const invalid = () => fail(416, {'Content-Range': 'bytes */' + size});
      if (!range || !(range[1] || range[2])) return invalid();
      start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
      if (range[1] && range[2]) end = Math.min(end, Number(range[2]));
      if (start > end || start >= size) return invalid();
      res.statusCode = 206;
      res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
    }
    res.setHeader('Content-Length', end - start + 1);
    if (req.method === 'HEAD' || !size) return res.end();
    await pipeline(createReadStream(file, {start, end}), res);
  } catch (err) {
    if (res.headersSent || res.destroyed) return;
    fail(err instanceof URIError ? 400 : 404);
  }
});
server.on('error', err => {console.error(err.message); process.exitCode = 1;});
server.listen(Number(process.env.PORT || 0), '127.0.0.1', () => {
  const url = 'http://127.0.0.1:' + server.address().port + '/';
  console.log('Swisseroo  '+url);
  for(const t of present)console.log('  '+t.title);

  console.log('Ctrl+C to stop');
  if (process.argv.includes('--open')) {
    const [program, ...args] = process.platform === 'win32' ? ['cmd.exe','/c','start','',url] :
      process.platform === 'darwin' ? ['open',url] : ['xdg-open',url];
    spawn(program, args, {stdio:'ignore',detached:true}).on('error',()=>console.log('Open '+url)).unref();
  }
});

