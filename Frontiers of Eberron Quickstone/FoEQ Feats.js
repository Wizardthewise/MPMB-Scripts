var iFileName = "FoEQ Feats [Frontiers of Eberron Quickstone].js";
RequiredSheetVersion("24.0.0");
/*	-INFORMATION-
	Subject:	Feats
	Effect:		Adds the feats from "Frontiers of Eberron: Quickstone" (Keith Baker & Imogen Gingell, 2024)
				to the 5.5e (2024) MPMB character sheet.
				Origin: Lesser Dragonmark (12 marks).
				General: Ashbound Initiate, Children of Winter Initiate, Gatekeeper Initiate, Greensinger Initiate,
				         Hewn for Battle, Orb Expert, Rod Expert, Shadow's Gift of Stone, Staff Expert, Stone Eyes,
				         Voice of the Fury, Wand Expert, Warden Initiate, Wings of Stone.
				Fighting Style: Wandslinger.
	Remarks:	Import "FoEQ Spells.js" too: the Mark of Passage needs the Orien Step cantrip, and
				Voice of the Fury includes Enemies Abound.
				Ability Score Increases are listed in the feat's description and the Ability Scores dialog;
				apply them yourself in that dialog.
	Sheet:		v24.0.0 and later (2024 rules)
*/

SourceList["FoEQ"] = {
	name: "Frontiers of Eberron: Quickstone",
	abbreviation: "FoE:Q",
	abbreviationSpellsheet: "Q",
	group: "Eberron",
	campaignSetting: "Eberron",
};

// Add a list of spells to the spell list of every spellcasting class (druidic order feats)
var FoEQ_addToClassLists = function (aSpells, sFeat) {
	return [
		function (spList, spName, spType) {
			if (!ClassList[spName] || spList.spells || spList.psionic) return;
			if (spType.indexOf("bonus") !== -1 && (spList.school || !spList["class"] || (spList["class"].indexOf(spName) === -1 && spName !== "fighter"))) return;
			spList.extraspells = spList.extraspells.concat(aSpells);
		},
		"The " + sFeat + " feat adds these spells to the spell list(s) of my spellcasting class(es): " + aSpells.map(function (s) { return s.capitalize(); }).join(", ") + ".",
	];
};
var FoEQ_isRace = function (rx) {
	return function (v) { return v.characterLevel >= 4 && rx.test(CurrentRace.known); };
};
// times array: 0 before character level n, 1 from level n
var FoEQ_fromLevel = function (n) {
	return levels.map(function (l) { return l < n ? 0 : 1; });
};

