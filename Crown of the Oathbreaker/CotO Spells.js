var iFileName = "CotO Spells [Crown of the Oathbreaker].js";
RequiredSheetVersion("13.1.0");
/*	-INFORMATION-
	Subject:	Spells
	Effect:		Adds the 16 spells from Appendix G of "Crown of the Oathbreaker" (Elderbrain, 2022)
				to the 5e (2014) MPMB character sheet.
	Sheet:		v13.1.0 and later of the 2014 sheet (v13 and v14)
*/

SourceList["CotO"] = {
	name: "Crown of the Oathbreaker",
	abbreviation: "CotO",
	abbreviationSpellsheet: "CO",
	group: "Third Party",
	url: "https://elderbrain.com/",
	date: "2022/01/01",
};

SpellsList["disable construct"] = {
	name: "Disable Construct",
	source: [["CotO", 908]],
	classes: ["bard", "sorcerer", "wizard"],
	level: 4,
	school: "Trans",
	time: "1 a",
	range: "60 ft",
	components: "V,S,M",
	compMaterial: "A gear made of metal",
	duration: "Conc, 1 min",
	save: "Wis",
	description: "1 construct save or paralyzed (even if immune); save end of each turn; +1 construct/SL, all within 30 ft",
	descriptionFull: "Choose a construct that you can see within range. The target must succeed on a Wisdom saving throw or be paralyzed for the duration even if the target is immune to being paralyzed. At the end of each of its turns, the target can make another Wisdom saving throw. On a success, the spell ends on the target." + AtHigherLevels + "When you cast this spell using a spell slot of 5th level or higher, you can target an additional construct for each slot level above 4th. The constructs must be within 30 feet of each other when you target them.",
};

SpellsList["fortify soul"] = {
	name: "Fortify Soul",
	source: [["CotO", 908]],
	classes: ["cleric", "paladin"],
	level: 4,
	school: "Abjur",
	time: "1 bns",
	range: "Self",
	components: "V,S",
	duration: "8 h",
	description: "I'm immune to effects that would influence my soul (e.g. magic jar, a hag's nightmare haunting)",
	descriptionFull: "You resist external influences to your soul through your unbreaking faith. You gain immunity to any effect that would influence your soul (such as the magic jar spell or a hag's nightmare haunting ability).",
};

SpellsList["immobilize"] = {
	name: "Immobilize",
	source: [["CotO", 909]],
	classes: ["bard", "sorcerer", "warlock", "wizard"],
	level: 4,
	school: "Trans",
	time: "1 a",
	range: "60 ft",
	components: "V,S,M",
	compMaterial: "Tendrils from the roots of an oak",
	duration: "Conc, 1 min",
	save: "Str",
	description: "Crea or unattended item fixed in place; crea save or restrained, save end of each turn; item holds 8000 lb; SL6: item, no conc",
	descriptionFull: "Even if this defies gravity, a creature or unattended item you touch becomes magically fixed in place. A creature must succeed on a Strength saving throw or become restrained for the duration. At the end of each of its turns, the target can make another Strength saving throw. On a success, the spell ends on the target. An item immobilized by the spell can hold up to 8,000 pounds of weight. More weight causes the item to fall. A creature can use an action to make a DC 30 Strength check, moving the fixed item up to 10 feet on a success." + AtHigherLevels + "When you cast this spell on an item using a spell slot of 6th level or higher, the spell lasts until dispelled, without requiring your concentration.",
};

SpellsList["infuse with entropy"] = {
	name: "Infuse with Entropy",
	source: [["CotO", 909]],
	classes: ["bard", "sorcerer", "warlock", "wizard"],
	level: 5,
	school: "Trans",
	time: "1 a",
	range: "120 ft",
	components: "V,S,M",
	compMaterial: "A pinch of ash",
	duration: "Conc, 1 min",
	save: "Con",
	description: "Crea save or 2d10+1d10/SL Force dmg at start of its turns, disadv. checks/saves; or destroy Large nonmagical obj in 3 rnds",
	descriptionFull: "You alter the structure of an object or the body of a creature, which starts to lose its structural integrity or decompose." + "\n   " + "Choose a creature that you can see within range. The target creature must make a Constitution saving throw. On a failed save, it takes 11 (2d10) force damage at the start of its turn and has disadvantage on ability checks and saving throws for the duration. At the end of each of its turns, the target can make another Constitution saving throw. On a success, the spell ends on the target." + "\n   " + "Choose an object that you can see within range. This spell destroys a large or smaller nonmagical object in three rounds. If the target is a huge object, this spell causes it to become damaged, or renders it useless if it has a complex mechanism or moving parts. A magic item is unaffected by this spell." + AtHigherLevels + "When you cast this spell using a spell slot of 6th level or higher, the damage increases by 1d10 for each slot level above 5th.",
};

