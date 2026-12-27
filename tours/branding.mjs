import { entranceSigns } from './signs.mjs';
import { names, company, person, displayKey } from './identity.mjs';

// Apply the local display identity at response time. Original files remain byte-verifiable.
const escapeText = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const letters = '<path fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" d="M44 17c-7-7-26-6-26 4 0 12 28 9 28 22 0 10-19 11-27 4"/>';
export const icon = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" color="white"><rect width="64" height="64" rx="12" fill="#223a34"/>'+letters+'</svg>';
function wordmark(label,ink='#fff') {
  const size = Math.min(51,Math.floor(740/(label.length+1)));
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 99" width="500" height="99"><text x="250" y="64" fill="'+ink+'" font-family="Georgia,serif" font-size="'+size+'" text-anchor="middle" letter-spacing="1.4">'+escapeText(label)+'</text></svg>';
}

export function logoFor(route) {
  if (route==='/s-icon.svg' || route==='/favicon.svg')return icon;
  if (route.endsWith('/omnya_mark_white.svg'))return icon.replace('fill="#223a34"','fill="none"');
  const kind=route.match(/^\/buildings\/([^/]+)\/logo\.(?:png|svg)$/)?.[1];
  if (kind && Object.hasOwn(names,kind)) return wordmark(names[kind]);
  if (/mansion-big-logo(-white-crop)?\.png$/.test(route)) return wordmark(names['3d'],route.includes('white-crop')?'white':'#232e32');
  if (/^\/(?:brand\/watsi-logo\.png|assistant\/avatar(?:-96)?\.webp)$/.test(route))return icon;
  if (route.startsWith('/wp-content/') && /\/(?:contact-img\.jpg|about_us_photo\.jpg|broker_photo\.avif|asr-constuction-logo\.webp|12-inch-ppa-logo\.webp)$/.test(route))return icon;
}

export function brandFisher(config) {
  const en = value => ({en:value,uk:value});
  config.aboutUs = {
    manager:{img:'/s-icon.svg',name:person,position:company,link:''},
    content:[{en:'<h2>'+escapeText(names['3d'])+'</h2><p>'+escapeText(person)+'</p><p>'+escapeText(company)+'</p>'}],
    content_old:[],team:[]
  };
  config.manager_info={tel:'',email:'',name:en(person),position:en(company),img:'/s-icon.svg',socials:{}};
  config.social_media_links={};
  config.social_media_links_faq={};
  config.show_phoneNumber=false;
  config.g_contacts.email='';
  config.g_contacts.sales_department={google_maps_link:'',text:en(company)};
  return config;
}

function decorateArena(page,key,title) {
  const words=title.split(' ');
  const mark=escapeText(words.shift())+' <span>'+escapeText(words.join(' '))+'</span>';
  page=page.replace(/<div class="marca">.*?<\/div>/,'<div class="marca">'+mark+'</div>')
    .replace(/<div class="partido">.*?<\/div>/,'<div class="partido"><b>'+escapeText(company)+'</b> · '+escapeText(person)+'</div>');
  if(key==='caldera')page=page.replace('<span>Caldera Arena</span>','<span>'+escapeText(title)+'</span>')
    .replace('<h2>ELARA</h2>','<h2>'+escapeText(company)+'</h2>')
    .replace('>Afterglow World Tour</div>','>'+escapeText(person)+'</div>')
    .replace(/<a class="qr"[\s\S]*?<\/a>\s*<small>Website by[\s\S]*?<\/small>/,'<img class="qr" src="/s-icon.svg" alt=""><small><b>'+escapeText(company)+'</b>'+escapeText(person)+'</small>');
  return page;
}

const style = `
  .dev-logo, [data-dev-logo], .smarto_logo, .trp_logo, .w-footer__mark,
  a[href*="smarto.agency"], a[href*="therenderpros"], a[href*="dorapuig"],
  a[href*="dora.puig"], a[href*="wa.me/"], a[href*="api.whatsapp.com"],
  a[href*="ascentastudio.com"], a[href*="watsi.ai"], a[href^="mailto:"], a[href^="tel:"] {display:none!important}
  .w-footer__brand{text-transform:none!important}
  .marca{text-transform:uppercase}
  .tk .talon img.qr{border-radius:12%;height:auto;align-self:center}
  .tk .cuerpo .info h2{font-size:clamp(24px,4vw,54px)}
  .ss-contact{border:0;border-radius:16px;padding:30px 40px;text-align:center;color:#1c342e;background:#faf9f5;font:16px/1.3 system-ui;box-shadow:0 24px 80px #0003}
  .ss-contact::backdrop{background:#10151060;backdrop-filter:blur(5px)}
  .ss-contact button{position:absolute;inset:6px 9px auto auto;cursor:pointer;border:0;background:transparent;color:inherit;font-size:21px}
  .ss-contact b{display:block;font:32px/1.6 Georgia,serif}
  @media(max-width:560px){header .partido{font-size:9px;letter-spacing:.02em;max-width:47vw}header .marca{font-size:11px;letter-spacing:.08em}}
`;