// ================================================================ Origin feat
FeatsList["lesser dragonmark"] = {
	name: "Lesser Dragonmark",
	source: [["FoEQ", 165]],
	type: "origin",
	prerequisite: "Member of the species appropriate to the Mark",
	description: "Choose a Mark using the square button in this feat line. I add 1d4 to ability checks using the Mark's skills or tools. I learn the Mark's cantrip(s), and always have its Spells of the Mark prepared; I can cast each once per Long Rest without a slot. Int, Wis, or Cha is my spellcasting ability for these.",
	descriptionFull: [
		"You possess a Lesser Dragonmark, which is visible somewhere on your body. You gain the following benefits.",
		"***Manifest Dragonmark***. You manifest a dragonmark. Your choice of Mark is restricted by your species, as shown in the Lesser Dragonmark Benefit table. Your choice of Mark determines the skills, tools, and spells you gain, as given in the same table. When you select this feat, choose Intelligence, Wisdom, or Charisma as your spellcasting ability for the feat's cantrip(s) and spells.",
		"***Guidance of the Mark***. You add 1d4 to any ability check you make using the skills or tools associated with your Mark.",
		"***Cantrip***. You learn the cantrip(s) associated with your Mark. The Mark of Handling and Mark of Warding don't grant a cantrip; instead, each Mark grants three Spells of the Mark.",
		"***Spells of the Mark***. Your dragonmark grants you access to the spells associated with your Mark. You always have these spells prepared, and you can cast each of them once at their lowest level without expending a spell slot. When you do so, you can't cast them in this way again until you finish a Long Rest. To cast any of these spells at a higher level or a second time prior to finishing a Long Rest, you must expend a spell slot.",
	],
	spellcastingAbility: [4, 5, 6],
	choices: [],
};
[
	// [Mark, species, guidance, cantrips, spells, regex for species]
	["Detection", "Khoravar (Half-Elf)", "Investigation and Insight", ["guidance"], ["detect poison and disease", "see invisibility"], /half.?elf|khoravar/i],
	["Finding", "Human, Orc, or Half-Orc", "Perception and Survival", ["true strike"], ["locate animals or plants", "locate object"], /human|orc/i],
	["Handling", "Human", "Animal Handling and Nature", [], ["animal friendship", "beast sense", "speak with animals"], /human/i],
	["Healing", "Halfling", "Medicine and Herbalism Kit", ["spare the dying"], ["cure wounds", "lesser restoration"], /halfling/i],
	["Hospitality", "Halfling", "Persuasion, and Brewer's Supplies or Cook's Utensils", ["friends", "prestidigitation"], ["calm emotions", "purify food and drink"], /halfling/i],
	["Making", "Human", "Arcana and Artisan's Tools", ["mending"], ["identify", "magic weapon"], /human/i],
	["Passage", "Human", "Acrobatics and Land Vehicles", ["orien step"], ["longstrider", "misty step"], /human/i],
	["Scribing", "Gnome", "History and Calligrapher's Supplies", ["message"], ["comprehend languages", "illusory script"], /gnome/i],
	["Sentinel", "Human", "Insight and Perception", ["blade ward"], ["shield", "warding bond"], /human/i],
	["Shadow", "Elf", "Performance and Stealth", ["minor illusion"], ["darkness", "minor image"], /\belf|elves|elven/i],
	["Storm", "Khoravar (Half-Elf)", "Acrobatics and Navigator's Tools", ["shocking grasp"], ["fog cloud", "gust of wind"], /half.?elf|khoravar/i],
	["Warding", "Dwarf", "Investigation and Thieves' Tools", [], ["alarm", "arcane lock", "knock"], /dwarf|dwarves/i],
].forEach(function (a) {
	var sChoice = "Mark of " + a[0];
	var sKey = sChoice.toLowerCase();
	var aSpellNames = a[4].map(function (s) { return "*" + s.capitalize() + "*"; });
	var oChoice = {
		name: "Lesser Dragonmark: " + sChoice,
		prerequisite: a[1] + " species",
		prereqeval: (function (rx) { return function (v) { return rx.test(CurrentRace.known) || rx.test(What("Race")); }; })(a[5]),
		description: "I add 1d4 to ability checks using " + a[2] + ". " + (a[3].length ? "I know " + a[3].map(function (s) { return "*" + s.capitalize() + "*"; }).join(" and ") + ". " : "") + "I always have " + aSpellNames.join(", ") + " prepared and can cast each once per Long Rest at its lowest level without a spell slot. Int, Wis, or Cha is my spellcasting ability for these.",
		spellcastingBonus: [],
	};
	if (a[3].length) {
		oChoice.spellcastingBonus.push({
			name: sChoice + " cantrip" + (a[3].length > 1 ? "s" : ""),
			spells: a[3],
			selection: a[3],
			times: a[3].length,
			firstCol: "atwill",
		});
	}
	oChoice.spellcastingBonus.push({
		name: "Spells of the " + sChoice,
		spells: a[4],
		selection: a[4],
		times: a[4].length,
		firstCol: "oncelr+markedbox",
	});
	if (a[0] === "Scribing") {
		oChoice.spellChanges = {
			"illusory script": {
				components: "S",
				compMaterial: "",
				changes: "Using the Mark of Scribing, I can cast Illusory Script without a Material component.",
			},
		};
	}
	FeatsList["lesser dragonmark"].choices.push(sChoice);
	FeatsList["lesser dragonmark"][sKey] = oChoice;
});

