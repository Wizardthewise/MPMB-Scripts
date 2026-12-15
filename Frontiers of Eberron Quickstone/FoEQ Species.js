var iFileName = "FoEQ Species [Frontiers of Eberron Quickstone].js";
RequiredSheetVersion("24.0.0");
/*	-INFORMATION-
	Subject:	Species
	Effect:		Adds the seven species from "Frontiers of Eberron: Quickstone" (Keith Baker & Imogen Gingell, 2024)
				to the 5.5e (2024) MPMB character sheet: Gargoyle, Gnoll, Harpy, Medusa,
				Tiefling (Eberron Fiendish Legacies), Warforged, and Worg, plus the Steel Jaws weapon.
	Remarks:	Import "FoEQ Spells.js" too: the Medusa needs the Gray Gaze cantrip and the
				Harpy's Shadow's Magic list includes Enemies Abound.
	Sheet:		v24.0.0 and later (2024 rules)
*/

SourceList["FoEQ"] = {
	name: "Frontiers of Eberron: Quickstone",
	abbreviation: "FoE:Q",
	abbreviationSpellsheet: "Q",
	group: "Eberron",
	campaignSetting: "Eberron",
};

// Helper shared by the Harpy and Medusa "Shadow's Magic" traits: add spells to every class spell list
var FoEQ_shadowsMagic = function (aSpells, sDesc) {
	return [
		function (spList, spName, spType) {
			if (!ClassList[spName] || spList.spells || spList.psionic) return;
			if (spType.indexOf("bonus") !== -1 && (spList.school || !spList["class"] || (spList["class"].indexOf(spName) === -1 && spName !== "fighter"))) return;
			spList.extraspells = spList.extraspells.concat(aSpells);
		},
		sDesc,
	];
};

// ---------------------------------------------------------------- Gargoyle
RaceList["foeq gargoyle"] = {
	regExpSearch: /gargoyle/i,
	name: "Gargoyle",
	source: [["FoEQ", 157]],
	plural: "Gargoyles",
	size: 3,
	speed: { walk: { spd: 30, enc: 20 } },
	vision: [["Darkvision", 60]],
	dmgres: ["Poison"],
	savetxt: {
		adv_vs: ["poisoned"],
		immune: ["disease", "magical sleep", "petrified (unwilling)"],
		text: ["No need to eat, drink, breathe, or sleep"],
	},
	armorOptions: [{
		regExpSearch: /^(?=.*gargoyle)(?=.*stone ?skin).*$/i,
		name: "Gargoyle Stoneskin",
		source: [["FoEQ", 158]],
		ac: 13,
		affectsWildShape: false,
		selectNow: true,
	}],
	height: " are about 5 to 7 feet tall",
	trait: [
		"**Gargoyle** (Elemental)",
		"##◆ Elemental Nature##. I have Resistance to Poison damage and Advantage on saves to avoid or end Poisoned. I don't need to eat, drink, breathe, or sleep, and don't gain Exhaustion from dehydration, malnutrition, or suffocation. I'm immune to disease, magic can't put me to sleep, and I can't be Petrified against my will.",
		"##◆ False Appearance##. While I remain motionless, I'm indistinguishable from an inanimate statue.",
		"##◆ Sentry's Rest##. I can finish a Long Rest in 6 hours if I spend them inactive and motionless, while staying conscious.",
		"##◆ Stoneskin##. Without armor, my base AC is 13 + Dex mod. I can use a Shield and keep this benefit.",
	],
};

// ---------------------------------------------------------------- Gnoll
RaceList["foeq gnoll"] = {
	regExpSearch: /gnoll/i,
	name: "Gnoll",
	source: [["FoEQ", 158]],
	plural: "Gnolls",
	size: 3,
	speed: { walk: { spd: 30, enc: 20 } },
	vision: [["Darkvision", 60]],
	skillstxt: "Choose one from Perception, Stealth, or Survival",
	weaponOptions: [{
		baseWeapon: "unarmed strike",
		regExpSearch: /^(?=.*gnoll)(?=.*bite).*$|^bite$/i,
		name: "Gnoll Bite",
		source: [["FoEQ", 158]],
		damage: [1, 4, "piercing"],
		description: "Use triggers Rampage",
		selectNow: true,
	}],
	action: [["bonus action", "Rampage"]],
	height: " are about 7 to 8 feet tall",
	trait: [
		"**Gnoll** (Humanoid)",
		"##◆ Bite##. My teeth are natural weapons I can use for Unarmed Strikes, dealing 1d4 + Str mod Piercing damage instead of the normal damage.",
		"##◆ Hunter's Senses##. I have proficiency in the Perception, Stealth, or Survival skill.",
		"##◆ Rampage##. When I use my Bite or reduce a creature to 0 HP with an attack, I can take a Bonus Action to move up to half my Speed and make one attack with a weapon or an Unarmed Strike using my Bite.",
	],
};

