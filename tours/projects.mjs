import { entries as folios } from './folios/routes.mjs';
import { names, displayKey } from './identity.mjs';

// Keep the publisher's internal routes for scene state. Use the display title in the address bar.
export const exterior = '/3d/?&favourites=&type=flyby&flyby=1&side=outside&controlPoint=85';
export const visit5 = '/visits/en/tour/mansion-5/';
export const visit7 = '/visits/en/english-mension-fisher-island-lot7/?scene=0';
export const slugs = ['the-landmark-reserve','solenne','the-park-toreo','tres60-hipodromo'];
export const venues = ['caldera','ashdown','halden'];
const publicPath = title => '/tour/' + title.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const projects = [
  ['residences','Façade & apartment','/residence-1/','/residence-1/assets/facade/facade-1920.jpg','one/index.html'],
  ['residences','Floor plans & 360°','/residence-2/','/residence-2/media/facade.jpg','two/index.html'],
  ['fisher','Island flyby',exterior,'/wp-content/themes/3d/assets/s3d/images/flyby/masterplan/day/85.jpg','fisher.html'],
  ...slugs.map((k,i)=>['watsi',['Tower & plans','Day & night','Apartment tour','Apartment plans'][i],
    '/'+k+'?lang=en','/buildings/'+k+'/'+['hero.jpg','hero-day.jpg','tower.jpg','hero.jpg'][i],'www/'+k+'/index.html']),
  ...['choose-your-seat','hold-to-build','burj-al-ballur'].map((k,i)=>['omnya',
    ['Stadium seating','Construction sequence','Seven viewpoints'][i],'/demo/'+k+'/','/demo/'+k+'/'+['assets/s1.jpg','d/0840.avif','assets/poster.jpg'][i],
    'omnya/demo/'+k+'/index.html']),
  ...venues.map((k,i)=>['ascenta',['Concert seating','Football seating','Arena seating'][i],
    '/ascenta/'+k+'/','/ascenta/'+k+'/esc/base.webp','ascenta/'+k+'/index.html']),
  ['apartment','Walk freely · 3D tour','/apartment/?lang=en','/apartment/dining.jpg','apartment/index.html'],
  ['ink','Tattoo try-on · online ↗','/ink/','/ink/cover.jpg','ink/cover.jpg'],
  ['yacht','Yacht & 360° cabin','/yacht/','/yacht/views/thumb_bay.webp','yacht/index.html'],
  ['the-helix','Tower · levels & 360°','/the-helix/','/the-helix/media/hero_day_hd.jpg','the-helix/index.html'],
  ['the-canyon-house','House · 3D plan & 360°','/the-canyon-house/','/the-canyon-house/media/hero_day_hd.jpg','the-canyon-house/index.html'],
  ['snowline-house','Scroll to build','/snowline-house/','/snowline-house/media/06_finished.jpg','snowline-house/index.html'],
  ...folios.map(p=>['folios',p.subtitle,'/folio-'+p.index+'/','/folio-media'+p.cover,'folios'+p.cover])
].map(([group,subtitle,path,image,entry],i)=>{
  const title=group==='folios'?folios.find(p=>p.index===i+1).title:names[displayKey(path)];
  return {group,title,subtitle,path,publicPath:publicPath(title),image,entry,index:i+1};
});
export const interiors=[visit5,visit7].map((path,i)=>({
  path, title:names['3d']+' · Villa 0'+(i?7:5),
  publicPath:publicPath(names['3d'])+'/villa-0'+(i?7:5)
}));
if(new Set(projects.map(p=>p.publicPath)).size!==projects.length)throw Error('Use a different title for each project.');