// ================================================================ General feats: druidic orders
[
	["ashbound initiate", "Ashbound Initiate", "Ashbound", 166, "Intimidation", "+1 Wisdom or Charisma (max 20)", [0, 0, 0, 0, 1, 1],
		["guiding bolt", "branding smite", "nondetection", "aura of purity", "circle of power"],
		"***Arcane Enmity***. When a creature you can see casts a spell, you have Advantage on attack rolls against that creature until the end of your next turn.",
		"When a creature I can see casts a spell, I have Advantage on attack rolls against it until the end of my next turn."],
	["gatekeeper initiate", "Gatekeeper Initiate", "Gatekeeper", 166, "Arcana", "+1 Wisdom or Charisma (max 20)", [0, 0, 0, 0, 1, 1],
		["detect evil and good", "warding bond", "magic circle", "banishment", "dispel evil and good"],
		"***Protection Against Aberrations***. When you make a saving throw against the magic abilities of an Aberration or a spell cast by an Aberration, you can roll 1d4 and add it to your saving throw.",
		"When I make a save against the magic abilities or spells of an Aberration, I can add 1d4 to the save."],
	["greensinger initiate", "Greensinger Initiate", "Greensinger", 167, "Performance", "+1 Wisdom or Charisma (max 20)", [0, 0, 0, 0, 1, 1],
		["tasha's hideous laughter", "hideous laughter", "enthrall", "major image", "compulsion", "mislead"],
		"***Fey Dancer***. Whenever you cause a creature to gain the Charmed condition, you can join them in dance and revelry. If you do so, you can use your Reaction to move up to half your Speed without provoking Opportunity Attacks.\n   ***Fey Affinity***. Your spells and magical abilities that affect Humanoids also affect Fey.",
		"When I Charm a creature, I can use my Reaction to move half my Speed without provoking Opportunity Attacks. My spells and magical abilities that affect Humanoids also affect Fey."],
	["warden initiate", "Warden Initiate", "Wardens of the Wood", 169, "Animal Handling", "+1 Wisdom or Charisma (max 20)", [0, 0, 0, 0, 1, 1],
		["sanctuary", "detect thoughts", "blink", "mordenkainen's faithful hound", "faithful hound", "hold monster"],
		"***Protect Ally***. When a creature you can see hits another creature within 5 feet of you with an attack roll, you can take a Reaction to reduce the damage dealt to the target by 1d6 + your Proficiency Bonus. Once you use this benefit, you can't use it again until you finish a Short or Long Rest.",
		"As a Reaction once per Short Rest when a creature I can see hits another within 5 ft of me, I reduce the damage by 1d6 + Prof Bonus."],
	["children of winter initiate", "Children of Winter Initiate", "Children of Winter", 170, "", "+1 Wisdom or Constitution (max 20)", [0, 0, 1, 0, 1, 0],
		["false life", "ray of enfeeblement", "bestow curse", "death ward", "enervation"],
		"***Life from Death***. Whenever you take Necrotic damage, you gain Temporary Hit Points equal to your Proficiency Bonus after you take the damage.\n   ***Summon Decay***. When you conjure a creature with a spell or magical ability, you can choose for that creature to be Undead instead of its usual creature type.\n   ***Understand Disease***. You have Advantage on ability checks to research, diagnose, and treat disease.",
		"When I take Necrotic damage, I gain Prof Bonus temp HP afterwards. Creatures I conjure can be Undead instead of their usual type. Adv. on checks to research, diagnose, and treat disease."],
].forEach(function (a) {
	var aSpellsShown = a[7].filter(function (s) { return s !== "hideous laughter" && s !== "faithful hound"; });
	var oFeat = {
		name: a[1],
		source: [["FoEQ", a[3]]],
		type: "general",
		prerequisite: "Level 4+",
		prereqeval: function (v) { return v.characterLevel >= 4; },
		scorestxt: a[5],
		description: (a[4] ? "I gain proficiency in " + a[4] + ". " : "") + a[9] + " If I have Spellcasting or Pact Magic, my class spell list gains: " + aSpellsShown.map(function (s) { return s.capitalize(); }).join(", ") + ". [" + a[5] + "]",
		descriptionFull: [
			"You have learned a certain number of the secrets and techniques of the " + a[2] + " druidic order. You gain the following benefits.",
			"***Ability Score Increase***. Increase your " + a[5].replace(/^\+1 | \(max 20\)$/g, "") + " score by 1, to a maximum of 20.",
		].concat(a[4] ? ["***" + a[2] + " Proficiency***. You gain proficiency in the " + a[4] + " skill."] : []).concat([
			a[8],
			"***" + a[2] + " Spells***. If you have the Spellcasting or the Pact Magic class feature, the spells on the " + a[2] + " Spells table are added to the spell list of your spellcasting class: " + aSpellsShown.map(function (s) { return s.capitalize(); }).join(", ") + ".",
		]),
		calcChanges: { spellList: FoEQ_addToClassLists(a[7], a[1]) },
	};
	if (a[4]) oFeat.skills = [a[4]];
	if (a[0] === "warden initiate") {
		oFeat.action = [["reaction", "Protect Ally"]];
		oFeat.usages = 1;
		oFeat.recovery = "short rest";
		oFeat.limfeaname = "Protect Ally (1d6+PB)";
	}
	if (a[0] === "gatekeeper initiate") oFeat.savetxt = { text: ["+1d4 on saves vs. Aberration magic"] };
	FeatsList[a[0]] = oFeat;
});

