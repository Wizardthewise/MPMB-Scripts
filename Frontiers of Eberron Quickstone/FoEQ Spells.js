var iFileName = "FoEQ Spells [Frontiers of Eberron Quickstone].js";
RequiredSheetVersion("24.0.0");
/*	-INFORMATION-
	Subject:	Spells
	Effect:		Adds the new and reprinted spells from "Frontiers of Eberron: Quickstone" (Keith Baker & Imogen Gingell, 2024)
				to the 5.5e (2024) MPMB character sheet.
				New: Gray Gaze, Orien Step.
				Reprinted (2024 wording): Earthbind, Earth Tremor, Enemies Abound, Magecraft, Mold Earth.
				Reprinted spells are only added if the sheet doesn't already have them (e.g. from a Xanathar's script).
	Sheet:		v24.0.0 and later (2024 rules)
*/

SourceList["FoEQ"] = {
	name: "Frontiers of Eberron: Quickstone",
	abbreviation: "FoE:Q",
	abbreviationSpellsheet: "Q",
	group: "Eberron",
	campaignSetting: "Eberron",
};

// ---------------------------------------------------------------- New cantrips
SpellsList["gray gaze"] = {
	name: "Gray Gaze",
	source: [["FoEQ", 170]],
	classes: ["druid", "sorcerer", "warlock"],
	level: 0,
	school: "Trans",
	time: "1 bns",
	range: "20 ft",
	components: "V,S,M",
	compMaterial: "A pebble with a hole in it",
	duration: "Instantaneous",
	save: "Con",
	description: "1 crea that can see my eyes save or Prof Bonus Necrotic dmg and Disadv. on its next Dex save before end of its next turn",
	descriptionFull: "You turn your gaze on one creature you can see within range. If the target can see your eyes, their body stiffens and cracks as if it were turning to stone. The target must succeed on a Constitution saving throw or take Necrotic damage equal to your Proficiency Bonus and have Disadvantage on the next Dexterity saving throw it makes before the end of its next turn.",
	dynamicDamageBonus: { doNotProcess: true },
};

SpellsList["orien step"] = {
	name: "Orien Step",
	source: [["FoEQ", 170]],
	classes: [],
	level: 0,
	school: "Trans",
	time: "1 bns",
	range: "Self",
	components: "S",
	duration: "Instantaneous",
	description: "Teleport up to 5 ft to unoccupied space I can see; not through solid objects or out of manacles/restraints",
	descriptionFull: "You teleport up to five feet to an unoccupied space you can see. You cannot teleport through solid objects or out of manacles and similar restraints.",
};

