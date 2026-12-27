// Projection of the entrance wall displays onto the original scroll camera.
// Coordinates are in a 384 × 216 reference image. Moving video stays untouched.
export function entranceSigns({key,company,title}) {
  const world=document.getElementById('escena');
  if(!world)return;
  const show=key==='caldera', red=key==='ashdown';
  const portrait=innerWidth/innerHeight<0.8;
  if(portrait&&!show)return;
  const scene=document.createElement('div');
  scene.setAttribute('aria-hidden','true');
  scene.style.cssText='position:absolute;inset:0;z-index:2;pointer-events:none;overflow:hidden;contain:strict';
  world.appendChild(scene);
  const layer=document.createElement('div');
  layer.style.cssText='position:absolute;left:50%;top:50%;transform-origin:0 0;pointer-events:none';
  scene.appendChild(layer);
  const pigment=red?'#730e14':show?'#1e0b26':'#102038';
  const tint=red?'#d65146':show?'#f9886c':'#637897';
  const short=title.replace(/^(?:Stadion )|(?: Arena)$/g,'');
  function make(side) {
    const plane=document.createElement('div'),face=document.createElement('div');
    plane.style.cssText='position:absolute;left:0;top:0;transform-origin:0 0;overflow:hidden;backface-visibility:visible;width:1200px;height:300px;background:'+pigment;
    face.style.cssText='display:flex;position:absolute;inset:0;align-items:center;justify-content:center;gap:18px;flex-direction:column;box-sizing:border-box;font-family:Archivo,Arial,sans-serif;text-transform:uppercase;color:#fff4df;border-top:5px solid #ffffff29;border-bottom:4px solid #efd59a70;background:linear-gradient(180deg,#ffffff23,transparent 24%,#0003 90%),radial-gradient(ellipse at 43% 122%,'+tint+',transparent 68%),'+pigment;
    if(side===1)face.style.transform='scaleX(-1)';
    if(show)face.style.background='linear-gradient(90deg,#12071d80,#11071810,#12071d80),radial-gradient(circle at 50% 150%,#fff4ad 0%,#ff9961 19%,#ae3959 35%,#502252 54%,#200e2a 69%,#100815 98%)';
    const label=document.createElement('div');
    label.textContent=side===1?short:company;
    label.style.cssText='font-weight:800;letter-spacing:6px;font-size:128px;line-height:1.1;white-space:nowrap;text-shadow:0 0 10px #ffedd550;transform:scaleY(1.14)';
    if(show){
      label.style.fontSize='98px';
      label.style.transform='scaleY(1.18) translateY(-12px)';
      face.style.paddingInlineEnd='236px';
    }
    face.append(label);
    if(show){
      const line=document.createElement('div');line.textContent='•    •    •';
      line.style.cssText='font-size:26px;letter-spacing:20px;white-space:pre';face.append(line);
    }
    plane.append(face);layer.append(plane);
    return plane;
  }
  const left=make(-1),right=make(1);
  const central=document.createElement('div');
  central.style.cssText='position:absolute;display:grid;place-items:center;color:white;font:800 36px/1 Archivo,Arial,sans-serif;letter-spacing:5px;text-transform:uppercase;width:390px;height:128px;transform-origin:50% 50%;top:0;left:-195px;background:radial-gradient(ellipse at 52% 116%,#ffe9ae 5%,#fc9273 23%,#b84480 49%,#522665 75%,#24203f);text-shadow:0 0 12px #ffbcb6;box-shadow:0 0 22px #f683a387;overflow:hidden';
  central.textContent=short;
  const sideScreens=[];
  if(show){
    layer.append(central);
    for (const side of [-1,1]){
      const tile=central.cloneNode(true);
      tile.style.height='550px';tile.style.fontSize='56px';
      tile.style.background='radial-gradient(circle at 50% 103%,#fff2b8,#ff7d8a 55%,#461957 76%,#1f0a2a)';
      tile.style.boxShadow='0 0 14px #f996bc50';
      sideScreens.push([side,tile]);layer.append(tile);
    }
  }
  // Measured centers, widths and offsets for the three stage screens.
  const positions=[
    [0,99,74,53,84,15],[60,98,75,56,83,16],[120,96,77,59,82,18],
    [165,95,80,63,81,20],[210,91,81,69,78,23],[250,88,83,73,76,25],
    [300,86,89,80,76,28],[350,88,95,87,79,31],[400,98,101,95,88,35],
    [450,108,107,103,97,37],[500,109,117,120,90,44],[550,75,122,123,60,48],
    [600,10,125,124,-5,51],[630,-49,131,129,-59,55]
  ];
  const tracks=positions[0].slice(1).map((_,i)=>positions.map(row=>[row[0],row[i+1]]));
  const knots=show ? [[0,49],[45,52],[75,56],[105,61],[135,68],[150,73],[165,81],[180,89],[195,94],[210,101],[225,111],[240,123],[255,137],[270,161],[279,180],[286,197]] :
    red ? [[0,101],[15,110],[30,120],[45,131],[60,144],[75,164],[88,191],[95,210]] :
      [[0,76],[10,87],[15,97],[22,113],[30,142],[37,167],[43,202]];
  const value=(f,table)=>{
    for(let i=1;i<table.length;i++)if(f<=table[i][0]){
      const [a,b]=table[i-1],[x,y]=table[i];return b+(y-b)*Math.max(0,(f-a)/(x-a));
    }
    return table[table.length-1][1];
  };
  let lastFrame=-10,screenWidth=0,screenHeight=0;
  function paint(){
    const player=window.__halden;
    const current=player?.pintado>=0 ? player.pintado : player?.cur||0;
    const f=player&&player.estado!=='tunel' ? 9999 : Math.max(0,Math.round(current));
    if(f===lastFrame&&scene.clientWidth===screenWidth&&scene.clientHeight===screenHeight)return;
    lastFrame=f;screenWidth=scene.clientWidth;screenHeight=scene.clientHeight;
    const limit=show?630:knots.at(-1)[0];
    if(f>=limit){layer.style.visibility='hidden';return}
    layer.style.visibility='visible';
    const scale=portrait?Math.max(screenWidth/121.5,screenHeight/216)*0.67:Math.max(screenWidth/384,screenHeight/216);
    layer.style.transform='scale('+scale+') translate(-192px,-108px)';
    const r=value(f,knots);
    for(const [direction,panel] of [[-1,left],[1,right]]){
      if(r>=193){panel.style.display='none';continue}
      panel.style.display='block';
      const near=195,top=show?0.402:red?0.428:0.516;
      const bottom=show?0.238:red?-0.025:-0.016;
      const depth=(near/r-1)/1200;
      const s=[192*depth,108*depth,0,depth,0,(top+bottom)*near/300,0,0,0,0,1,0,192+direction*near,108-top*near,0,1];
      panel.style.transform='matrix3d('+s.join(',')+')';
    }
    if(show){
      const [y,width,offset,sideY,sideWidth]=tracks.map(track=>value(f,track));
      central.style.transform='translate(192px,'+(y-64)+'px) scale('+(width/390)+')';
      central.style.color=f<16?'transparent':'#fff';
      for(const [direction,screen] of sideScreens){
        const space= Math.min(sideWidth, Math.max(0, (r-offset)*2-0.7));
        screen.style.visibility=space<3?'hidden':'visible';
        screen.style.transform='translate('+(192+direction*offset)+'px,'+(sideY-275)+'px) scale('+(space/390)+','+(sideWidth/390)+')';
      }
    }
  }
  let id;
  function draw(){paint();id=requestAnimationFrame(draw)}
  draw();
  addEventListener('pagehide',()=>cancelAnimationFrame(id));
  addEventListener('pageshow',()=>{cancelAnimationFrame(id);draw()});
}
