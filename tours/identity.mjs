// Display names only. Resource paths and inventory IDs are stable across editions.
export const company = 'Swisseroo';
export const person = 'Joss Schürmann';
export const names = Object.freeze({
  'residence-1':'Maison Aurève',
  'residence-2':'Résidence Clévia',
  '3d':'Rives d’Aveline',
  'the-landmark-reserve':'Tour Montévia',
  'solenne':'Sonnenried',
  'the-park-toreo':'Lindenquai',
  'tres60-hipodromo':'Drei Gärten',
  'choose-your-seat':'Stadion Alpenbogen',
  'hold-to-build':'Villa Lärchenrain',
  'burj-al-ballur':'Tour de Cristal',
  'caldera':'Lumera Arena',
  'ashdown':'Stadion Auenfels',
  'halden':'Valdorin Arena',
  'apartment':'Maison Riveclaire',
  'ink':'Atelier Encre',
  'yacht':'Lacora 12',
  'the-helix':'Tour Belrive',
  'the-canyon-house':'Villa Rochebrune',
  'snowline-house':'Chalet Arvenlicht'
});
export const displayKey = path => {
  const parts = path.split('?')[0].split('/').filter(Boolean);
  if (parts[0] === 'visits') return '3d';
  return ['ascenta','demo'].includes(parts[0]) ? parts[1] : parts[0];
};
