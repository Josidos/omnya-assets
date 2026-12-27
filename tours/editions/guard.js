// The original controls stay active. External navigation, payment and submissions stop here.
(()=>{
  const toast=kind=>parent.postMessage({swisseroo:kind},location.origin);
  window.open=()=>{toast('demo');return null};
  window.alert=()=>toast('demo');
  try{Object.defineProperty(window,'localStorage',{value:{getItem:()=>null,setItem(){},removeItem(){},clear(){},key:()=>null,length:0}})}catch{}
  const request=window.fetch.bind(window);
  window.fetch=(resource,init)=>{
    const url=new URL(resource.url||resource,location.href);
    if(url.protocol==='blob:'||url.protocol==='data:')return request(resource,init);
    const api=url.pathname;
    if(url.origin!==location.origin)return Promise.reject(new TypeError('Offline'));
    if(api.startsWith('/api/')){
      if(api==='/api/book')toast('demo');
      const result=api==='/api/travel'?{checked:false,fee:null,miles:null,outside:false}:api==='/api/book'?{ref:'DEMO'}:{busy:{}};
      return Promise.resolve(Response.json(result));
    }
    return request(resource,init);
  };
  addEventListener('submit',e=>{e.preventDefault();toast('demo')},true);
  addEventListener('click',e=>{
    const a=e.target.closest?.('a[href]');
    if(!a)return;
    const href=a.getAttribute('href')||'';
    const url=new URL(href,location.href);
    const block=()=>{e.preventDefault();e.stopImmediatePropagation()};
    if(url.origin!==location.origin||/^mailto:|^sms:|^tel:/.test(href)||['/terms','/privacy'].includes(url.pathname)){
      block();toast('demo');return;
    }
    if(window.swID===35&&url.pathname!==location.pathname&&['/','/portfolio','/pricing','/book'].includes(url.pathname)){
      block();location.assign(url.pathname+url.search+url.hash);
    }
  },true);
})();
// The server-rendered calendars contain the build date. Match the bundled React controls before hydration.
window.swCalendar=()=>{
 const n=window.swID,days='Sun Mon Tue Wed Thu Fri Sat'.split(' '),buttons=Array.from(document.querySelectorAll('button'));
 if([29,30,34,36].includes(n)){
   const week=buttons.filter(el=>/^(?:Today|Tomorrow|Sun|Mon|Tue|Wed|Thu|Fri|Sat)\d{1,2}$/.test(el.textContent)&&el.children.length===2);
   const d=new Date();
   d.setHours(n===34?0:12,0,0,0);
   week.forEach((el,i)=>{
     if(n===34&&i)d.setTime(d.getTime()+86400000);
     if(n!==34){do{d.setDate(d.getDate()+1)}while(!d.getDay())}
     el.children[0].textContent=n===34&&i<2?['Today','Tomorrow'][i]:days[d.getDay()];
     el.children[1].textContent=d.getDate();
   });
   if([29,30].includes(n)&&week.length)for(const b of buttons)if(/^Book (?:Sun|Mon|Tue|Wed|Thu|Fri|Sat)$/.test(b.textContent))b.lastChild.data=week[0].children[0].textContent;
 }
 if(n===38){
   const w=document.createTreeWalker(document.body,4);
   while(w.nextNode())if(w.currentNode.data==='316'&&w.currentNode.parentElement.textContent.includes('$'))w.currentNode.data=[0,5,6].includes(new Date().getDay())?'436':'316';
   const week=buttons.filter(el=>/^(?:Sun|Mon|Tue|Wed|Thu|Fri|Sat), [a-zA-Z]{3} \d+$/.test(el.textContent));
   week.forEach((el,i)=>el.textContent=new Date(Date.now()+86400000*(i+1)).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}));
 }
 if(n!==34)return;
 const slots=buttons.filter(el=>/^\d+:\d+ [AP]M(Full|[1-4] open)$/.test(el.textContent));
 const open=slots.find(el=>!el.disabled),full=slots.find(el=>el.disabled);
 if(!open||!full)return;
 const grid=open.parentElement,date=new Date(),seed=date.getFullYear()*400+31*date.getMonth()+date.getDate();
 const upcoming=[];
 for(let minutes=400;minutes<=1020;minutes+=10){
   if(minutes<=date.getHours()*60+date.getMinutes()+20)continue;
   const score=10*Math.abs(Math.sin(9.17*seed+.37*minutes));
   const places=score<3.2?0:score<5?1:score<6.5?2:4;
   const h=Math.floor(minutes/60),slot=(places?open:full).cloneNode(true);
   slot.children[0].textContent=((h+11)%12+1)+':'+String(minutes%60).padStart(2,'0')+(h<12?' AM':' PM');
   slot.children[1].textContent=places?places+' open':'Full';
   upcoming.push(slot);
 }
 const summary=[...document.querySelectorAll('legend span')].find(el=>el.textContent.includes(' open for '));
 if(summary)summary.firstChild.data=String(upcoming.filter(slot=>parseInt(slot.children[1].textContent)>=2).length);
 grid.replaceChildren(...upcoming);
};
