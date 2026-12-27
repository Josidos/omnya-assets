// Optional maintainer build. Run from the folder with the pinned build dependencies.
// The desktop release already has the rendered fragments and needs only Node.js.
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { strict as assert } from 'node:assert';
const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(process.argv[2] || join(here,'../../..'));
const require = createRequire(resolve('package.json'));
const esbuild = require('esbuild');
const work = mkdtempSync(resolve('build-edition-'));
const read = p => readFileSync(p,'utf8');
const src = p => read(join(repo,'src',p));
const put = (path,text) => { mkdirSync(dirname(path),{recursive:true});writeFileSync(path,text); };
const stage = (path,text) => put(join(work,path),text);
const items = JSON.parse(read(join(here,'entries.json')));
const raw = JSON.parse(src('data/projects.json'));
const selected = items.map(e=>{
  const p=raw.find(p=>p.id===e.id);
  assert(p && p.gallery.length+1===e.images && p.videos.length===e.clips,e.id);
  return {...p, title:'SW_NAME_'+e.index, slug:'f'+e.index, category:e.id, description:e.description?'SW_DESC_'+e.index:''};
});
try {
  stage('package.json','{"name":"swisseroo-folios-build","private":true,"type":"module"}');
  stage('astro.config.mjs',"export default {site:'http://localhost', publicDir:'./empty-public', devToolbar:{enabled:false}};");
  stage('src/data/projects.json',JSON.stringify(selected));
  stage('src/lib/data.ts',src('lib/data.ts'));
  stage('src/lib/media.ts',src('lib/media.ts').replace("join(process.cwd(), 'public')","process.env.SW_MEDIA!"));
  stage('src/lib/alts.ts',`export const alt=(p,lang,index=-1)=>'SW_ALT_'+p.slug+'_'+(index+1)+'_END';`);
  stage('src/i18n.ts',`
    const categories=${JSON.stringify(Object.fromEntries(items.map(x=>[x.id,'SW_KIND_'+x.index])))};
    export const langFromPath=()=>'en',localize=p=>p, arOf=s=>s;
    export const t=()=>({categories,project:{description:()=>'',next:'Next project',media:'Project images',film:'Architecture film',playFilm:()=> 'Play the film',
      filmNote:'Silent film · Localised subtitles',filmNoteMusic:'',soundOn:'Restart film',play:['Play the film','']},
      cursor:{view:'',play:''},seo:{project:x=>x,description:()=>'',breadcrumbHome:'',breadcrumbWork:''}});`);
  stage('src/layouts/Base.astro',`<main><slot /></main>`);
  for(const c of ['Arrow','Frame','Clip']){
    let body=src('components/'+c+'.astro');
    if(c==='Clip') body=body.replace('{T.project.play[0]}<br />{T.project.play[1]}','{T.project.play[0]}');
    stage('src/components/'+c+'.astro',body);
  }
  // Use the original page queue, crop sizes, cover, frames, player and "next" layout.
  const view=src('views/Project.astro')
    .replace(/^import (EndCta|Duo|Num|SampleCta) from .+$/gm,'')
    .replace('<EndCta />','')
    .replace('<section class="pmedia"','<section id="galerie" class="pmedia"')
    .replace('label={`${p.title}, ${P.film}`}', 'label={P.film}')
    .replace('aria-label={`${P.next}: ${next.title}`}', 'aria-label={P.next} target="_top"');
  assert(view.includes('const blocks') && view.includes('id="galerie"') && view.includes('target="_top"'));
  stage('src/views/Project.astro',view);
  stage('src/pages/[key].astro',`---
import Project from '../views/Project.astro';
import { projects } from '../lib/data';
export function getStaticPaths() {return projects.map(p=>({params:{key:p.slug},props:{p}}))}
---
<Project p={Astro.props.p}/>`);
  const bin = resolve('node_modules/astro/bin/astro.mjs');
  const build = spawnSync(process.execPath,[bin,'build'],{cwd:work,stdio:'inherit',
    env:{...process.env,ASTRO_TELEMETRY_DISABLED:'1',SW_MEDIA:resolve(repo,'public')}});
  if(build.status!==0)throw Error('Astro build failed');
  for (const e of items) {
    let body=read(join(work,'dist','f'+e.index,'index.html'));
    body=body.slice(body.indexOf('<main>'),body.lastIndexOf('</main>')+7)
      .replaceAll('/projects/','/folio-media/projects/')
      .replaceAll('href="/work/f','href="SW_LINK_')
      .replace(/class="pm pm--video([^"]*)"/g,(_,tail,idx,txt)=>'id="film-'+(1+(txt.slice(0,idx).match(/class="pm pm--video/g)||[]).length)+'" class="pm pm--video'+tail+'"')
      .replace(/>\s*</g,'><').replaceAll('<div class="pm ', '\n<div class="pm ');
    assert(body.includes('SW_LINK_') && body.includes('SW_ALT_') && !body.includes('<script'));
    put(join(here,'pages',e.index+'.html'),body+'\n');
  }
  // Compile the original runtime against local copies of its pinned dependencies.
  const core=src('scripts/core.ts').replace(/^import [^;]+;/gm,'')
    .replace('export { gsap, ScrollTrigger, SplitText, Flip };','');
  const anim=src('scripts/anim.ts').replace(/^import [^;]+;/gm,'').replace('v.muted = false;', 'v.muted = true;');
  const hero=src('scripts/pages.ts').match(/export function project\(\) \{[\s\S]*?\n\}/)[0];
  const code=[core,anim,hero,read(join(here,'controls.ts'))].join('\n').replace(/^export /gm,'');
  const out=esbuild.transformSync(code,{loader:'ts',format:'iife',target:'es2020',legalComments:'inline'});
  put(join(here,'player.js'),'// Generated by prepare.mjs from the pinned core.ts, anim.ts, pages.ts and controls.ts.\n'+out.code);
} finally {
  rmSync(work,{recursive:true,force:true});
}