SpellsList["instant tent"] = {
	name: "Instant Tent",
	source: [["CotO", 910]],
	classes: ["bard", "sorcerer", "wizard"],
	level: 5,
	school: "Conj",
	time: "1 min",
	range: "120 ft",
	components: "V,S,M",
	compMaterial: "A small piece of silk cloth",
	duration: "8 h",
	description: "Conjure a 50x75-ft open-sided waterproof tent that can't tip; 10 iron poles (AC 19, 24 HP, resist all dmg)",
	descriptionFull: "You conjure a tent of a magnificent size that lasts for the duration." + "\n   " + "The tent is a large \"Big Top\" tent with an oval shape of 50 by 75 feet and is open on the sides. The colors and the designs on the canvas are determined by you when you cast the spell. The tent is waterproof and well-fastened to the ground, its magic preventing it from tipping." + "\n   " + "The tent is made of magical canvas, supported by iron poles. The ten supporting poles each have AC 19 and 24 hit points, immunity to damage from non-magical weapons excluding siege weapons, and resistance to all other damage. Only a wish spell can repair the tent (this use of the spell counts as replicating a spell of 8th level or lower). Each casting of wish causes one column to regain 50 Hit Points.",
};

SpellsList["lungrot vapor"] = {
	name: "Lungrot Vapor",
	source: [["CotO", 910]],
	classes: ["sorcerer", "warlock", "wizard"],
	level: 6,
	school: "Necro",
	time: "1 a",
	range: "120 ft",
	components: "V,S,M",
	compMaterial: "A piece of lung tissue harvested from a corpse",
	duration: "Conc, 1 min",
	save: "Con",
	description: "20-ft rad fog, heavily obscured, moves 10 ft/rnd; enter/start 4d8+1d8/SL Necrotic dmg, save half; slain rise as zombies",
	descriptionFull: "A 20-foot-radius sphere of vile-smelling necrotic gas of a green shade magically swirls forth from a point that you choose within range. The gas eats away at the lungs of any creature in the area and creates a particular form of choking zombie from those who die due to the spell. The fog spreads around corners. It lasts for the duration or until strong wind disperses the fog, ending the spell. Its area is heavily obscured." + "\n   " + "When a creature enters the spell's area for the first time on a turn or starts its turn there, that creature must make a Constitution saving throw. The creature takes 4d8 necrotic damage on a failed save, or half as much damage on a successful one. Creatures are not affected if they hold their breath or don't need to breathe. The fog moves 10 feet away from you at the start of each of your turns, rolling along the surface of the ground. The vapors, being heavier than air, sink to the lowest level of the land, even pouring down openings." + "\n   " + "If a creature falls to 0 hit points, it rises as a zombie at the end of the round with the following modification:" + "\n   " + "Choking Strike. The zombie chokes the living, trying to suck the air from the lungs of its victims. Any creature hit by the slam attack of the zombie must succeed on a Constitution saving throw (DC equals 10 + the zombie's Constitution ability modifier) or gain one level of exhaustion." + AtHigherLevels + "When you cast this spell using a spell slot of 7th level or higher, the damage increases by 1d8 for each slot level above 6th.",
};

SpellsList["melancholic melody"] = {
	name: "Melancholic Melody",
	source: [["CotO", 911]],
	classes: ["bard", "sorcerer", "warlock", "wizard"],
	level: 4,
	school: "Necro",
	time: "1 a",
	range: "60 ft",
	components: "V,S,M",
	compMaterial: "A handful of dried lavender petals",
	duration: "Conc, 1 min",
	save: "Wis",
	description: "20-ft (+10 ft/SL) rad all that hear save or frightened, 1d6 Psychic dmg/rnd; save end of each turn; success immune 24h",
	descriptionFull: "The air fills with a melancholic tune, otherworldly and disheartening, emanating from a point of your choice within range. Each creature in a 20-foot-radius centered on that point that hears the melody must make a Wisdom saving throw. On a failed save, an affected target becomes frightened for the duration and takes 1d6 psychic damage every round. At the end of each of its turns, the target can make another Wisdom saving throw. On a success, the spell ends on the target. On a successful save that creature is unaffected and is immune to the effects of the spell for 24 hours." + AtHigherLevels + "When you cast this spell using a spell slot of 5th level or higher, the radius of the emanation increases by 10 feet for each slot level above 4th.",
};

