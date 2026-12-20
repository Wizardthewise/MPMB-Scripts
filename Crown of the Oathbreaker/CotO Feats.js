var iFileName = "CotO Feats [Crown of the Oathbreaker].js";
RequiredSheetVersion("13.1.0");
/*	-INFORMATION-
	Subject:	Feats
	Effect:		Adds the 13 feats from Appendix F of "Crown of the Oathbreaker" (Elderbrain, 2022)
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

FeatsList["adaptive personality"] = {
	name: "Adaptive Personality",
	source: [["CotO", 904]],
	description: "I have advantage on Charisma (Deception) and (Performance) checks when interacting with someone for the first time. I can cloak my alignment: divination spells show an alignment of my choice. [+1 Charisma]",
	descriptionFull: "You are a master of social interactions and make-believe, wearing your personality as a sleeve to fit any occasion." + "\n \u2022 Increase your Charisma score by 1, to a maximum of 20." + "\n \u2022 You have advantage on Charisma (Deception) and Charisma (Performance) checks when interacting with someone for the first time." + "\n \u2022 Your demeanor can even cloak your alignment, fooling divinations made to determine it. Choose the alignment you wish to enact and divination spells will show your chosen alignment.",
	scores: [0, 0, 0, 0, 0, 1],
};

FeatsList["blessed spirit"] = {
	name: "Blessed Spirit",
	source: [["CotO", 904]],
	description: "Once per short rest, when I fail a save vs. a curse, I can reroll it with adv. at the start of my next turn. Once per short rest as an action, I sense cursed items/creatures within 30 ft for 1 min, and can use my action to see their aura (blocked by 1 ft stone, 1 inch metal, lead, 3 ft wood/dirt). [+1 Wisdom]",
	descriptionFull: "Your sanctified spirit protects you from curses and you can detect the auras of cursed items or creatures." + "\n \u2022 Increase your Wisdom score by 1, to a maximum of 20." + "\n \u2022 If you fail a saving throw against a curse or curse effect, you can reroll the saving throw with advantage at the start of your next turn. You can't use this feature again until you finish a short or long rest." + "\n \u2022 As an action, you can sense the presence of cursed items or creatures within 30 feet of you for 1 minute. If you sense curses in this way, you can use your action to see a faint aura around any visible creature or object in the area that is cursed. The effect can penetrate most barriers, but it is blocked by 1 foot of stone, 1 inch of common metal, a thin sheet of lead, or 3 feet of wood or dirt. You can't use this feature again until you finish a short or long rest.",
	scores: [0, 0, 0, 0, 1, 0],
	extraLimitedFeatures: [{
		name: "Blessed Spirit (curse save reroll)",
		usages: 1,
		recovery: "short rest",
	}, {
		name: "Blessed Spirit (sense curses)",
		usages: 1,
		recovery: "short rest",
	}],
	action: [["action", "Blessed Spirit (sense curses)"]],
};

FeatsList["braveheart"] = {
	name: "Braveheart",
	source: [["CotO", 905]],
	description: "I have advantage on saving throws against being frightened. Once per short rest, I can reroll a failed save against being frightened, but must use the new roll. [+1 Wisdom]",
	descriptionFull: "You are used to scary situations and easily overcome your fear." + "\n \u2022 Increase your Wisdom score by 1, to a maximum of 20." + "\n \u2022 You gain advantage on saving throws against being frightened." + "\n \u2022 You can reroll a saving throw against being frightened that you fail. If you do so, you must use the new roll. You can't use this feature again until you finish a short or long rest.",
	scores: [0, 0, 0, 0, 1, 0],
	savetxt: { adv_vs: ["frightened"] },
	usages: 1,
	recovery: "short rest",
	limfeaname: "Braveheart (reroll fear save)",
};

FeatsList["focused aim"] = {
	name: "Focused Aim",
	source: [["CotO", 905]],
	description: "As a bonus action, I can focus my aim until the start of my next turn. My first ranged attack on my turn has advantage and deals +1d4 damage, but all attacks against me have advantage until the start of my next turn.",
	descriptionFull: "You can target ranged attacks more precisely by focusing only on the shot but letting your guard down. As a bonus action, you can focus your aim to gain the following benefits and penalties until the start of your next turn:" + "\n \u2022 You gain advantage on your first ranged attack on your turn, but all attacks against you are made with advantage until the start of your next turn." + "\n \u2022 You gain 1d4 damage on your first ranged attack on your turn.",
	action: [["bonus action", ""]],
};

FeatsList["gravetouched"] = {
	name: "Gravetouched",
	source: [["CotO", 905]],
	description: "I have resistance to necrotic damage and advantage on saving throws against effects that deal necrotic damage.",
	descriptionFull: "You have been exposed to necromantic powers so many times that you have become somewhat resistant to them." + "\n \u2022 You gain damage resistance against necrotic damage." + "\n \u2022 You gain advantage on saving throws against effects that deal necrotic damage.",
	dmgres: ["Necrotic"],
	savetxt: { adv_vs: ["necrotic damage effects"] },
};

FeatsList["guardian"] = {
	name: "Guardian",
	source: [["CotO", 906]],
	description: "I gain +1 AC while an ally is within 5 ft of me. As a reaction, I can make an attack of opportunity against an ally within 5 ft of me automatically miss. As a reaction when an ally within 5 ft is attacked, I can make myself the target instead, using my AC and taking the damage if it hits.",
	descriptionFull: "You protect your allies and sense danger before it happens. You gain the following benefits:" + "\n \u2022 You gain a +1 bonus to AC if there are allies within 5 feet of you." + "\n \u2022 As a reaction, you can protect an ally who is within 5 feet from you from an attack of opportunity. If you use this action, the attack automatically misses." + "\n \u2022 When an ally who is within 5 feet of you is attacked, you can shield them with your body. As a reaction, you switch the target of the attack to yourself, using your own AC to determine if the attack hits and taking damage if it does.",
	action: [["reaction", "Guardian (foil opportunity attack)"], ["reaction", "Guardian (take attack for ally)"]],
};

FeatsList["hellfire channeler"] = {
	name: "Hellfire Channeler",
	source: [["CotO", 906]],
	description: "When I cast a spell that deals fire damage, I can turn half of its total damage into hellfire. Creatures can't reduce this half, even with fire resistance or immunity, but devils are immune to hellfire.",
	descriptionFull: "Hellfire courses through your veins, and you can channel it into your fire spells for devastating effect against creatures who would otherwise be unharmed." + "\n \u2022 Whenever you cast a spell that deals fire damage, you can substitute hellfire damage for half of the total damage dealt. Creatures cannot reduce this half of the damage even if they have resistance or immunity to fire damage, however, devils are immune to hellfire.",
	prerequisite: "The ability to cast at least one spell",
	prereqeval: function (v) { return v.isSpellcaster; },
};

FeatsList["mounted charger"] = {
	name: "Mounted Charger",
	source: [["CotO", 906]],
	description: "While mounted and not incapacitated: I have adv. on melee attacks vs. unmounted creatures smaller than my mount. When my mount Dashes and I hit with a melee attack that round, it deals +1d6 damage. I have no disadv. for attacking with a lance within 5 ft.",
	descriptionFull: "You are a master of charging into the fray on your mount. While you are mounted and aren't incapacitated, you gain the following benefits:" + "\n \u2022 You have advantage on melee attack rolls against any unmounted creatures that are smaller than your mount." + "\n \u2022 When your mount takes a dash action, and you hit a creature with a melee attack in the same round, your attack deals an additional 1d6 damage." + "\n \u2022 When wielding a lance, you don't have disadvantage when attacking a target within 5 feet of you.",
};

FeatsList["scourge of the undead"] = {
	name: "Scourge of the Undead",
	source: [["CotO", 906]],
	description: "I have advantage on saving throws against necromancy spells and against being charmed, frightened, or possessed by undead. My weapon attacks score a critical hit on a roll of 19 or 20 against undead.",
	descriptionFull: "You gain powers to resist and punish the living dead." + "\n \u2022 You gain advantage on saving throws against necromancy spells or being charmed, frightened, or possessed by undead creatures." + "\n \u2022 Your weapon attacks score a critical hit on a roll of 19 or 20 against undead creatures.",
	savetxt: { adv_vs: ["necromancy spells", "charmed/frightened/possessed by undead"] },
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (!v.isSpell && !v.isDC) fields.Description += (fields.Description ? '; ' : '') + 'Crit on 19-20 vs. undead';
			},
			"My weapon attacks score a critical hit on a roll of 19 or 20 against undead creatures.",
		],
	},
};

FeatsList["shadowcaster"] = {
	name: "Shadowcaster",
	source: [["CotO", 907]],
	description: "The DC to end or dispel my illusion spells, or to interrupt me casting one, is 13 + the spell's level. My illusion spells last twice as long. When I cast an illusion spell, I can expend an extra spell slot of the same level to give its save, or the Investigation check to discern it, disadvantage.",
	descriptionFull: "You can infuse your illusion spells with the essence of shadows, making them more persistent and less resistible." + "\n \u2022 The DC to end or dispel your illusion spell or interrupt you in casting an illusion spell is 13 + your spell's level." + "\n \u2022 The duration of your illusion spells is doubled." + "\n \u2022 You can spend an extra spell slot of the same spell level when you cast an illusion spell. The saving throw against your spell or the Intelligence (Investigation) skill check to discern your spell is made with a disadvantage.",
	prerequisite: "The ability to cast at least one spell",
	prereqeval: function (v) { return v.isSpellcaster; },
};

FeatsList["spell tattoo"] = {
	name: "Spell Tattoo",
	source: [["CotO", 907]],
	description: "I have a magic tattoo holding a 1st-level spell I can cast (a day of work and 100 gp to imprint). I can cast that spell from the tattoo as a bonus action. I regain the ability to do so when I finish a long rest.",
	descriptionFull: "You can create a tattoo etched into your skin with magically treated ink and infused with a spell that you can cast. The tattoo is drawn in a design that resembles the specific spell placed within it, which must be of 1st level. It takes a day of work to imprint the tattoo and costs 100 gold pieces for the material components. You gain the following benefit:" + "\n \u2022 You can cast the spell weaved into the tattoo as a bonus action. You regain the ability to cast the spell when you finish a long rest.",
	prerequisite: "The ability to cast at least one 1st-level spell",
	prereqeval: function (v) { return v.isSpellcaster; },
	spellcastingBonus: [{
		name: "Spell Tattoo (1st-level)",
		level: [1, 1],
		firstCol: "oncelr",
	}],
	spellcastingAbility: "class",
};

FeatsList["stern justicar"] = {
	name: "Stern Justicar",
	source: [["CotO", 907]],
	description: "I gain proficiency in Investigation, or expertise if I'm already proficient. I have advantage on Intelligence (Investigation) checks to disbelieve illusions. [+1 Intelligence]",
	descriptionFull: "You have seen all the dirty little tricks, making you hard to fool. You gain the following benefits:" + "\n \u2022 Increase your Intelligence score by 1, to a maximum of 20." + "\n \u2022 You gain proficiency in the Investigation skill. If you are already proficient in the skill, you add double your proficiency bonus to checks you make with it." + "\n \u2022 You gain advantage on Intelligence (Investigation) checks to disbelieve illusions.",
	scores: [0, 0, 0, 1, 0, 0],
	skills: [["Investigation", "increment"]],
};

FeatsList["trap engineer"] = {
	name: "Trap Engineer",
	source: [["CotO", 907]],
	description: "To deduce traps' workings, I'm proficient in Investigation (expertise if already proficient). To detect traps, I'm proficient in Perception (expertise if already proficient). I'm proficient with artisan's (engineering) or thieves' tools and can use them to disarm traps (double bonus if already proficient).",
	descriptionFull: "You can easily detect and disarm traps using your vast understanding of their workings and mechanical parts. You gain the following benefits:" + "\n \u2022 You gain proficiency in the Investigation skill to deduce the workings of traps. If you are already proficient in the skill, you add double your proficiency bonus to checks you make with it for this purpose." + "\n \u2022 You gain proficiency in the Perception skill to detect traps. If you are already proficient in the skill, you add double your proficiency bonus to checks you make with it for this purpose." + "\n \u2022 You gain proficiency with the artisan's (engineering) or thieves' tools and can use them as part of a Dexterity check to disarm traps. If you are already proficient with them, you add double your ability bonus to checks you make with them for this purpose.",
	toolProfs: [["Thieves' tools or artisan's tools (engineering)", 1]],
};
