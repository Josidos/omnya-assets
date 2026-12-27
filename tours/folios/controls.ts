// A desktop reveal initially clips the whole image. IntersectionObserver can miss
// that frame on quick jumps. Check its physical position independently of the mask.
function keepGalleryReady() {
  const pictures=Array.from(document.querySelectorAll<HTMLImageElement>('.pmedia img,.next img'));
  // All files in this edition live on loopback. Fill remaining sources at low
  // priority after the first paint, including the cover of the following project.
  function release(img:HTMLImageElement) {
    if (img.dataset.src) {
      if(img.dataset.srcset)img.srcset=img.dataset.srcset;
      img.src=img.dataset.src;
      delete img.dataset.src;delete img.dataset.srcset;
    }
    if(img.loading==='lazy')img.loading='eager';
  }
  let i=0;
  const finish=()=>{
    if(i===pictures.length)return;
    const img=pictures[i++];
    if(img.dataset.src)img.fetchPriority='low';
    release(img);
    window.setTimeout(finish,125);
  };
  window.setTimeout(finish,1650);
  let scheduled=false;
  const check=()=>{
    scheduled=false;
    let pending=0;
    for (const img of pictures) {
      if (!img.dataset.src) continue;
      const box=img.getBoundingClientRect();
      if (box.top>innerHeight*2.5 || box.bottom< -1.5*innerHeight){pending++;continue;}
      release(img);
    }
    if(!pending){
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
    }
  };
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(check)}}
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  check();
}
// Timeline controls are local to the viewer, with no external tracking or native sound UI.
function attachControls() {
  for (const v of document.querySelectorAll<HTMLVideoElement>('video')) {
    v.muted=true;
    v.disableRemotePlayback=true;
    const stage=v.closest<HTMLElement>('.frame')!;
    stage.classList.add('sw-film');
    const film=stage.closest<HTMLElement>('[data-film]');
    const section=document.body.dataset.folio;
    const cues=section==='25'?window.SwCues:[];
    const slate=window.SwSlate;
    if (cues.length)stage.classList.add('has-cues');
    const art=document.querySelector<HTMLImageElement>('[data-hero-img]')!;
    const card=document.createElement('div');
    card.className='sw-card';
    card.setAttribute('aria-hidden','true');
    card.hidden=true;
    card.textContent=document.querySelector('h1')!.textContent;
    card.style.setProperty('--pic','url("'+art.src+'")');
    const words=document.createElement('div');
    words.className='sw-sub';words.hidden=true;
    words.setAttribute('data-sw-skip','');
    const deck=document.createElement('div');
    deck.className='deck';
    deck.setAttribute('role','group');
    deck.setAttribute('aria-label','Film controls');
    deck.innerHTML='<button type="button">Play clip</button><input type="range" step=".1" min="0" max="1" value="0" aria-label="Playback position"><time>0:00</time><button type="button" aria-label="Full screen">⛶</button>';
    const [toggle,full]=deck.querySelectorAll('button'), timeline=deck.querySelector('input')!, time=deck.querySelector('time')!;
    if(!stage.requestFullscreen&&!stage.webkitRequestFullscreen)full.remove();
    stage.append(card,words,deck);
    if(film&&!film.classList.contains('is-playing'))deck.hidden=true;
    const start=film?.querySelector<HTMLButtonElement>('.film__play');
    start?.addEventListener('click',()=>{deck.hidden=false;v.controls=false});
    const stamp=(n:number)=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
    let hide:number;
    function wake() {
      clearTimeout(hide);stage.classList.remove('idle');
      if(!v.paused)hide=window.setTimeout(()=>stage.classList.add('idle'),2200);
    }
    function render(t:number) {
      const on=slate && ((t<slate[0])||(t>=slate[1]));
      if(card.hidden===!!on)card.hidden=!on;
      if(!cues.length)return;
      const code=window.SwLocale.code;
      const cue=cues.find(c=>t>=c[0]&&t<c[1]);
      const label=cue?.[2+['de','fr','it','en'].indexOf(code)]||'';
      if(words.textContent!==label)words.textContent=label;
      if(words.hidden===!!label)words.hidden=!label;
    }
    function update() {
      render(v.currentTime);
      if(!Number.isFinite(v.duration))return;
      timeline.max=String(v.duration);
      timeline.value=String(v.currentTime);
      time.textContent=stamp(v.currentTime)+' / '+stamp(v.duration);
    }
    if(v.requestVideoFrameCallback){
      const frame=(_,meta)=>{render(meta.mediaTime);v.requestVideoFrameCallback(frame)};
      v.requestVideoFrameCallback(frame);
    }
    const repaint=()=>render(v.currentTime);
    new MutationObserver(repaint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    for(const name of ['timeupdate','seeking','seeked','loadedmetadata'])v.addEventListener(name,update);
    const sizing=()=>{
      const width=Math.min(stage.clientWidth,stage.clientHeight*16/9);
      words.style.setProperty('--sub-bottom',((stage.clientHeight-width*9/16)/2+width*.028)+'px');
      words.style.setProperty('--sub-h',width*.08+'px');
      words.style.setProperty('--sub-size',Math.min(48,Math.max(10,width*.030))+'px');
    };
    new ResizeObserver(sizing).observe(stage);
    const showState=()=>{
      const text=v.paused?'Play clip':'Pause clip';
      toggle.textContent=text;toggle.setAttribute('aria-label',text);
      wake();
    };
    v.addEventListener('play',()=>{if(v.dataset.paused)v.pause();showState()});
    v.addEventListener('pause',showState);
    function load(){
      if(!v.getAttribute('src'))v.src=pickSrc(v);
    }
    toggle.onclick=()=>{
      if(v.paused){
        delete v.dataset.paused;load();
        v.play().catch(()=>{v.controls=true});
      }else{v.dataset.paused='1';v.pause()}
    };
    timeline.oninput=()=>{load();v.currentTime=Number(timeline.value);update();wake()};
    full.onclick=async()=>{
      try{
        if(document.fullscreenElement)await document.exitFullscreen();
        else if(stage.requestFullscreen)await stage.requestFullscreen();
        else stage.webkitRequestFullscreen();
      }catch{full.hidden=true}
    };
    document.addEventListener('fullscreenchange',()=>{
      full.setAttribute('aria-label',document.fullscreenElement?'Exit full screen':'Full screen');wake();
    });
    for(const name of ['pointerenter','pointermove','pointerdown','focusin'])stage.addEventListener(name,wake);
    showState();update();
  }
  // Even on reduced motion or when autoplay is blocked, the player remains reachable.
  const jump=(id:string)=>{
    const el=document.getElementById(id);
    if(!el)return;
    if(lenis) lenis.scrollTo(el,{immediate:reduced,offset:0});
    else el.scrollIntoView({behavior:reduced?'instant':'smooth'});
    el.setAttribute('tabindex','-1');
    el.focus({preventScroll:true});
  };
  window.swJump=jump;
  const destination=location.hash.slice(1);
  if(/^(galerie|film-[1-3])$/.test(destination))jump(destination);
  const next=document.querySelector<HTMLAnchorElement>('a.next');
  if(next)next.addEventListener('click',()=>{
    const url=new URL(next.href);
    url.searchParams.set('lang', window.SwLocale.code);
    next.href=url.href;
  });
}
async function enter() {
  initLenis();
  const intro=new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
  await initPage(intro);
  project();keepGalleryReady();attachControls();
  ScrollTrigger.refresh();
}
enter().catch(e=>{
  console.error(e);
  document.documentElement.classList.remove('js');
  for (const el of document.querySelectorAll<HTMLImageElement>('img[data-src]'))el.src=el.dataset.src!;
  for(const v of document.querySelectorAll<HTMLVideoElement>('video')){v.src=pickSrc(v);v.controls=true;}
});
