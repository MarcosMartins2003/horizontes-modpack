# Horizontes

Modpack pessoal de aventura, magia e visual para o Technic Launcher. Fabric 1.21.1 com Distant Horizons, Iris, estruturas épicas, chefes, classes de RPG, magia (Spell Engine, Trickster) e mods de imersão.

## Shaders

- **Rethinking Voxels** de gri573, baseado no Complementary Reimagined da Complementary Development. Vem no pack e é redistribuído sem alterações sob o Complementary Agreement 1.3 (seção 1.2). Problemas causados pela inclusão são responsabilidade do autor do modpack.
- **Complementary Unbound** da Complementary Development (EminGT) com **Euphoria Patches**. *Não* vem no zip.

## Como funciona

O zip público tem só arquivos de licença aberta. Os restritos (pasta `local/`, fora do git) e as configurações iniciais (`padroes/`) vão direto para a pasta do pack com `sincronizar-local.ps1`. Para outra máquina, existe o `INSTALAR-RESTRITOS.cmd` dentro do pack, que baixa os restritos do Modrinth.

Para refazer o pack: `node build.mjs pack local`, depois `python check_deps.py` sobre os mods.

## Incluídos no zip (licenças abertas)

| Projeto | Versão | Licença |
|---|---|---|
| [Fabric API](https://modrinth.com/project/fabric-api) | 0.116.18+1.21.1 | Apache-2.0 |
| [Iris Shaders](https://modrinth.com/project/iris) | 1.8.14-beta.1+1.21.1-fabric | LGPL-3.0-only |
| [Distant Horizons](https://modrinth.com/project/distanthorizons) | 3.3.3-1.21.1 | LGPL-3.0-only |
| [Lithium](https://modrinth.com/project/lithium) | mc1.21.1-0.15.4-fabric | LGPL-3.0-only |
| [FerriteCore](https://modrinth.com/project/ferrite-core) | 7.0.3-fabric | MIT |
| [ModernFix](https://modrinth.com/project/modernfix) | 5.25.1+mc1.21.1 | LGPL-3.0-only |
| [ImmediatelyFast](https://modrinth.com/project/immediatelyfast) | 1.6.15+1.21.1-fabric | LGPL-3.0-or-later |
| [Sodium Extra](https://modrinth.com/project/sodium-extra) | mc1.21.1-0.9.5+fabric | LGPL-3.0-only |
| [Reese's Sodium Options](https://modrinth.com/project/reeses-sodium-options) | mc1.21.1-2.2.6+fabric | MIT |
| [Continuity](https://modrinth.com/project/continuity) | 3.0.0+1.21 | LGPL-3.0-only |
| [[ETF] Entity Texture Features](https://modrinth.com/project/entitytexturefeatures) | 7.2.7-fabric-1.21 | LGPL-3.0-only |
| [[EMF] Entity Model Features](https://modrinth.com/project/entity-model-features) | 3.3.12-fabric-1.21 | LGPL-3.0-only |
| [Sound Physics Remastered](https://modrinth.com/project/sound-physics-remastered) | fabric-1.21.1-1.5.2 | GPL-3.0-only |
| [AmbientSounds](https://modrinth.com/project/ambientsounds) | 6.3.11 | LGPL-3.0-only |
| [CreativeCore](https://modrinth.com/project/creativecore) | 2.13.54 | LGPL-3.0-only |
| [Dynamic FPS](https://modrinth.com/project/dynamic-fps) | 3.11.4 | MIT |
| [Mod Menu](https://modrinth.com/project/modmenu) | 11.0.5 | MIT |
| [Text Placeholder API](https://modrinth.com/project/placeholder-api) | 2.4.2+1.21 | LGPL-3.0-only |
| [Cloth Config API](https://modrinth.com/project/cloth-config) | 15.0.140+fabric | LGPL-3.0-only |
| [Particle Rain](https://modrinth.com/project/particle-rain) | v4.0.4+1.21.1-fabric | MIT |
| [Visuality](https://modrinth.com/project/visuality) | 0.7.7+1.21 | MIT |
| [Lithostitched](https://modrinth.com/project/lithostitched) | 1.8.1-fabric-21.1 | MIT |
| [Tectonic](https://modrinth.com/project/tectonic) | 3.0.28-fabric-21.1 | MIT |
| [Krypton](https://modrinth.com/project/krypton) | 0.2.8 | LGPL-3.0-only |
| [YetAnotherConfigLib (YACL)](https://modrinth.com/project/yacl) | 3.8.2+1.21.1-fabric | LGPL-3.0-or-later |
| [Debugify](https://modrinth.com/project/debugify) | 1.21.1+1.1 | LGPL-3.0-only |
| [Particle Core](https://modrinth.com/project/particle-core) | 0.3.3+1.21 | MIT |
| [Fabric Language Kotlin](https://modrinth.com/project/fabric-language-kotlin) | 1.14.2+kotlin.2.4.21 | Apache-2.0 |
| [Eating Animation](https://modrinth.com/project/eating-animation) | 1.9.72 | MIT |
| [Euphoria Patches](https://modrinth.com/project/euphoria-patches) | 1.11.2-r5.10-fabric | MPL-2.0 |
| [Zoomify (Zoom)](https://modrinth.com/project/zoomify) | 2.15.2+1.21.1 | LGPL-3.0-only |
| [YUNG's API](https://modrinth.com/project/yungs-api) | 1.21.1-Fabric-5.1.9 | LGPL-3.0-only |
| [YUNG's Better Dungeons](https://modrinth.com/project/yungs-better-dungeons) | 1.21.1-Fabric-5.1.4 | LGPL-3.0-only |
| [YUNG's Better Mineshafts](https://modrinth.com/project/yungs-better-mineshafts) | 1.21.1-Fabric-5.1.1 | LGPL-3.0-only |
| [YUNG's Better Strongholds](https://modrinth.com/project/yungs-better-strongholds) | 1.21.1-Fabric-5.1.3 | LGPL-3.0-only |
| [YUNG's Better Ocean Monuments](https://modrinth.com/project/yungs-better-ocean-monuments) | 1.21.1-Fabric-4.1.2 | LGPL-3.0-only |
| [YUNG's Better Desert Temples](https://modrinth.com/project/yungs-better-desert-temples) | 1.21.1-Fabric-4.1.5 | LGPL-3.0-only |
| [YUNG's Better Jungle Temples](https://modrinth.com/project/yungs-better-jungle-temples) | 1.21.1-Fabric-3.1.2 | LGPL-3.0-only |
| [YUNG's Better Witch Huts](https://modrinth.com/project/yungs-better-witch-huts) | 1.21.1-Fabric-4.1.1 | LGPL-3.0-only |
| [YUNG's Better Nether Fortresses](https://modrinth.com/project/yungs-better-nether-fortresses) | 1.21.1-Fabric-3.1.5 | LGPL-3.0-only |
| [YUNG's Better End Island](https://modrinth.com/project/yungs-better-end-island) | 1.21.1-Fabric-3.1.2 | LGPL-3.0-only |
| [YUNG's Bridges](https://modrinth.com/project/yungs-bridges) | 1.21.1-Fabric-5.1.1 | LGPL-3.0-only |
| [YUNG's Extras](https://modrinth.com/project/yungs-extras) | 1.21.1-Fabric-5.1.1 | LGPL-3.0-only |
| [MVS - Moog's Voyager Structures](https://modrinth.com/project/moogs-voyager-structures) | 5.1.3 | MIT |
| [Moog's Structure Lib (moogs_structures)](https://modrinth.com/project/moogs-structure-lib) | 3.4.2-fabric-1.21.1 | LGPL-3.0-only |
| [Repurposed Structures - Fabric](https://modrinth.com/project/repurposed-structures-fabric) | 7.5.22+1.21.1-fabric | LGPL-3.0-only |
| [MidnightLib](https://modrinth.com/project/midnightlib) | 1.10.0+1.21.1-fabric | MIT |
| [Eternal Starlight](https://modrinth.com/project/eternal-starlight) | 0.9.1+1.21.1+fabric | MIT |
| [Bosses of Mass Destruction](https://modrinth.com/project/bosses-of-mass-destruction) | 1.10.2-1.21.1 | LGPL-3.0-only |
| [Geckolib](https://modrinth.com/project/geckolib) | 4.9.5 | MIT |
| [Cardinal Components API](https://modrinth.com/project/cardinal-components-api) | 6.1.3 | MIT |
| [Mutant Monsters](https://modrinth.com/project/mutant-monsters) | v21.1.1-1.21.1-Fabric | AGPL-3.0-only |
| [Puzzles Lib](https://modrinth.com/project/puzzles-lib) | 21.1.66 | MPL-2.0 |
| [Forge Config API Port](https://modrinth.com/project/forge-config-api-port) | v21.1.6-1.21.1-Fabric | MPL-2.0 |
| [Resourceful Lib](https://modrinth.com/project/resourceful-lib) | 3.0.12 | MIT |
| [Illager Invasion](https://modrinth.com/project/illager-invasion) | v21.1.6-1.21.1-Fabric | MIT |
| [The Graveyard (Fabric/Neoforge)](https://modrinth.com/project/the-graveyard-fabric) | 4.0.1+mc1.21.1-fabric | GPL-3.0-only |
| [VillagersTradingPlus](https://modrinth.com/project/villagerstradingplus) | 1.1.1+mc1.21.1-fabric | GPL-3.0-only |
| [Architectury API](https://modrinth.com/project/architectury-api) | 13.0.12+fabric | LGPL-3.0-only |
| [FrozenLib](https://modrinth.com/project/frozenlib) | 2.2.4-mc1.21.1 | GPL-3.0-only |
| [AzureLib](https://modrinth.com/project/azurelib) | 3.2.9 | MIT |
| [SmartBrainLib](https://modrinth.com/project/smartbrainlib) | 1.16.11 | MPL-2.0 |
| [Spell Engine](https://modrinth.com/project/spell-engine) | 1.10.9+1.21.1-fabric | GPL-3.0-only |
| [Trinkets](https://modrinth.com/project/trinkets) | 3.10.0 | MIT |
| [Spell Power Attributes](https://modrinth.com/project/spell-power) | 1.6.0+1.21.1-fabric | LGPL-3.0-only |
| [playerAnimator](https://modrinth.com/project/playeranimator) | 2.0.4+1.21.1-fabric | MIT |
| [Ranged Weapon API](https://modrinth.com/project/ranged-weapon-api) | 3.0.0+1.21.1-fabric | MIT |
| [Critical Strike](https://modrinth.com/project/critical-strike) | 1.0.4+1.21.1-fabric | GPL-3.0-only |
| [Default Skill Trees](https://modrinth.com/project/default-skill-trees) | 1.1 | CC0-1.0 |
| [Pufferfish's Attributes](https://modrinth.com/project/attributes) | 0.8.4 | LGPL-3.0-only |
| [More RPG Library](https://modrinth.com/project/more-rpg-library) | 2.8.4+1.21.1-fabric | MIT |
| [Armor Model API](https://modrinth.com/project/armor-model-api) | 1.1.0+1.21.1-fabric | MIT |
| [Structure Pool API](https://modrinth.com/project/structure-pool-api) | 1.2.1+1.21.1-fabric | MIT |
| [Reforged (formerly Tiered)](https://modrinth.com/project/tiered) | 1.21.1-1.1.0-Fabric | MIT |
| [Bundle API](https://modrinth.com/project/bundle-api) | 1.1.0-fabric | MIT |
| [Combat Roll](https://modrinth.com/project/combat-roll) | 2.0.6+1.21.1-fabric | GPL-3.0-only |
| [Artifacts](https://modrinth.com/project/artifacts) | 13.2.4 | MIT |
| [Immersive Armors](https://modrinth.com/project/immersive-armors) | 1.7.7+1.21.1 | GPL-3.0-only |
| [Mythic Charms](https://modrinth.com/project/mythic-charms) | 2.2.1 | GPL-3.0-only |
| [Default Components](https://modrinth.com/project/default-components) | 1.0.1+1.21 | GPL-3.0-only |
| [Accessories](https://modrinth.com/project/accessories) | 1.1.0-beta.54+1.21.1 | MIT |
| [oωo (owo-lib)](https://modrinth.com/project/owo-lib) | 0.13.0-alpha.15.1+1.21 | MIT |
| [Trickster](https://modrinth.com/project/trickster) | 2.0.0-beta.59 | MIT |
| [CICADA](https://modrinth.com/project/cicada) | 0.14.3+1.21-1.21.1 | MIT |
| [Feyflower](https://modrinth.com/project/feyflower) | 1.0.0-alpha.18 | MIT |
| [Mythic Upgrades](https://modrinth.com/project/mythic-upgrades) | 5.1.1 | MIT |
| [TerraBlender](https://modrinth.com/project/terrablender) | 4.1.0.8 | LGPL-3.0-only |
| [Origins](https://modrinth.com/project/origins) | 1.13.0-pre.4+mc.1.21.1 | MIT |
| [Additional Entity Attributes](https://modrinth.com/project/additionalentityattributes) | 2.0.2+1.21.1 | MIT |
| [Marium's Soulslike Weaponry](https://modrinth.com/project/mariums-soulslike-weaponry) | 1.4.8-1.21.1-fabric | CC0-1.0 |
| [AttributeFix](https://modrinth.com/project/attributefix) | 21.1.3 | LGPL-2.1-only |
| [Bookshelf](https://modrinth.com/project/bookshelf-lib) | 21.1.81 | LGPL-2.1-only |
| [Prickle](https://modrinth.com/project/prickle) | 21.1.11 | LGPL-2.1-only |
| [MedievalWeapons](https://modrinth.com/project/medievalweapons) | 1.7.1+1.21.1 | MIT |
| [DragonLoot](https://modrinth.com/project/dragonloot) | 1.1.10+1.21.1 | GPL-3.0-only |
| [Paradise Lost](https://modrinth.com/project/paradise-lost) | 2.5.0-beta-fabric+1.21.1 | MIT |
| [Enhanced Celestials](https://modrinth.com/project/enhanced-celestials) | 6.0.2.6-fabric | LGPL-3.0-only |
| [CorgiLib](https://modrinth.com/project/corgilib) | 1.21.1-5.0.0.10-Fabric | LGPL-3.0-only |
| [Data Anchor](https://modrinth.com/project/data-anchor) | 2.0.0.18-fabric | MPL-2.0 |
| [EMI](https://modrinth.com/project/emi) | 1.1.24+1.21.1+fabric | MIT |
| [EMI Loot](https://modrinth.com/project/emi-loot) | 0.7.10+1.21+fabric | MIT |
| [EMIffect](https://modrinth.com/project/emiffect) | 2.1.6+mc1.21.1 | MIT |
| [Traveler's Backpack](https://modrinth.com/project/travelersbackpack) | 1.21.1-10.1.40 | LGPL-3.0-only |
| [First-person Model](https://modrinth.com/project/first-person-model) | 2.7.3 | MIT |
| [Camera Overhaul](https://modrinth.com/project/cameraoverhaul) | 2.1.2-fabric+mc.1.21-1.21.2 | GPL-3.0-or-later |
| [Shoulder Surfing Reloaded](https://modrinth.com/project/shoulder-surfing-reloaded) | 1.21.1-5.3.1+fabric | MIT |
| [Wakes](https://modrinth.com/project/wakes) | 0.4.1+1.21.1 | GPL-3.0-only |
| [ItemPhysic Lite](https://modrinth.com/project/itemphysic-lite) | 1.6.13 | LGPL-2.1-only |
| [Animatica](https://modrinth.com/project/animatica) | 0.6.1+1.21 | LGPL-3.0-only |
| [Better Animations Collection](https://modrinth.com/project/better-animations-collection) | v21.1.1-1.21.1-Fabric | MPL-2.0 |
| [Smooth Swapping](https://modrinth.com/project/smooth-swapping) | 0.9.3.2-1.21.1 | LGPL-3.0-only |
| [Visual Workbench](https://modrinth.com/project/visual-workbench) | 21.1.2 | MPL-2.0 |
| [Animated Doors](https://modrinth.com/project/animated-doors) | 1.21+mod | MIT |
| [Smooth Animated Doors](https://modrinth.com/project/smooth-doors) | 2.0.0 | MIT |
| [Leaves Be Gone](https://modrinth.com/project/leaves-be-gone) | v21.1.1-1.21.1-Fabric | MPL-2.0 |
| [Immersive Hotbar](https://modrinth.com/project/immersive-hotbar) | 1.3.0-1.21-1.21.1 | MIT |
| [Blur+](https://modrinth.com/project/blur-plus) | 6.3.1+1.21.1-fabric | MIT |
| [Detail Armor Bar](https://modrinth.com/project/detail-armor-bar) | 2.6.3+1.21.1-fabric | MIT |
| [Status Effect Bars](https://modrinth.com/project/status-effect-bars) | 1.0.6 | LGPL-3.0-only |
| [Exposure](https://modrinth.com/project/exposure) | 1.9.21 | MIT |
| [Rethinking Voxels](https://modrinth.com/project/rethinking-voxels) | r0.1-beta9 | LicenseRef-Complementary-Agreement |
| [3D Default](https://modrinth.com/project/3d-default) | 1.16.0 | GPL-3.0-only |
| [Motschen's Better Leaves](https://modrinth.com/project/better-leaves) | 9.6 | MIT |
| [Even Better Enchants](https://modrinth.com/project/even-better-enchants) | 2-1.21 | Apache-2.0 |
| [CIT Resewn](https://modrinth.com/project/cit-resewn) | 1.2.2+1.21 | MIT |

## Fora do zip (licença restrita, baixados do Modrinth)

| Projeto | Versão | Licença |
|---|---|---|
| [Sodium](https://modrinth.com/project/sodium) | mc1.21.1-0.8.13-fabric | LicenseRef-Polyform-Shield-1.0.0 |
| [Entity Culling](https://modrinth.com/project/entityculling) | 1.12.2 | LicenseRef-tr7zw-Protective-License |
| [LambDynamicLights - Dynamic Lights](https://modrinth.com/project/lambdynamiclights) | 4.8.11+1.21.1 | LicenseRef-Lambda-License |
| [Presence Footsteps](https://modrinth.com/project/presence-footsteps) | 1.11.2+1.21 | LicenseRef-Polyform-Shield-1.0 |
| [3D Skin Layers](https://modrinth.com/project/3dskinlayers) | 1.11.4 | LicenseRef-tr7zw-Protective-License |
| [Not Enough Animations](https://modrinth.com/project/not-enough-animations) | 1.12.7 | LicenseRef-tr7zw-Protective-License |
| [Wavey Capes](https://modrinth.com/project/wavey-capes) | 1.11.3 | LicenseRef-tr7zw-Protective-License |
| [Terralith](https://modrinth.com/project/terralith) | 2.6.2 | LicenseRef-Stardust-Labs-License |
| [Fzzy Config](https://modrinth.com/project/fzzy-config) | 0.7.7+1.21 | LicenseRef-TDL-M |
| [When Dungeons Arise](https://modrinth.com/project/when-dungeons-arise) | 2.1.68 | LicenseRef-All-Rights-Reserved |
| [Dungeons and Taverns](https://modrinth.com/project/dungeons-and-taverns) | v4.4.4+mod | LicenseRef-All-Rights-Reserved |
| [ChoiceTheorem's Overhauled Village](https://modrinth.com/project/ct-overhaul-village) | 3.6.4 | CC-BY-NC-ND-4.0 |
| [Explorify](https://modrinth.com/project/explorify) | v1.6.6 | LicenseRef-All-Rights-Reserved |
| [Structory](https://modrinth.com/project/structory) | 1.3.17 | LicenseRef-Stardust-Labs-License |
| [Philips Ruins](https://modrinth.com/project/philips-ruins) | 1.21.1-1.9 | LicenseRef-All-Rights-Reserved |
| [Incendium Legacy](https://modrinth.com/project/incendium) | 5.4.4 | LicenseRef-Stardust-Labs-License |
| [Nullscape](https://modrinth.com/project/nullscape) | 1.2.14 | LicenseRef-Stardust-Labs-License |
| [Friends&Foes (Fabric/Quilt)](https://modrinth.com/project/friends-and-foes) | fabric-5.0.5+mc1.21.1 | CC-BY-NC-ND-4.0 |
| [Naturalist](https://modrinth.com/project/naturalist) | 2.0.7+1.21.1-fabric | LicenseRef-Custom |
| [Aquamirae](https://modrinth.com/project/aquamirae) | 7.2.13 | LicenseRef-Obscuria-Modding-License |
| [Fragmentum](https://modrinth.com/project/fragmentum) | 5.4.0 | LicenseRef-Obscuria-Ecosystem |
| [Critters and Companions](https://modrinth.com/project/critters-and-companions) | 2.7.0 | LicenseRef-All-Rights-Reserved |
| [Ecologics](https://modrinth.com/project/ecologics) | 2.3.12-Fabric | LicenseRef-Multiple |
| [Wilder Wild](https://modrinth.com/project/wilder-wild) | 4.2.1-mc1.21.1 | LicenseRef-FrozenBlock-Modding-Oasis-License |
| [Mobs of Mythology](https://modrinth.com/project/mobs-of-mythology) | 3.1.0 | LicenseRef-All-Rights-Reserved |
| [Pufferfish's Skills](https://modrinth.com/project/skills) | 0.19.2 | LicenseRef-Custom |
| [Skill Tree (RPG Series)](https://modrinth.com/project/skill-tree) | 1.6.1+1.21.1-fabric | LicenseRef-All-Rights-Reserved |
| [Bard (RPG Series Plus)](https://modrinth.com/project/bard-more-rpg-classes) | 1.2.2-1.21.1-fabric | LicenseRef-All-Rights-Reserved |
| [UnionLib](https://modrinth.com/project/unionlib) | 1.21.1-13.3-Fabric | LicenseRef-All-Rights-Reserved |
| [Wizards (RPG Series)](https://modrinth.com/project/wizards) | 3.1.3+1.21.1-fabric | LicenseRef-All-Rights-Reserved |
| [Runes](https://modrinth.com/project/runes) | 1.3.2+1.21.1-fabric | LicenseRef-All-Rights-Reserved |
| [Paladins & Priests (RPG Series)](https://modrinth.com/project/paladins-and-priests) | 3.1.3+1.21.1-fabric | LicenseRef-All-Rights-Reserved |
| [Rogues & Warriors (RPG Series)](https://modrinth.com/project/rogues-and-warriors) | 3.1.3+1.21.1-fabric | LicenseRef-All-Rights-Reserved |
| [Archers (RPG Series)](https://modrinth.com/project/archers) | 3.1.3+1.21.1-fabric | LicenseRef-All-Rights-Reserved |
| [Jewelry (RPG Series)](https://modrinth.com/project/jewelry) | 2.5.1+1.21.1-fabric | LicenseRef-All-Rights-Reserved |
| [Better Combat](https://modrinth.com/project/better-combat) | 2.4.0+1.21.1-fabric | LicenseRef-All-Rights-Reserved |
| [Simply Swords](https://modrinth.com/project/simply-swords) | 1.70.2-1.21.1 | LicenseRef-Custom |
| [Simply Tooltips](https://modrinth.com/project/simply-tooltips) | 0.1.5 | LicenseRef-Timefall-Development-License-1.2 |
| [Fantasy Races](https://modrinth.com/project/fantasy-races) | 2-21.1+mod | CC-BY-NC-SA-4.0 |
| [Extra Origins](https://modrinth.com/project/extra-origins) | 1.21.1-r3 | LicenseRef-All-Rights-Reserved |
| [Epic Knights: Shields Armor and Weapons](https://modrinth.com/project/epic-knights-shields-armor-and-weapons) | 10.16 | LicenseRef-All-Rights-Reserved |
| [Fantasy Weapons (Medieval Series)](https://modrinth.com/project/fantasy_weapons) | 1.0-1.21.1 | LicenseRef-All-Rights-Reserved |
| [Jade 🔍](https://modrinth.com/project/jade) | 15.10.6+fabric | CC-BY-NC-SA-4.0 |
| [Waystones](https://modrinth.com/project/waystones) | 21.1.47+fabric-1.21.1 | LicenseRef-All-Rights-Reserved |
| [Balm](https://modrinth.com/project/balm) | 21.0.67+fabric-1.21.1 | LicenseRef-All-Rights-Reserved |
| [Xaero's Minimap](https://modrinth.com/project/xaeros-minimap) | fabric-1.21.1-26.6.0 | LicenseRef-All-Rights-Reserved |
| [Xaero's World Map](https://modrinth.com/project/xaeros-world-map) | fabric-1.21.1-1.47.0 | LicenseRef-All-Rights-Reserved |
| [Lootr](https://modrinth.com/project/lootr) | 1.21.1-1.11.38.127 | LicenseRef-All-Rights-Reserved |
| [Subtle Effects](https://modrinth.com/project/subtle-effects) | 1.15.3 | LicenseRef-All-Rights-Reserved |
| [Physics Mod](https://modrinth.com/project/physicsmod) | 3.0.35 | LicenseRef-All-Rights-Reserved |
| [LambdaBetterGrass](https://modrinth.com/project/lambdabettergrass) | 2.0.4+1.21.1 | LicenseRef-Lambda-License |
| [Item Borders](https://modrinth.com/project/item-borders) | 1.2.5 | CC-BY-NC-ND-4.0 |
| [Iceberg](https://modrinth.com/project/iceberg) | 1.3.2 | CC-BY-NC-ND-4.0 |
| [Prism](https://modrinth.com/project/prism-lib) | 1.0.11 | CC-BY-NC-ND-4.0 |
| [Complementary Shaders - Unbound](https://modrinth.com/project/complementary-unbound) | r5.10 | LicenseRef-Custom |
| [(Bee's) Fancy Crops](https://modrinth.com/project/fancy-crops) | 1.3 | LicenseRef-All-Rights-Reserved |
| [Better Lanterns](https://modrinth.com/project/better-lanterns) | 1.2+1.21 | LicenseRef-All-Rights-Reserved |
| [3D Ladders](https://modrinth.com/project/3d-ladders) | 1.2+1.21 | LicenseRef-All-Rights-Reserved |
| [Animated Items](https://modrinth.com/project/animated-items) | 1.6.3 | CC-BY-NC-4.0 |
| [Visual: Armor Trims](https://modrinth.com/project/visual-armor-trims) | v2.1 | CC-BY-SA-4.0 |
| [Low On Fire](https://modrinth.com/project/low-on-fire) | 26.3 | LicenseRef-All-Rights-Reserved |
| [Enhanced Boss Bars](https://modrinth.com/project/enhanced-boss-bars) | 1.6 | LicenseRef-All-Rights-Reserved |
| [Fresh Animations](https://modrinth.com/project/fresh-animations) | 1.11.2 | LicenseRef-See-Terms-of-Use-in-Description |

Todos os direitos pertencem aos respectivos autores.
