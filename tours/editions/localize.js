(async()=>{
const {title,id,dict,packs}=await (await fetch('/local/strings.json')).json();
const langs=['de','fr','it','en'];
const labels={
 home:['Zur Übersicht','Retour aux projets','Torna ai progetti','Back to projects'],
 language:['Sprache','Langue','Lingua','Language'],
 demo:['Lokale Demo. Buchungen, Anfragen und Zahlungen werden nur simuliert. Bitte Testdaten verwenden.','Démo locale. Réservations, demandes et paiements simulés. Utilisez des données fictives.','Demo locale. Prenotazioni, richieste e pagamenti simulati. Usare dati di prova.','Local demo. Bookings, enquiries and payments are simulated. Use sample data.'],
 film:['Filmvorschau als Standbild. Die Filme sind auf der Originalseite verfügbar.','Aperçu fixe. Les films sont sur le site d’origine.','Anteprima statica. I film sono sul sito originale.','Still preview. Films are available on the original site.'],
 lite:['Kompakt','Aperçu','Anteprima','Preview'],
 missing:['Für die volle Bildfolge die Medienpakete neben den entpackten Ordner legen und neu starten.','Pour tout voir, placez les archives à côté du dossier extrait et redémarrez.','Per la sequenza completa mettete gli archivi accanto alla cartella estratta e riavviate.','For full media, put the packs beside the extracted folder and restart.']
};
const frame=document.querySelector('iframe'),home=document.querySelector('#home'),back=home.href;
const status=document.querySelector('#status'),banner=document.querySelector('#notice');
const buttons=Array.from(document.querySelectorAll('nav button'));
let current=Math.max(0,langs.indexOf(new URL(location).searchParams.get('lang')));
let timer,observer,redraw;
function notify(key='demo'){
  clearTimeout(timer);banner.textContent=labels[key][current]+(key==='missing'?' '+packs.join(', '):'');
  banner.hidden=false;timer=setTimeout(()=>banner.hidden=true,6000);
}
status.onclick=()=>notify(packs.length?'missing':'demo');
banner.onclick=()=>banner.hidden=true;
addEventListener('message',e=>{if(e.origin===location.origin&&e.source===frame.contentWindow&&e.data?.swisseroo==='demo')notify()});
function select(i){
 current=i; const code=langs[i];
 document.documentElement.lang=code==='de'?'de-CH':code;
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 home.href=back+'&lang='+code; home.title=home.ariaLabel=labels.home[i];
 document.querySelector('nav').ariaLabel=labels.language[i];
 status.textContent=packs.length?labels.lite[i]:'Demo';status.title=labels[packs.length?'missing':'demo'][i];
 history.replaceState(null,'','?lang='+code); banner.hidden=true;redraw?.();
}
buttons.forEach((b,i)=>b.onclick=()=>select(i));
select(current);
const key=s=>{
 let a=2166136261,b=5381;
 for(let i=0;i<s.length;i++){a=Math.imul(a^s.charCodeAt(i),16777619);b=(Math.imul(b,33)^s.charCodeAt(i))>>>0}
 return (a>>>0).toString(36)+'-'+b.toString(36);
};
const normalize=s=>s.replace(/\s+/g,' ').trim();
function translate(s){
 const original=normalize(s);
 if(!original)return s;
 const tr=x=>dict[key(x)]?.[current]??x;
 let translated=tr(original);
 if(translated===original&&id===39){
   const room=/^Go to (.+)$/.exec(original), pair=/^(Floor \d+|Available|Reserved|Sold) · (.+)$/.exec(original);
   if(room)translated=tr('Go to')+' '+tr(room[1]);
   else if(pair)translated=tr(pair[1]).replace(/^Floor /,tr('Floor')+' ')+' · '+(pair[2].startsWith('from ')?tr('from')+' '+pair[2].slice(5):tr(pair[2]));
   else if(/^(Enter floor|Floor) \d+$/.test(original))translated=original.replace(/(Enter floor|Floor)/,tr);
   else if(original.includes(' Bed · '))translated=original.replace(' Bed ',' '+tr('Bed')+' ').replace(' Bath ',' '+tr('Bath')+' ').replace(/ SF$/, ' '+tr('Sq Ft'));
   else if(original.includes(' Plus ')){const [one,two]=original.split(' Plus ');translated=tr(one)+' '+tr(two.replace(/\.$/,''))+'.'}
 }
 if(translated===original&&id===34&&/^\d+ open$/.test(original))translated=original.replace(' open',[' frei',' libres',' liberi',' open'][current]);
 if(translated===original&&id===38&&/^[A-Z][a-z]{2}, [A-Z][a-z]{2} \d{1,2}$/.test(original)&&current!==3){
  const date=Date.parse(original.slice(5)+' 2026');
  if(!isNaN(date))translated=tr(original.slice(0,3))+', '+new Intl.DateTimeFormat(document.documentElement.lang,{month:'short',day:'numeric'}).format(date);
 }
 if(translated===original&&/\d/.test(original))translated=original.replace(/^(Week|Step|Day|Hole|Stage|Phase|Section|Page|Frame|Ride|Photo|Image|Slide|Stop|Book|From|of)\b/,tr);
 if(translated===original)translated=original.replace(/(?:\(410\) ?\d{3}[- ]\d{4}|\+?1410\d{7}|[\w.-]+@[\w.-]+\.[a-z]{2,}|lynam\s*up(?:\s*media)?)/gi,'Swisseroo').replace(/\bJordan(?: Lynam)?\b/g,'Joss Schürmann');
 return translated===original?s:s.slice(0,s.search(/\S/))+translated+(s.match(/\s*$/)?.[0]||'');
}
function install(){
 observer?.disconnect();
 const doc=frame.contentDocument;
 if(!doc?.body)return;
 const previous=new WeakMap();
 const sheet=doc.createElement('style');
 sheet.textContent=`
 @media(max-width:740px){
  body{overflow-wrap:anywhere}
  h1,h2,h3,h4{hyphens:auto;text-wrap:balance}
  header a,header button{white-space:normal!important;text-align:center}
  header .shrink-0{flex-shrink:1}
  header nav{gap:6px!important}
  ${id===31?'header .display,header .font-semibold,header .font-bold{font-size:15px!important}header a,header button{font-size:12px!important;padding-inline:8px!important}':''}
  ${[28,29,30,31,32,33,36,37].includes(id)?'h2{max-width:100%;overflow-wrap:anywhere} .spec{white-space:normal} .grid>*{min-width:0}':''}
 }
 `;
 doc.head.append(sheet);
 function handle(el,a){
   const value=a?el.getAttribute(a):el.data;
   if(!value||!value.trim()||value.length>1500)return;
   let records=previous.get(el);if(!records)previous.set(el,records={});
   const old=records[a];
   const raw=old&&old.shown===value?old.raw:value;
   const shown=translate(raw);
   records[a]={raw,shown};
   if(shown!==value){if(a)el.setAttribute(a,shown);else el.data=shown}
 }
 const attrs=['title','placeholder','aria-label','alt'];
 function visit(el){
  if(el.nodeType===3){
   if(!el.parentElement?.closest('script,style,noscript,textarea,[contenteditable="true"]'))handle(el,'');
  } else if(el.nodeType===1){
   for(const a of attrs)if(el.hasAttribute(a))handle(el,a);
   if(el.matches('a[href^="https:"],a[href^="http:"],a[href^="mailto:"],a[href^="tel:"],a[href^="sms:"]')&&el.origin!==location.origin){
     el.removeAttribute('target');el.setAttribute('href','#sw-demo');el.onclick=e=>{e.preventDefault();notify()};
   }
   if(id===35&&el.tagName==='VIDEO'&&el.hasAttribute('src')&&!el.dataset.sw){
     el.dataset.sw='still';el.removeAttribute('src');el.controls=false;el.autoplay=false;
     el.style.cursor='help';el.onclick=()=>notify('film');el.title=labels.film[current];
     el.setAttribute('aria-label',labels.film[current]);
   }
  }
 }
 function walk(root){
   visit(root);if(root.nodeType===3)return;
   const iter=doc.createTreeWalker(root,5);
   while(iter.nextNode())visit(iter.currentNode);
 }
 observer=new MutationObserver(records=>{
   for(const r of records){
    if(r.type==='childList'){for(const el of r.addedNodes)if(el.isConnected)walk(el)}
    else visit(r.target);
   }
 });
 redraw=()=>{
   doc.documentElement.lang=document.documentElement.lang;
   doc.title=title+' · Swisseroo';
   walk(doc.body);
   for(const v of doc.querySelectorAll('video[data-sw]')){v.title=labels.film[current];v.ariaLabel=labels.film[current]}
 };
 redraw();observer.observe(doc.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:attrs});
 frame.classList.add('ready');
}
frame.addEventListener('load',()=>{
 const doc=frame.contentDocument;
 if(!doc?.body||doc.URL==='about:blank')return;
 const start=performance.now();
 const ready=()=>{
   if(doc!==frame.contentDocument)return;
   const controls=Array.from(doc.querySelectorAll('button,a,canvas')).filter(x=>!x.closest('noscript'));
   const hydrated=controls.length>0&&controls.every(el=>Object.keys(el).some(k=>k.startsWith('__reactProps')));
   if(id===39||hydrated||performance.now()-start>=4500)setTimeout(install,90);
   else setTimeout(ready,65);
 };
 ready();
});
frame.src='/';
})();