// ---------------------------------------------------------------- Harpy
RaceList["foeq harpy"] = {
	regExpSearch: /harpy|harpies/i,
	name: "Harpy",
	source: [["FoEQ", 159]],
	plural: "Harpies",
	size: 3,
	speed: {
		walk: { spd: 30, enc: 20 },
		fly: { spd: "walk", enc: "walk" },
	},
	skills: ["Performance"],
	spellcastingAbility: [4, 5, 6],
	features: {
		"harpy's charms": {
			name: "Harpy's Charms",
			minlevel: 1,
			spellcastingBonus: [{
				name: "Harpy's Charms",
				spells: ["friends"],
				selection: ["friends"],
				firstCol: "atwill",
			}],
			spellChanges: {
				"friends": {
					components: "V",
					changes: "Using Harpy's Charms, I can cast Friends with only a Verbal component.",
				},
			},
		},
		"shadow's magic": {
			name: "Shadow's Magic",
			minlevel: 1,
			calcChanges: {
				spellList: FoEQ_shadowsMagic(
					["charm person", "suggestion", "enemies abound", "charm monster", "dominate person"],
					"My Harpy Shadow's Magic adds Charm Person, Suggestion, Enemies Abound, Charm Monster, and Dominate Person to the spell list(s) of my spellcasting class(es). I can cast these with only Verbal components."
				),
			},
		},
	},
	height: " are about 5 to 6 feet tall",
	trait: [
		"**Harpy** (Humanoid)",
		"##◆ Flight##. I have a Fly Speed equal to my Speed while not wearing Medium or Heavy armor.",
		"##◆ Songbird##. I have proficiency in the Performance skill.",
		"##◆ Harpy's Charms##. I know the *Friends* cantrip and can cast it with only a Verbal component. Int, Wis, or Cha is my spellcasting ability for it (chosen when selecting this species).",
		"##◆ Shadow's Magic##. If I have Spellcasting or Pact Magic, *Charm Person*, *Suggestion*, *Enemies Abound*, *Charm Monster*, and *Dominate Person* are added to my class' spell list, and I can cast them with only Verbal components.",
	],
};

// ---------------------------------------------------------------- Medusa
RaceList["foeq medusa"] = {
	regExpSearch: /medusa/i,
	name: "Medusa",
	source: [["FoEQ", 160]],
	plural: "Medusas",
	size: 3,
	speed: { walk: { spd: 30, enc: 20 } },
	vision: [["Darkvision", 60]],
	skills: ["Intimidation"],
	languageProfs: ["Serpentine"],
	spellcastingAbility: [4, 5, 6],
	features: {
		"petrifying gaze": {
			name: "Petrifying Gaze",
			minlevel: 1,
			spellcastingBonus: [{
				name: "Petrifying Gaze",
				spells: ["gray gaze"],
				selection: ["gray gaze"],
				firstCol: "atwill",
			}],
			spellChanges: {
				"gray gaze": {
					changes: "Using Petrifying Gaze, I can cast Gray Gaze without components. If I reduce a creature to 0 HP with it, I can turn it to stone (Petrified).",
				},
			},
		},
		"medusa's gift": {
			name: "Medusa's Gift",
			minlevel: 1,
			usages: "Proficiency bonus per ",
			usagescalc: "event.value = How('Proficiency Bonus');",
			recovery: "long rest",
		},
		"shadow's magic": {
			name: "Shadow's Magic",
			minlevel: 1,
			calcChanges: {
				spellList: FoEQ_shadowsMagic(
					["ensnaring strike", "hold person", "hypnotic pattern", "stoneskin", "hold monster"],
					"My Medusa Shadow's Magic adds Ensnaring Strike, Hold Person, Hypnotic Pattern, Stoneskin, and Hold Monster to the spell list(s) of my spellcasting class(es). I can cast these without Material components."
				),
			},
		},
	},
	height: " are about 5 to 6 feet tall",
	trait: [
		"**Medusa** (Monstrosity)",
		"##◆ Fearsome Presence##. I have proficiency in Intimidation. ##◆ Serpentine##. I know Serpentine, the sign language of medusa snakes.",
		"##◆ Petrifying Gaze##. I know the *Gray Gaze* cantrip and can cast it without components. Int, Wis, or Cha is my spellcasting ability for it. When I reduce a creature to 0 HP with it, I can turn it to stone (Petrified).",
		"##◆ Medusa's Gift##. PB times per Long Rest when I cast Gray Gaze, a target that fails is Restrained for 1 min (concentration) instead of the normal effect. It repeats the Con save at the end of each of its turns.",
		"##◆ Shadow's Magic##. If I have Spellcasting or Pact Magic, *Ensnaring Strike*, *Hold Person*, *Hypnotic Pattern*, *Stoneskin*, and *Hold Monster* are added to my class' spell list; I cast them without Material components.",
	],
};