// ---------------------------------------------------------------- Reprinted spells (only if missing)
var FoEQ_reprintedSpells = {
	"earthbind": {
		name: "Earthbind",
		source: [["FoEQ", 171], ["X", 154]],
		classes: ["druid", "sorcerer", "warlock", "wizard"],
		level: 2,
		school: "Trans",
		time: "1 a",
		range: "300 ft",
		components: "V",
		duration: "Conc, 1 min",
		save: "Str",
		description: "1 crea save or its fly speed is 0 ft; if airborne, it safely descends at 60 ft per round",
		descriptionFull: "Choose one creature you can see within range. Yellow strips of magical energy loop around the creature. The target must succeed on a Strength saving throw, or its Flying speed (if any) is reduced to 0 feet for the spell's duration. An airborne creature affected by this spell safely descends at 60 feet per round until it reaches the ground or the spell ends.",
	},
	"earth tremor": {
		name: "Earth Tremor",
		source: [["FoEQ", 171], ["X", 155]],
		classes: ["bard", "druid", "sorcerer", "wizard"],
		level: 1,
		school: "Evoc",
		time: "1 a",
		range: "S:10-ft rad",
		components: "V,S",
		duration: "Instantaneous",
		save: "Dex",
		description: "All crea in area except me save or 1d6+1d6/SL Bludgeoning dmg and Prone; loose earth/stone becomes difficult terrain",
		descriptionFull: [
			"You cause a tremor in the ground within range. Each creature other than you in that area must make a Dexterity saving throw. On a failed save, a creature takes 1d6 Bludgeoning damage and is knocked Prone. If the ground in that area is loose earth or stone, it becomes Difficult Terrain until cleared, with each 5-foot-diameter portion requiring at least 1 minute to clear by hand.",
			"***Using a Higher-Level Spell Slot***. When you cast this spell using a spell slot of 2nd level or higher, the damage increases by 1d6 for each slot level above 1st.",
		],
	},
	"enemies abound": {
		name: "Enemies Abound",
		source: [["FoEQ", 171], ["X", 155]],
		classes: ["bard", "sorcerer", "warlock", "wizard"],
		level: 3,
		school: "Ench",
		time: "1 a",
		range: "120 ft",
		components: "V,S",
		duration: "Conc, 1 min",
		save: "Int",
		description: "1 crea save or regards all creatures as enemies, picks targets at random; save again when damaged; immune to frightened auto-succeeds",
		descriptionFull: [
			"You reach into the mind of one creature you can see and force it to make an Intelligence saving throw. A creature automatically succeeds if it is Immune to being Frightened. On a failed save, the target loses the ability to distinguish friend from foe, regarding all creatures it can see as enemies until the spell ends. Each time the target takes damage, it can repeat the saving throw, ending the effect on itself on a success.",
			"Whenever the affected creature chooses another creature as a target, it must choose the target at random from among the creatures it can see within range of the attack, spell, or other ability it's using. If an enemy provokes an Opportunity Attack from the affected creature, the creature must make that attack if it is able to.",
		],
	},
	"magecraft": {
		name: "Magecraft",
		source: [["FoEQ", 171]],
		classes: ["artificer", "bard", "wizard"],
		level: 0,
		school: "Div",
		time: "1 a",
		range: "Self",
		components: "V,S,M",
		compMaterial: "A set of Artisan's Tools, which I must be proficient with",
		duration: "Conc, 1 min",
		description: "Once before the spell ends, I can gain Advantage on an ability check using the artisan's tools used as component",
		descriptionFull: "You must be proficient in the Artisan's Tools used as the Material component of this spell. Once before the spell ends, you can gain Advantage on an ability check using these tools.",
	},
	"mold earth": {
		name: "Mold Earth",
		source: [["FoEQ", 171], ["X", 162]],
		classes: ["druid", "sorcerer", "wizard"],
		level: 0,
		school: "Trans",
		time: "1 a",
		range: "30 ft",
		components: "S",
		duration: "Instant/1 h",
		description: "5-ft cube dirt/stone: excavate loose earth and move 5 ft; or shapes/colors for 1 h; or (un)make difficult terrain for 1 h",
		descriptionFull: [
			"You choose a portion of dirt or stone that you can see within range and that fits within a 5-foot cube. You manipulate it in one of the following ways:",
			" • If you target an area of loose earth, you can instantaneously excavate it, move it along the ground, and deposit it up to 5 feet away. This movement doesn't involve enough force to cause damage.",
			" • You cause shapes, colors, or both to appear on the dirt or stone, spelling out words, creating images, or shaping patterns. The changes last for 1 hour.",
			" • If the dirt or stone you target is on the ground, you cause it to become Difficult Terrain. Alternatively, you can cause the ground to become normal terrain if it is already Difficult Terrain. This change lasts for 1 hour.",
			"If you cast this spell multiple times, you can have no more than two of its non-instantaneous effects active at a time, and you can dismiss such an effect as an Action.",
		],
	},
};
for (var sSpell in FoEQ_reprintedSpells) {
	if (SpellsList[sSpell]) continue;
	// Only reference Xanathar's if that source exists on this sheet
	if (!SourceList["X"]) FoEQ_reprintedSpells[sSpell].source = [FoEQ_reprintedSpells[sSpell].source[0]];
	SpellsList[sSpell] = FoEQ_reprintedSpells[sSpell];
}
