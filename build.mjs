// Monta o Horizontes a partir do Modrinth (Fabric 1.21.1).
// Uso: node build.mjs <pasta-pack> <pasta-local>
//  - <pasta-pack>: vai para o zip público (só licenças abertas ou com permissão explícita).
//  - <pasta-local>: cópia dos restritos, só para checagem; o jogador baixa via INSTALAR-RESTRITOS.cmd.
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto';
const MC = '1.21.1'; const OUT = process.argv[2]; const LOCAL = process.argv[3];
const H = { headers: { 'User-Agent': 'modpack-builder/1.0' } };
const j = async u => { const r = await fetch(u, H); if (!r.ok) throw new Error(u + ' ' + r.status); return r.json(); };

const mods = [
  // desempenho e visual
  'fabric-api','sodium','iris','distanthorizons','lithium','ferrite-core','modernfix','immediatelyfast','entityculling','sodium-extra','reeses-sodium-options','continuity','entitytexturefeatures','entity-model-features','lambdynamiclights','sound-physics-remastered','ambientsounds','presence-footsteps','dynamic-fps','modmenu','cloth-config','3dskinlayers','not-enough-animations','wavey-capes','particle-rain','visuality','terralith','tectonic','krypton','yacl','debugify','particle-core','eating-animation','euphoria-patches','zoomify',
  // estruturas
  'yungs-api','yungs-better-dungeons','yungs-better-mineshafts','yungs-better-strongholds','yungs-better-ocean-monuments','yungs-better-desert-temples','yungs-better-jungle-temples','yungs-better-witch-huts','yungs-better-nether-fortresses','yungs-better-end-island','yungs-bridges','yungs-extras','when-dungeons-arise','dungeons-and-taverns','ct-overhaul-village','moogs-voyager-structures','repurposed-structures-fabric','explorify','structory','philips-ruins','incendium','nullscape','eternal-starlight',
  // criaturas e chefes
  'bosses-of-mass-destruction','mutant-monsters','friends-and-foes','illager-invasion','the-graveyard-fabric','naturalist','aquamirae',
  // animais (Alex's Mobs não existe para Fabric 1.21.1; estes cobrem a variedade)
  'critters-and-companions','ecologics','wilder-wild','mobs-of-mythology',
  // RPG e magia
  'spell-engine','skills','skill-tree','default-skill-trees','bard-more-rpg-classes','tiered','wizards','paladins-and-priests','rogues-and-warriors','archers','jewelry','better-combat','combat-roll','simply-swords','artifacts','immersive-armors','mythic-charms','trickster','mythic-upgrades',
  // raças e armas
  'origins','fantasy-races','extra-origins','mariums-soulslike-weaponry','epic-knights-shields-armor-and-weapons','medievalweapons','fantasy_weapons','dragonloot',
  // mundo
  'paradise-lost','enhanced-celestials',
  // exploração
  'emi','emi-loot','emiffect','jade','waystones','xaeros-minimap','xaeros-world-map','travelersbackpack','lootr',
  // imersão
  'first-person-model','cameraoverhaul','shoulder-surfing-reloaded','subtle-effects','wakes','physicsmod','itemphysic-lite','lambdabettergrass','animatica','better-animations-collection','smooth-swapping','visual-workbench','animated-doors','leaves-be-gone','immersive-hotbar','blur-plus','detail-armor-bar','status-effect-bars','item-borders','exposure',
];
const groups = [
  ['mods', ['fabric'], mods],
  ['shaderpacks', ['iris'], ['complementary-unbound', 'rethinking-voxels']],
  // Ordem = prioridade crescente no options.txt (o último vence).
  ['resourcepacks', ['minecraft'], ['3d-default','better-leaves','fancy-crops','better-lanterns','3d-ladders','animated-items','even-better-enchants','visual-armor-trims','low-on-fire','enhanced-boss-bars','fresh-animations']],
];
// Licenças que permitem redistribuir o arquivo sem alterações.
const OPEN = /^(MIT|Apache-2\.0|(L|A)?GPL-[23]\.\d(-only|-or-later)?|MPL-2\.0|BSD-[23]-Clause|CC0-1\.0|Unlicense|Zlib|ISC)$/;
// Licença própria que permite redistribuir dentro de modpack (com crédito): Complementary Agreement 1.3, seção 1.2.
const PERMITIDO = new Set(['rethinking-voxels']);

const MAIS_NOVA = new Set(['owo-lib']);
const seen = new Set(); const manifest = [];
async function get(dir, loaders, id) {
  if (seen.has(id)) return;
  const p = await j(`https://api.modrinth.com/v2/project/${id}`); if (seen.has(p.id)) return; seen.add(id); seen.add(p.id);
  // Dependências podem ser pacotes de textura ou shaders, não só mods.
  if (p.project_type === 'resourcepack') { dir = 'resourcepacks'; loaders = ['minecraft']; }
  else if (p.project_type === 'shader') { dir = 'shaderpacks'; loaders = ['iris']; }
  const vs = await j(`https://api.modrinth.com/v2/project/${p.id}/version?game_versions=${encodeURIComponent(JSON.stringify([MC]))}&loaders=${encodeURIComponent(JSON.stringify(loaders))}`);
  // Trickster e Feyflower exigem owo-lib 0.13 (só existe como alpha); os demais preferem a release estável.
  const v = (MAIS_NOVA.has(p.slug) ? vs[0] : vs.find(x => x.version_type === 'release') || vs[0]); if (!v) throw new Error('sem versão ' + id);
  const f = v.files.find(f => f.primary) || v.files[0];
  const lic = p.license?.id || '';
  const aberto = OPEN.test(lic) || PERMITIDO.has(p.slug);
  const dest = path.join(aberto ? OUT : LOCAL, dir, f.filename); fs.mkdirSync(path.dirname(dest), { recursive: true });
  const buf = Buffer.from(await (await fetch(f.url, H)).arrayBuffer());
  if (crypto.createHash('sha512').update(buf).digest('hex') !== f.hashes.sha512) throw new Error('hash diferente ' + id);
  fs.writeFileSync(dest, buf);
  manifest.push({ slug: p.slug, title: p.title, license: lic, version: v.version_number, dir, file: f.filename, download: f.url, sha512: f.hashes.sha512, page: `https://modrinth.com/project/${p.slug}`, noZip: !aberto });
  console.log(aberto ? 'zip  ' : 'local', dir, f.filename);
  for (const d of v.dependencies || []) if (d.dependency_type === 'required' && d.project_id) await get('mods', ['fabric'], d.project_id);
}
for (const [dir, l, list] of groups) for (const id of list) await get(dir, l, id);
fs.writeFileSync('manifest.json', JSON.stringify(manifest, null, 2));
const restritos = manifest.filter(m => m.noZip).map(({ dir, file, download, sha512, title }) => ({ dir, file, download, sha512, title }));
fs.writeFileSync(path.join(OUT, 'restritos.json'), JSON.stringify(restritos, null, 2));
console.log(`zip: ${manifest.length - restritos.length} | instalador local: ${restritos.length}`);