// ================================================================ General feats: arcane focus experts
FeatsList["orb expert"] = {
	name: "Orb Expert",
	source: [["FoEQ", 167]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) { return v.characterLevel >= 4; },
	description: "Fortune Teller: after a Short/Long Rest, roll 1d6; once before my next rest, add it to a spell attack or subtract it from one target's save for a spell cast with an Orb. While holding an Orb, Opportunity Attacks against me have Disadv. and I can use my Reaction when a creature I can see comes within 5 ft to move my Speed without provoking.",
	descriptionFull: [
		"Your skill with magical Orbs helps you evade enemies while overcoming their defenses. You gain the following benefits.",
		"***Fortune Teller***. When you finish a Short or Long Rest, roll 1d6 and record the result. When you cast a spell using an Orb as a Spellcasting Focus, you can add the result of this prescience roll to your spell attack roll, or reduce one target's saving throw by that amount. You must choose to do so before the attack roll or saving throw.",
		"Once you use this benefit, you can't use it again until you finish a Short or Long Rest. Unused prescience rolls are lost when you finish a Short or Long Rest.",
		"***See the Path***. While you are holding an Orb, Opportunity Attacks against you have Disadvantage.",
		"***Prescient Escape***. While you are holding an Orb, whenever a creature you can see enters a space within 5 feet of you, you can use your Reaction to move up to your Speed without provoking an Opportunity Attack.",
	],
	usages: 1,
	recovery: "short rest",
	limfeaname: "Fortune Teller (1d6)",
	action: [["reaction", "Prescient Escape (Orb)"]],
};

FeatsList["rod expert"] = {
	name: "Rod Expert",
	source: [["FoEQ", 167]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) { return v.characterLevel >= 4; },
	description: "With a Rod as my focus: I reroll 1s and 2s on cantrip damage dice if the target is within 20 ft (once per die); ranged spell attacks have no Disadv. from enemies within 5 ft; after a ranged spell attack, I can make a melee attack with the Rod (as a Club) as a Bonus Action.",
	descriptionFull: [
		"You've mastered the use of a rod as an Arcane Focus. You gain the following benefits.",
		"***Close-Ranged Focus***. If the target of a cantrip you cast using a Rod as a Spellcasting Focus is within 20 feet of you when you roll a 1 or 2 on a damage die, you can reroll the die and must use the new roll, even if the new roll is a 1 or a 2.",
		"***Unshakeable Casting***. When you make a ranged spell attack roll while using a Rod as a Spellcasting Focus, you do not have Disadvantage on the roll if you are within 5 feet of an enemy.",
		"***Rough & Tumble***. When you make a ranged spell attack while using a Rod as a Spellcasting Focus, you can use a Bonus Action to make a melee attack with your Rod. It counts as a Club for the purposes of the attack.",
	],
	action: [["bonus action", "Rough & Tumble (Rod attack)"]],
};

