import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const MC='1.21.1'; const OUT=process.argv[2];
const H={headers:{'User-Agent':'modpack-builder/1.0'}};
const j=async u=>{const r=await fetch(u,H);if(!r.ok)throw new Error(u+' '+r.status);return r.json();};
const mods=['fabric-api','sodium','iris','distanthorizons','lithium','ferrite-core','modernfix','immediatelyfast','entityculling','sodium-extra','reeses-sodium-options','continuity','entitytexturefeatures','entity-model-features','lambdynamiclights','sound-physics-remastered','ambientsounds','presence-footsteps','dynamic-fps','modmenu','cloth-config','3dskinlayers','not-enough-animations','wavey-capes','particle-rain','visuality','terralith','tectonic','krypton','yacl','debugify','particle-core','eating-animation','euphoria-patches','zoomify','yungs-api','yungs-better-dungeons','yungs-better-mineshafts','yungs-better-strongholds','yungs-better-ocean-monuments','yungs-better-desert-temples','yungs-better-jungle-temples','yungs-better-witch-huts','yungs-better-nether-fortresses','yungs-better-end-island','yungs-bridges','yungs-extras','when-dungeons-arise','dungeons-and-taverns','ct-overhaul-village','moogs-voyager-structures','repurposed-structures-fabric','explorify','structory','philips-ruins','incendium','nullscape','eternal-starlight','bosses-of-mass-destruction','mutant-monsters','friends-and-foes','illager-invasion','the-graveyard-fabric','naturalist','spell-engine','wizards','paladins-and-priests','rogues-and-warriors','archers','jewelry','better-combat','combat-roll','simply-swords','artifacts','immersive-armors','waystones','xaeros-minimap','xaeros-world-map','travelersbackpack','lootr'];
const groups=[['mods',['fabric'],mods],['shaderpacks',['iris'],['complementary-unbound']],['resourcepacks',['minecraft'],['fresh-animations']]];
const seen=new Set(); const manifest=[];
async function get(dir,loaders,id){
  if(seen.has(id))return; 
  const p=await j(`https://api.modrinth.com/v2/project/${id}`); if(seen.has(p.id))return; seen.add(id); seen.add(p.id);
  const vs=await j(`https://api.modrinth.com/v2/project/${p.id}/version?game_versions=${encodeURIComponent(JSON.stringify([MC]))}&loaders=${encodeURIComponent(JSON.stringify(loaders))}`);
  const v=vs.find(x=>x.version_type==='release')||vs[0]; if(!v)throw new Error('no version '+id);
  const f=v.files.find(f=>f.primary)||v.files[0];
  const dest=path.join(OUT,dir,f.filename); fs.mkdirSync(path.dirname(dest),{recursive:true});
  const buf=Buffer.from(await (await fetch(f.url,H)).arrayBuffer());
  const sha=crypto.createHash('sha512').update(buf).digest('hex'); if(sha!==f.hashes.sha512)throw new Error('hash mismatch '+id);
  fs.writeFileSync(dest,buf); manifest.push({slug:p.slug,title:p.title,license:p.license?.id,version:v.version_number,file:`${dir}/${f.filename}`,url:`https://modrinth.com/project/${p.slug}`});
  console.log('ok',dir,f.filename);
  for(const d of v.dependencies||[]) if(d.dependency_type==='required'&&d.project_id) await get('mods',['fabric'],d.project_id);
}
for(const [dir,l,list] of groups) for(const id of list) await get(dir,l,id);
fs.writeFileSync(path.join(OUT,'..','manifest.json'),JSON.stringify(manifest,null,2));
