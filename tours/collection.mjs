// Local adapters for the second collection. Source files remain available for verification.
import { names, company, person, displayKey } from './identity.mjs';
const folders=['apartment','ink','yacht','the-helix','the-canyon-house','snowline-house'];
export const extensionMounts = Object.fromEntries(folders.map(k=>[k,k]));
export const inkDemo='https://tattooshopink.lovable.app/#preview';

export function deepLink(page,args){
  const dest=new URL(page.path,'http://localhost');
  if(page.group==='apartment'){
    if(/^[ABCD]$/.test(args.get('room')||''))dest.searchParams.set('room',args.get('room'));
    if(args.has('webgl'))dest.searchParams.set('webgl','1');
    if(/^[1-9][0-9]{4,6}$/.test(args.get('budget')||''))dest.searchParams.set('budget',args.get('budget'));
  }
  if(page.group==='the-canyon-house'&&args.has('tour'))dest.pathname+='tour';
  if(page.group==='the-canyon-house'&&args.has('plan'))dest.hash='plan';
  if(page.group==='yacht'&&['cabin-360','cabin','at-anchor','aft-deck','360'].includes(args.get('view')))dest.hash=args.get('view');
  return {...page,path:dest.pathname+dest.search+dest.hash};
}
export const localFont = s => s.replace(/https:\/\/fonts\.gstatic\.com\/[^)]+\/([^/)]+)/g,'./fonts/$1');
export function localScript(s,route){
  if(route==='/apartment/gart-viewer.js'){
    const mark='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 414 95" fill="currentColor"><text x="207" y="70" text-anchor="middle" font-family="Georgia,serif" font-size="79" letter-spacing="-3">'+company+'</text></svg>';
    return s.replace(/const LOGO = [^\n]+/,()=> 'const LOGO = '+JSON.stringify(mark)+';')
      .replaceAll("G'ART Studio",company).replaceAll('https://g-artstudio.ru','/');
  }
  if(route==='/apartment/index.js'){
    return s.replaceAll("G'ART Studio",company).replaceAll('https://g-artstudio.ru','/')
      .replaceAll('Want this interior?','Portfolio')
      .replaceAll('Хочу такой интерьер','Портфолио')
      .replace(/<p>\$\{L\(.+?This apartment was designed by .+?<\/p>/,()=>'<p>'+names.apartment+' · '+person+'</p>');
  }
  return s;
}

export function localPage(s,route){
  const key=displayKey(route);
  if(!Object.hasOwn(extensionMounts,key))return s;
  const title=names[key];
  s=s.replace(/<head\b[^>]*>/i,m=>m+localeScript)
    .replace(/I'm happy to be contacted about (The Helix|The Canyon House)\. My details are only used to reply to this enquiry\./g,'I understand that this is a demo.')
    .replace(/We've received your enquiry and will be in touch shortly\./gi,'Demo complete. No enquiry was sent.')
    .replace("Tell us what you're looking for and the sales team will be in touch.",'Demo only. No details will be sent.')
    .replace("Tell us a little about what you're looking for and we'll be in touch.",'Demo only. No details will be sent.')
    .replaceAll("Thank you. We'll be in touch.",'Demo complete. No enquiry was sent.')
    .replace(/<link[^>]*rel="preconnect"[^>]*>/gi,'')
    .replace(/https:\/\/fonts\.googleapis\.com\/css2[^"']+/g,key==='yacht'?'./archivo.css':'./fonts.css')
    .replaceAll('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','./three.min.js');
  if(key==='apartment')return s.replace(/<script[^>]*src="\.\/track\.js"[^>]*><\/script>/g,'');
  if(key==='yacht'){
    s=s.replace(/<script\b(?![^>]*\/swisseroo\/language\.js)[^>]+src=[^>]+>[\s\S]*?<\/script>/gi,'')
      .replaceAll('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','./jspdf.umd.min.js')
      .replace(/<a class="logo"[^>]*>[\s\S]*?<\/a>/,()=>'<a class="logo" href="/" target="_top"><span class="logo-name">'+company+'</span><span class="logo-tag">'+person+'</span></a>')
      .replace(/<nav class="site-nav"[^>]*>[\s\S]*?<\/nav>/,'<nav class="site-nav" id="site-nav"><a href="/" target="_top">Portfolio</a></nav>')
      .replace(/<a class="back label"[^>]*>[\s\S]*?<\/a>/,'<a class="back label" href="/" target="_top">← Portfolio</a>')
      .replace(/<footer class="site-footer"[\s\S]*?<\/footer>/,'<footer hidden><button id="ftQuote"></button></footer>')
      .replace(/<button class="cta wide" id="toForm"/,'<button style="display:none" class="cta wide" id="toForm"')
      .replace(/G\.note \|\| 'Demo of the Jackky M Studio[^\n]+/,()=>JSON.stringify(company+' · '+person)+';')
      .replaceAll('Summary &amp; enquiry','Configuration summary')
      .replaceAll('Jackky M Studio',company).replaceAll('info@jackky.it','')
      .replace("model: 'M12'",()=> 'model: '+JSON.stringify(title))
      .replaceAll('>M12<','>'+title+'<').replaceAll('Your M12','Your '+title);
    // Labels in the exported summary follow the active interface language.
    return s.replace("doc.text('CONFIGURATION SUMMARY',","doc.text(SwLocale.t('CONFIGURATION SUMMARY'),")
      .replace("doc.text('CONFIGURATION CODE',","doc.text(SwLocale.t('Configuration code').toUpperCase(),")
      .replace("doc.text(GROUPS[g].name.toUpperCase(),","doc.text(SwLocale.t(GROUPS[g].name).toUpperCase(),")
      .replace("doc.text(s.part.toUpperCase(),","doc.text(SwLocale.t(s.part).toUpperCase(),")
      .replace("doc.text(s.name + (s.original ? ' (original)' : ''),","doc.text(SwLocale.t(s.name + (s.original ? ' (original)' : '')),")
      .replace("doc.text(schemeLabel(g),","doc.text(SwLocale.t(schemeLabel(g)),")
      .replace("doc.textWithLink('Open this configuration online',","doc.textWithLink(SwLocale.t('Open this configuration online'),")
      .replace("doc.splitTextToSize(CONFIG.sheet.footer,","doc.splitTextToSize(SwLocale.t(CONFIG.sheet.footer),")
      .replace("toLocaleDateString('en-GB',","toLocaleDateString(SwLocale.code+'-CH',");
  }
  if(key==='the-helix')return s.replaceAll('The Helix',title)
    .replaceAll('media/hero_day_2x.jpg','media/hero_day_hd.jpg')
    .replaceAll('media/door_night_2x.jpg','media/door_night_hd.jpg');
  if(key==='the-canyon-house'){
    return s.replaceAll('The Canyon House',title)
      .replaceAll('Your name here',person).replaceAll('Listing agent · Your agency',company).replace('>YA<','>JS<')
      .replaceAll('Wolf, Sub-Zero','Fitted appliances').replaceAll('Control4','Integrated controls')
      .replaceAll('Starlink, fibre-ready','Satellite, fibre-ready').replaceAll('Starlink and fibre-ready','Satellite, fibre-ready')
      .replace(/<section class="madeby">[\s\S]*?<\/section>/g,'')
      .replace(/<footer><div class="wrap">[\s\S]*?<\/footer>/g,()=>'<footer><div class="wrap"><span>'+title+'</span><a href="/" target="_top">'+company+' · '+person+'</a></div></footer>');
  }
  if(key==='snowline-house')return s.replaceAll('Snowline House',title).replace('ODE <span>Creative</span>',company);
  return s;
}
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const localeScript='<script src="/swisseroo/language.js"></script>';
export function editionPage(page,args){
  const {title,group,publicPath,path}=deepLink(page,args);
  const tag=esc(title);
  const choices=['de','fr','it','en'].map((k,i)=>'<button data-language="'+k+'" lang="'+k+'" aria-label="'+['Deutsch','Français','Italiano','English'][i]+'" aria-pressed="false">'+k.toUpperCase()+'</button>').join('');
  const ink=group==='ink';
  const switcher=group==='apartment'?
    '<select aria-label="Rooms" id="roomsNav"><option value="">Rooms</option><option value="A">Kitchen & living</option><option value="B">Teen room</option><option value="C">Bedroom</option><option value="D">Bathroom</option><option value="D-1">Utility room</option></select>':
    group==='the-canyon-house'?'<a class="shortcut" href="'+publicPath+(args.has('tour')?'?plan':'?tour')+'">'+(args.has('tour')?'3D plan':'360° tour')+'</a>':
    group==='yacht'?'<a class="shortcut" href="'+publicPath+'?view=cabin-360">Cabin 360°</a>':'';
  const stage=ink?'<main><div class="intro"><span>Online preview</span><h1>'+tag+'</h1><p>Choose a motif, then try it on a 3D model.</p><ol><li>Select a design</li><li>Choose an area</li><li>Adjust the size and angle</li></ol><div class="zones">'+['Chest','Ribs','Upper back','Lower back','Neck','Upper arm','Forearm','Thigh','Calf'].map(k=>'<span>'+k+'</span>').join('')+'</div><a href="'+inkDemo+'" target="_blank" rel="noopener noreferrer">Open the 3D preview</a><small>The interactive preview opens on an external website in English.</small></div></main>':
   '<iframe id="experience" src="'+esc(path)+'" title="'+tag+'" allow="fullscreen; autoplay; accelerometer; gyroscope; xr-spatial-tracking"></iframe>';
  return '<!doctype html><html lang="de-CH"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><link rel="icon" href="/s-icon.svg"><title>'+tag+' · '+esc(company)+'</title><link rel="stylesheet" href="/swisseroo/toolbar.css"><script src="/swisseroo/language.js" data-mode="shell"></script></head><body><header><a href="/" class="home">← <span>Portfolio</span></a><strong>'+tag+'</strong><aside>'+switcher+'</aside><nav data-sw-bar aria-label="Language">'+choices+'</nav></header>'+stage+
    '<script>const frame=document.querySelector("#experience");document.querySelector("#roomsNav")?.addEventListener("change",e=>{const id=e.target.value;if(!id)return;const to=new URL(frame.src);to.searchParams.set("room",id.charAt(0));to.searchParams.delete("view");to.searchParams.delete("zone");if(id==="D-1"){to.searchParams.set("zone","D-1");to.searchParams.set("view","24.13,1.60,2.06,24.41,1.42,3.13")}frame.src=to.href;e.target.value=""});document.querySelectorAll(".shortcut").forEach(a=>a.onclick=()=>{let url=new URL(a.href);url.searchParams.set("lang",SwLocale.code);a.href=url.href});</script></body></html>';
}