FeatsList["staff expert"] = {
	name: "Staff Expert",
	source: [["FoEQ", 168]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) { return v.characterLevel >= 4; },
	description: "With a Staff as my focus: Bonus Action to double the range of a spell with a range of 5 ft or more; reroll 1s and 2s on cantrip damage dice (once per die); if all targets are beyond half the spell's range, one creature I hit or that fails its save has the Prone condition.",
	descriptionFull: [
		"You've unlocked the deadly ranged potential of the Staff. You gain the following benefits.",
		"***Arcane Artillery***. When you cast a spell that has a range of 5 feet or greater using a Staff as your Spellcasting Focus, you can use a Bonus Action to double the range of the spell.",
		"***Powerful Focus***. When you roll a 1 or 2 on a damage die for a cantrip you cast using a Staff as a Spellcasting Focus, you can reroll the die and must use the new roll, even if the new roll is a 1 or a 2.",
		"***Explosive Casting***. If all targets of a spell you cast using a Staff as your Spellcasting Focus are more than half the spell's range from you, one creature of your choice that you hit with a spell attack or that fails a saving throw against the spell has the Prone condition.",
	],
	action: [["bonus action", "Arcane Artillery (Staff)"]],
};

FeatsList["wand expert"] = {
	name: "Wand Expert",
	source: [["FoEQ", 169]],
	type: "general",
	prerequisite: "Level 4+",
	prereqeval: function (v) { return v.characterLevel >= 4; },
	description: "With a Wand as my focus: Advantage on spell attacks against a target that hasn't taken a turn yet; ranged spell attacks have no Disadv. from enemies within 5 ft. Drawing or stowing a Wand doesn't use my free object interaction.",
	descriptionFull: [
		"You are adept with the use of Wands as a swift Spellcasting Focus. You gain the following benefits.",
		"***Wand Mastery***. If you make a spell attack using a Wand as a Spellcasting Focus, you gain Advantage on the attack roll if the target hasn't taken a turn.",
		"***Unshakeable Casting***. When you make a ranged spell attack roll while using a Wand as a Spellcasting Focus, you do not have Disadvantage on the roll if you are within 5 feet of an enemy.",
		"***Arcane Quickdraw***. Drawing or stowing a Wand does not count against the number of object interactions you can take for free on your turn.",
	],
};

// ================================================================ General feats: species
FeatsList["hewn for battle"] = {
	name: "Hewn for Battle",
	source: [["FoEQ", 167]],
	type: "general",
	prerequisite: "Level 4+, Gargoyle species",
	prereqeval: FoEQ_isRace(/gargoyle/i),
	scorestxt: "+1 Strength or Constitution (max 20)",
	description: "After a Short/Long Rest, I choose my unarmored base AC: 14 + Dex mod, or 18 (Shield allowed). My hide can be enchanted or infused as if it were nonmagical armor. My claws are natural weapons I can use for Unarmed Strikes, dealing 1d6 + Str mod Slashing damage. [+1 Str or Con]",
	descriptionFull: [
		"You have reshaped your stone body to be a more effective and devastating weapon of war. You gain the following benefits.",
		"***Ability Score Increase***. Increase your Strength or Constitution score by 1, to a maximum of 20.",
		"***Thickened Hide***. When you finish a Short or Long Rest, you can choose the thickness of your natural armor. While you aren't wearing armor, your base Armor Class becomes your choice of either 14 plus your Dexterity modifier, or 18. You can use a Shield and still gain this benefit.",
		"***Spellcarving***. Your hide can be enchanted or infused as if it were nonmagical armor.",
		"***Claws***. You have shaped your hands into fearsome claws. Your claws are natural weapons, which you can use to make Unarmed Strikes. If you hit with them, you deal Slashing damage equal to 1d6 plus your Strength modifier in place of the normal Bludgeoning damage of your Unarmed Strike.",
	],
	armorOptions: [{
		regExpSearch: /^(?=.*(thick|hewn))(?=.*hide)(?=.*14).*$/i,
		name: "Thickened Hide (14+Dex)",
		source: [["FoEQ", 167]],
		ac: 14,
		affectsWildShape: false,
		selectNow: true,
	}, {
		regExpSearch: /^(?=.*(thick|hewn))(?=.*hide)(?=.*18).*$/i,
		name: "Thickened Hide (18)",
		source: [["FoEQ", 167]],
		ac: 18,
		dex: -10,
		affectsWildShape: false,
	}],
	weaponOptions: [{
		baseWeapon: "unarmed strike",
		regExpSearch: /^(?=.*gargoyle)(?=.*claws?).*$/i,
		name: "Gargoyle Claws",
		source: [["FoEQ", 167]],
		damage: [1, 6, "slashing"],
		selectNow: true,
	}],
};