// ---------------------------------------------------------------- Tiefling (Eberron Fiendish Legacies)
RaceList["foeq tiefling"] = {
	regExpSearch: /^(?=.*tiefling)(?=.*(eberron|planar|dolurrhi|fernian|kythrian|mabaran|risian|sakah|shavaran)).*$/i,
	name: "Eberron Tiefling",
	sortname: "Tiefling, Eberron",
	source: [["FoEQ", 160]],
	plural: "Eberron tieflings",
	size: [3, 4],
	speed: { walk: { spd: 30, enc: 20 } },
	vision: [["Darkvision", 60]],
	spellcastingAbility: [4, 5, 6],
	features: {
		"otherworldly presence": {
			name: "Otherworldly Presence",
			minlevel: 1,
			spellcastingBonus: [{
				name: "Otherworldly Presence",
				spells: ["thaumaturgy"],
				selection: ["thaumaturgy"],
				firstCol: "atwill",
			}],
		},
	},
	variants: ["dolurrhi", "fernian", "kythrian", "mabaran", "risian", "sakah", "shavaran"],
	forceVariantSelection: true,
	height: " can be Small or Medium, chosen when selecting this species",
	trait: [
		"**Eberron Tiefling**. Choose a Fiendish Legacy with the Racial Options button.",
		"##◆ Fiendish Legacy##. I gain the level 1 benefit of my legacy, and at character levels 3 and 5 I learn a spell that I can cast once per Long Rest without a spell slot (or with slots). Int, Wis, or Cha is my spellcasting ability for these.",
		"##◆ Otherworldly Presence##. I know the *Thaumaturgy* cantrip, using the same spellcasting ability as my legacy.",
	],
};

[
	["dolurrhi", "Dolurrhi", "vicious mockery", "dissonant whispers", "blur", { dmgres: ["Psychic"] }, "Resistance to Psychic damage; I know *Vicious Mockery*", "Dissonant Whispers", "Blur"],
	["fernian", "Fernian", "control flames", "burning hands", "heat metal", { dmgres: ["Fire"] }, "Resistance to Fire damage; I know *Control Flames*", "Burning Hands", "Heat Metal"],
	["kythrian", "Kythrian", "shocking grasp", "chromatic orb", "shatter", {}, "Resistance to Acid, Cold, Fire, or Lightning, randomly re-rolled each Long Rest; I know *Shocking Grasp*", "Chromatic Orb", "Shatter"],
	["mabaran", "Mabaran", "chill touch", "inflict wounds", "blindness/deafness", { dmgres: ["Necrotic"] }, "Resistance to Necrotic damage; I know *Chill Touch*", "Inflict Wounds", "Blindness/Deafness"],
	["risian", "Risian", "ray of frost", "armor of agathys", "hold person", { dmgres: ["Cold"] }, "Resistance to Cold damage; I know *Ray of Frost*", "Armor of Agathys", "Hold Person"],
	["sakah", "Sakah", "mage hand", "disguise self", "detect thoughts", { savetxt: { text: ["Adv. on Wis saves vs. magic"] } }, "Advantage on Wisdom saves against magic; I know *Mage Hand*", "Disguise Self", "Detect Thoughts"],
	["shavaran", "Shavaran", "blade ward", "heroism", "spiritual weapon", { armorProfs: [true, true, false, true] }, "Training with Light and Medium armor and Shields; I know *Blade Ward*", "Heroism", "Spiritual Weapon"],
].forEach(function (a) {
	var oVar = {
		regExpSearch: new RegExp(a[0], "i"),
		name: a[1] + " Tiefling",
		sortname: "Tiefling, Eberron (" + a[1] + ")",
		source: [["FoEQ", 161]],
		plural: a[1] + " tieflings",
		trait: [
			"**" + a[1] + " Tiefling** (Fiendish Legacy)",
			"##◆ " + a[1] + " Legacy##. " + a[6] + ". At level 3, I can cast *" + a[7] + "* and at level 5 *" + a[8] + "*, each once per Long Rest without a spell slot. Int, Wis, or Cha is my spellcasting ability for these.",
			RaceList["foeq tiefling"].trait[2],
		],
		features: {
			"otherworldly presence": RaceList["foeq tiefling"].features["otherworldly presence"],
			"fiendish legacy": {
				name: a[1] + " Legacy",
				minlevel: 1,
				spellcastingBonus: [{
					name: a[1] + " Legacy (level 1)",
					spells: [a[2]],
					selection: [a[2]],
					firstCol: "atwill",
				}],
			},
			"fiendish legacy (level 3)": {
				name: a[1] + " Legacy (level 3)",
				minlevel: 3,
				spellcastingBonus: [{
					name: a[1] + " Legacy (level 3)",
					spells: [a[3]],
					selection: [a[3]],
					firstCol: "oncelr",
				}],
			},
			"fiendish legacy (level 5)": {
				name: a[1] + " Legacy (level 5)",
				minlevel: 5,
				spellcastingBonus: [{
					name: a[1] + " Legacy (level 5)",
					spells: [a[4]],
					selection: [a[4]],
					firstCol: "oncelr",
				}],
			},
		},
	};
	for (var sAttr in a[5]) oVar[sAttr] = a[5][sAttr];
	AddRacialVariant("foeq tiefling", a[0], oVar);
});

