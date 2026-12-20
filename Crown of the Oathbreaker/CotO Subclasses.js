var iFileName = "CotO Subclasses [Crown of the Oathbreaker].js";
RequiredSheetVersion("13.1.0");
/*	-INFORMATION-
	Subject:	Subclasses
	Effect:		Adds the 36 subclasses from Appendix E of "Crown of the Oathbreaker" (Elderbrain, 2022),
				three for each class in the Player's Handbook, to the 5e (2014) MPMB character sheet.
	Remarks:	Several subclasses grant spells from the 2014 Player's Handbook and SRD only.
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

// ################################################################ BARBARIAN
AddSubClass("barbarian", "fear rager", {
	regExpSearch: /^(?=.*fear)(?=.*rager).*$/i,
	subname: "Fear Rager",
	source: [["CotO", 869]],
	features: {
		"subclassfeature3": {
			name: "Demoralizing Blow",
			source: [["CotO", 869]],
			minlevel: 3,
			description: desc([
				"As a bonus action, I pick a creature I damaged with a melee weapon this turn",
				"If it can see or hear me, it makes a Wis save (DC 8 + Prof + Cha mod)",
				"If failed, it has disadv. on melee attacks against me until the end of my next turn",
			]),
			action: [["bonus action", ""]],
		},
		"subclassfeature6": {
			name: "Terrifying Onslaught",
			source: [["CotO", 869]],
			minlevel: 6,
			description: desc([
				"As a bonus action, I pick a creature I damaged with a melee weapon this turn",
				"If it can see or hear me, it makes a Wis save (DC 8 + Prof + Cha mod)",
				"If failed, it is frightened until the end of my next turn",
			]),
			action: [["bonus action", ""]],
		},
		"subclassfeature10": {
			name: "Culling the Weak",
			source: [["CotO", 869]],
			minlevel: 10,
			description: desc([
				"I have advantage on melee attack rolls against frightened creatures",
				"My melee weapon attacks score a critical hit against them on a roll of 19 or 20",
			]),
		},
		"subclassfeature14": {
			name: "Intimidating Slaughter",
			source: [["CotO", 869]],
			minlevel: 14,
			description: desc([
				"As a bonus action, I can make a melee weapon attack against a frightened creature",
				"My melee weapon attacks score a critical hit vs. frightened creatures on an 18-20",
				"On such a crit, hostiles in 30 ft that saw it make a Wis save (DC 8 + Prof + Cha mod)",
				"If failed, they are frightened until the end of my next turn",
			]),
			action: [["bonus action", "Intimidating Slaughter (attack)"]],
		},
	},
});

AddSubClass("barbarian", "frenzied mutant", {
	regExpSearch: /^(?=.*frenzied)(?=.*mutant).*$/i,
	subname: "Frenzied Mutant",
	source: [["CotO", 870]],
	features: {
		"subclassfeature3": {
			name: "Grafted Appendages",
			source: [["CotO", 870]],
			minlevel: 3,
			description: desc([
				"I gain 10 temporary hit points that I regain when I finish a long rest",
				"While I have these temporary hit points, I gain a +1 bonus to AC",
			]),
			usages: 1,
			recovery: "long rest",
			limfeaname: "Grafted Appendages (10 temp HP)",
		},
		"subclassfeature3.1": {
			name: "Bone Claw",
			source: [["CotO", 870]],
			minlevel: 3,
			description: desc([
				"Bone claws grow from my forearms; I can use them as part of an unarmed attack",
				"They have 5 ft reach and deal 1d8 + Strength modifier slashing damage on a hit",
			]),
			weaponOptions: [{
				baseWeapon: "unarmed strike",
				regExpSearch: /^(?=.*bone)(?=.*claw).*$/i,
				name: "Bone Claw",
				source: [["CotO", 870]],
				damage: [1, 8, "slashing"],
				description: "Part of an unarmed attack",
				selectNow: true,
			}],
			weaponsAdd: ["Bone Claw"],
		},
		"subclassfeature6": {
			name: "Telepathic Terror",
			source: [["CotO", 870]],
			minlevel: 6,
			description: desc([
				"As a bonus action, I can expend a use of Rage to assault the mind of a creature",
				"It makes a Wis save (DC 8 + Prof + Con mod) or is charmed for 1 minute",
				"While charmed, it has disadv. on attacks, ability checks, and saving throws",
				"It can repeat the save at the end of each of its turns, ending the effect on a success",
			]),
			action: [["bonus action", ""]],
		},
		"subclassfeature10": {
			name: "Aberrant Anatomy",
			source: [["CotO", 870]],
			minlevel: 10,
			description: desc([
				"I'm immune to critical hits and diseases and I gain darkvision 120 ft",
				"Extra eyes give me advantage on sight-based Wisdom (Perception) checks",
				"I count as an aberration for effects, but otherwise keep my original creature type",
			]),
			vision: [["Darkvision", "fixed 120"], ["Adv. on Perception relying on sight", 0]],
			savetxt: { immune: ["critical hits", "disease"] },
		},
		"subclassfeature14": {
			name: "Agile Tentacles",
			source: [["CotO", 871]],
			minlevel: 14,
			description: desc([
				"I sprout two tentacles that can manipulate objects within 5 ft; I'm proficient with them",
				"As a bonus action, I can attack with both; each deals 1d6 + Str mod bludgeoning damage",
				"Each hit: Con save (DC 8 + Prof + Con mod) or diseased for 1 min",
				"While diseased this way, it has disadvantage on attack rolls and ability checks",
			]),
			action: [["bonus action", "Agile Tentacles (2 attacks)"]],
			weaponOptions: [{
				baseWeapon: "unarmed strike",
				regExpSearch: /^(?=.*agile)(?=.*tentacle).*$/i,
				name: "Agile Tentacle",
				source: [["CotO", 871]],
				damage: [1, 6, "bludgeoning"],
				description: "Both as bonus action; Con save (DC 8+Prof+Con) or diseased: disadv. on attacks/checks for 1 min",
				dc: false,
				selectNow: true,
			}],
			weaponsAdd: ["Agile Tentacle"],
		},
	},
});

AddSubClass("barbarian", "spelleater", {
	regExpSearch: /spell.?eater/i,
	subname: "Spelleater",
	source: [["CotO", 871]],
	features: {
		"subclassfeature3": {
			name: "Raging Defiance",
			source: [["CotO", 871]],
			minlevel: 3,
			description: desc("While raging, I have advantage on saving throws against spells and magical effects"),
			savetxt: { adv_vs: ["spells (in rage)", "magical effects (in rage)"] },
		},
		"subclassfeature6": {
			name: "Absorb Magic",
			source: [["CotO", 871]],
			minlevel: 6,
			description: desc([
				"When I succeed on a save against a spell or magical effect while raging, I regain HP",
				"I regain 1d6 HP per level of the spell, or 2d6 HP if the effect has no spell level",
			]),
		},
		"subclassfeature10": {
			name: "Brawn Over Magic",
			source: [["CotO", 871]],
			minlevel: 10,
			description: desc([
				"When targeted by a spell/magical effect that requires a save, I can make a Str save instead",
				"If a success would halve its damage, I instead take none on a success and half on a fail",
			]),
			usages: 1,
			recovery: "short rest",
		},
		"subclassfeature14": {
			name: "Magic Resistance",
			source: [["CotO", 871]],
			minlevel: 14,
			description: desc([
				"I have advantage on all saving throws against spells and magical effects",
				"When I succeed on a save vs. a harmful spell/magical effect, I gain Haste for 3 rounds",
			]),
			savetxt: { adv_vs: ["spells", "magical effects"] },
		},
	},
});

// ################################################################ BARD
AddSubClass("bard", "college of dirge singers", {
	regExpSearch: /^(?=.*dirge)(?=.*singer).*$/i,
	subname: "College of Dirge Singers",
	source: [["CotO", 872]],
	features: {
		"subclassfeature3": {
			name: "Lament of Melancholy",
			source: [["CotO", 872]],
			minlevel: 3,
			description: desc([
				"As an action, I can expend a Bardic Inspiration to target Cha mod (min 1) creatures in 60 ft",
				"Each makes a Cha save vs. my spell DC or is charmed: disadv. on ability checks for 1 min",
				"A target can repeat the save at the end of each of its turns, ending the effect on a success",
			]),
			action: [["action", ""]],
		},
		"subclassfeature3.1": {
			name: "Dirge of Grief",
			source: [["CotO", 872]],
			minlevel: 3,
			description: desc([
				"As an action, a creature I can see in 60 ft makes a Cha save vs. my spell DC or is charmed",
				"For 1 min, it becomes indifferent to creatures I choose that it is hostile towards",
				"This ends if it is attacked, harmed by a spell, or sees any of its allies being harmed",
			]),
			usages: 1,
			recovery: "short rest",
			action: [["action", ""]],
		},
		"subclassfeature6": {
			name: "Elegy of Hopelessness",
			source: [["CotO", 872]],
			minlevel: 6,
			description: desc([
				"As an action, I can expend a Bardic Inspiration to target Cha mod (min 1) creatures in 60 ft",
				"Each makes a Cha save vs. my spell DC or is charmed: disadv. on attacks and saves for 1 min",
				"A target can repeat the save at the end of each of its turns, ending the effect on a success",
			]),
			action: [["action", ""]],
		},
		"subclassfeature14": {
			name: "Threnody of Death",
			source: [["CotO", 872]],
			minlevel: 14,
			description: desc([
				"As an action, a creature I can see in 60 ft makes a Con save vs. my spell DC",
				"It takes 14d6 necrotic damage on a failed save, or half as much on a successful one",
			]),
			usages: 1,
			recovery: "short rest",
			action: [["action", ""]],
		},
	},
});

AddSubClass("bard", "high speaker", {
	regExpSearch: /^(?=.*high)(?=.*speaker).*$/i,
	subname: "High Speaker",
	source: [["CotO", 872]],
	spellcastingExtra: ["command"],
	features: {
		"subclassfeature3": {
			name: "Accentuated Tone",
			source: [["CotO", 872]],
			minlevel: 3,
			description: desc([
				"As a bonus action, I can expend a Bardic Inspiration to weigh down my voice-based spell",
				"If the spell requires the target to hear me, it makes its save against it with disadvantage",
			]),
			action: [["bonus action", ""]],
		},
		"subclassfeature3.1": {
			name: "Commanding Voice",
			source: [["CotO", 873]],
			minlevel: 3,
			description: desc([
				"As a bonus action, I can expend a Bardic Inspiration to cast Command",
				"This uses no spell slot or material components; Command is added to my bard spell list",
			]),
			spellcastingBonus: [{
				name: "Commanding Voice",
				spells: ["command"],
				selection: ["command"],
				firstCol: "BI",
			}],
			spellChanges: {
				"command": {
					time: "1 bns",
					changes: "With Commanding Voice, I can cast Command as a bonus action by expending a use of Bardic Inspiration instead of a spell slot.",
				},
			},
		},
		"subclassfeature6": {
			name: "Universal Language",
			source: [["CotO", 873]],
			minlevel: 6,
			description: desc([
				"I'm constantly under the effect of Tongues and can converse with anyone alive or dead",
				"I can cast Speak with Dead, Speak with Animals, and Speak with Plants each Cha mod per day",
				"My spells that require the target to hear me can affect any creature type with Int 3+,",
				"   even if that creature is immune to being charmed or frightened",
			]),
			spellcastingBonus: [{
				name: "Universal Language",
				spells: ["speak with dead", "speak with animals", "speak with plants"],
				selection: ["speak with dead", "speak with animals", "speak with plants"],
				firstCol: "Ch",
				times: 3,
			}],
			extraLimitedFeatures: [{
				name: "Speak with Dead",
				usages: "Charisma modifier per ",
				usagescalc: "event.value = Math.max(1, What('Cha Mod'));",
				recovery: "long rest",
			}, {
				name: "Speak with Animals",
				usages: "Charisma modifier per ",
				usagescalc: "event.value = Math.max(1, What('Cha Mod'));",
				recovery: "long rest",
			}, {
				name: "Speak with Plants",
				usages: "Charisma modifier per ",
				usagescalc: "event.value = Math.max(1, What('Cha Mod'));",
				recovery: "long rest",
			}],
		},
		"subclassfeature14": {
			name: "Word of Creation",
			source: [["CotO", 873]],
			minlevel: 14,
			description: desc("As a bonus action, I can cast Divine Word without a spell slot or material components"),
			usages: 1,
			recovery: "long rest",
			spellcastingBonus: [{
				name: "Word of Creation",
				spells: ["divine word"],
				selection: ["divine word"],
				firstCol: "oncelr",
			}],
			spellChanges: {
				"divine word": {
					time: "1 bns",
					changes: "With Word of Creation, I can cast Divine Word once per long rest without a spell slot or material components.",
				},
			},
		},
	},
});

AddSubClass("bard", "pretender", {
	regExpSearch: /pretender/i,
	subname: "Pretender",
	source: [["CotO", 873]],
	features: {
		"subclassfeature3": {
			name: "Battle Feint",
			source: [["CotO", 873]],
			minlevel: 3,
			description: desc([
				"As a bonus action, I can expend a Bardic Inspiration to feint vs. a creature within 5 ft",
				"If my Cha (Deception) beats its Wis (Insight), until the start of my next turn:",
				"   I have adv. on melee attacks vs. it and it has disadv. on attack rolls",
			]),
			action: [["bonus action", ""]],
		},
		"subclassfeature3.1": {
			name: "Captivating Monologue",
			source: [["CotO", 873]],
			minlevel: 3,
			description: desc([
				"After speaking 1 min, Cha mod (min 1) humanoids in 60 ft that heard it all make a Wis save",
				"If failed, they're charmed for 1 hour and have disadv. on Wis (Insight) checks vs. me",
				"It ends if it takes damage, I attack it, or it sees me attack or damage its allies",
				"A creature that succeeds has no hint that I tried to charm it",
			]),
			usages: 1,
			recovery: "short rest",
		},
		"subclassfeature6": {
			name: "Elusive Target",
			source: [["CotO", 874]],
			minlevel: 6,
			description: desc("As a reaction, I can expend a Bardic Inspiration to negate a melee attack that would hit me"),
			action: [["reaction", ""]],
		},
		"subclassfeature14": {
			name: "The Great Pretender",
			source: [["CotO", 874]],
			minlevel: 14,
			description: desc("As an action, I can expend a Bardic Inspiration to cast Mislead without a spell slot"),
			action: [["action", ""]],
			spellcastingBonus: [{
				name: "The Great Pretender",
				spells: ["mislead"],
				selection: ["mislead"],
				firstCol: "BI",
			}],
		},
	},
});

// ################################################################ CLERIC
AddSubClass("cleric", "congregation domain", {
	regExpSearch: /^(?=.*(cleric|priest|clergy|acolyte))(?=.*congregation).*$/i,
	subname: "Congregation Domain",
	source: [["CotO", 874]],
	spellcastingExtra: ["bless", "protection from evil and good", "aid", "calm emotions", "beacon of hope", "mass healing word", "compulsion", "mordenkainen's private sanctum", "mass cure wounds", "rary's telepathic bond"],
	features: {
		"subclassfeature1": {
			name: "Bonus Cantrip",
			source: [["CotO", 874]],
			minlevel: 1,
			description: desc("I learn the Guidance cantrip, which doesn't count against my number of cantrips known"),
			spellcastingBonus: [{
				name: "Bonus Cantrip",
				spells: ["guidance"],
				selection: ["guidance"],
				firstCol: "atwill",
			}],
		},
		"subclassfeature1.1": {
			name: "Bonus Proficiency",
			source: [["CotO", 874]],
			minlevel: 1,
			description: desc("I gain proficiency with the Persuasion skill"),
			skills: ["Persuasion"],
		},
		"subclassfeature1.2": {
			name: "Communal Prayers",
			source: [["CotO", 874]],
			minlevel: 1,
			description: desc([
				"When an ally casts the same spell as me in the same round, before mine takes effect,",
				"   the creatures targeted by my spell have disadvantage on their saves against it",
			]),
		},
		"subclassfeature2": {
			name: "Channel Divinity: Mass Aid",
			source: [["CotO", 874]],
			minlevel: 2,
			description: desc([
				"As an action, chosen creatures within 30 ft of me gain Prof Bonus x5 max and current HP",
				"This lasts for 8 hours and has no effect on undead or constructs",
			]),
			action: [["action", ""]],
		},
		"subclassfeature6": {
			name: "Channel Divinity: Heighten Spells",
			source: [["CotO", 874]],
			minlevel: 6,
			description: desc([
				"When I cast a spell at a higher level that can affect additional creatures per level,",
				"   I can use Channel Divinity to have it affect two additional creatures per level instead",
			]),
		},
		"subclassfeature8": {
			name: "Helping Hand",
			source: [["CotO", 875]],
			minlevel: 8,
			description: desc([
				"When I take the Help action to aid a task, another friendly creature in 5 ft also gets adv.",
				"Or I can Help up to two friendly creatures attack a creature within 5 ft of me",
				"   Their first attack roll vs. it before my next turn has advantage",
			]),
		},
		"subclassfeature17": {
			name: "Forceful Communal Prayers",
			source: [["CotO", 875]],
			minlevel: 17,
			description: desc([
				"After I or an ally cast a spell, creatures targeted by the same spell cast by me or an ally",
				"   have disadvantage on the save until the end of the turn",
				"If that spell requires a die roll, I or allies can reroll 1s and 2s, using the new roll",
			]),
		},
	},
});

AddSubClass("cleric", "darkness domain", {
	regExpSearch: /^(?=.*(cleric|priest|clergy|acolyte))(?=.*darkness).*$/i,
	subname: "Darkness Domain",
	source: [["CotO", 875]],
	spellcastingExtra: ["fog cloud", "sleep", "darkness", "darkvision", "fear", "nondetection", "greater invisibility", "phantasmal killer", "dream", "mislead"],
	features: {
		"subclassfeature1": {
			name: "Dark Sight",
			source: [["CotO", 875]],
			minlevel: 1,
			description: desc([
				"I gain darkvision 60 ft, or +60 ft if I already have it",
				"Magical darkness doesn't impede my sight",
			]),
			vision: [["Darkvision", 60], ["Darkvision", "+60"], ["See in magical darkness", 0]],
		},
		"subclassfeature1.1": {
			name: "Cloak of Darkness",
			source: [["CotO", 875]],
			minlevel: 1,
			description: desc([
				"As a bonus action, I weave shadows into a cloak: attacks vs. me have disadv. for 1 min",
				"Attackers that don't rely on sight or that see through illusions are immune",
			]),
			usages: 1,
			recovery: "short rest",
			action: [["bonus action", ""]],
		},
		"subclassfeature2": {
			name: "Channel Divinity: Darkness Descends",
			source: [["CotO", 875]],
			minlevel: 2,
			description: desc([
				"As an action, I create a 30-ft radius globe of darkness (as the spell) in 30 ft for 1 min",
				"Magical light effects within the globe are dispelled",
				"Hostiles in it make a Con save: 2d6 + cleric level necrotic damage, half on a success",
				"A creature with total cover from me is unaffected",
			]),
			action: [["action", ""]],
		},
		"subclassfeature6": {
			name: "Channel Divinity: Conjure Shadows",
			source: [["CotO", 876]],
			minlevel: 6,
			description: desc([
				"As an action, I can expend two uses of Channel Divinity to summon a single shadow",
				"This works as Conjure Animals; the shadow speaks Common and obeys me for 1 hour",
			]),
			action: [["action", ""]],
		},
		"subclassfeature8": {
			name: "Void Eye",
			source: [["CotO", 876]],
			minlevel: 8,
			description: desc("I gain blindsight 30 ft and immunity to the blinded condition"),
			vision: [["Blindsight", 30]],
			savetxt: { immune: ["blinded"] },
		},
		"subclassfeature17": {
			name: "Shadowform",
			source: [["CotO", 876]],
			minlevel: 17,
			description: desc([
				"As an action, I and my possessions become an incorporeal shadow for 1 hour, which gives:",
				" \u2022 Fly speed equal to walking speed; I can move through a space as narrow as 1 inch",
				" \u2022 Hide as a bonus action in dim light or darkness; adv. on Dex (Stealth) checks",
				" \u2022 Resistance to acid, cold, fire, lightning, thunder, and nonmagical B/P/S damage",
				" \u2022 Immunity to poison damage and to exhaustion, grappled, paralyzed, petrified,",
				"   poisoned, prone, and restrained",
			]),
			usages: 1,
			recovery: "long rest",
			action: [["action", ""]],
		},
	},
});

AddSubClass("cleric", "ooze domain", {
	regExpSearch: /^(?=.*(cleric|priest|clergy|acolyte))(?=.*\booze\b).*$/i,
	subname: "Ooze Domain",
	source: [["CotO", 876]],
	spellcastingExtra: ["create or destroy water", "false life", "melf's acid arrow", "blindness/deafness", "meld into stone", "protection from energy", "evard's black tentacles", "freedom of movement", "contagion", "hold monster"],
	features: {
		"subclassfeature1": {
			name: "Bonus Cantrip",
			source: [["CotO", 876]],
			minlevel: 1,
			description: desc("I learn the Acid Splash cantrip, which doesn't count against my number of cantrips known"),
			spellcastingBonus: [{
				name: "Bonus Cantrip",
				spells: ["acid splash"],
				selection: ["acid splash"],
				firstCol: "atwill",
			}],
		},
		"subclassfeature1.1": {
			name: "Sense of the Ooze",
			source: [["CotO", 876]],
			minlevel: 1,
			description: desc("As a bonus action, I gain blindsight for a number of rounds equal to my Wisdom modifier"),
			additional: levels.map(function (n) {
				return (n < 5 ? 5 : n < 9 ? 10 : n < 13 ? 15 : n < 17 ? 20 : 25) + "-ft blindsight";
			}),
			usages: "Wisdom modifier per ",
			usagescalc: "event.value = Math.max(1, What('Wis Mod'));",
			recovery: "long rest",
			action: [["bonus action", ""]],
		},
		"subclassfeature1.2": {
			name: "Bonus Proficiencies",
			source: [["CotO", 876]],
			minlevel: 1,
			description: desc("I gain proficiency with martial weapons"),
			weaponProfs: [false, true],
		},
		"subclassfeature2": {
			name: "Channel Divinity: Charm Oozes",
			source: [["CotO", 876]],
			minlevel: 2,
			description: desc([
				"As an action, each ooze that can sense me makes a Wis save or is charmed for 1 minute",
				"While charmed, it is friendly to me and those I designate; it ends if it takes damage",
			]),
			action: [["action", ""]],
		},
		"subclassfeature6": {
			name: "Acid Resistance",
			source: [["CotO", 877]],
			minlevel: 6,
			description: desc("I gain resistance to acid damage"),
			dmgres: ["Acid"],
		},
		"subclassfeature8": {
			name: "Gelatinous Form",
			source: [["CotO", 877]],
			minlevel: 8,
			description: desc([
				"As an action, I and my gear become transparent, even in plain sight",
				"If I didn't move or attack on my turn, spotting me requires a DC 15 Wis (Perception) check",
				"A creature unaware of me that tries to enter my space is surprised by me",
			]),
			action: [["action", ""]],
		},
		"subclassfeature17": {
			name: "Ooze Form",
			source: [["CotO", 877]],
			minlevel: 17,
			description: desc([
				"As an action, I become an ooze for 1 hour; see Notes page for the full benefits",
			]),
			usages: 1,
			recovery: "long rest",
			action: [["action", ""]],
			"ooze form": {
				name: "Ooze Form",
				extraname: "Ooze Domain 17",
				source: [["CotO", 877]],
				description: desc([
					"For 1 hour, I have the form of an ooze with the following benefits:",
					" \u2022 Speed 20 ft, climb 20 ft; I can climb difficult surfaces and ceilings without checks",
					" \u2022 Immunity to acid, cold, lightning, and slashing damage",
					" \u2022 Immunity to blinded, charmed, deafened, frightened, prone, and exhaustion",
					" \u2022 Blindsight 60 ft, but I'm blind beyond that range",
					" \u2022 I can move through a space as narrow as 1 inch wide without squeezing",
					" \u2022 Touching me or hitting me in melee within 5 ft deals 3d8 acid damage",
					"   Nonmagical metal/wood weapons that hit me take a cumulative -1 dmg (destroyed at -5)",
					"   Nonmagical metal/wood ammo that hits me is destroyed; I eat through 2-inch wood/metal/rnd",
					" \u2022 Melee attack (5 ft reach): 1d6 + Str bludgeoning plus 4d8 acid damage",
					"   Nonmagical armor of the target takes a cumulative -1 AC (destroyed at AC 10)",
				]),
			},
			autoSelectExtrachoices: [{ extrachoice: "ooze form" }],
			weaponOptions: [{
				baseWeapon: "unarmed strike",
				regExpSearch: /^(?=.*ooze)(?=.*(form|pseudopod)).*$/i,
				name: "Ooze Form Pseudopod",
				source: [["CotO", 877]],
				damage: [1, 6, "bludgeoning"],
				description: "Only in Ooze Form; +4d8 acid damage; Nonmagical armor -1 AC (cumulative)",
				selectNow: true,
			}],
		},
	},
});

// ################################################################ DRUID
AddSubClass("druid", "circle of the bloom", {
	regExpSearch: /^(?=.*(druid|shaman))(?=.*bloom).*$/i,
	subname: "Circle of the Bloom",
	source: [["CotO", 878]],
	spellcastingExtra: ["barkskin", "locate animals or plants", "daylight", "plant growth", "control water", "freedom of movement", "commune with nature", "tree stride"],
	features: {
		"subclassfeature2": {
			name: "Plant Form",
			source: [["CotO", 878]],
			minlevel: 2,
			description: desc([
				"I can use my Wild Shape to transform into a plant instead of a beast",
				"From 6th level, my attacks in plant form count as magical",
			]),
		},
		"subclassfeature2.1": {
			name: "Speak with Plants",
			source: [["CotO", 878]],
			minlevel: 2,
			description: desc("I can cast Speak with Plants without a spell slot or material components"),
			usages: 1,
			recovery: "short rest",
			spellcastingBonus: [{
				name: "Speak with Plants",
				spells: ["speak with plants"],
				selection: ["speak with plants"],
				firstCol: "oncesr",
			}],
		},
		"subclassfeature3": {
			name: "Circle Spells",
			source: [["CotO", 878]],
			minlevel: 3,
			description: desc([
				"I always have these prepared and they don't count against my number of prepared spells:",
				"   3rd: Barkskin, Locate Animals or Plants; 5th: Daylight, Plant Growth",
				"   7th: Control Water, Freedom of Movement; 9th: Commune with Nature, Tree Stride",
			]),
		},
		"subclassfeature6": {
			name: "Land's Stride",
			source: [["CotO", 878]],
			minlevel: 6,
			description: desc([
				"Moving through nonmagical difficult terrain costs me no extra movement",
				"I can pass through nonmagical plants without being slowed by them or taking damage",
				"I have adv. on saves vs. plants magically created or manipulated to impede movement",
			]),
			savetxt: { adv_vs: ["magical plants that impede movement"] },
		},
		"subclassfeature10": {
			name: "Blessings of Bloom",
			source: [["CotO", 878]],
			minlevel: 10,
			description: desc([
				"Entangle: 40-ft square; creatures take 1d4 piercing each time they try to free themselves",
				"Barkskin: AC can't be less than 18; Plant Growth: 500-ft radius",
				"Locate Animals or Plants: 50-mile range when I describe a specific kind of plant",
				"Commune with Nature: doubled area; I also learn of plant creatures, hazards, and poisons",
			]),
		},
		"subclassfeature14": {
			name: "Treant Form",
			source: [["CotO", 879]],
			minlevel: 14,
			description: desc([
				"I can use Wild Shape to transform into a treant, following all other Wild Shape rules",
				"I can't use the treant's Animate Trees ability",
			]),
		},
	},
});

AddSubClass("druid", "circle of the savage blood", {
	regExpSearch: /^(?=.*(druid|shaman))(?=.*savage)(?=.*blood).*$/i,
	subname: "Circle of the Savage Blood",
	source: [["CotO", 879]],
	spellcastingExtra: ["true strike", "enhance ability", "enlarge/reduce", "blink", "fly", "dominate beast", "polymorph", "antilife shell", "hold monster"],
	features: {
		"subclassfeature2": {
			name: "Circle Spells",
			source: [["CotO", 879]],
			minlevel: 2,
			description: desc([
				"I know True Strike and always have these prepared (they don't count against my prepared):",
				"   3rd: Enhance Ability, Enlarge/Reduce; 5th: Blink, Fly",
				"   7th: Dominate Beast, Polymorph; 9th: Antilife Shell, Hold Monster",
			]),
		},
		"subclassfeature2.1": {
			name: "Monstrous Form",
			source: [["CotO", 879]],
			minlevel: 2,
			description: desc("I can use my Wild Shape to transform into a monstrosity instead of a beast"),
		},
		"subclassfeature2.2": {
			name: "Monstrous Aspect",
			source: [["CotO", 879]],
			minlevel: 2,
			description: desc([
				"As a bonus action, I manifest one aspect for 1 min or until I'm incapacitated:",
				" \u2022 Gallop of the Centaur: my speed increases to 50 ft",
				" \u2022 Wings of the Cockatrice: I gain a fly speed of 40 ft",
				" \u2022 Claws of the Griffon: claw attack for 2d4 + Str mod slashing damage",
				" \u2022 Horns of the Minotaur: gore attack for 1d8 + Str mod bludgeoning damage",
				"   The target makes a Str save (DC 8 + Prof + Str mod) or is pushed 10 ft and knocked prone",
			]),
			usages: 1,
			recovery: "short rest",
			action: [["bonus action", ""]],
			weaponOptions: [{
				baseWeapon: "unarmed strike",
				regExpSearch: /^(?=.*griffon)(?=.*claw).*$/i,
				name: "Claws of the Griffon",
				source: [["CotO", 879]],
				damage: [2, 4, "slashing"],
				description: "Only with Monstrous Aspect",
				selectNow: true,
			}, {
				baseWeapon: "unarmed strike",
				regExpSearch: /^(?=.*minotaur)(?=.*horn).*$/i,
				name: "Horns of the Minotaur",
				source: [["CotO", 879]],
				damage: [1, 8, "bludgeoning"],
				description: "Only with Monstrous Aspect; Str save (DC 8+Prof+Str) or pushed 10 ft and prone",
				selectNow: true,
			}],
		},
		"subclassfeature6": {
			name: "Monster Caller",
			source: [["CotO", 879]],
			minlevel: 6,
			description: desc("My conjuration spells can summon monstrosities instead of beasts"),
		},
		"subclassfeature10": {
			name: "Master of Monsters",
			source: [["CotO", 879]],
			minlevel: 10,
			description: desc("I can target monstrosities with spells that would normally only affect beasts"),
		},
		"subclassfeature14": {
			name: "Monster Friend",
			source: [["CotO", 879]],
			minlevel: 14,
			description: desc([
				"When a monstrosity attacks me, it must make a Wis save vs. my spell save DC",
				"If failed, it must choose a new target or miss; if successful, it's immune for 24 hours",
				"The creature is aware of this effect before it makes its attack against me",
			]),
		},
	},
});

AddSubClass("druid", "inheritor of the unbegotten", {
	regExpSearch: /^(?=.*inheritor)(?=.*unbegotten).*$/i,
	subname: "Inheritor of the Unbegotten",
	source: [["CotO", 880]],
	spellcastingExtra: ["eldritch blast", "blur", "detect thoughts", "gaseous form", "spirit guardians", "banishment", "evard's black tentacles", "contact other plane", "hallow"],
	features: {
		"subclassfeature2": {
			name: "Circle Spells",
			source: [["CotO", 880]],
			minlevel: 2,
			description: desc([
				"I know Eldritch Blast and always have these prepared (they don't count against my prepared):",
				"   3rd: Blur, Detect Thoughts; 5th: Gaseous Form, Spirit Guardians",
				"   7th: Banishment, Black Tentacles; 9th: Contact Other Plane, Hallow",
			]),
		},
		"subclassfeature2.1": {
			name: "Voice of the Void",
			source: [["CotO", 880]],
			minlevel: 2,
			description: desc([
				"I can speak, read, and write Deep Speech",
				"I can make myself understood by aberrations that don't speak it or can't speak at all",
			]),
			languageProfs: ["Deep Speech"],
		},
		"subclassfeature2.2": {
			name: "Incomprehensible Intellect",
			source: [["CotO", 880]],
			minlevel: 2,
			description: desc("My thoughts can't be read by magical means and I'm immune to being charmed"),
			savetxt: { immune: ["charmed", "magical thought reading"] },
		},
		"subclassfeature6": {
			name: "Manifest Aberrant Trait",
			source: [["CotO", 880]],
			minlevel: 6,
			description: desc([
				"As an action, I can expend a Wild Shape use to emulate one special trait for 1 minute",
				"I can emulate a trait of any aberration of CR 3 or lower; its DC is 8 + Prof + Wis mod",
			]),
			action: [["action", ""]],
		},
		"subclassfeature10": {
			name: "Enslave",
			source: [["CotO", 880]],
			minlevel: 10,
			description: desc("As an action, I can cast Dominate Person without a spell slot or material components"),
			usages: 1,
			recovery: "long rest",
			spellcastingBonus: [{
				name: "Enslave",
				spells: ["dominate person"],
				selection: ["dominate person"],
				firstCol: "oncelr",
			}],
		},
		"subclassfeature14": {
			name: "Conjure Abomination",
			source: [["CotO", 880]],
			minlevel: 14,
			description: desc([
				"As an action, I can cast Conjure Celestial without a spell slot or material components",
				"Instead of a celestial, I conjure an aberration within the spell's limits",
				"It lasts 1 hour and doesn't require concentration",
			]),
			usages: 1,
			recovery: "long rest",
			spellcastingBonus: [{
				name: "Conjure Abomination",
				spells: ["conjure celestial"],
				selection: ["conjure celestial"],
				firstCol: "oncelr",
			}],
			spellChanges: {
				"conjure celestial": {
					duration: "1 h",
					changes: "With Conjure Abomination, the spell summons an aberration instead of a celestial, lasts 1 hour, and doesn't require concentration.",
				},
			},
		},
	},
});

// ################################################################ FIGHTER
AddSubClass("fighter", "commander", {
	regExpSearch: /^(?=.*commander)(?!.*(barbarian|bard|cleric|druid|monk|paladin|ranger|rogue|sorcerer|warlock|wizard)).*$/i,
	subname: "Commander",
	source: [["CotO", 881]],
	features: {
		"subclassfeature3": {
			name: "Commander's Orders",
			source: [["CotO", 881]],
			minlevel: 3,
			description: desc([
				"As a bonus action, any number of creatures other than me within 60 ft that can hear me",
				"   each gain one Command die (max 1 each)",
				"Once within 10 min, a creature can add it to one ability check, even after rolling",
			]),
			additional: levels.map(function (n) {
				return n < 3 ? "" : "d" + (n < 5 ? 6 : n < 10 ? 8 : n < 15 ? 10 : 12) + (n < 18 ? "" : "; 80 ft, includes me");
			}),
			usages: "Charisma modifier per ",
			usagescalc: "event.value = Math.max(1, What('Cha Mod'));",
			recovery: "long rest",
			action: [["bonus action", ""]],
		},
		"subclassfeature7": {
			name: "Order of Charge",
			source: [["CotO", 881]],
			minlevel: 7,
			description: desc("I can use Commander's Orders to double chosen creatures' speed until their next turn ends"),
		},
		"subclassfeature10": {
			name: "Order of Defense",
			source: [["CotO", 881]],
			minlevel: 10,
			description: desc("I can use Commander's Orders to let chosen creatures add the Command die to one save"),
		},
		"subclassfeature15": {
			name: "Order of Attack",
			source: [["CotO", 881]],
			minlevel: 15,
			description: desc("I can use Commander's Orders to let chosen creatures add the Command die to one attack roll"),
		},
		"subclassfeature18": {
			name: "Legendary Commander",
			source: [["CotO", 881]],
			minlevel: 18,
			description: desc([
				"My Commander's Orders affect all friendly creatures within 80 ft that can hear me, and me",
				"I can cast Command Prof Bonus times per day (DC 8 + Prof + Cha mod) without slot/comps",
			]),
			usages: "Proficiency bonus per ",
			usagescalc: "event.value = How('Proficiency Bonus');",
			recovery: "long rest",
			limfeaname: "Legendary Commander (Command)",
			spellcastingBonus: [{
				name: "Legendary Commander",
				spells: ["command"],
				selection: ["command"],
				firstCol: "Pr",
				spellcastingAbility: 6,
			}],
		},
	},
});

AddSubClass("fighter", "mercenary", {
	regExpSearch: /^(?=.*mercenary)(?!.*(rogue|bard)).*$/i,
	subname: "Mercenary",
	source: [["CotO", 881]],
	features: {
		"subclassfeature3": {
			name: "Iron Will",
			source: [["CotO", 881]],
			minlevel: 3,
			description: desc("I have advantage on saving throws against being charmed and frightened"),
			savetxt: { adv_vs: ["charmed", "frightened"] },
		},
		"subclassfeature7": {
			name: "Ready For Anything",
			source: [["CotO", 881]],
			minlevel: 7,
			description: desc([
				"I can't be surprised while I'm conscious",
				"When targeted by a spell or effect, I can use my reaction to gain adv. on the saving throw",
			]),
			savetxt: { immune: ["surprised (while conscious)"] },
			action: [["reaction", ""]],
		},
		"subclassfeature10": {
			name: "Versatile Fighting Style",
			source: [["CotO", 881]],
			minlevel: 10,
			description: desc([
				"At the start of my turn, I can choose one Fighting Style that I don't already benefit from:",
				" \u2022 Archery: +2 to attack rolls with ranged weapons",
				" \u2022 Defense: +1 AC while wearing armor",
				" \u2022 Dueling: +2 damage with a one-handed melee weapon and no other weapons",
				" \u2022 Great Weapon Fighting: reroll 1s and 2s on damage dice with two-handed/versatile melee",
			]),
		},
		"subclassfeature15": {
			name: "Mettle",
			source: [["CotO", 882]],
			minlevel: 15,
			description: desc("I gain proficiency in saving throws with two abilities that I'm not yet proficient in"),
		},
		"subclassfeature18": {
			name: "Get the Job Done",
			source: [["CotO", 882]],
			minlevel: 18,
			description: desc("Instead of rolling, I can choose to automatically succeed on a saving throw"),
			usages: 1,
			recovery: "short rest",
		},
	},
});

AddSubClass("fighter", "royal guard", {
	regExpSearch: /^(?=.*royal)(?=.*guard).*$/i,
	subname: "Royal Guard",
	source: [["CotO", 882]],
	features: {
		"subclassfeature3": {
			name: "Alert on Duty",
			source: [["CotO", 882]],
			minlevel: 3,
			description: desc([
				"If I stay in a designated 10-ft square area for 10 minutes, I double my Prof Bonus for",
				"   Wisdom (Perception) checks to notice creatures, and have advantage on them",
			]),
		},
		"subclassfeature7": {
			name: "Coordinated Strike",
			source: [["CotO", 882]],
			minlevel: 7,
			description: desc([
				"Once per turn, my first melee attack roll vs. a creature has advantage",
				"   if an ally that isn't incapacitated is within 5 ft of it",
			]),
		},
		"subclassfeature10": {
			name: "Coordinated Shot",
			source: [["CotO", 883]],
			minlevel: 10,
			description: desc([
				"Once per turn, my first ranged attack roll vs. a creature has advantage",
				"   if an ally that isn't incapacitated is within 5 ft of it",
			]),
		},
		"subclassfeature15": {
			name: "Swift Strike",
			source: [["CotO", 883]],
			minlevel: 15,
			description: desc([
				"I gain an extra reaction that doesn't count towards my normal one for the round",
				"I can use it only to make an attack roll when my reaction is triggered",
			]),
			action: [["reaction", "Swift Strike (extra, attacks only)"]],
		},
		"subclassfeature18": {
			name: "Divert Strike",
			source: [["CotO", 883]],
			minlevel: 18,
			description: desc([
				"As a reaction when a creature within 5 ft that I can see targets me with a melee attack,",
				"   I can make a melee attack roll contested by its roll; If I win, I negate all its damage",
			]),
			action: [["reaction", ""]],
		},
	},
});

// ################################################################ MONK
AddSubClass("monk", "stonefist", {
	regExpSearch: /^(?=.*stone)(?=.*fist).*$/i,
	subname: "Stonefist",
	source: [["CotO", 883]],
	features: {
		"subclassfeature3": {
			name: "Resist Strikes",
			source: [["CotO", 883]],
			minlevel: 3,
			description: desc("As a reaction, I can spend 1 ki to reduce an attack's damage by 1d10 + Str mod + monk level"),
			action: [["reaction", " (1 ki)"]],
		},
		"subclassfeature6": {
			name: "Mountain Stance",
			source: [["CotO", 883]],
			minlevel: 6,
			description: desc([
				"As a bonus action, I can spend 1 ki to gain advantage for 1 minute on Strength saves",
				"   and on contests vs. Strength (Athletics) checks made against me",
				"If I move, I lose this advantage until the start of my next turn",
			]),
			action: [["bonus action", " (1 ki)"]],
		},
		"subclassfeature11": {
			name: "Stone Body",
			source: [["CotO", 883]],
			minlevel: 11,
			description: desc("As a bonus action, I can spend 3 ki to gain resistance to B/P/S damage for 1 minute"),
			action: [["bonus action", " (3 ki)"]],
		},
		"subclassfeature17": {
			name: "Elemental Transformation",
			source: [["CotO", 883]],
			minlevel: 17,
			description: desc([
				"As a bonus action, I can spend 6 ki to become an earth elemental for 1 minute",
				"This works like the druid's Wild Shape and I can use all my monk features in this form",
			]),
			usages: 1,
			recovery: "short rest",
			action: [["bonus action", " (6 ki)"]],
		},
	},
});

AddSubClass("monk", "way of the nine seals", {
	regExpSearch: /^(?=.*nine)(?=.*seals?).*$/i,
	subname: "Way of the Nine Seals",
	source: [["CotO", 883]],
	features: {
		"subclassfeature3": {
			name: "Hellfire Fist",
			source: [["CotO", 884]],
			minlevel: 3,
			description: desc([
				"As an action, I can spend 1 ki to wreathe my fists or a melee weapon I touch in hellfire",
				"For 1 minute, my unarmed strikes or attacks with that weapon deal +1d4 fire damage",
			]),
			action: [["action", " (1 ki)"]],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (classes.known.monk && classes.known.monk.level > 2 && v.isMeleeWeapon && !v.isSpell && /hellfire/i.test(v.WeaponTextName)) {
							fields.Description += (fields.Description ? '; ' : '') + '+1d4 fire damage';
						}
					},
					"If I include the word 'Hellfire' in the name of an unarmed strike or melee weapon, it shows the extra 1d4 fire damage of my Hellfire Fist.",
				],
			},
		},
		"subclassfeature6": {
			name: "Deny Advantage",
			source: [["CotO", 884]],
			minlevel: 6,
			description: desc([
				"As a bonus action, I can spend 1 ki to pick a creature within 30 ft",
				"Until the start of my next turn, it loses advantage on all checks, saves, and attacks",
			]),
			action: [["bonus action", " (1 ki)"]],
		},
		"subclassfeature11": {
			name: "Pierce Deception",
			source: [["CotO", 884]],
			minlevel: 11,
			description: desc("As a bonus action, I can spend 3 ki to gain the benefits of True Seeing for 1 minute"),
			action: [["bonus action", " (3 ki)"]],
		},
		"subclassfeature17": {
			name: "Contractual Fate",
			source: [["CotO", 884]],
			minlevel: 17,
			description: desc([
				"As a reaction, I can automatically succeed on an ability check or saving throw",
				"I can use this again before a rest by spending 5 ki",
			]),
			usages: 1,
			recovery: "short rest",
			altResource: "5 ki",
			action: [["reaction", ""]],
		},
	},
});

AddSubClass("monk", "way of the tentacle", {
	regExpSearch: /^(?=.*way)(?=.*tentacle).*$/i,
	subname: "Way of the Tentacle",
	source: [["CotO", 884]],
	features: {
		"subclassfeature3": {
			name: "Tentacle Limb",
			source: [["CotO", 884]],
			minlevel: 3,
			description: desc([
				"As a bonus action, I can spend 1 ki to turn my arm into a 10-ft long tentacle for 1 min",
				"It has reach and can be used for unarmed strikes, dealing Martial Arts die + Str/Dex mod",
				"I have advantage on Strength (Athletics) checks to grapple with the tentacle",
				"From 11th level, I can transform both of my arms into tentacles",
			]),
			action: [["bonus action", " (1 ki)"]],
			weaponOptions: [{
				baseWeapon: "unarmed strike",
				regExpSearch: /^(?=.*tentacle)(?=.*limb).*$/i,
				name: "Tentacle Limb",
				source: [["CotO", 884]],
				range: "Melee (10 ft)",
				description: "Reach; Only while transformed; Adv. on Athletics to grapple",
				isTentacleLimb: true,
				selectNow: true,
			}],
			weaponsAdd: ["Tentacle Limb"],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.theWea.isTentacleLimb && classes.known.monk) {
							if (classes.known.monk.level >= 17) fields.Range = "Melee (15 ft)";
							if (classes.known.monk.level >= 6) fields.Description += (fields.Description ? '; ' : '') + 'Magical; 1 ki: +Martial Arts die + Wis mod psychic';
						}
					},
					"",
				],
			},
		},
		"subclassfeature6": {
			name: "Nerve-wracking Strike",
			source: [["CotO", 885]],
			minlevel: 6,
			description: desc([
				"My tentacle limb's unarmed strikes count as magical",
				"I can spend 1 ki to have one tentacle strike deal +1 Martial Arts die + Wis mod psychic",
			]),
		},
		"subclassfeature11": {
			name: "Psychic Barrage",
			source: [["CotO", 885]],
			minlevel: 11,
			description: desc([
				"When I use Flurry of Blows after an attack with Nerve-wracking Strike,",
				"   each of its unarmed strikes can use Nerve-wracking Strike without spending more ki",
			]),
		},
		"subclassfeature17": {
			name: "Suffocating Strike",
			source: [["CotO", 885]],
			minlevel: 17,
			description: desc([
				"My tentacle limb's reach becomes 15 ft; As an action, I can try to grapple with it",
				"A creature grappled this way can't speak and, if I choose, starts to suffocate",
			]),
			action: [["action", ""]],
		},
	},
});

// ################################################################ PALADIN
AddSubClass("paladin", "inquisitor", {
	regExpSearch: /^(?=.*inquisit(or|ion))(?!.*rogue).*$/i,
	subname: "Oath of the Inquisitor",
	source: [["CotO", 885]],
	spellcastingExtra: ["comprehend languages", "detect evil and good", "detect thoughts", "zone of truth", "clairvoyance", "speak with dead", "banishment", "locate creature", "dispel evil and good", "legend lore"],
	features: {
		"subclassfeature3": {
			name: "Channel Divinity: Pierce Illusion",
			source: [["CotO", 886]],
			minlevel: 3,
			description: desc([
				"As a bonus action, for 10 min, I automatically see through illusion spells of SL 2 or lower",
				"I can make an Investigation check to discern higher-level illusions just by looking at them",
				"I also have advantage on Intelligence (Investigation) checks",
			]),
			action: [["bonus action", ""]],
		},
		"subclassfeature3.1": {
			name: "Channel Divinity: Denounce Shapeshifter",
			source: [["CotO", 886]],
			minlevel: 3,
			description: desc([
				"As an action, a creature within 30 ft makes a Charisma save",
				"If failed, it reverts to its natural form and can't change its form for 1 minute",
			]),
			action: [["action", ""]],
		},
		"subclassfeature7": {
			name: "Discern Falsehood",
			source: [["CotO", 886]],
			minlevel: 7,
			description: desc([
				"As an action, a creature within 30 ft makes a Cha save (DC 8 + Prof + Cha mod)",
				"If failed, I know if it knowingly speaks a lie; this doesn't reveal the truth",
			]),
			usages: 1,
			recovery: "short rest",
			action: [["action", ""]],
		},
		"subclassfeature15": {
			name: "Prevent Escape",
			source: [["CotO", 886]],
			minlevel: 15,
			description: desc([
				"As an action, a creature within 30 ft makes a Cha save (DC 8 + Prof + Cha mod)",
				"If failed, it is restrained by an invisible force for 1 minute and can't use any form",
				"   of teleportation, dimensional, or planar travel",
			]),
			usages: 1,
			recovery: "short rest",
			action: [["action", ""]],
		},
		"subclassfeature20": {
			name: "Ultimate Conviction",
			source: [["CotO", 886]],
			minlevel: 20,
			description: desc([
				"As an action, I create a cage of energy like Forcecage; those in it make a Cha save",
				"   (DC 8 + Prof + Cha mod) or are charmed and must answer my questions truthfully",
				"I can release a target, or cast Imprisonment or Power Word Kill on one without components",
			]),
			usages: 1,
			recovery: "long rest",
			action: [["action", ""]],
		},
	},
});

AddSubClass("paladin", "oath of cleansing", {
	regExpSearch: /^(?=.*cleans(ing|er))(?=.*(paladin|oath)).*$/i,
	subname: "Oath of Cleansing",
	source: [["CotO", 886]],
	spellcastingExtra: ["protection from evil and good", "purify food and drink", "lesser restoration", "protection from poison", "protection from energy", "remove curse", "death ward", "freedom of movement", "dispel evil and good", "greater restoration"],
	features: {
		"subclassfeature3": {
			name: "Channel Divinity: Hallow",
			source: [["CotO", 887]],
			minlevel: 3,
			description: desc([
				"As an action, I create the effect of Hallow with up to a 30-ft radius for 1 minute",
				"I can only choose the Courage or Energy Protection extra effect of the spell",
			]),
			action: [["action", ""]],
		},
		"subclassfeature3.1": {
			name: "Channel Divinity: Cleansing Lay on Hands",
			source: [["CotO", 887]],
			minlevel: 3,
			description: desc([
				"With Channel Divinity, one Lay on Hands can cure all diseases and neutralize all poisons",
				"   without spending HP from the pool for each; It also ends charmed, cursed, and frightened",
			]),
		},
		"subclassfeature7": {
			name: "Exorcist",
			source: [["CotO", 887]],
			minlevel: 7,
			description: desc("As an action, I can end a possession on a creature, forcing the possessing spirit out"),
			usages: "Charisma modifier per ",
			usagescalc: "event.value = Math.max(1, What('Cha Mod'));",
			recovery: "long rest",
			action: [["action", ""]],
		},
		"subclassfeature15": {
			name: "Purify",
			source: [["CotO", 887]],
			minlevel: 15,
			description: desc([
				"As an action, I remove any negative condition from myself or a willing creature I touch",
				"Incl. madness, petrification, polymorph, disease, poison, charmed, cursed, frightened",
			]),
			usages: "Charisma modifier per ",
			usagescalc: "event.value = Math.max(1, What('Cha Mod'));",
			recovery: "long rest",
			action: [["action", ""]],
		},
		"subclassfeature20": {
			name: "Greater Purify",
			source: [["CotO", 887]],
			minlevel: 20,
			description: desc([
				"As an action, I remove all effects listed under Purify from myself and friendly creatures",
				"   within 30 ft of me; My allies and I are immune to these negative influences",
			]),
			action: [["action", ""]],
		},
	},
});

AddSubClass("paladin", "oath of protection", {
	regExpSearch: /^(?=.*protect(ion|or))(?=.*(paladin|oath)).*$/i,
	subname: "Oath of Protection",
	source: [["CotO", 888]],
	spellcastingExtra: ["protection from evil and good", "shield of faith", "protection from poison", "warding bond", "magic circle", "protection from energy", "death ward", "guardian of faith", "dispel evil and good", "raise dead"],
	features: {
		"subclassfeature3": {
			name: "Channel Divinity: Vow of Protection",
			source: [["CotO", 889]],
			minlevel: 3,
			description: desc([
				"As a bonus action, a creature I can see within 30 ft has disadv. on attacks against me",
				"This lasts for 1 minute or until I drop to 0 HP or fall unconscious",
			]),
			action: [["bonus action", ""]],
		},
		"subclassfeature3.1": {
			name: "Channel Divinity: Divine Ward",
			source: [["CotO", 889]],
			minlevel: 3,
			description: desc([
				"As an action, creatures I choose that I can see within 30 ft are warded for 1 minute",
				"Those targeting a warded creature with an attack or harmful spell must first make a Wis save",
				"   If failed, they must pick a new target or lose the attack/spell; Area effects still work",
				"It ends for one that attacks/casts a spell affecting an enemy or moves more than 30 ft away",
			]),
			action: [["action", ""]],
		},
		"subclassfeature7": {
			name: "Dedicated Defender",
			source: [["CotO", 889]],
			minlevel: 7,
			description: desc([
				"As a reaction when a creature damages me or my ally within 5 ft with a melee attack,",
				"   I can reduce that damage by the die shown here + my Charisma modifier",
			]),
			additional: levels.map(function (n) {
				return n < 7 ? "" : (n < 13 ? "1d6" : n < 17 ? "1d8" : "1d10") + " + Cha mod";
			}),
			action: [["reaction", ""]],
		},
		"subclassfeature15": {
			name: "Bastion of Self",
			source: [["CotO", 889]],
			minlevel: 15,
			description: desc([
				"Creatures that target me with an attack or harmful spell must first make a Wis save",
				"   vs. my spell DC; If failed, they must choose a new target or lose the attack/spell",
				"A creature that succeeds is immune for 24 hours; Area effects still affect me",
			]),
		},
		"subclassfeature20": {
			name: "Divine Protector",
			source: [["CotO", 889]],
			minlevel: 20,
			description: desc([
				"As an action, I recount the Tenets of Protection and gain these benefits for 1 minute:",
				" \u2022 A +2 bonus to AC and resistance to nonmagical bludgeoning, piercing, and slashing",
				" \u2022 As a reaction when I or an ally in 30 ft fails a save, I can make it reroll the save",
			]),
			usages: 1,
			recovery: "long rest",
			action: [["action", ""], ["reaction", "Divine Protector (reroll save)"]],
		},
	},
});

// ################################################################ RANGER
AddSubClass("ranger", "feyfriend", {
	regExpSearch: /fey.?friend/i,
	subname: "Feyfriend",
	source: [["CotO", 890]],
	features: {
		"subclassfeature3": {
			name: "Resist Lure",
			source: [["CotO", 890]],
			minlevel: 3,
			description: desc("I have advantage on saving throws against being charmed"),
			savetxt: { adv_vs: ["charmed"] },
		},
		"subclassfeature3.1": {
			name: "Fey Armament",
			source: [["CotO", 890]],
			minlevel: 3,
			description: desc([
				"As an action, I can create a magical fey weapon in my empty hand that lasts 1 minute:",
				" \u2022 Shortbow of the Sprite: on hit, DC 10 Con save or poisoned for 1 min",
				"   If the save is 5 or lower, it falls unconscious until it takes damage or is shaken awake",
				" \u2022 Sword of the Elves: a longsword that deals an extra 1d6 slashing damage",
				"It vanishes if it's over 5 ft away from me for 1 round, if I dismiss it, or if I die",
			]),
			usages: 1,
			recovery: "long rest",
			action: [["action", ""]],
			weaponOptions: [{
				baseWeapon: "shortbow",
				regExpSearch: /^(?=.*shortbow)(?=.*sprite).*$/i,
				name: "Shortbow of the Sprite",
				source: [["CotO", 890]],
				description: "Ammunition, two-handed; Magical; DC 10 Con save or poisoned 1 min (5 or lower: unconscious)",
				selectNow: true,
			}, {
				baseWeapon: "longsword",
				regExpSearch: /^(?=.*sword)(?=.*elves).*$/i,
				name: "Sword of the Elves",
				source: [["CotO", 890]],
				description: "Versatile (1d10); Magical; +1d6 slashing damage",
				selectNow: true,
			}],
		},
		"subclassfeature3.2": {
			name: "Speak with Beasts and Plants",
			source: [["CotO", 890]],
			minlevel: 3,
			description: desc([
				"I can communicate with beasts and plants as if we shared a language",
				"I learn to read, write, and speak Sylvan",
			]),
			languageProfs: ["Sylvan"],
		},
		"subclassfeature7": {
			name: "Sprite Companion",
			source: [["CotO", 890]],
			minlevel: 7,
			description: desc([
				"A faithful sprite companion with its own will, always loyal to me, accompanies me",
				"If it drops to 0 hit points, it disappears and a new sprite arrives the next dawn",
			]),
		},
		"subclassfeature11": {
			name: "Fey Reinforcements",
			source: [["CotO", 890]],
			minlevel: 11,
			description: desc("I can cast Conjure Fey without a spell slot or material components"),
			usages: 1,
			recovery: "long rest",
			spellcastingBonus: [{
				name: "Fey Reinforcements",
				spells: ["conjure fey"],
				selection: ["conjure fey"],
				firstCol: "oncelr",
			}],
		},
		"subclassfeature14": {
			name: "Sanctuary of the Fey Court",
			source: [["CotO", 891]],
			minlevel: 14,
			description: desc([
				"When a fey, beast, or plant attacks me, it must make a Wis save vs. my ranger spell DC",
				"If failed, it must choose a new target or miss; if successful, it's immune for 24 hours",
				"The creature is aware of this effect before it makes its attack against me",
			]),
		},
	},
});

AddSubClass("ranger", "monster tamer", {
	regExpSearch: /^(?=.*monster)(?=.*tamer).*$/i,
	subname: "Monster Tamer",
	source: [["CotO", 891]],
	features: {
		"subclassfeature3": {
			name: "Monster Tamer Magic",
			source: [["CotO", 891]],
			minlevel: 3,
			description: desc([
				"I learn an extra spell at certain levels, which doesn't count against my spells known:",
				"   3rd: Speak with Animals; 5th: Locate Animals or Plants; 9th: Conjure Animals",
				"   13th: Dominate Beast; 17th: Hold Monster",
			]),
			spellcastingExtra: ["speak with animals", "locate animals or plants", "conjure animals", "dominate beast", "hold monster"],
			spellcastingExtraApplyNonconform: true,
		},
		"subclassfeature3.1": {
			name: "Bestial Affinity",
			source: [["CotO", 891]],
			minlevel: 3,
			description: desc("I have adv. on Wis (Animal Handling) to calm beasts and monstrosities with Int 3 or lower"),
		},
		"subclassfeature3.2": {
			name: "Sense Beasts",
			source: [["CotO", 891]],
			minlevel: 3,
			description: desc([
				"I sense the direction and distance of the highest CR beast or monstrosity within 1,000 ft",
				"If it is moving, I know the direction of its movement",
			]),
			usages: 1,
			recovery: "short rest",
		},
		"subclassfeature7": {
			name: "Master of Monsters",
			source: [["CotO", 892]],
			minlevel: 7,
			description: desc("My spells can affect monstrosities as if they were beasts"),
		},
		"subclassfeature11": {
			name: "Call of the Beasts",
			source: [["CotO", 892]],
			minlevel: 11,
			description: desc([
				"I can cast Conjure Animals without a spell slot or material components",
				"I can use it to summon a monstrosity of CR 2 or lower with Int 3 or lower",
			]),
			usages: 1,
			recovery: "short rest",
			spellcastingBonus: [{
				name: "Call of the Beasts",
				spells: ["conjure animals"],
				selection: ["conjure animals"],
				firstCol: "oncesr",
			}],
		},
		"subclassfeature15": {
			name: "Protection of the Pack",
			source: [["CotO", 892]],
			minlevel: 15,
			description: desc([
				"While an allied beast/monstrosity is within 5 ft of me or I'm mounted on one, I gain:",
				" \u2022 A +2 bonus to AC",
				" \u2022 When I'm targeted by a melee attack, it can use its reaction to attack the attacker",
				" \u2022 As a reaction when hit by a melee attack, I halve the damage; my ally takes the rest",
			]),
			action: [["reaction", "Protection of the Pack (split dmg)"]],
		},
	},
});

AddSubClass("ranger", "siege beast master", {
	regExpSearch: /^(?=.*siege)(?=.*beast).*$/i,
	subname: "Siege Beast Master",
	source: [["CotO", 892]],
	features: {
		"subclassfeature3": {
			name: "Beast Companion",
			source: [["CotO", 892]],
			minlevel: 3,
			description: desc([
				"I gain a beast companion that takes its turn on my initiative and obeys my commands",
				"Commanding it requires no action from me; If I'm absent or incapacitated, it acts freely",
				"If it dies, I can spend 8 hours to befriend another non-hostile beast",
			]),
			additional: levels.map(function (n) {
				return n < 3 ? "" : (n < 7 ? "CR 1, Large" : n < 11 ? "CR 2, Large" : n < 15 ? "CR 3, Huge" : "CR 4, Huge") + " or smaller";
			}),
		},
		"subclassfeature7": {
			name: "Siege Beast Companion",
			source: [["CotO", 892]],
			minlevel: 7,
			description: desc([
				"My beast companion can now be up to CR 2",
				"It gains the Siege Monster trait, dealing double damage to objects and structures",
			]),
		},
		"subclassfeature11": {
			name: "Magical Siege Beast Companion",
			source: [["CotO", 892]],
			minlevel: 11,
			description: desc([
				"My beast companion can now be up to CR 3 and Huge size",
				"Its natural attacks count as magical for overcoming damage resistance",
			]),
		},
		"subclassfeature15": {
			name: "Greater Magical Siege Beast Companion",
			source: [["CotO", 892]],
			minlevel: 15,
			description: desc([
				"My beast companion can now be up to CR 4",
				"While I'm on it or within 5 ft of it, creatures attacking me provoke its opportunity attack",
			]),
		},
	},
});

// ################################################################ ROGUE
AddSubClass("rogue", "spellthief", {
	regExpSearch: /spell.?thief/i,
	subname: "Spellthief",
	source: [["CotO", 893]],
	features: {
		"subclassfeature3": {
			name: "Sneaky Interrupt",
			source: [["CotO", 893]],
			minlevel: 3,
			description: desc([
				"I gain proficiency with the Arcana skill",
				"I have advantage on attack rolls against targets that are concentrating on a spell",
			]),
			skills: ["Arcana"],
		},
		"subclassfeature9": {
			name: "Steal Spell",
			source: [["CotO", 893]],
			minlevel: 9,
			description: desc([
				"As a bonus action after I hit a creature with a melee weapon, it makes a save with its",
				"   spellcasting ability (DC 8 + Prof + Dex mod); Or I can touch a willing creature",
				"If failed, it loses a spell slot and I gain one, and I choose a spell it knows/has prepared",
				"For 8 hours, I have that spell prepared and can cast it using my spell slots",
				"No benefit if the creature isn't a spellcaster",
			]),
			additional: levels.map(function (n) {
				return n < 9 ? "" : (n < 13 ? "1st" : n < 17 ? "2nd" : "3rd") + "-level spell";
			}),
			usages: 1,
			recovery: "short rest",
			action: [["bonus action", ""]],
		},
		"subclassfeature13": {
			name: "Unhook Spell",
			source: [["CotO", 894]],
			minlevel: 13,
			description: desc([
				"As a bonus action after I hit a creature concentrating on a spell with a melee weapon,",
				"   I can forgo my Sneak Attack damage to have it make a save with its spellcasting ability",
				"If failed (DC 8 + Prof + Dex mod), its spell ends and I gain the spell's benefits for 1 min",
			]),
			usages: 1,
			recovery: "long rest",
			action: [["bonus action", ""]],
		},
		"subclassfeature17": {
			name: "Reflect Spell",
			source: [["CotO", 894]],
			minlevel: 17,
			description: desc([
				"As a reaction, I can reflect a magical ranged attack made against me back at any target",
				"   I can see within the spell's range; It uses the original caster's range and spell save DC",
			]),
			usages: 1,
			recovery: "long rest",
			action: [["reaction", ""]],
		},
	},
});

AddSubClass("rogue", "spy", {
	regExpSearch: /^(?=.*\bspy\b)(?!.*master).*$/i,
	subname: "Spy",
	source: [["CotO", 894]],
	features: {
		"subclassfeature3": {
			name: "Spycraft",
			source: [["CotO", 894]],
			minlevel: 3,
			description: desc("I gain proficiency with Stealth, Sleight of Hand, and Deception, or expertise if proficient"),
			skills: [["Stealth", "increment"], ["Sleight of Hand", "increment"], ["Deception", "increment"]],
		},
		"subclassfeature3.1": {
			name: "Photographic Memory",
			source: [["CotO", 894]],
			minlevel: 3,
			description: desc([
				"I can recall every detail of a single image or page of script that I studied for 1 round",
				"I can remember Int mod of these; memorizing a new one makes me forget an older one",
			]),
		},
		"subclassfeature9": {
			name: "Second Chance",
			source: [["CotO", 894]],
			minlevel: 9,
			description: desc([
				"When I fail a Stealth, Sleight of Hand, or Deception check, I can reroll it as a bns action",
				"I must use the new result, even if it's lower",
			]),
			usages: 1,
			recovery: "short rest",
			action: [["bonus action", ""]],
		},
		"subclassfeature13": {
			name: "Read Thoughts",
			source: [["CotO", 894]],
			minlevel: 13,
			description: desc([
				"As an action, I read a creature's surface thoughts within 60 ft (concentration like a spell)",
				"Blocked by 3 ft wood/dirt, 2 ft stone, 2 inches metal, or a thin sheet of lead",
				"While reading, I have adv. on Insight, Deception, Intimidation, and Persuasion vs. it",
			]),
			action: [["action", ""]],
		},
		"subclassfeature17": {
			name: "Master Spy",
			source: [["CotO", 894]],
			minlevel: 17,
			description: desc("I can automatically succeed on a Stealth, Sleight of Hand, or Deception check"),
			usages: 1,
			recovery: "short rest",
		},
	},
});

AddSubClass("rogue", "umbral stalker", {
	regExpSearch: /^(?=.*umbral)(?=.*stalker).*$/i,
	subname: "Umbral Stalker",
	source: [["CotO", 895]],
	features: {
		"subclassfeature3": {
			name: "Eyes of Darkness",
			source: [["CotO", 895]],
			minlevel: 3,
			description: desc("I gain darkvision 60 ft and can see through even magical darkness"),
			vision: [["Darkvision", 60], ["See in magical darkness", 0]],
		},
		"subclassfeature9": {
			name: "One with the Shadows",
			source: [["CotO", 895]],
			minlevel: 9,
			description: desc([
				"While in darkness, I can use Sneak Attack regardless of the other requirements",
				"I also have advantage on Dexterity (Stealth) checks while in darkness",
			]),
		},
		"subclassfeature13": {
			name: "Shadow Step",
			source: [["CotO", 895]],
			minlevel: 13,
			description: desc("While in darkness, I can use my movement to teleport to a place in darkness within my speed"),
		},
		"subclassfeature13.1": {
			name: "Shadow Rift",
			source: [["CotO", 895]],
			minlevel: 13,
			description: desc([
				"As an action, I can travel to the Shadowrealm or back as if casting Plane Shift",
				"Only from the Ethereal Plane, Feyrealm, Material Plane, or Shadowrealm; nothing prevents it",
			]),
			usages: 1,
			recovery: "long rest",
			action: [["action", ""]],
		},
		"subclassfeature17": {
			name: "Umbral Strike",
			source: [["CotO", 895]],
			minlevel: 17,
			description: desc("When I can Sneak Attack a target in darkness, its AC vs. my attack is 10 + its Dex mod"),
		},
	},
});

// ################################################################ SORCERER
AddSubClass("sorcerer", "entropist bloodline", {
	regExpSearch: /^(?=.*entrop(ist|y))(?=.*(sorcerer|bloodline|witch)).*$/i,
	subname: "Entropist Bloodline",
	source: [["CotO", 895]],
	features: {
		"subclassfeature1": {
			name: "Touch of Entropy",
			source: [["CotO", 896]],
			minlevel: 1,
			description: desc([
				"My touch can destroy a nonmagical object that isn't worn or carried, up to the size here",
				"A creature wearing or carrying the object can make a Dex save vs. my spell DC to avoid it",
				"Nonmagical weapon carried: permanent cumulative -1 to damage (destroyed at -5)",
				"Nonmagical armor/shield: permanent cumulative -1 AC (destroyed at AC 10 or +0)",
			]),
			additional: levels.map(function (n) {
				return (n < 5 ? "Tiny" : n < 9 ? "Small" : n < 13 ? "Medium" : n < 17 ? "Large" : "Huge") + " object";
			}),
		},
		"subclassfeature1.1": {
			name: "Aura of Entropy",
			source: [["CotO", 896]],
			minlevel: 1,
			description: desc([
				"Objects in my aura can't be repaired (e.g. by Mending)",
				"Healing effects in my aura require a DC 10 Constitution save to function",
			]),
			additional: levels.map(function (n) {
				return (n < 6 ? 5 : n < 11 ? 10 : n < 16 ? 15 : 20) + "-ft radius";
			}),
		},
		"subclassfeature6": {
			name: "Entropic Damage",
			source: [["CotO", 896]],
			minlevel: 6,
			description: desc([
				"Creatures I choose in my aura make a Con save vs. my spell DC at the start of each of their",
				"   turns or lose 1d4 + my spellcasting ability mod HP; A success makes it immune for 24h",
			]),
		},
		"subclassfeature14": {
			name: "Resistances to Natural Law",
			source: [["CotO", 896]],
			minlevel: 14,
			description: desc([
				"I resist bludgeoning, piercing, and slashing from nonmagical, non-adamantine attacks",
				"I have adv. on saves vs. lawful creatures' spells/effects, petrification, and transmutation",
				"   effects that would change the composition of my body or form, like Polymorph",
			]),
			dmgres: [["Bludgeoning", "Bludg. (nonmagical, not adamantine)"], ["Piercing", "Pierc. (nonmagical, not adamantine)"], ["Slashing", "Slash. (nonmagical, not adamantine)"]],
			savetxt: { adv_vs: ["lawful creatures' spells/effects", "petrification", "transmutation of my body"] },
		},
		"subclassfeature18": {
			name: "Sphere of Entropy",
			source: [["CotO", 896]],
			minlevel: 18,
			description: desc([
				"As an action, I summon a sphere of annihilation out of raw entropy for 1 minute",
				"I have advantage on rolls to control the sphere",
			]),
			usages: 1,
			recovery: "long rest",
			action: [["action", ""]],
		},
	},
});

AddSubClass("sorcerer", "lycanthropic bloodline", {
	regExpSearch: /^(?=.*lycanthrop(e|ic|y))(?=.*(sorcerer|bloodline|witch)).*$/i,
	subname: "Lycanthropic Bloodline",
	source: [["CotO", 896]],
	features: {
		"subclassfeature1": {
			name: "Keen Senses",
			source: [["CotO", 897]],
			minlevel: 1,
			description: desc("I have advantage on Wisdom (Perception) checks that rely on hearing or smell"),
			vision: [["Adv. on Perception relying on hearing or smell", 0]],
		},
		"subclassfeature1.1": {
			name: "Predator's Knowledge",
			source: [["CotO", 897]],
			minlevel: 1,
			description: desc("I gain proficiency with the Stealth, Perception, and Survival skills"),
			skills: ["Stealth", "Perception", "Survival"],
		},
		"subclassfeature6": {
			name: "Hybrid Form",
			source: [["CotO", 897]],
			minlevel: 6,
			description: desc([
				"As an action, I can spend 1 sorcery point to assume a lycanthrope hybrid form for 1 min:",
				" \u2022 Without armor, my AC is 12 (13 at 18th level) + my Dexterity modifier",
				" \u2022 Resistance to bludgeoning, piercing, and slashing from nonmagical, nonsilvered attacks",
				" \u2022 I'm proficient with natural weapons; my claws deal 1d6 + Str mod slashing (2d4 at 18th)",
				"   I can attack twice with claws instead of once when I take the Attack action",
				" \u2022 As a bonus action, I can make a bite attack: 1d8 + Str mod piercing (2d6 at 18th)",
			]),
			action: [["action", " (1 sorcery point)"], ["bonus action", "Hybrid Form Bite"]],
			weaponOptions: [{
				baseWeapon: "unarmed strike",
				regExpSearch: /^(?=.*hybrid)(?=.*claw).*$/i,
				name: "Hybrid Form Claw",
				source: [["CotO", 897]],
				damage: [1, 6, "slashing"],
				description: "Only in Hybrid Form; Attack twice with the Attack action",
				isHybridClaw: true,
				selectNow: true,
			}, {
				baseWeapon: "unarmed strike",
				regExpSearch: /^(?=.*hybrid)(?=.*bite).*$/i,
				name: "Hybrid Form Bite",
				source: [["CotO", 897]],
				damage: [1, 8, "piercing"],
				description: "Only in Hybrid Form; As a bonus action",
				isHybridBite: true,
				selectNow: true,
			}],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (classes.known.sorcerer && classes.known.sorcerer.level >= 18) {
							if (v.theWea.isHybridClaw) fields.Damage_Die = "2d4";
							if (v.theWea.isHybridBite) fields.Damage_Die = "2d6";
						}
					},
					"",
				],
			},
		},
		"subclassfeature14": {
			name: "Curse of Silver",
			source: [["CotO", 897]],
			minlevel: 14,
			description: desc("I resist bludgeoning, piercing, and slashing from nonmagical, nonsilvered attacks"),
			dmgres: [["Bludgeoning", "Bludg. (nonmagical, nonsilvered)"], ["Piercing", "Pierc. (nonmagical, nonsilvered)"], ["Slashing", "Slash. (nonmagical, nonsilvered)"]],
		},
		"subclassfeature18": {
			name: "Apex Predator",
			source: [["CotO", 897]],
			minlevel: 18,
			description: desc([
				"In Hybrid Form, my unarmored AC is 13 + Dex mod, my claws deal 2d4 + Str mod slashing,",
				"   my bite deals 2d6 + Str mod piercing, and I gain an additional action on each of my turns",
			]),
		},
	},
});

AddSubClass("sorcerer", "primordial energy savant", {
	regExpSearch: /^(?=.*primordial)(?=.*(savant|energy)).*$/i,
	subname: "Primordial Energy Savant",
	source: [["CotO", 898]],
	features: {
		"subclassfeature1": {
			name: "Voice of the Elements",
			source: [["CotO", 898]],
			minlevel: 1,
			description: desc("I can understand and speak Auran, Aquan, Ignan, and Terran"),
			languageProfs: ["Auran", "Aquan", "Ignan", "Terran"],
		},
		"subclassfeature1.1": {
			name: "Primordial Physiology",
			source: [["CotO", 898]],
			minlevel: 1,
			description: desc([
				"I have advantage on saving throws against being petrified or poisoned",
				"I have a damage threshold of 2 against acid, cold, fire, lightning, and thunder damage",
			]),
			savetxt: { adv_vs: ["petrified", "poisoned"], text: ["Damage threshold 2 vs. acid, cold, fire, lightning, thunder"] },
		},
		"subclassfeature6": {
			name: "Energy Admixture",
			source: [["CotO", 898]],
			minlevel: 6,
			description: desc([
				"I can spend 1 sorcery point to change a spell's acid, cold, fire, lightning, or thunder",
				"   damage to another one of those damage types",
			]),
		},
		"subclassfeature14": {
			name: "Heightened Primordial Magic",
			source: [["CotO", 898]],
			minlevel: 14,
			description: desc([
				"When I cast a spell dealing acid, cold, fire, lightning, radiant, or thunder damage that",
				"   needs a save, I can spend 3 sorcery points to give all targets disadv. on the first save",
			]),
		},
		"subclassfeature18": {
			name: "Elemental Gate",
			source: [["CotO", 898]],
			minlevel: 18,
			description: desc("I can cast Gate without a spell slot to open a portal to an Elemental Plane"),
			usages: 1,
			recovery: "long rest",
			spellcastingBonus: [{
				name: "Elemental Gate",
				spells: ["gate"],
				selection: ["gate"],
				firstCol: "oncelr",
			}],
		},
	},
});

// ################################################################ WARLOCK
AddSubClass("warlock", "chaos wielder", {
	regExpSearch: /^(?=.*chaos)(?=.*(wielder|warlock)).*$/i,
	subname: "the Chaos Wielder",
	source: [["CotO", 898]],
	spellcastingExtra: ["bane", "bless", "flaming sphere", "spiritual weapon", "blink", "call lightning", "confusion", "polymorph", "flame strike", "reincarnate"],
	features: {
		"subclassfeature1": {
			name: "Wild Magic",
			source: [["CotO", 898]],
			minlevel: 1,
			description: desc([
				"Immediately after I cast a spell, I can choose to roll on the Wild Magic Surge table",
				"   (Player's Handbook page 104) to apply a random effect",
			]),
			usages: levels.map(function (n) { return Math.max(1, Math.floor(n / 2)); }),
			recovery: "long rest",
		},
		"subclassfeature6": {
			name: "Flows of Chaos",
			source: [["CotO", 899]],
			minlevel: 6,
			description: desc([
				"As a reaction when any creature makes an attack roll, ability check, or saving throw,",
				"   I can roll the die shown here and add it to or subtract it from that roll",
				"I can do so after the roll, but before any effects of the roll occur",
			]),
			additional: levels.map(function (n) {
				return n < 6 ? "" : n < 10 ? "1d4" : n < 14 ? "1d6" : "1d8";
			}),
			usages: "Proficiency bonus per ",
			usagescalc: "event.value = How('Proficiency Bonus');",
			recovery: "long rest",
			action: [["reaction", ""]],
		},
		"subclassfeature10": {
			name: "Order in Chaos",
			source: [["CotO", 899]],
			minlevel: 10,
			description: desc("For a spell that requires a die roll, I can roll twice and take the result I want"),
			usages: 1,
			recovery: "short rest",
		},
		"subclassfeature14": {
			name: "Twisted Fate",
			source: [["CotO", 899]],
			minlevel: 14,
			description: desc([
				"As a reaction when any creature makes an attack roll, ability check, or saving throw,",
				"   I can give it advantage or disadvantage, after the roll but before any effects occur",
			]),
			usages: "Proficiency bonus per ",
			usagescalc: "event.value = How('Proficiency Bonus');",
			recovery: "long rest",
			action: [["reaction", ""]],
		},
	},
});

AddSubClass("warlock", "dragon patron", {
	regExpSearch: /^(?=.*(dragon|wyrm))(?=.*warlock).*$/i,
	subname: "the Dragon Patron",
	source: [["CotO", 899]],
	spellcastingExtra: ["feather fall", "hunter's mark", "darkvision", "enhance ability", "clairvoyance", "haste", "freedom of movement", "stoneskin", "geas", "legend lore"],
	features: {
		"subclassfeature1": {
			name: "Dragon's Tongue",
			source: [["CotO", 899]],
			minlevel: 1,
			description: desc([
				"I can speak, read, and write Draconic",
				"I double my Prof Bonus, if it applies, for Charisma checks when interacting with dragons",
			]),
			languageProfs: ["Draconic"],
		},
		"subclassfeature1.1": {
			name: "Dragon's Claws",
			source: [["CotO", 899]],
			minlevel: 1,
			description: desc("My hands are claws I can use for unarmed strikes: 1d6 + Strength modifier slashing damage"),
			weaponOptions: [{
				baseWeapon: "unarmed strike",
				regExpSearch: /^(?=.*dragon)(?=.*claw).*$/i,
				name: "Dragon's Claws",
				source: [["CotO", 899]],
				damage: [1, 6, "slashing"],
				selectNow: true,
			}],
			weaponsAdd: ["Dragon's Claws"],
		},
		"subclassfeature6": {
			name: "Draconic Ancestry",
			source: [["CotO", 899]],
			minlevel: 6,
			description: desc([
				"I gain the Draconic Ancestry, Breath Weapon, and Damage Resistance traits of the dragonborn",
				"Choose a dragon type using the \"Choose Feature\" button above",
			]),
			choices: ["Black", "Blue", "Brass", "Bronze", "Copper", "Gold", "Green", "Red", "Silver", "White"],
			"black": {
				name: "Draconic Ancestry: Black",
				description: desc("I resist acid; Breath Weapon: 5\u00D730-ft line, Dex save, acid damage"),
				dmgres: ["Acid"],
				weaponsAdd: ["Breath Weapon (acid)"],
			},
			"blue": {
				name: "Draconic Ancestry: Blue",
				description: desc("I resist lightning; Breath Weapon: 5\u00D730-ft line, Dex save, lightning damage"),
				dmgres: ["Lightning"],
				weaponsAdd: ["Breath Weapon (lightning)"],
			},
			"brass": {
				name: "Draconic Ancestry: Brass",
				description: desc("I resist fire; Breath Weapon: 5\u00D730-ft line, Dex save, fire damage"),
				dmgres: ["Fire"],
				weaponsAdd: ["Breath Weapon (fire line)"],
			},
			"bronze": {
				name: "Draconic Ancestry: Bronze",
				description: desc("I resist lightning; Breath Weapon: 5\u00D730-ft line, Dex save, lightning damage"),
				dmgres: ["Lightning"],
				weaponsAdd: ["Breath Weapon (lightning)"],
			},
			"copper": {
				name: "Draconic Ancestry: Copper",
				description: desc("I resist acid; Breath Weapon: 5\u00D730-ft line, Dex save, acid damage"),
				dmgres: ["Acid"],
				weaponsAdd: ["Breath Weapon (acid)"],
			},
			"gold": {
				name: "Draconic Ancestry: Gold",
				description: desc("I resist fire; Breath Weapon: 15-ft cone, Dex save, fire damage"),
				dmgres: ["Fire"],
				weaponsAdd: ["Breath Weapon (fire cone)"],
			},
			"green": {
				name: "Draconic Ancestry: Green",
				description: desc("I resist poison; Breath Weapon: 15-ft cone, Con save, poison damage"),
				dmgres: ["Poison"],
				weaponsAdd: ["Breath Weapon (poison)"],
			},
			"red": {
				name: "Draconic Ancestry: Red",
				description: desc("I resist fire; Breath Weapon: 15-ft cone, Dex save, fire damage"),
				dmgres: ["Fire"],
				weaponsAdd: ["Breath Weapon (fire cone)"],
			},
			"silver": {
				name: "Draconic Ancestry: Silver",
				description: desc("I resist cold; Breath Weapon: 15-ft cone, Con save, cold damage"),
				dmgres: ["Cold"],
				weaponsAdd: ["Breath Weapon (cold)"],
			},
			"white": {
				name: "Draconic Ancestry: White",
				description: desc("I resist cold; Breath Weapon: 15-ft cone, Con save, cold damage"),
				dmgres: ["Cold"],
				weaponsAdd: ["Breath Weapon (cold)"],
			},
			usages: 1,
			recovery: "short rest",
			limfeaname: "Breath Weapon",
			additional: levels.map(function (n) {
				return n < 6 ? "" : (n < 11 ? 3 : n < 16 ? 4 : 5) + "d6 breath";
			}),
			action: [["action", "Breath Weapon"]],
			calcChanges: {
				atkAdd: [
					function (fields, v) {
						if (v.theWea.isCotOBreath) {
							var lvl = classes.totallevel;
							fields.Damage_Die = (lvl < 6 ? 2 : lvl < 11 ? 3 : lvl < 16 ? 4 : 5) + "d6";
						}
					},
					"My Dragon Patron breath weapon deals 2d6 damage, +1d6 at character levels 6, 11, and 16, with a save DC of 8 + Con mod + Prof Bonus.",
				],
			},
		},
		"subclassfeature10": {
			name: "Dragon's Senses",
			source: [["CotO", 899]],
			minlevel: 10,
			description: desc([
				"I gain blindsight 30 ft",
				"I sense if treasure worth over 100 gp is within 120 ft and its value, but not its location",
				"Any thickness of lead blocking a direct path prevents this",
			]),
			vision: [["Blindsight", 30]],
		},
		"subclassfeature14": {
			name: "Dragon Wings",
			source: [["CotO", 900]],
			minlevel: 14,
			description: desc([
				"As a bonus action, I can sprout dragon wings, gaining a fly speed equal to my walking speed",
				"They last until I dismiss them as a bonus action; Not with armor not made to fit them",
			]),
			speed: { fly: { spd: "walk", enc: "walk" } },
			action: [["bonus action", " (start/stop)"]],
		},
		"subclassfeature14.1": {
			name: "Frightful Presence",
			source: [["CotO", 900]],
			minlevel: 14,
			description: desc([
				"As an action, I exude an aura of fear to 60 ft for 1 min (concentration as for a spell)",
				"Hostiles starting their turn in it make a Wis save vs. my spell DC or are frightened",
				"   until the aura ends; A creature that succeeds is immune for 24 hours",
			]),
			usages: 1,
			recovery: "short rest",
			action: [["action", ""]],
		},
	},
});

// Breath weapons for the Dragon Patron (using the dragonborn's 2d6 / 3d6 / 4d6 / 5d6 scaling by character level)
var CotO_breathWeapons = {
	"acid": ["Acid", "5-ft \u00D7 30-ft line", "Dex"],
	"lightning": ["Lightning", "5-ft \u00D7 30-ft line", "Dex"],
	"fire line": ["Fire", "5-ft \u00D7 30-ft line", "Dex"],
	"fire cone": ["Fire", "15-ft cone", "Dex"],
	"poison": ["Poison", "15-ft cone", "Con"],
	"cold": ["Cold", "15-ft cone", "Con"],
};
for (var CotO_bw in CotO_breathWeapons) {
	var CotO_bwA = CotO_breathWeapons[CotO_bw];
	WeaponsList["coto breath weapon " + CotO_bw] = {
		regExpSearch: new RegExp("^(?=.*breath)(?=.*weapon)(?=.*" + CotO_bw.replace(" ", ")(?=.*") + ").*$", "i"),
		name: "Breath Weapon (" + CotO_bw + ")",
		source: [["CotO", 899]],
		ability: 3,
		type: "Natural",
		damage: [2, 6, CotO_bwA[0].toLowerCase()],
		range: CotO_bwA[1],
		description: "Hits all in area; " + CotO_bwA[2] + " save, success - half damage; Usable once per short rest",
		abilitytodamage: false,
		dc: true,
		monkweapon: false,
		isCotOBreath: true,
	};
}
AddSubClass("warlock", "witchservant", {
	regExpSearch: /witch.?servant/i,
	subname: "the Witchservant",
	source: [["CotO", 900]],
	spellcastingExtra: ["bane", "tasha's hideous laughter", "blindness/deafness", "darkvision", "bestow curse", "leomund's tiny hut", "divination", "polymorph", "commune", "contagion"],
	features: {
		"subclassfeature1": {
			name: "Hag's Form",
			source: [["CotO", 900]],
			minlevel: 1,
			description: desc([
				"As a bonus action, I can magically polymorph into a Small or Medium humanoid for 1 hour",
				"My statistics stay the same and my equipment doesn't transform; I revert if I die",
			]),
			usages: 1,
			recovery: "long rest",
			action: [["bonus action", ""]],
		},
		"subclassfeature1.1": {
			name: "Dark Devotion",
			source: [["CotO", 900]],
			minlevel: 1,
			description: desc("I have advantage on saving throws against being charmed"),
			savetxt: { adv_vs: ["charmed"] },
		},
		"subclassfeature6": {
			name: "Painful Incantation",
			source: [["CotO", 900]],
			minlevel: 6,
			description: desc([
				"As a bonus action when I roll damage for a spell, a damaged creature makes a Con save",
				"   (DC 8 + Prof + Cha mod); If failed, for 1 min: speed halved, disadv. on attacks,",
				"   skill checks, and Str/Dex saves, and it must succeed on a Con save to cast a spell",
				"It can repeat the save at the end of each of its turns, ending the pain on a success",
			]),
			usages: 1,
			recovery: "long rest",
			action: [["bonus action", ""]],
		},
		"subclassfeature10": {
			name: "Malediction",
			source: [["CotO", 901]],
			minlevel: 10,
			description: desc([
				"As a bonus action, a creature I choose within 30 ft makes a Cha save (DC 8 + Prof + Cha mod)",
				"If failed, for 1 min it subtracts 1d6 from its attack rolls and saving throws",
				"   and is vulnerable to all damage I deal; Remove Curse ends this",
			]),
			usages: 1,
			recovery: "long rest",
			action: [["bonus action", ""]],
		},
		"subclassfeature14": {
			name: "Ethereal Passage",
			source: [["CotO", 901]],
			minlevel: 14,
			description: desc("I can cast Etherealness without expending a spell slot"),
			usages: 1,
			recovery: "long rest",
			spellcastingBonus: [{
				name: "Ethereal Passage",
				spells: ["etherealness"],
				selection: ["etherealness"],
				firstCol: "oncelr",
			}],
		},
	},
});

// ################################################################ WIZARD
AddSubClass("wizard", "academic wizard", {
	regExpSearch: /^(?=.*academic)(?=.*(wizard|mage|magus)).*$/i,
	subname: "Academic Wizard",
	source: [["CotO", 901]],
	features: {
		"subclassfeature2": {
			name: "Efficient Spell Recovery",
			source: [["CotO", 901]],
			minlevel: 2,
			description: desc("I can recover an additional spell slot when I use my Arcane Recovery"),
		},
		"subclassfeature2.1": {
			name: "Simplified Spell Rituals",
			source: [["CotO", 901]],
			minlevel: 2,
			description: desc("I can cast the ritual version of a spell in 1 minute instead of the extra 10 minutes"),
		},
		"subclassfeature6": {
			name: "Expedient Spell Preparation",
			source: [["CotO", 902]],
			minlevel: 6,
			description: desc("Preparing a new spell takes me 1 round per spell level instead of 1 minute per spell level"),
		},
		"subclassfeature10": {
			name: "Elevated Spell Power",
			source: [["CotO", 902]],
			minlevel: 10,
			description: desc("Spells I cast are considered to be one spell slot level higher than their actual slot level"),
		},
		"subclassfeature14": {
			name: "Combined Spell Effects",
			source: [["CotO", 902]],
			minlevel: 14,
			description: desc("I can apply and stack the same magical effect of a spell on a target one additional time"),
			usages: 1,
			recovery: "long rest",
		},
	},
});

AddSubClass("wizard", "arcane sentinel", {
	regExpSearch: /^(?=.*arcane)(?=.*sentinel).*$/i,
	subname: "Arcane Sentinel",
	source: [["CotO", 902]],
	features: {
		"subclassfeature2": {
			name: "Practiced Abjurer",
			source: [["CotO", 902]],
			minlevel: 2,
			description: desc("I halve the gold and time I must spend to copy an abjuration spell into my spellbook"),
		},
		"subclassfeature2.1": {
			name: "Advanced Alarm",
			source: [["CotO", 902]],
			minlevel: 2,
			description: desc([
				"I add Alarm to my spellbook; My Alarm lasts 24 hours and can be both mental and audible",
				"I can designate other willing creatures to also receive its mental alert",
			]),
			spellcastingBonus: [{
				name: "Advanced Alarm",
				spells: ["alarm"],
				selection: ["alarm"],
			}],
			spellChanges: {
				"alarm": {
					duration: "24 h",
					changes: "With Advanced Alarm, the spell lasts 24 hours, can be both mental and audible, and willing creatures I designate can also receive the mental alert.",
				},
			},
		},
		"subclassfeature6": {
			name: "Empowered Glyph",
			source: [["CotO", 902]],
			minlevel: 6,
			description: desc([
				"I add Glyph of Warding to my spellbook; I can cast it as an action without a spell slot",
				"With its explosive runes, I can reroll Int mod (min 1) damage dice, using the new rolls",
			]),
			usages: 1,
			recovery: "long rest",
			spellcastingBonus: [{
				name: "Empowered Glyph",
				spells: ["glyph of warding"],
				selection: ["glyph of warding"],
				firstCol: "oncelr",
			}],
		},
		"subclassfeature10": {
			name: "Tenacious Abjurations",
			source: [["CotO", 903]],
			minlevel: 10,
			description: desc([
				"Counterspell or Dispel Magic vs. my abjuration spells of 3rd level or lower requires a check",
				"All ability checks to dispel an abjuration spell I cast have disadvantage",
			]),
		},
		"subclassfeature14": {
			name: "Logical Defense",
			source: [["CotO", 903]],
			minlevel: 14,
			description: desc("As a reaction, I can add my Int mod (min 1) to my AC or a saving throw against a spell"),
			action: [["reaction", ""]],
		},
	},
});

AddSubClass("wizard", "school of shadow", {
	regExpSearch: /^(?=.*shadow)(?=.*(wizard|mage|magus|school)).*$/i,
	subname: "School of Shadow",
	source: [["CotO", 903]],
	features: {
		"subclassfeature2": {
			name: "Darksight",
			source: [["CotO", 903]],
			minlevel: 2,
			description: desc("I gain darkvision 60 ft, or +60 ft if I already have darkvision"),
			vision: [["Darkvision", 60], ["Darkvision", "+60"]],
		},
		"subclassfeature2.1": {
			name: "Shadow Shield",
			source: [["CotO", 903]],
			minlevel: 2,
			description: desc("As a reaction, I conjure a shadowy aura that negates one hit by an attack that targets me"),
			usages: 1,
			recovery: "short rest",
			action: [["reaction", ""]],
		},
		"subclassfeature6": {
			name: "Pseudo Reality",
			source: [["CotO", 903]],
			minlevel: 6,
			description: desc([
				"When I cast a spell of 1st level or higher that creates an image of an object, creature,",
				"   or visible phenomenon, I can have it deal 1d6 psychic damage per spell level every turn",
				"   to those affected by it; They can make an Int save to halve the damage",
				"Physical interaction doesn't reveal it as an illusion; An Investigation action that",
				"   disbelieves it makes that creature immune to the damage",
			]),
		},
		"subclassfeature10": {
			name: "Shadow Evocation",
			source: [["CotO", 903]],
			minlevel: 10,
			description: desc([
				"As an action, I can cast a damaging evocation spell as an illusion spell, using a slot",
				"Affected creatures first make an Int save; If successful, they take only half damage",
			]),
		},
		"subclassfeature14": {
			name: "Shadow Conjuration",
			source: [["CotO", 903]],
			minlevel: 14,
			description: desc([
				"As an action, I can cast Conjure Elemental without a slot or material components,",
				"   creating an illusory creature of CR 6 or lower of any type instead",
				"An action and an Investigation check vs. my spell DC discerns it; Those that do take only",
				"   half damage from it and have advantage on saves and checks against it",
			]),
			usages: 1,
			recovery: "long rest",
			spellcastingBonus: [{
				name: "Shadow Conjuration",
				spells: ["conjure elemental"],
				selection: ["conjure elemental"],
				firstCol: "oncelr",
			}],
		},
	},
});