FeatsList["wings of stone"] = {
	name: "Wings of Stone",
	source: [["FoEQ", 169]],
	type: "general",
	prerequisite: "Level 4+, Gargoyle species",
	prereqeval: FoEQ_isRace(/gargoyle/i),
	description: "I have manifested stone wings and mastered the air. I have a Fly Speed equal to my Speed.",
	descriptionFull: "You have manifested stone wings and achieved mastery of the air. You have a Fly Speed equal to your Speed.",
	speed: { fly: { spd: "walk", enc: "walk" } },
};

FeatsList["shadow's gift of stone"] = {
	name: "Shadow's Gift of Stone",
	source: [["FoEQ", 168]],
	type: "general",
	prerequisite: "Level 4+, Medusa species",
	prereqeval: FoEQ_isRace(/medusa/i),
	scorestxt: "+1 Intelligence, Wisdom, or Charisma (max 20)",
	description: "I always have these spells prepared from the listed character level: Ensnaring Strike (4), Hold Person (5), Hypnotic Pattern (9), Stoneskin (13), Hold Monster (17). I can cast each once per Long Rest without a spell slot, or with slots. I use my Petrifying Gaze spellcasting ability for them. [+1 Int, Wis, or Cha]",
	descriptionFull: [
		"You have learned to channel arcane power through your gaze. You gain the following benefits.",
		"***Ability Score Increase***. Increase your Intelligence, Wisdom, or Charisma score by 1, to a maximum of 20.",
		"***Innate Magic***. When you reach a character level specified in the Shadow's Gift of Stone Spells table, you thereafter always have the listed spells prepared. You can cast each of these spells once without expending a spell slot, and you must finish a Long Rest before you can cast them in this way again. You can also cast these spells using any spell slots you have of the appropriate level.",
		"Your spellcasting ability for these spells is the same as the spellcasting ability you chose for your Petrifying Gaze trait.",
		[["Character Level", "Spell"], ["4", "Ensnaring Strike"], ["5", "Hold Person"], ["9", "Hypnotic Pattern"], ["13", "Stoneskin"], ["17", "Hold Monster"]],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [
		{ name: "Shadow's Gift (CL 4)", spells: ["ensnaring strike"], selection: ["ensnaring strike"], firstCol: "oncelr+markedbox" },
		{ name: "Shadow's Gift (CL 5)", spells: ["hold person"], selection: ["hold person"], times: FoEQ_fromLevel(5), firstCol: "oncelr+markedbox" },
		{ name: "Shadow's Gift (CL 9)", spells: ["hypnotic pattern"], selection: ["hypnotic pattern"], times: FoEQ_fromLevel(9), firstCol: "oncelr+markedbox" },
		{ name: "Shadow's Gift (CL 13)", spells: ["stoneskin"], selection: ["stoneskin"], times: FoEQ_fromLevel(13), firstCol: "oncelr+markedbox" },
		{ name: "Shadow's Gift (CL 17)", spells: ["hold monster"], selection: ["hold monster"], times: FoEQ_fromLevel(17), firstCol: "oncelr+markedbox" },
	],
};

FeatsList["stone eyes"] = {
	name: "Stone Eyes",
	source: [["FoEQ", 168]],
	type: "general",
	prerequisite: "Level 8+, Medusa species",
	prereqeval: function (v) { return v.characterLevel >= 8 && /medusa/i.test(CurrentRace.known); },
	description: "If a creature Restrained or Paralyzed by my spell or Medusa's Gift fails a save to end it by 5 or more, I can end those effects and make it Petrified for 1 min (concentration). If I concentrate for the full minute, it stays Petrified until ended by Greater Restoration or similar magic.",
	descriptionFull: [
		"Your Petrifying Gaze has come into its own. If a creature that has the Restrained or Paralyzed condition as a result of one of your spells or your Medusa's Gift trait fails a saving throw to end the effect by 5 or more, you can choose to turn that creature to stone. Any magical effects causing the creature to have the Restrained or Paralyzed condition end, and the creature has the Petrified condition for 1 minute. You must concentrate to maintain the effect. If you lose your Concentration, the Petrified condition ends.",
		"If you maintain your Concentration on the effect for the entire possible duration, the target is Petrified until the condition is ended by Greater Restoration or similar magic.",
	],
};

FeatsList["voice of the fury"] = {
	name: "Voice of the Fury",
	source: [["FoEQ", 169]],
	type: "general",
	prerequisite: "Level 4+, Harpy species",
	prereqeval: FoEQ_isRace(/harpy|harpies/i),
	scorestxt: "+1 Dexterity, Wisdom, or Charisma (max 20)",
	description: "I always have these spells prepared from the listed character level: Charm Person (4), Suggestion (5), Enemies Abound (9), Charm Monster (13), Dominate Person (17). I can cast each once per Long Rest without a spell slot, or with slots. I use my Harpy's Charms spellcasting ability for them. [+1 Dex, Wis, or Cha]",
	descriptionFull: [
		"The mystical power of your voice grows stronger. You gain the following benefits.",
		"***Ability Score Increase***. Increase your Dexterity, Wisdom, or Charisma score by 1, to a maximum of 20.",
		"***Innate Magic***. When you reach a character level specified in the Voice of the Fury Spells table, you thereafter always have the listed spells prepared. You can cast each of these spells once without expending a spell slot, and you must finish a Long Rest before you can cast them in this way again. You can also cast these spells using any spell slots you have of the appropriate level.",
		"Your spellcasting ability for these spells is the same as the spellcasting ability you chose for your Harpy's Charms trait.",
		[["Character Level", "Spell"], ["4", "Charm Person"], ["5", "Suggestion"], ["9", "Enemies Abound"], ["13", "Charm Monster"], ["17", "Dominate Person"]],
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [
		{ name: "Voice of the Fury (CL 4)", spells: ["charm person"], selection: ["charm person"], firstCol: "oncelr+markedbox" },
		{ name: "Voice of the Fury (CL 5)", spells: ["suggestion"], selection: ["suggestion"], times: FoEQ_fromLevel(5), firstCol: "oncelr+markedbox" },
		{ name: "Voice of the Fury (CL 9)", spells: ["enemies abound"], selection: ["enemies abound"], times: FoEQ_fromLevel(9), firstCol: "oncelr+markedbox" },
		{ name: "Voice of the Fury (CL 13)", spells: ["charm monster"], selection: ["charm monster"], times: FoEQ_fromLevel(13), firstCol: "oncelr+markedbox" },
		{ name: "Voice of the Fury (CL 17)", spells: ["dominate person"], selection: ["dominate person"], times: FoEQ_fromLevel(17), firstCol: "oncelr+markedbox" },
	],
};

// ================================================================ Fighting Style feat
FeatsList["wandslinger"] = {
	name: "Wandslinger",
	source: [["FoEQ", 170]],
	type: "fighting style",
	prerequisite: "Fighting Style Feature",
	description: "Arcane Aim: I gain a +1 bonus to attack rolls I make with spells. Mystic Force: when I cast a cantrip that requires a saving throw, its save DC increases by 1.",
	descriptionFull: [
		"You gain the following benefits.",
		"***Arcane Aim***. You gain a +1 bonus to attack rolls you make with spells.",
		"***Mystic Force***. When you cast a cantrip that requires the target to make a saving throw, increase the DC of the saving throw by 1.",
	],
	calcChanges: {
		spellCalc: [
			function (type, spellcasters, ability, spell) {
				if (type === "attack") return 1;
				if (type === "dc" && spell && SpellsList[spell] && SpellsList[spell].level === 0 && SpellsList[spell].save) return 1;
			},
			"Wandslinger: +1 to spell attack rolls, and +1 to the save DC of cantrips that require a saving throw (the latter only in the attack section, as the spell sheet DC also applies to leveled spells).",
		],
	},
};