// ---------------------------------------------------------------- Warforged
RaceList["foeq warforged"] = {
	regExpSearch: /warforged/i,
	name: "Warforged",
	source: [["FoEQ", 163]],
	plural: "Warforged",
	size: [3, 4],
	speed: { walk: { spd: 30, enc: 20 } },
	dmgres: ["Poison"],
	savetxt: {
		adv_vs: ["poisoned"],
		immune: ["disease", "magical sleep"],
		text: ["No need to eat, drink, breathe, or sleep"],
	},
	extraAC: [{
		mod: 1,
		name: "Integrated Protection",
		text: "I gain a +1 bonus to AC.",
	}],
	skillstxt: "Choose any one skill",
	toolProfs: [["Any tool", 1]],
	height: " are about 6 to 7 feet tall (Medium) or 3 to 4 feet tall (Small)",
	trait: [
		"**Warforged** (Construct)",
		"##◆ Constructed Resilience##. I have Resistance to Poison damage and Advantage on saves to avoid or end Poisoned. I don't need to eat, drink, breathe, or sleep, and don't gain Exhaustion from dehydration, malnutrition, or suffocation. I'm immune to disease and magic can't put me to sleep.",
		"##◆ Integrated Protection##. +1 bonus to AC. I can only don armor I have training with. Donning or doffing armor other than a Shield takes 1 hour, during which I can rest. While I live, that armor can't be removed against my will.",
		"##◆ Sentry's Rest##. I can finish a Long Rest in 6 hours if I spend them inactive and motionless, while staying conscious.",
		"##◆ Specialized Design##. I gain proficiency in one skill and one tool of my choice.",
	],
};

// ---------------------------------------------------------------- Worg
RaceList["foeq worg"] = {
	regExpSearch: /worg/i,
	name: "Worg",
	source: [["FoEQ", 163]],
	plural: "Worgs",
	size: 3,
	speed: { walk: { spd: 40, enc: 30 } },
	vision: [["Darkvision", 60], ["Adv. on Perception (hearing/smell)", 0]],
	skills: ["Perception"],
	carryingCapacity: 2,
	action: [["bonus action", "Help (For the Pack)"]],
	weaponOptions: [{
		baseWeapon: "unarmed strike",
		regExpSearch: /^(?=.*worg)(?=.*bite).*$/i,
		name: "Worg Bite",
		source: [["FoEQ", 163]],
		damage: [1, 8, "piercing"],
		description: "Can't use while wielding Steel Jaws",
		selectNow: true,
	}, {
		regExpSearch: /^(?=.*steel)(?=.*jaws?).*$/i,
		name: "Steel Jaws",
		source: [["FoEQ", 164]],
		list: "melee",
		type: "Martial",
		ability: 1,
		abilitytodamage: true,
		damage: [2, 6, "piercing"],
		range: "Melee",
		description: "Finesse; Mastery: Topple; Worg only, replaces Bite",
		weight: 2,
	}],
	armorOptions: [{
		regExpSearch: /^(?=.*worg)(?=.*natural)(?=.*armou?r).*$/i,
		name: "Worg Natural Armor",
		source: [["FoEQ", 163]],
		ac: 12,
		affectsWildShape: false,
		selectNow: true,
	}],
	height: " are about 4 to 5 feet tall",
	trait: [
		"**Worg** (Monstrosity)",
		"##◆ Keen Senses##. Perception proficiency; Advantage on Wis (Perception) checks relying on hearing or smell.",
		"##◆ Bite##. My jaws are natural weapons I can use for Unarmed Strikes, dealing 1d8 + Str mod Piercing damage.",
		"##◆ For the Pack##. I can take the Help action as a Bonus Action.",
		"##◆ Natural Armor##. Without armor, my base AC is 12 + Dex mod.",
		"##◆ Quadruped##. I can't hold items or wield weapons or Shields (except Steel Jaws), but can do Somatic components with my paws. Disadv. on checks needing fine manipulation. I can carry a Medium or smaller rider and count as one size larger for carrying capacity. I need barding (4\xD7 cost, 2\xD7 weight) instead of armor. Climbs needing hands cost 4 extra feet per foot.",
	],
};