// Some strings and links are created when a panel opens. Only change visible copy,
// and leave route keys, media URLs, hit tests and the viewer's state intact.
function onPage({title,company,person,key}) {
  const fisher=key==='3d';
  const pairs=[
    [/\b(?:The )?Mansions? on Fisher Island\b|The Mansions\b|(?:on )?Fisher Island\b/gi,title],
    [/Dora\s*Puig|David[- ]Emmanuel Cohen|Valeria\b/gi,person],
    [/The Render Pros|Vexos|Smarto(?:range)?(?:\.agency)?|(?:Omnya Lab|Ascenta Studio)|Watsi(?:\.ai)?|Lynam Up Media|Portuondo Perotti|ASR Construction/gi,company],
    [/Founder\s*\/\s*Principal Broker|CEO & Developer/gi,company],
    [/(?:info@dorapuig\.com|www\.mansionsonfisher\.com|\+?1?\s*\(?305\)?\s*613[-. ]2118)/gi,''],
    [/The Landmark (?:Reserve|Tijuana)|The Solenne|The Park Toreo(?: Residencial)?|360 Hip[oó]dromo/gi,title],
    [/\b(?:powered by|website by|developed by|designed by)\s*$/i,'']
  ];
  const clean = str => pairs.reduce((s,[exp,to])=>s.replace(exp,()=>to),str);
  const update = node => {
    if(node.nodeType===3){
      if(!node.parentElement || /^(?:STYLE|SCRIPT|NOSCRIPT|CODE|TEXTAREA)$/.test(node.parentElement.tagName))return;
      if(node.parentElement.tagName==='TITLE'){
        const desired=title+' · '+company;
        if(node.data!==desired)node.data=desired;
      }else if(node.data.length<=4600){
        const next=clean(node.data);
        if(next!==node.data)node.data=next;
      }
      return;
    }
    if(node.nodeType!==1)return;
    for (const prop of ['title','alt','aria-label','placeholder']){
      const val=node.getAttribute(prop);
      if(val && val!==clean(val))node.setAttribute(prop,clean(val));
    }
    if(node.matches('a[href]')){
      const raw=node.getAttribute('href');
      if(/^(?:tel:|mailto:)|(?:smarto\.agency|therenderpros\.com|dorapuig|dora\.puig|ascentastudio\.com|watsi\.ai|wa\.me\/|api\.whatsapp\.com)/i.test(raw)){
        node.style.setProperty('display','none','important');
        node.removeAttribute('href');
      }
    }
    if(fisher && node.matches('form'))node.style.setProperty('display','none','important');
  };
  const visit = node => {
    update(node);
    if(node.nodeType!==1 || /^(?:STYLE|SCRIPT|SVG|CANVAS)$/i.test(node.tagName))return;
    const tree=document.createTreeWalker(node,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
    while(tree.nextNode())update(tree.currentNode);
  };
  const watch=new MutationObserver(rows=>{
    for(const rec of rows){
      if(rec.type==='childList'){for(const n of rec.addedNodes)visit(n)}
      else update(rec.target);
    }
  });
  watch.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['href','alt','title','aria-label','placeholder']});
  const show=()=>{
    let d=document.querySelector('dialog.ss-contact');
    if(!d){
      d=document.createElement('dialog');
      d.className='ss-contact';
      const t=document.createElement('b');t.textContent=company;
      const close=document.createElement('button');close.textContent='×';close.setAttribute('aria-label','Close');
      close.onclick=()=>d.close();
      d.addEventListener('click',ev=>{if(ev.target===d)d.close()});
      d.append(close,t,document.createTextNode(person));document.body.append(d);
    }
    if(!d.open)d.showModal();
  };
  document.addEventListener('click',event=>{
    if(!(event.target instanceof Element))return;
    const b=event.target.closest('button,a,[role="button"],[data-open-menu],li');
    const s=(b?.textContent||'').trim();
    const contact=fisher && /^(?:about us|contact|inquire now|brochure|video|home)$/i.test((event.target.textContent||'').trim());
    if(contact||b?.classList.contains('register')||/whatsapp|(?:^|\s)wa\.me\//i.test(s+' '+(b?.getAttribute('aria-label')||''))){
      event.preventDefault();event.stopImmediatePropagation();
      if(contact && event.target.textContent.trim().toLowerCase()==='home'){location.assign('/');return}
      show();
    }
  },true);
}