SpellsList["melt flesh"] = {
	name: "Melt Flesh",
	source: [["CotO", 911]],
	classes: ["cleric", "sorcerer", "warlock", "wizard"],
	level: 3,
	school: "Necro",
	time: "1 a",
	range: "30 ft",
	components: "V,S,M",
	compMaterial: "A strip of tallow",
	duration: "1 min",
	save: "Con",
	description: "1 crea save or disadv. on ability checks with my choice of Str, Dex, Con, or Cha for the duration",
	descriptionFull: "You disfigure your enemy, melting their muscles, sinews, or flesh and making them weaker and clumsier. Choose a creature that you can see within range. The target creature must make a Constitution saving throw. On a failed save, choose an ability score from Strength, Dexterity, Constitution, or Charisma. The Target creature has disadvantage on ability checks made with the chosen ability score for the duration of the spell.",
};

SpellsList["music of the spheres"] = {
	name: "Music of the Spheres",
	source: [["CotO", 911]],
	classes: ["wizard"],
	level: 3,
	school: "Trans",
	time: "1 h",
	range: "Self",
	components: "V,S,M",
	compMaterial: "A page of sheet music",
	duration: "Instantaneous",
	description: "Cast during short rest studying spellbook; Arcane Recovery that rest regains slot levels equal to my wizard level",
	descriptionFull: "You can cast this spell during an uninterrupted short rest while studying your spellbook. Your mind is transported to the outer reaches of the cosmos, and you hear the music of the spheres, composed of melodies by pure magical energies. During the short rest, you can recover a combined level of spell slots equal to your wizard level when using your arcane recovery class ability.",
};

SpellsList["rally"] = {
	name: "Rally",
	source: [["CotO", 912]],
	classes: ["bard", "cleric", "paladin", "ranger"],
	level: 3,
	school: "Ench",
	time: "1 a",
	range: "S:30-ft cube",
	components: "V,S,M",
	compMaterial: "Cloth from a flag",
	duration: "Conc, 1 min",
	description: "Allies in area that can see and hear me have adv. on saves vs. being charmed and frightened",
	descriptionFull: "You boost the morale of your allies even in a seemingly hopeless situation. All allies within a 50-foot cube centered on you that can see and hear you gain advantage on saving throws to resist being charmed and frightened for the duration of the spell." + "\n   " + "(The spell's range is listed as a 30-foot cube, but its description says a 50-foot cube.)",
};

SpellsList["shadowcraft conjuration"] = {
	name: "Shadowcraft Conjuration",
	nameShort: "Shadowcraft Conj.",
	source: [["CotO", 912]],
	classes: ["bard", "sorcerer", "warlock", "wizard"],
	level: 4,
	school: "Illus",
	time: "1 a",
	range: "60 ft",
	components: "V,S",
	duration: "Conc, 1 h",
	save: "Wis",
	description: "Summon shadow crea: 1 CR 2, 2 CR 1, 4 CR 1/2, or 8 CR 1/4; target saves to disbelieve: half dmg, crea at half HP",
	descriptionFull: "You can conjure any creature through potent illusions that are partly material. You summon illusory creatures made of shadow material that take form and appear in unoccupied spaces that you can see within range. Choose one of the following options for what appears:" + "\n \u2022 One creature of challenge rating 2 or lower" + "\n \u2022 Two creatures of challenge rating 1 or lower" + "\n \u2022 Four creatures of challenge rating 1/2 or lower" + "\n \u2022 Eight creatures of challenge rating 1/4 or lower" + "\n   " + "Each shadow creature retains its type, and disappears when it drops to 0 hit points or when the spell ends. The summoned creatures are friendly to you and your companions. Roll initiative for the summoned creatures as a group, which has its own turns. They obey any verbal commands that you issue to them (no action required by you). If you don't issue any commands to them, they defend themselves from hostile creatures but otherwise take no actions. The GM has the creatures' statistics." + "\n   " + "When a shadow creature attacks or interacts with a target, the target must succeed on a Wisdom saving throw to disbelieve the illusion. On a failed save, the shadow creature deals full damage. On a success, the shadow creature only deals half damage and has half of its total hit points for the rest of the spell's duration.",
};

SpellsList["shadowcraft evocation"] = {
	name: "Shadowcraft Evocation",
	nameShort: "Shadowcraft Evoc.",
	source: [["CotO", 913]],
	classes: ["bard", "sorcerer", "warlock", "wizard"],
	level: 4,
	school: "Illus",
	time: "1 a",
	range: "120 ft",
	components: "V,S",
	duration: "Instantaneous",
	save: "Wis",
	description: "Emulate a damaging 1-action evocation spell of SL3 or lower; targets first save to disbelieve or take only half dmg",
	descriptionFull: "You unleash bursts of magical energy through potent illusions that are partly material. You can choose to emulate any evocation spell of 3rd-level or lower that deals damage and has a casting time of 1 action by casting this spell. Before the regular effects of the replicated spell are determined, the target must first succeed on a Wisdom saving throw to disbelieve the illusion. On a failed save, the spell deals full damage. On a success, the spell only deals half damage. The damage type of the spell is determined by the spell being replicated.",
};

