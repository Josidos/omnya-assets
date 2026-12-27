// These files are pre-rendered from the existing Project.astro view. No page framework at runtime.
import { readFileSync } from 'node:fs';
import { company } from '../identity.mjs';
const read = file => readFileSync(new URL(file,import.meta.url),'utf8');
export const entries=JSON.parse(read('entries.json'));
export const words=JSON.parse(read('labels.json'));
const alt=JSON.parse(read('alternatives.json'));
const html = Object.fromEntries(entries.map(p=>[p.index, read('pages/'+p.index+'.html')]));
const tags=['gsap','ScrollTrigger','SplitText','Flip','CustomEase','lenis'].map(name=>
  '<script defer src="/folio-media/vendor/'+name+'.min.js"></script>').join('');
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
export const rawPlayer=read('player.js');
export function extraLabels(){
  const results={};
  for (const [key,value] of Object.entries(words)) {
    let hash=0;
    for(const c of key)hash=(Math.imul(hash,31)+c.codePointAt(0))>>>0;
    const id=key.length<=44?key:'@'+hash.toString(16).padStart(8,'0');
    if(id in results)throw Error('Duplicate translation '+key);
    results[id]=value;
  }
  return results;
}
export function shellFor(page,args,render){
  const item=entries.find(p=>p.index===page.index);
  const choices=['<option value="">'+esc(item.title)+'</option>','<option value="galerie">Gallery</option>'];
  for(let n=1;n<=item.clips;n++)choices.push('<option value="film-'+n+'">Film'+(item.clips>1?' '+n:'')+'</option>');
  const selector='<select id="jump-to" aria-label="Project images">'+choices.join('')+'</select>';
  const js='<script>const sel=document.getElementById("jump-to");sel.onchange=()=>{const v=sel.value,w=document.getElementById("experience").contentWindow;if(v&&w.swJump)w.swJump(v);else if(v)w.location.hash=v;else w.scrollTo(0,0);sel.selectedIndex=0};</script>';
  const num=Number(args.get('film'));
  const target=Number.isInteger(num)&&num>0&&num<=item.clips?'#film-'+num:args.has('gallery')?'#galerie':'';
  return render(page,args)
    .replace('src="/swisseroo/language.js"','src="/swisseroo/language.js?folios"')
    .replace('<aside></aside>','<aside>'+selector+'</aside>')
    .replace('<a href="/" class="home">','<a href="/?show='+page.index+'" aria-label="Back to portfolio" class="home">')
    .replace('src="'+page.path+'"','src="'+page.path+target+'"')
    .replace('</head>','<style>#jump-to{max-width:min(36vw,170px)}@media(max-width:620px){header{gap:5px}header strong{display:none}.home span{display:none}header nav button{padding:10px 7px}#jump-to{max-width:36vw}}</style></head>')
    .replace('</body>',js+'</body>');
}
export function innerPage(current,projects){
  const item=entries.find(p=>p.index===current.index);
  const pageAt=n=>projects.find(p=>p.index===Number(n));
  const body=html[item.index]
    .replace(/SW_ALT_f(\d+)_(\d+)_END/g,(_,i,j)=>esc(alt[i][j]))
    .replace(/SW_NAME_(\d+)/g,(_,i)=>esc(pageAt(i).title))
    .replace(/SW_LINK_(\d+)/g,(_,i)=>esc(pageAt(i).publicPath))
    .replace('SW_DESC_'+item.index,()=>esc(item.description))
    .replace('SW_KIND_'+item.index,()=>esc(item.subtitle));
  if(/SW_(NAME|LINK|ALT|DESC|KIND)_/.test(body))throw Error('Unresolved project data');
  return '<!doctype html><html lang="de-CH" class="js" data-page="project"><head><meta charset="utf-8">'+
    '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>'+esc(item.title)+' · '+esc(company)+'</title>'+
    '<link rel="icon" href="/s-icon.svg"><link rel="stylesheet" href="/folio-media/style.css">'+
    '<style>'+read('deck.css')+'</style>'+
    '<script>window.SwCues='+(item.index===25?JSON.stringify(JSON.parse(read('captions.json'))).replaceAll('<','\\u003c'):'[]')+';window.SwSlate='+JSON.stringify(item.titleCard)+'</script>'+
    '<script src="/swisseroo/language.js?folios"></script>'+tags+'<script defer src="/swisseroo/folio.js"></script></head><body data-folio="'+item.index+'">'+body+'</body></html>';
}