export function brandedHTML(html,route) {
  const key=displayKey(route);
  if(!Object.hasOwn(names,key))return html;
  const title=names[key];
  const data=JSON.stringify({title,company,person,key}).replaceAll('<','\\u003c');
  html=html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi,'')
    .replace(/<meta\b[^>]*(?:property=["']og:|name=["'](?:description|twitter:|author|publisher|copyright))[^>]*>/gi,'')
    .replace(/<link\b[^>]*rel=["'](?:canonical|(?:shortcut )?icon|apple-touch-icon|manifest)["'][^>]*>/gi,'')
    .replace(/<head\b[^>]*>/i,m=>m+'<meta charset="utf-8"><title>'+escapeText(title)+' · '+escapeText(company)+'</title><link rel="icon" href="/s-icon.svg">')
    .replace(/<\/head>/i,'<style>'+style+'</style></head>');
  if(['halden','ashdown','caldera'].includes(key)){
    html=decorateArena(html,key,title).replace(/<\/body>/i,()=>'<script>('+entranceSigns.toString()+')('+data+')</script></body>');
  }
  if(key==='residence-1')html=html.replace('THE RESIDENCE · ALGIERS',escapeText(title)+' · '+escapeText(company));
  if(key==='hold-to-build')html=html.replaceAll('>Omnya Lab<','>'+escapeText(company)+'<').replace('>Homes<','>'+escapeText(title)+'<');
  if(key==='choose-your-seat')html=html.replace('Choose your seat · loading',escapeText(title)+' · loading');
  if(key==='burj-al-ballur')html=html.replace('Burj Al Ballur · Riyadh',escapeText(title)).replace('>Register interest<','>'+escapeText(company)+'<');
  if(['3d','the-landmark-reserve','the-park-toreo','tres60-hipodromo','solenne','burj-al-ballur'].includes(key)){
    html=html.replace(/<\/head>/i,()=>'<script>('+onPage.toString()+')('+data+')</script></head>');
  }
  return html;
}


// These substitutions are restricted to text literals in the pinned builds.
export function brandedScript(source,route) {
  if (route==='/residence-1/content.js') return source.replace('"The Residence"',JSON.stringify(names['residence-1'])).replace('"Algiers, Algeria"',JSON.stringify(company));
  if (route==='/residence-2/assets/index-DNyPpxqG.js') return source.replace('name:"Résidence"','name:'+JSON.stringify(names['residence-2']));
  if (route!=='/assets/index-Cnv_pQpt.js')return source;
  const items=[
    ['the-landmark-reserve','The Landmark Reserve','THE LANDMARK','RESERVE'],
    ['solenne','The Solenne','THE','SOLENNE'],
    ['the-park-toreo','The Park Toreo Residencial','THE PARK','TOREO'],
    ['tres60-hipodromo','360 Hipódromo','360','HIPÓDROMO']
  ];
  for(const [key,old,one,two] of items){
    const title=names[key], words=title.toUpperCase().split(' ');
    source=source.replace('wordmark:[`'+one+'`,`'+two+'`]','wordmark:'+JSON.stringify(words))
      .replaceAll(old,title);
  }
  return source.replaceAll('Valeria',person)
    .replace(/(?:The third and final condominium tower of The Landmark Tijuana|Apartments at Plaza Toreo City Complex, Tijuana|Brickell Bay Residences|Your life from another perspective|La tercera y última torre de condominios de The Landmark Tijuana|Departamentos en Plaza Toreo City Complex, Tijuana|Residencias en Brickell Bay|Tu vida desde otra perspectiva)/g,company)
    .replace(/Unofficial demo, not affiliated with [^.`]+\./g,'Concept demo.')
    .replace(/Demo no oficial, sin relación con [^.`]+\./g,'Demo conceptual.')
    .replace('imagery by Lynam Up Media, AI-generated','imagery generated with AI')
    .replace('imágenes de Lynam Up Media, generadas con IA','imágenes generadas con IA')
    .replace('children:`watsi`','children:'+JSON.stringify(company))
    .replace(/whatsapp:`[0-9]+`/g,'whatsapp:`0000000000`')
    .replaceAll('`Powered by`','``').replaceAll('`Desarrollado por`','``');
}


export function framePage(project) {
  const title=escapeText(project.title)+' · '+escapeText(company);
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title><link rel="icon" href="/s-icon.svg">
<style>body{background:#101613;margin:0}iframe{display:block;position:fixed;border:0;inset:0;width:100%;height:100%;height:100dvh}</style>
</head><body><iframe title="${title}" allowfullscreen allow="fullscreen; autoplay; accelerometer; gyroscope" src="${escapeText(project.path)}"></iframe></body></html>`;
}