SpellsList["shout-coto"] = {
	name: "Shout",
	source: [["CotO", 913]],
	classes: ["bard", "sorcerer", "wizard"],
	level: 3,
	school: "Evoc",
	time: "1 a",
	range: "S:15-ft cone",
	components: "V",
	duration: "Instantaneous",
	save: "Con",
	description: "All in area 5d8+1d8/SL Thunder dmg, save half; stone/crystal/metal crea disadv.; unattended objects damaged",
	descriptionFull: "You unleash the power of your voice to devastating effect. You emit an ear-splitting yell that damages creatures. Each creature in a 15-foot cone originating from you must make a Constitution saving throw. On a failed save, a creature takes 5d8 thunder damage. On a successful save, the creature takes half as much damage." + "\n   " + "In addition, a creature made of inorganic material such as stone, crystal, or metal has disadvantage on this saving throw. A nonmagical object that isn't being worn or carried also takes the damage if it's in the spell's area. The spell emits a thunderous boom audible out to 300 feet." + AtHigherLevels + "When you cast this spell using a spell slot of 4th level or higher, the damage increases by 1d8 for each slot level above 3rd.",
};

SpellsList["steadfast"] = {
	name: "Steadfast",
	source: [["CotO", 913]],
	classes: ["cleric", "paladin", "ranger"],
	level: 3,
	school: "Evoc",
	time: "1 a",
	range: "60 ft",
	components: "V,S,M",
	compMaterial: "Wood from the roots of an oak",
	duration: "Conc, 1 min",
	description: "Adv. on saves vs. spells, Athletics/Acrobatics vs. grapple, push, and prone, and saves/checks vs. falling off my mount",
	descriptionFull: "Your spell makes it harder to knock you down or to unseat you if you are mounted." + "\n   " + "You gain advantage on saving throws against spells and on Strength (Athletics) or Dexterity (Acrobatics) skill checks against grappling creatures and effects that attempt to push you or force you to become prone. You also gain advantage on saving throws and ability checks against any effect that would force you to fall from the back of your mount.",
};

SpellsList["suffocate"] = {
	name: "Suffocate",
	source: [["CotO", 914]],
	classes: ["sorcerer", "warlock", "wizard"],
	level: 6,
	school: "Necro",
	time: "1 a",
	range: "90 ft",
	components: "V,S,M",
	compMaterial: "A small vial of smoke",
	duration: "Conc, 1 min",
	save: "Con",
	description: "1 crea +1/SL, all within 30 ft, save or paralyzed and suffocating; save end of each turn; no effect on non-breathers",
	descriptionFull: "You extract the air from your enemy's lungs and fill it with smoke to cause suffocation. Choose a creature that you can see within range. The target must succeed on a Constitution saving throw. On a failed save, the target creature is paralyzed for the duration and starts to suffocate as it has run out of breath. This spell has no effect on constructs, plants, undead, or other creatures that don't breathe. At the end of each of its turns, the target can make another Constitution saving throw. On a success, the spell ends on the target." + AtHigherLevels + "When you cast this spell using a spell slot of 7th level or higher, you can target one additional creature for each slot level above 6th. The creatures must be within 30 feet of each other when you target them.",
};

SpellsList["wither limb"] = {
	name: "Wither Limb",
	source: [["CotO", 914]],
	classes: ["cleric", "sorcerer", "warlock", "wizard"],
	level: 3,
	school: "Necro",
	time: "1 a",
	range: "30 ft",
	components: "V,S,M",
	compMaterial: "A pinch of ash from a corpse",
	duration: "1 min",
	save: "Con",
	description: "Arms: save or disadv. on attacks/checks using arms; Legs: save or speed halved; fail again while affected: limbs useless",
	descriptionFull: "You hinder your enemy's movement, or their combat abilities, or both. Choose a creature that you can see within range and the creature's arms or feet. The target creature must make a Constitution saving throw. If you choose its arms, on a failed save, the target creature gains disadvantage on attack rolls and ability checks that require the use of an arm. If you cast this spell again on the same creature's arms and the target fails the saving throw a second time while under the effect of the same spell, the target creature loses the function of their arms entirely." + "\n   " + "If you choose a leg, on a failed save, the target creature's movement speed is halved. If you cast this spell again on the same creature's feet and the target fails the saving throw a second time while under the effect of the same spell, the target creature loses the function of their leg and becomes restrained." + "\n   " + "At the end of each of its turns, the target can make another Constitution saving throw. On a success, the spell ends on the target.",
};
