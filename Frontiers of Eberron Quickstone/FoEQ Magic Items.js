var iFileName = "FoEQ Magic Items [Frontiers of Eberron Quickstone].js";
RequiredSheetVersion("24.0.0");
/*	-INFORMATION-
	Subject:	Magic Items
	Effect:		Adds the 37 magic items from chapter 5 of "Frontiers of Eberron: Quickstone"
				(Keith Baker & Imogen Gingell, 2024) to the 5.5e (2024) MPMB character sheet:
				Frontier Magic Items, Fiendish Treasures, Symbionts, and Treasures of Droaam.
	Remarks:	Import "FoEQ Spells.js" too: Shock and Ore uses Earth Tremor and the
				Quickstone Whisperer uses Mold Earth.
				Trapper's Teeth and the Barghest Collar are meant for the Worg from "FoEQ Species.js".
	Sheet:		v24.0.0 and later (2024 rules)
*/

SourceList["FoEQ"] = {
	name: "Frontiers of Eberron: Quickstone",
	abbreviation: "FoE:Q",
	abbreviationSpellsheet: "Q",
	group: "Eberron",
	campaignSetting: "Eberron",
};

// ================================================================ Frontier Magic Items
MagicItemsList["beggar's wisdom"] = {
	name: "Beggar's Wisdom",
	source: [["FoEQ", 175]],
	type: "wondrous item",
	rarity: "common",
	description: "As a Magic action while holding this book of Beggar Dane's proverbs, I declare a task I want help with. The book opens to a relevant quip, and I add 1d4 to my next ability check within 1 minute. Once used, I can't benefit from any copy of Beggar's Wisdom until the next dawn.",
	descriptionFull: "The wit and wisdom of Beggar Dane is considered to be one of the national treasures of Breland. This small leatherbound book is a comprehensive, enchanted edition of his proverbs and advice. As a Magic action while holding this book, you can declare your desire for assistance with a particular task, causing the book to open to a page containing a quip or mote of wisdom that is strangely relevant to the situation at hand. You add 1d4 to the next ability check you make within the next minute. Once this property is used, you cannot benefit from any copy of Beggar's Wisdom until the next dawn.",
	usages: 1,
	recovery: "dawn",
	action: [["action", ""]],
};

MagicItemsList["daff's wonderful draught"] = {
	name: "Daff's Wonderful Draught",
	source: [["FoEQ", 175]],
	type: "potion",
	rarity: "uncommon",
	description: "As a Bonus Action, I drink this or administer it to a creature within 5 ft. The drinker rolls a d6. 1-3: regain 4d4+4 HP. 4: Detect Thoughts (DC 13) for 1 min (conc). 5: Haste for 1 min (conc). 6: DC 13 Wis save or Tasha's Hideous Laughter for 1 min.",
	descriptionFull: [
		"Daff d'Jorasco's eclectic style of medicine produces similarly eclectic brews. This potion is a magic item. As a Bonus Action, you can drink it or administer it to another creature within 5 feet of yourself. The creature that drinks this potion must roll on the following table to determine the effect:",
		[
			["d6", "Effect"],
			["1-3", "You regain 4d4 + 4 Hit Points."],
			["4", "You gain the effects of the Detect Thoughts spell for 1 minute or until you lose your Concentration. The save DC is 13."],
			["5", "You gain the effects of the Haste spell for 1 minute or until you lose your Concentration."],
			["6", "You must succeed on a DC 13 Wisdom saving throw or suffer the effects of the Tasha's Hideous Laughter spell for 1 minute."],
		],
	],
	action: [["bonus action", "Drink/Administer Daff's Draught"]],
	allowDuplicates: true,
};

MagicItemsList["dry spell"] = {
	name: "Dry Spell",
	source: [["FoEQ", 175]],
	type: "scroll",
	rarity: "rare",
	description: "As a Magic action, I can use this scroll to cast Control Water (DC 15) without Material components. Water manipulated by the spell is destroyed when the spell ends. The scroll then crumbles to dust; if the casting is interrupted, the scroll is not lost.",
	descriptionFull: [
		"This desiccated Spell Scroll seems to draw the moisture from your fingertips. Its cipher is ineffable, and while its meaning becomes clear as you read the runes, clarity slips away should you try to transcribe it.",
		"As a Magic action, you can use the scroll to cast Control Water without providing any Material components. The spell save DC is 15. In addition to the usual effects of the Control Water spell, any water manipulated by the spell is destroyed when the spell ends. Once the spell is cast, the words on the scroll fade, and it crumbles to dust. If the casting is interrupted, the scroll is not lost.",
	],
	spellcastingBonus: [{
		name: "Dry Spell",
		spells: ["control water"],
		selection: ["control water"],
		firstCol: "oncelr",
	}],
	fixedDC: 15,
	spellChanges: {
		"control water": {
			changes: "Cast from the Dry Spell scroll (DC 15): any water manipulated by the spell is destroyed when it ends. The scroll is used up once the spell is cast.",
		},
	},
	allowDuplicates: true,
};

MagicItemsList["duelist's scorecard"] = {
	name: "Duelist's Scorecard",
	source: [["FoEQ", 176]],
	type: "wondrous item",
	rarity: "common",
	description: "When I write a creature's name in one of the 5 spaces of this paper table, it shuffles to show its duelist ranking among the others named, based on duels won in the past year. Once all spaces are filled, I can't reveal another ranking for 1 week, when all names are magically erased.",
	descriptionFull: "This scrap of paper bears a table with space for five names. If you write a creature's name in one of the blank spaces on the table, it will shuffle the text to show their ranking as a duelist relative to all the other individuals named on the table. This appears to be calculated based on the number of duels the named individuals have won over the past year. The source of these scorecards and the rankings remains a mystery, but it appears to be linked to the Infinite Archive of Daanvi. Once all the spaces on the scorecard are filled, you cannot reveal the ranking of another name for 1 week, when all the names are magically erased.",
};

MagicItemsList["flashdraw wand"] = {
	name: "Flashdraw Wand",
	source: [["FoEQ", 176]],
	type: "wand",
	rarity: "uncommon",
	attunement: true,
	description: "While attuned to this wand, I can't be Surprised. Whenever I roll Initiative, I can draw the wand (no action required). If I do, I add 1d4 to my Initiative and all creatures within 5 ft of me take 1 Lightning damage.",
	descriptionFull: "This delicate Wand hums with bound potential, and seems drawn to your fingers. While attuned to it, you cannot be Surprised. Additionally, whenever you roll Initiative you can choose to immediately draw this wand (no action required). If you do so, you can roll 1d4 and add the total to your Initiative score, and all creatures within 5 feet of you take 1 Lightning damage.",
	savetxt: { immune: ["surprised"] },
};

MagicItemsList["jury's squeaky wheel"] = {
	name: "Jury's Squeaky Wheel",
	source: [["FoEQ", 176]],
	type: "shield",
	rarity: "uncommon",
	attunement: true,
	description: "This unique wagon-wheel shield was made by Jury d'Cannith. As a Bonus Action while holding it, I can give temporary HP equal to my level to the Humanoid I can see within 60 ft that has the fewest HP (I choose between ties).",
	descriptionFull: [
		"This magic Shield resembles a wooden wagon wheel. Writing inscribed on its inner rim indicates the shield was crafted by Jury d'Cannith, Quickstone's premier artificer, to prove a point to her wife.",
		"As a Bonus Action while holding this shield, you can grant Temporary Hit Points equal to your level to the humanoid creature you can see within 60 feet of yourself that has the fewest Hit Points. If creatures you can see within range are tied for the fewest Hit Points, you can choose which of those creatures gains the Temporary Hit Points.",
	],
	shieldAdd: ["Jury's Squeaky Wheel", 2, 6],
	action: [["bonus action", ""]],
};

MagicItemsList["lightning runner"] = {
	name: "Lightning Runner",
	source: [["FoEQ", 176]],
	type: "wondrous item",
	rarity: "uncommon",
	description: "This 10x10-ft platform levitates 5 ft up while within 20 ft of lightning rail conductor stones and carries up to 2000 lb. As a Magic action, a creature touching its pump can expend a spell slot (Mark of Passage: no slot) to move it along the track at 30 ft for 1 hour; a Magic action stops it. It pushes lighter obstacles ahead of it.",
	descriptionFull: [
		"This 10-foot-wide, 10-foot-long, 6-inch-thick platform of wood and steel levitates 5 feet off the ground and remains horizontal so long as it is within 20 feet of an operational track of lightning rail conductor stones. The platform can carry up to 2000 pounds. If it becomes overloaded, it drops to the ground, unable to levitate.",
		"The platform is equipped with a 'pump' in its center that can be used to move it along the track of conductor stones. As a Magic action, a creature touching the pump can expend a spell slot of 1st-level or higher to cause the platform to continuously move either forwards or backwards along the conductor stone track at a speed of 30 feet. A creature with the Mark of Passage does not need to expend a spell slot to cause the platform to move.",
		"Once moving, the platform will move in the chosen direction for one hour, or until a creature touching the pump uses a Magic action to cause the platform to stop. If stopped in this way, a creature must expend another spell slot as a Magic action to start the platform moving again.",
		"If the platform encounters an obstacle while moving, it will continue to push against the obstacle unless stopped with a Magic action. Obstacles that weigh less than the total weight of the platform and its cargo will be pushed in front of the platform.",
	],
};

MagicItemsList["misthaven miscellany"] = {
	name: "Misthaven Miscellany",
	source: [["FoEQ", 176]],
	type: "wondrous item",
	rarity: "common",
	description: "When I reach into this unique embroidered pouch of the Merchant of Misthaven, I can pull out a random trinket (PHB trinket table or another of my choice). A trinket pulled from the pouch disappears when I pull out another.",
	descriptionFull: "This small embroidered pouch is said to contain the cast-off goods discarded by the Merchant of Misthaven, an archfey of Thelanis. When you reach into the pouch, you can pull out a random trinket (see page 46 of the 2024 version of the fifth edition Player's Handbook or any other random trinket table of your choice). A trinket pulled from this pouch disappears when you pull another trinket from the pouch.",
};

MagicItemsList["quickstone boomstick"] = {
	name: "Quickstone Boomstick",
	source: [["FoEQ", 176]],
	type: "rod",
	rarity: "uncommon",
	attunement: true,
	description: "When I cast a spell of 1st level or higher with this Rod as my focus, I can release a thunderous burst: all creatures within 5 ft of me (including me) make a Con save vs. my spell save DC or take 1d4 Thunder damage per spell level and are Deafened until the end of their next turn.",
	descriptionFull: "Whenever you cast a spell of 1st-level or higher using this Rod as a Spellcasting Focus, you can choose to release its power in a thunderous burst. All creatures within 5 feet of you (including you) must make a Constitution saving throw against your spell save DC. On a failed save, affected creatures take 1d4 Thunder damage for each level of the spell you cast, and are Deafened until the end of their next turn.",
};

MagicItemsList["sandstorm staff"] = {
	name: "Sandstorm Staff",
	source: [["FoEQ", 176]],
	type: "staff",
	rarity: "uncommon",
	attunement: true,
	description: "Magic Quarterstaff; 10 charges, regains 1d6+4 at dawn. When I cast a spell with it as my focus, I can expend 1 charge for +1 to spell attacks for that spell; this creates a 5-ft dust vortex in my space. At the start of my turns, each vortex moves 5 ft randomly on a d20 roll of 11+, or vanishes. Creatures starting their turn within 5 ft of a vortex: Con save vs. my spell DC or 1d4 Bludgeoning and Blinded until end of turn.",
	descriptionFull: [
		"Many of the discarded weapons of the Last War have found their way into the hands of the people of the Barrens. This sliver of a broken Siege Staff can deliver a powerful punch when it needs to, but ejects an exhaust of swirling dust when exerted.",
		"This staff can be wielded as a magic Quarterstaff. The staff has 10 charges and regains 1d6 + 4 expended charges daily at dawn.",
		"When you cast a spell using this Staff as a Spellcasting Focus, you can expend 1 charge to gain a +1 bonus to all spell attack rolls you make for that spell. If you do so, the staff conjures a 5-foot diameter vortex of dust in your space. At the start of each of your turns, roll a d20 for each dust vortex the staff has created. On a roll of 11 or higher, the dust vortex moves 5 feet in a random direction. On a roll of 10 or less, the dust vortex disappears.",
		"Any creature that starts its turn within 5 feet of any of the dust vortexes must make a Constitution saving throw against your spell save DC. On a failed save, an affected creature takes 1d4 Bludgeoning damage and is Blinded until the end of its turn.",
	],
	usages: 10,
	recovery: "dawn",
	additional: "regains 1d6+4",
	weaponOptions: [{
		baseWeapon: "quarterstaff",
		regExpSearch: /^(?=.*sandstorm)(?=.*staff).*$/i,
		name: "Sandstorm Staff",
		source: [["FoEQ", 176]],
		isMagicWeapon: true,
		selectNow: true,
	}],
};

MagicItemsList["sarkaas' gladrags"] = {
	name: "Sarkaas' Gladrags",
	source: [["FoEQ", 177]],
	type: "wondrous item",
	rarity: "common",
	description: "As a Bonus Action while wearing this unique cloak, I speak its command word to turn my outfit into fine clothing suited to the culture of one creature I can see. It can only be clothing, and copies of magical clothing don't gain their properties.",
	descriptionFull: [
		"Deven Sarkaas of Littlehand Haberdashers in Quickstone knows all too well how important it is to look one's best ... and how 'best' can be very different depending on who (or what) you're meeting with. Deven stitched this fine cloak and sent it to Graywall to be enchanted, only to lose track of the garment on the return journey.",
		"As a Bonus Action while wearing the cloak, you can speak its command word to transform your outfit into finely crafted garments appropriate to the culture of one creature of your choice that you can see. Regardless of its appearance, the outfit can't be anything but clothing. Although it can duplicate the look of other magical clothing, the outfit doesn't gain its magical properties.",
	],
	action: [["bonus action", ""]],
};

MagicItemsList["scale of kethelrax"] = {
	name: "Scale of Kethelrax",
	source: [["FoEQ", 177]],
	type: "weapon (dagger)",
	rarity: "uncommon",
	attunement: true,
	description: "While holding this Dagger, I can use it as a Spellcasting Focus. I can cast Fire Bolt as a Magic action, using Int, Wis, or Cha (chosen when I attune). When I hit with a weapon attack using it, I can deal Fire damage instead of Piercing.",
	descriptionFull: [
		"This Dagger is said to have been created by Kethelrax the Cunning, the kobold warlord of Shaarat Kol. Its short, crimson blade resembles a red dragon's scale, and tiny flames dance along its edge.",
		"While you are holding this Dagger, you can use it as a Spellcasting Focus for your spells. Additionally, you can cast Fire Bolt as a Magic action, using Intelligence, Wisdom, or Charisma (you choose when you Attune to the dagger) as the spellcasting ability.",
		"Whenever you hit with a weapon attack using this Dagger, you can choose to deal Fire damage instead of Piercing damage.",
	],
	spellcastingAbility: [4, 5, 6],
	spellcastingBonus: [{
		name: "Scale of Kethelrax",
		spells: ["fire bolt"],
		selection: ["fire bolt"],
		firstCol: "atwill",
	}],
	weaponOptions: [{
		baseWeapon: "dagger",
		regExpSearch: /^(?=.*scale)(?=.*kethelrax).*$/i,
		name: "Scale of Kethelrax",
		source: [["FoEQ", 177]],
		description: "Finesse, light, thrown; Nick; Can deal Fire instead of Piercing",
		isMagicWeapon: true,
		selectNow: true,
	}],
};

MagicItemsList["shock and ore"] = {
	name: "Shock and Ore",
	source: [["FoEQ", 177]],
	type: "weapon (war pick)",
	rarity: "rare",
	attunement: true,
	description: "This unique pair of War Picks is one item for Attunement. While wielding both: they have the Light property and +1 to attack and damage; they share 3 charges (regain 1d3 at dawn). On a melee hit with Shock, I can expend 1 charge as a Bonus Action for +2d8 Lightning and the target can't take Reactions until its next turn. On a melee hit with Ore, I can expend 1 charge to cast Earth Tremor as a Reaction centered on the target.",
	descriptionFull: [
		"This pair of rough and ready War Picks are said to have been created by the first miners to quarry quickstone in the Barrens. They have long been passed around as heirlooms and rewards. These magical picks are a single magic item for the purposes of Attunement.",
		"You gain the following benefits while wielding both picks:",
		" • The picks have the Light weapon property.",
		" • You gain a +1 bonus to attack and damage rolls made with the picks.",
		" • The picks have 3 charges, which they share. They regain 1d3 expended charges daily at dawn.",
		" • When you hit a target with a Melee attack using Shock, you can expend 1 charge as a bonus action to deal an additional 2d8 Lightning damage. A creature affected by this damage can't take Reactions until the start of its next turn.",
		" • When you hit a target with a Melee attack using Ore, you can expend 1 charge to cast Earth Tremor as a Reaction, centered on the target.",
	],
	usages: 3,
	recovery: "dawn",
	additional: "regains 1d3",
	action: [["bonus action", "Shock (+2d8 Lightning)"], ["reaction", "Ore (Earth Tremor)"]],
	spellcastingBonus: [{
		name: "Ore",
		spells: ["earth tremor"],
		selection: ["earth tremor"],
		firstCol: "1",
	}],
	weaponOptions: [{
		baseWeapon: "war pick",
		regExpSearch: /^(?=.*shock)(?!.*ore).*$/i,
		name: "Shock (war pick)",
		source: [["FoEQ", 177]],
		description: "Light (with Ore); Versatile (1d10); Mastery: Sap; 1 charge: +2d8 Lightning, no Reactions",
		modifiers: [1, 1],
		isMagicWeapon: true,
		selectNow: true,
	}, {
		baseWeapon: "war pick",
		regExpSearch: /^(?=.*\bore\b)(?!.*shock).*$/i,
		name: "Ore (war pick)",
		source: [["FoEQ", 177]],
		description: "Light (with Shock); Versatile (1d10); Mastery: Sap; 1 charge: Earth Tremor on target",
		modifiers: [1, 1],
		isMagicWeapon: true,
		selectNow: true,
	}],
};

MagicItemsList["stonebane weapon"] = {
	name: "Stonebane Weapon",
	source: [["FoEQ", 178]],
	type: "weapon (any melee)",
	rarity: "uncommon",
	description: "This byeshk weapon ignores Resistance to nonmagical Bludgeoning, Piercing, and Slashing damage against creatures made of stone, with stone-like natural armor (like gargoyles), or Petrified. When I hit an Aberration with it, it takes an extra 1d6 damage of the weapon's type and can't regain HP until the start of my next turn.",
	descriptionFull: [
		"This weapon was masterfully crafted by artificers of the ancient Dhakaani empire to combat the minions of the daelkyr Orlassk. It is forged from byeshk, and does not corrode or weather with time.",
		"Although stonebane weapons are not inherently magical, this weapon ignores Resistance to nonmagical Bludgeoning, Piercing, and Slashing damage when used against creatures made of stone, creatures with stone-like natural armor (such as Gargoyles), and Petrified creatures.",
		"As with other byeshk weapons, this weapon is especially effective against Aberrations. Whenever you hit an Aberration with this weapon, the target takes an extra 1d6 damage of the weapon's type, and it can't regain Hit Points until the start of your next turn.",
	],
	allowDuplicates: true,
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: "prefix",
		descriptionChange: ["replace", "weapon"],
		excludeCheck: function (inObjKey, inObj) {
			return !(/melee/i).test(inObj.range);
		},
	},
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (v.isMeleeWeapon && /stonebane/i.test(v.WeaponTextName)) {
					fields.Description += (fields.Description ? "; " : "") + "Ignores nonmagical resist. of stone crea; +1d6 vs. Aberrations, no healing until my next turn";
				}
			},
			'If I include the word "Stonebane" in the name of a melee weapon, it gets the Stonebane properties added to its description.',
		],
	},
};

MagicItemsList["three-faced coin"] = {
	name: "Three-Faced Coin",
	source: [["FoEQ", 178]],
	type: "wondrous item",
	rarity: "common",
	description: "When flipped, this gold piece lands on one of three faces (Kol Korran, Onatar, or Kol Turrant). Once per dawn, I can will it to land on the face of my choice. If I've never used one before, I must spend a Short Rest studying it to learn how. It returns to two faces when next touched.",
	descriptionFull: [
		"This gold piece appears to be a normal coin, with the crown of Galifar on one side and the Octogram of the Sovereign Host on the other. However, when flipped, it will land with one of three different symbols showing, each corresponding to one of the patrons of the Three Faces of Coin: Kol Korran, Onatar, and Kol Turrant (the Keeper). When you flip the coin, you can will the coin to land displaying a face of your choice. Once this property is used, you cannot do so again until the next dawn.",
		"While this item doesn't require a command word or Attunement, the ability must be consciously triggered; if you've never used a Three-faced coin before, you must spend a Short Rest studying it to learn how to activate it. After being flipped, the coin returns to its usual two faces when a creature next touches it.",
	],
	usages: 1,
	recovery: "dawn",
};

MagicItemsList["thunder coach"] = {
	name: "Thunder Coach",
	source: [["FoEQ", 178]],
	type: "wondrous item",
	rarity: "rare",
	attunement: true,
	prerequisite: "Requires attunement by a creature with the Mark of Passage",
	prereqeval: function (v) { return /passage/i.test(What("Race") + " " + CurrentFeats.known.join(" ")); },
	description: "A 10x40-ft Orien coach. With an attuned Mark of Passage driver concentrating in the driver's seat, four beasts pull it at 10 mph (15 mph on an Orien trade road). Its rear holds an extradimensional cargo space (like a Bag of Holding; standard 20x15x50 ft; holding items can't enter) and its side a normal 10x10x20-ft hold. Archers on top have Half Cover.",
	descriptionFull: [
		"The Thunder Coach is the workhorse of Orien's overland shipping, sometimes referred to as \"galleons of the road.\" A product of the Twelve, it incorporated members of Kundarak, Cannith, and Orien in the design. A typical coach is a 10-foot-wide, 40-foot-long, 15-foot-high (including the wheels) vessel of wood and steel. When pulled by a large team (typically eight tribex), a coach can maintain a speed of up to five miles per hour. However, if someone with the Mark of Passage attunes to the coach and sits in the driver's seat, the full magic of the Thunder Coach comes into play. Under such conditions, four strong beasts can pull the coach at a steady pace of ten miles an hour. If it is moving along an Orien trade road, the effect is further amplified, allowing a top speed of 15 miles per hour. This requires the driver to remain seated and to maintain Concentration, as if casting a spell. However, beyond these limitations, they are capable of conversation and other actions.",
		"The forward fifteen feet of the coach holds a small cabin for up to three crew members. The crew of a coach typically includes one marked driver and two crew members who serve as both guards and cargo haulers. One of these haulers is usually a Vadalis-trained (though unmarked) handler who cares for the beasts. The top of the coach has positions at the front and back where archers or wandslingers can be stationed with Half Cover.",
		"A typical Thunder Coach has two cargo chambers; one magical and one mundane. The back gate of a Thunder Coach opens to grant access to an extradimensional space that functions in the same way as a Bag of Holding. When closed, the gate is typically sealed with an Arcane Lock linked to a password known to the driver. The mouth of the extradimensional space is 10-feet-wide by 10-feet-high. The size of the extradimensional space varies based on the model of the coach; the standard is 20-feet-wide, 15-feet-high, and 50-feet-deep. The system maintaining the extradimensional space takes up the final five feet of the coach.",
		"Objects that produce extradimensional spaces (such as Bags of Holding, Portable Holes, or House Cannith's Crates of Containing) cannot cross the threshold of the rear compartment. For this reason, and to allow the transport of living creatures, the Thunder Coach also has a standard cargo compartment accessed from the side of the vehicle; this space is 10-feet-wide, 10-feet-high, and 20-feet-long.",
	],
};

// ================================================================ Fiendish Treasures
MagicItemsList["brand of tyranny"] = {
	name: "Brand of Tyranny",
	source: [["FoEQ", 180]],
	type: "rod",
	rarity: "very rare",
	attunement: true,
	description: "While holding this Rod, I have +1 to spell attack rolls and spell save DCs. A creature I touch with it must make a DC 15 Cha save or be branded with the mark of Tol Kharash: it subtracts 1d4 from attack rolls and from saves against being Frightened, until the next dawn or Remove Curse or Greater Restoration.",
	descriptionFull: [
		"One end of this heavy, black iron Rod glows as if hot. Rather than burning red and orange, it shines a sickly shade of purple.",
		"While holding this Rod, you gain a +1 bonus to spell attack rolls and to the saving throw DCs of your spells.",
		"Whenever you touch a creature with this Rod, that creature must succeed on a DC 15 Charisma saving throw or be branded with the mark of Tol Kharash, the overlord known as the Horned King. Whenever a branded creature makes an attack roll or a saving throw against being Frightened, the creature must roll a d4 and subtract the number rolled from the attack roll or saving throw. The brand lasts until the next dawn or it is removed with Remove Curse or Greater Restoration.",
	],
	calcChanges: {
		spellCalc: [
			function (type, spellcasters, ability) {
				if (type !== "prepare") return 1;
			},
			"While holding the Brand of Tyranny, I have a +1 bonus to spell attack rolls and to the saving throw DCs of my spells.",
		],
	},
};

MagicItemsList["demonglass weapon"] = {
	name: "Demonglass Weapon",
	source: [["FoEQ", 180]],
	type: "weapon (any simple or martial)",
	rarity: "rare",
	attunement: true,
	description: "I have a +1 bonus to attack and damage rolls made with this magic weapon, inlaid with a demonglass shard. On a Critical Hit, the target is Frightened of me until the end of its next turn, and I gain Advantage on saving throws until the end of my next turn.",
	descriptionFull: [
		"A demonglass shard is inlaid into this weapon, granting it magical properties. Though the fiendish presence embedded within cannot speak directly to its wielder, its presence is keenly felt by those whose blood it spills.",
		"You have a +1 bonus to attack and damage rolls made with this magic weapon. On a Critical Hit, the target is Frightened of you until the end of its next turn, and you gain Advantage on saving throws until the end of your next turn.",
	],
	allowDuplicates: true,
	chooseGear: {
		type: "weapon",
		prefixOrSuffix: "prefix",
		descriptionChange: ["replace", "weapon"],
		excludeCheck: function (inObjKey, inObj) {
			return !(/simple|martial/i).test(inObj.type);
		},
	},
	calcChanges: {
		atkAdd: [
			function (fields, v) {
				if (!v.theWea.isMagicWeapon && v.isSimpleOrMartial && /demonglass/i.test(v.WeaponTextName)) {
					v.theWea.isMagicWeapon = true;
					fields.Description = fields.Description.replace(/(, |; )?Counts as magical/i, "");
					fields.Description += (fields.Description ? "; " : "") + "On crit: target Frightened, I get Adv. on saves (until next turns)";
				}
			},
			'If I include the word "Demonglass" in the name of a simple or martial weapon, it will be treated as a Demonglass Weapon: +1 to hit and damage, and on a critical hit the target is Frightened of me and I gain Advantage on saves.',
		],
		atkCalc: [
			function (fields, v, output) {
				if (v.isSimpleOrMartial && /demonglass/i.test(v.WeaponTextName)) {
					output.magic = v.thisWeapon[1] + 1;
				}
			}, "",
		],
	},
};

MagicItemsList["demonglass orb"] = {
	name: "Demonglass Orb",
	source: [["FoEQ", 180]],
	type: "wondrous item",
	rarity: "rare",
	attunement: true,
	description: "When I cast a Divination spell with this Orb as my focus, I can roll 1 to 4 d6 (chosen before the DM reveals the result) and take that much Necrotic damage, which can't be reduced. One affected creature's saving throw is reduced by 1 for each d6 rolled.",
	descriptionFull: [
		"Red and black flames flicker behind the rough cut facets of this heavy demonglass shard. Memories of the Ages of Demons are bound within, and spellcasters who dare channel their magic through it find themselves and their targets visited by visions of that terrible past.",
		"Whenever you cast a Divination spell using this Orb as a Spellcasting Focus, you can give up some of your life force to reduce the saving throw of one creature affected by your spell. Roll 1 to 4 d6s; the resulting total is how much Necrotic damage you take. This damage can't be reduced in any way. The target has its saving throw reduced by 1 for each d6 of damage you take. You must decide how many dice to roll before the DM says whether the target succeeds or fails.",
	],
};

MagicItemsList["kharash's promise"] = {
	name: "Kharash's Promise",
	source: [["FoEQ", 180]],
	type: "wondrous item (instrument)",
	rarity: "artifact",
	attunement: true,
	description: "Demonglass warhorn of Tol Kharash. While holding it: +3 to spell attacks and save DCs of my Bard spells. While attuned I can't be Charmed or Frightened; a creature targeting me with such magic takes 4d10 Psychic. Its blast is heard within 1 mile. Once per 13 days as a Magic action when I blow it, one creature that can hear it makes a DC 20 Cha save or loses 1 max HP at the start of each of its turns until it dies, I die, we're on different planes, or Wish ends it; it can Bonus Action teleport to within 5 ft of me. Random properties: 2 minor and 1 major beneficial, 2 minor detrimental.",
	descriptionFull: [
		"Tol Kharash, the Horned King, overlord of tyranny, demands that his minions revel in domination, fear, and the suffering of the downtrodden. During his campaigns in the Age of Demons, Tol Kharash shaped an artifact that would announce his coming across the Barrens; a harbinger of cruelty.",
		"Kharash's Promise is a 3-foot long warhorn forged of demonglass and black iron. A trickle of boiling blood constantly drips from its widest end. While holding this Horn, you gain a +3 bonus to spell attack rolls and to the saving throw DCs of your Bard spells.",
		"***Random Properties***. This Artifact has the following random properties, which you can determine by rolling on the tables in the \"Artifacts\" section of the Dungeon Master's Guide:",
		" • 2 minor beneficial properties",
		" • 1 major beneficial property",
		" • 2 minor detrimental properties",
		"***Surety of Dominance***. While attuned to the warhorn, no creature can assert its influence over you. You cannot be Charmed or Frightened. If a creature targets you with a magical effect that would cause you to be Charmed or Frightened, that creature takes 4d10 Psychic damage.",
		"***Thaumaturgic Clarion***. If you blow Kharash's Promise, the sound it produces can be heard by all creatures within 1 mile.",
		"***Promised End***. As a Magic action when you blow the horn, you can choose one creature that you can see and that can hear the horn to suffer a painful and inevitable end. The target must make a DC 20 Charisma saving throw. On a failed save, the target's Hit Point maximum is reduced by 1 at the start of each of its turns until it dies, you die, you are no longer on the same plane of existence as the target, or the effect is ended with a Wish spell. Once this property is used, you cannot do so again until 13 days have passed.",
		"As a Bonus Action while affected, the target can choose to confront the source of its inevitable end, teleporting to an unoccupied space within 5 feet of you.",
	],
	savetxt: { immune: ["charmed", "frightened"] },
	extraLimitedFeatures: [{
		name: "Kharash's Promise: Promised End",
		usages: 1,
		recovery: "13 days",
	}],
	calcChanges: {
		spellCalc: [
			function (type, spellcasters, ability) {
				if (type !== "prepare" && spellcasters.indexOf("bard") !== -1) return 3;
			},
			"While holding Kharash's Promise, my Bard spells get a +3 bonus to spell attack rolls and saving throw DCs.",
		],
	},
};

// ================================================================ Symbionts
MagicItemsList["ink's aide"] = {
	name: "Ink's Aide",
	source: [["FoEQ", 181]],
	type: "wondrous item",
	rarity: "uncommon",
	attunement: true,
	description: "Unique jellyfish-like symbiont in my ear. 4 charges, regains 1d4 at dawn. As a Magic action, I can expend charges to cast Enhance Ability (2) or Comprehend Languages (1), save DC 15. Symbiotic Nature: it can't be removed and I can't end my Attunement voluntarily; a spell that ends a curse ends the Attunement and it detaches.",
	descriptionFull: [
		"This colorful, jellyfish-like blob has been carefully cultivated by Quickstone's schoolmaster, Tragomir \"Ink\" Narathun, to impart a full curriculum to its host—though he has yet to convince anyone to partake. To attune to this item, you must hold it to one ear for the full Attunement period, during which time its stringy tentacles reach inside your ear canal and secure the aide in place. The symbiont does not impair your hearing while it is attached.",
		"***Spells***. The symbiont has 4 charges. You can use a Magic action to expend 1 or more of its charges to cast one of the following spells (save DC 15) from it: Enhance Ability (2 charges) or Comprehend Languages (1 charge).",
		"The symbiont regains 1d4 expended charges daily at dawn.",
		"***Symbiotic Nature***. The aide can't be removed from you while you're attuned to it, and you can't voluntarily end your Attunement to it. If you're targeted by a spell that ends a curse, your Attunement to the aide ends, and it detaches from your ear.",
	],
	usages: 4,
	recovery: "dawn",
	additional: "regains 1d4",
	fixedDC: 15,
	spellcastingBonus: [{
		name: "2 charges",
		spells: ["enhance ability"],
		selection: ["enhance ability"],
		firstCol: "2",
	}, {
		name: "1 charge",
		spells: ["comprehend languages"],
		selection: ["comprehend languages"],
		firstCol: "1",
	}],
};

MagicItemsList["living stoneskin"] = {
	name: "Living Stoneskin",
	source: [["FoEQ", 182]],
	type: "armor (plate armor)",
	rarity: "very rare",
	attunement: true,
	description: "Plate Armor of carved stone slabs. +1 AC and Resistance to nonmagical Bludgeoning, Piercing, and Slashing damage. If I take 20+ nonmagical B/P/S damage from one roll (after Resistance), I'm Petrified until the end of my next turn. Symbiotic Nature: can't be removed; only a spell that ends a curse ends the Attunement. After each Long Rest, I must feed it half my remaining Hit Dice (round up) or take 1 Exhaustion level.",
	descriptionFull: [
		"This Plate Armor appears to be made of stone slabs carved with alien symbols. It is strangely warm to the touch. To attune to this item, you must wear it for the entire Attunement period, during which the stone plates fuse with your skin.",
		"While wearing this armor, you have a +1 bonus to Armor Class, and you have Resistance to nonmagical Bludgeoning, Piercing, and Slashing damage. Additionally, the armor hardens under extreme impact; if you take 20 or more nonmagical Bludgeoning, Piercing, or Slashing damage from one damage roll (after accounting for your Resistance), you are Petrified until the end of your next turn.",
		"***Symbiotic Nature***. The armor can't be removed from you while you're attuned to it, and you can't voluntarily end your Attunement to it. If you're targeted by a spell that ends a curse, your Attunement to the armor ends, and it detaches from you.",
		"The armor requires fresh blood be fed to it. Immediately after you finish any Long Rest, you must either feed half of your remaining Hit Dice to the armor (round up) or take 1 level of Exhaustion.",
	],
	dmgres: [["Bludgeoning", "Bludg. (nonmagical)"], ["Piercing", "Pierc. (nonmagical)"], ["Slashing", "Slash. (nonmagical)"]],
	armorOptions: [{
		regExpSearch: /^(?=.*living)(?=.*stone ?skin).*$/i,
		name: "Living Stoneskin",
		source: [["FoEQ", 182]],
		type: "heavy",
		ac: 19,
		stealthdis: true,
		strReq: 15,
		weight: 65,
		isMagicArmor: true,
		selectNow: true,
	}],
};

MagicItemsList["orlassk's reach"] = {
	name: "Orlassk's Reach",
	source: [["FoEQ", 182]],
	type: "wondrous item",
	rarity: "artifact",
	attunement: true,
	description: "The lost stone arm of the daelkyr Orlassk. I can speak with Aberrations. Once per dawn as a Magic action, I can cast Dominate Monster (DC 18) on an Aberration. Creatures I touch with my stone fingertips are affected by Flesh to Stone (DC 18; no concentration, can't end it). As a Magic action, stones in a 30-ft Emanation tell me of the past day's events. Only Wish ends the Attunement. Random properties: 2 minor and 1 major beneficial, 2 minor and 1 major detrimental.",
	descriptionFull: [
		"Despite being separated from its original owner, the lost arm of the daelkyr Orlassk can grant its wielder a sliver of the Lord of Stone's magic; enough power to reshape the world. To attune to this symbiont, you must hold it against one of your arms for the full Attunement period, during which time its stone skin softens and envelops your limb.",
		"***Random Properties***. This Artifact has the following random properties, which you can determine by rolling on the tables in the \"Artifacts\" section of the Dungeon Master's Guide:",
		" • 2 minor beneficial properties",
		" • 2 minor detrimental properties",
		" • 1 major beneficial property",
		" • 1 major detrimental property",
		"***Voice of the Daelkyr***. You can speak with any Aberration as if you shared a language.",
		"***Command Aberration***. As a Magic action, you can cast Dominate Monster on an Aberration (save DC 18). Once this property is used, you cannot do so again until the next dawn.",
		"***Petrifying Touch***. The power of the stone shaper flows from you—despite what you may will. Any creature that you touch with your stone fingertips is affected as if you had cast Flesh to Stone (spell save DC 18). You do not need to concentrate on the effect, and you cannot choose to end it.",
		"***Stone Speaking***. As a Magic action, you imbue stones in an immobile 30-foot Emanation with limited sentience, giving them the ability to communicate with you. You can question stones about events in the effects area within the past day, gaining information about creatures that have passed, items that might have been removed from the area, and other circumstances. If an earth elemental or Petrified creature is in the area, you can communicate with it as if you shared a common language, but you gain no magical ability to influence it.",
		"***Greater Symbiotic Nature***. The arm can't be removed from you while you're attuned to it, and you can't voluntarily end your Attunement to it. Your Attunement to the arm can only be ended by a Wish spell.",
	],
	fixedDC: 18,
	spellcastingBonus: [{
		name: "Command Aberration",
		spells: ["dominate monster"],
		selection: ["dominate monster"],
		firstCol: "onceday",
	}, {
		name: "Petrifying Touch",
		spells: ["flesh to stone"],
		selection: ["flesh to stone"],
		firstCol: "atwill",
	}],
	spellChanges: {
		"dominate monster": {
			changes: "Using Orlassk's Reach, I can only target an Aberration (DC 18), once per dawn.",
		},
		"flesh to stone": {
			time: "Touch",
			range: "Touch",
			duration: "Special",
			changes: "Petrifying Touch: any creature I touch with my stone fingertips is affected as if by Flesh to Stone (DC 18). I don't concentrate on it and can't end it.",
		},
	},
	action: [["action", "Stone Speaking"]],
};

MagicItemsList["quickstone whisperer"] = {
	name: "Quickstone Whisperer",
	source: [["FoEQ", 183]],
	type: "wondrous item",
	rarity: "uncommon",
	attunement: true,
	description: "Marble torc symbiont. As a Magic action, I can switch a 5-ft cube of quickstone between its soft and wet forms, or permanently fix it. I can use it to cast Mold Earth, and Meld into Stone once per dusk. Symbiotic Nature: can't be removed and I can't end Attunement; a spell that ends a curse ends the Attunement and it uncoils.",
	descriptionFull: [
		"This ancient, heavy marble torc is strangely warm to the touch. Though it resembles stone jewelry, the torc is in fact a simple symbiont which grants a limited form of control over earth and the ability to manipulate quickstone without the usual rituals. To attune to it, you must wear it around your neck for the full Attunement period, during which time it coils around your throat like a snake.",
		"While wearing the torc, you can use a Magic action to transform a 5-foot cube of quickstone between its soft and wet forms, or irreversibly change it into its fixed form.",
		"***Spells***. As an Action, you can use the symbiote to cast Mold Earth or Meld into Stone. Once you use the torc to cast Meld into Stone, the spell can't be cast in this way until the next dusk.",
		"***Symbiotic Nature***. The torc can't be removed from you while you're attuned to it, and you can't voluntarily end your Attunement to it. If you're targeted by a spell that ends a curse, your Attunement to the torc ends, and it uncoils from around your neck.",
	],
	spellcastingBonus: [{
		name: "At will",
		spells: ["mold earth"],
		selection: ["mold earth"],
		firstCol: "atwill",
	}, {
		name: "Once per dusk",
		spells: ["meld into stone"],
		selection: ["meld into stone"],
		firstCol: "onceday",
	}],
	action: [["action", "Shape Quickstone"]],
};

// ================================================================ Treasures of Droaam
MagicItemsList["barghest collar"] = {
	name: "Barghest Collar",
	source: [["FoEQ", 183]],
	type: "wondrous item",
	rarity: "rare",
	attunement: true,
	prerequisite: "Requires attunement by a Worg",
	prereqeval: function (v) { return /worg/i.test(CurrentRace.known); },
	description: "As a Bonus Action when I bark its command word, I can change from my worg form into a goblin form of my chosen appearance. While transformed, I'm Small and lose my Quadruped and Bite traits; my statistics don't otherwise change. Up to 4 hours of transformation (minimum 1 min each); regains 2 hours for every 12 hours unused.",
	descriptionFull: [
		"As a Bonus Action when you bark the command word, you can transform from your worg form into a goblin form with your choice of physical characteristics, including age, sex, skin color, hair color, and voice. While transformed, your size is Small and you lose your Quadruped and Bite traits. Otherwise, your statistics don't change.",
		"You can maintain the transformation for up to 4 hours, all at once or in several shorter periods, each one using a minimum of 1 minute of the duration. The collar regains 2 hours of transformation time for every 12 hours it isn't in use.",
	],
	action: [["bonus action", ""]],
	extraLimitedFeatures: [{
		name: "Barghest Collar (hours of goblin form)",
		usages: 4,
		recovery: "2h/12h",
	}],
};

MagicItemsList["cazhaak eyeblinders"] = {
	name: "Cazhaak Eyeblinders",
	source: [["FoEQ", 183]],
	type: "wondrous item",
	rarity: "uncommon",
	description: "While wearing this blindfold, I see normally and can't be Blinded by magical effects, but I can't use a Petrifying Gaze trait. When I don it, I can seal it, naming myself or a creature I can see as the seal holder. It can't be removed until that creature speaks a chosen command word, we're at least 1 mile apart, or it dies.",
	descriptionFull: [
		"While wearing this magical blindfold, you can see as if you were not wearing it, and you cannot be Blinded by magical effects. However, if you possess the Petrifying Gaze trait, you cannot use it while you are wearing the blindfold.",
		"When you don the blindfold, you can choose to magically seal it in place by nominating yourself or a creature you can see to hold the seal's power. You cannot remove the blindfold until the creature speaks a chosen command word, you and the creature are at least 1 mile apart, or the creature dies.",
	],
	savetxt: { immune: ["blinded (magical)"] },
};

MagicItemsList["figurine of wondrous power, byeshk worg pack"] = {
	name: "Figurine of Wondrous Power, Byeshk Worg Pack",
	sortname: "Figurine of Wondrous Power (Byeshk Worg Pack)",
	source: [["FoEQ", 183]],
	type: "wondrous item",
	rarity: "very rare",
	description: "Four byeshk worg statuettes. As a Magic action, I speak the command word and throw one or more to points within 60 ft; each becomes a Worg for up to 1 hour that obeys my spoken commands. They are immune to Psychic damage, can't be Charmed or Frightened, and their Bite deals +2d6 vs. Aberrations. A figurine that reverts can't be used again for 7 days.",
	descriptionFull: [
		"This set of four miniature worg statuettes is made from byeshk, a metal that is anathema to Aberrations. Each statuette is small enough to fit in a pocket. If you use a Magic action to speak the command word and throw one of the figurines to a point on the ground within 60 feet of you, the figurine becomes a living Worg for up to 1 hour. You can use one figurine or multiple simultaneously. If the space where a worg would appear is occupied by other creatures or objects, or if there isn't enough space for the worg, the figurine doesn't become a worg.",
		"The worgs are Immune to Psychic damage, cannot be Charmed or Frightened, and their Bite attack deals an additional 2d6 damage against Aberrations.",
		"The worgs are friendly to you and your companions. They understand your languages and obey your spoken commands. If you issue no commands, the worgs defend themselves but take no other actions.",
		"At the end of the duration, the worgs revert to their figurine forms. A worg reverts to a figurine early if it drops to 0 Hit Points or if you use a Magic action to speak the command word again while touching it. When a worg becomes a figurine again, its property can't be used again until 7 days have passed.",
	],
	extraLimitedFeatures: [{
		name: "Byeshk Worg Pack figurines",
		usages: 4,
		recovery: "7 days",
	}],
	action: [["action", "Byeshk Worg Pack (throw/revert)"]],
};

MagicItemsList["gorgon hide mail"] = {
	name: "Gorgon Hide Mail",
	source: [["FoEQ", 184]],
	type: "armor (scale mail)",
	rarity: "uncommon",
	attunement: true,
	description: "This Scale Mail is made from the metallic hide of a gorgon. While wearing it, I have Advantage on saving throws against any magical effect that would cause me to be Restrained or Petrified.",
	descriptionFull: "This suit of Scale Mail is made from the metallic hide of a gorgon. It is particularly valuable to anyone that wishes to visit Cazhaak Draal; while wearing this armor, you have Advantage on saving throws against any magical effect that would cause you to be Restrained or Petrified.",
	savetxt: { adv_vs: ["magical restrained", "magical petrified"] },
	armorOptions: [{
		regExpSearch: /^(?=.*gorgon)(?=.*(hide|mail)).*$/i,
		name: "Gorgon Hide Mail",
		source: [["FoEQ", 184]],
		type: "medium",
		ac: 14,
		stealthdis: true,
		weight: 45,
		selectNow: true,
	}],
};

MagicItemsList["lharvion lens"] = {
	name: "Lharvion Lens",
	source: [["FoEQ", 184]],
	type: "wondrous item",
	rarity: "very rare",
	description: "When I speak its command word, this lens activates for 1 minute. Looking at a creature through it shows ghostly images of every shape it has taken in the last 24 hours, including innate shapechanging and Illusion or Transmutation spells (e.g. Disguise Self, Polymorph), but not mundane disguises. Once used, it can't be used again for 7 days.",
	descriptionFull: "Hags, oni, doppelgangers, and more all spin webs of intrigue in Droaam, and the richest warlords have found ways to ensure their safety against infiltrators. This 4-inch-diameter, dull-gray glass lens is said to have been ground with a stone fallen from the moon Lharvion. When you speak its command word, the lens' power activates for 1 minute. If you look at a creature through the lens while it is active, you see ghostly images of every shape that creature has taken within the last 24 hours. The lens reveals shapes taken using innate magical abilities, as well as Illusion and Transmutation spells such as Disguise Self and Polymorph. It does not reveal mundane disguises. Once this property is used, it cannot be used again until 7 days have passed.",
	usages: 1,
	recovery: "7 days",
};

MagicItemsList["lustrous harpy feather"] = {
	name: "Lustrous Harpy Feather",
	source: [["FoEQ", 184]],
	type: "wondrous item",
	rarity: "common",
	description: "While wearing this feather, when I make a Charisma (Persuasion) check, I can choose to have Advantage on it (no action required). Once used, the feather loses its luster and becomes nonmagical.",
	descriptionFull: "With the right expertise and rituals, a songbird harpy's magic can be suffused throughout her plumage. While wearing this magical feather, you find that people can be much more agreeable—all they need is a little push. When you make a Charisma (Persuasion) check, you can choose to have Advantage on the check (no action required). Once this property is used, the feather loses its luster and becomes nonmagical.",
	allowDuplicates: true,
};

MagicItemsList["mask of the wielder"] = {
	name: "Mask of the Wielder",
	source: [["FoEQ", 184]],
	type: "wondrous item",
	rarity: "rare",
	description: "While wearing this ornate worg mask, I can use my mouth to wield any Melee weapon without the Heavy, Two-Handed, or Reach property. A Versatile weapon wielded this way counts as wielded in one hand.",
	descriptionFull: [
		"Though most worgs prefer to fight with their teeth or steel jaws, there are those that desire to wield a Dhakaani blade against their enemies. This ornate mask is set with magical gems that focus your subconscious thoughts into a subtle form of telekinesis, allowing you greater control over objects you hold in your teeth.",
		"While wearing the mask, you can use your mouth to wield any Melee weapon that does not have the Heavy, Two-Handed, or Reach properties. If you use the mask to wield a weapon that has the Versatile property, you can only wield it as if you were using a single hand.",
	],
};

MagicItemsList["grist cakes"] = {
	name: "Grist Cakes",
	source: [["FoEQ", 184]],
	type: "wondrous item",
	rarity: "common",
	description: "Pack of up to 10 regenerating troll-meat cakes. As a Magic action, a creature eats one to regain 1 HP and be nourished for a day. While at least 1 unspoiled cake remains, the pack regrows 1d6 cakes per day. If I take Fire or Acid damage while carrying it, 1d4 cakes spoil permanently.",
	descriptionFull: [
		"These rations made of troll meat slowly regenerate, promising a long-lasting food supply. A creature can use a Magic action to eat one cake. Eating a cake restores 1 Hit Point, and the cake provides enough nourishment to sustain a creature for one day.",
		"A pack contains a maximum of 10 cakes. So long as at least 1 cake remains uneaten and unspoiled, the pack regenerates 1d6 cakes per day. If you take Fire or Acid damage while carrying a pack of Grist Cakes, 1d4 cakes permanently spoil and will no longer regenerate.",
	],
	usages: 10,
	recovery: "1d6/day",
};

MagicItemsList["minotaur's map"] = {
	name: "Minotaur's Map",
	source: [["FoEQ", 184]],
	type: "wondrous item",
	rarity: "common",
	description: "When I speak the map's command word in the city it was made for, I add twice my Proficiency Bonus to Wisdom (Survival) checks to navigate or track a creature through the city for 1 hour. Then the map crumbles to dust.",
	descriptionFull: "The minotaurs of Droaam have no issues navigating the winding streets of the region's great cities, and their understanding has been captured in these fragile maps. When you speak the map's command word while in the city for which it was made, you can add twice your Proficiency Bonus to any Wisdom (Survival) checks made to navigate or track a creature through the city for 1 hour. At the end of the hour, the map crumbles to dust.",
	allowDuplicates: true,
};

MagicItemsList["ogre tines"] = {
	name: "Ogre Tines",
	source: [["FoEQ", 185]],
	type: "wondrous item",
	rarity: "common",
	description: "Five foot-long iron nails joined by a ring that bend like tiny fingers when held in one hand. While using them, a Medium or larger creature that would have Disadvantage on Dexterity (Sleight of Hand) checks doesn't.",
	descriptionFull: "Enterprising artificers are keen to bridge the gap between the tallest and the smallest Droaamites. Ogre Tines are just one example of the myriad devices designed to help giantkin interact with kobolds and goblins. Each set consists of five foot-long iron nails bound by a ring at their tops. When held in one hand, the nails can bend and twist as if they were tiny fingers. While using the tines, creatures of Medium size or larger that would normally have Disadvantage on Dexterity (Sleight of Hand) checks instead do not have Disadvantage.",
};

MagicItemsList["oni braid"] = {
	name: "Oni Braid",
	source: [["FoEQ", 185]],
	type: "wondrous item",
	rarity: "common",
	description: "While wearing this belt of oni hair, I can speak its command word to become exactly 5 ft 10 in tall and Medium size. Speaking it again returns me to my natural size.",
	descriptionFull: [
		"This thin rope belt is woven with strands of white and black oni hair. While wearing the belt, you can speak its command word to cause your height to become exactly 5 ft. 10 inches, and your size to become Medium. You can speak the command word again to return to your natural size.",
		"The original Oni Braid was designed by a hobgoblin artificer who wished to see eye to eye with all the people of Droaam, though it's rumored that she designed it to set everyone's height to be one inch less than her own.",
	],
};

MagicItemsList["trapper's teeth"] = {
	name: "Trapper's Teeth",
	source: [["FoEQ", 185]],
	type: "weapon (steel jaws)",
	rarity: "rare",
	attunement: true,
	prerequisite: "Requires attunement by a Worg",
	prereqeval: function (v) { return /worg/i.test(CurrentRace.known); },
	description: "+1 bonus to attack and damage rolls with these Steel Jaws. 4 charges, regain all at dawn. When I hit, I can expend 1 charge to leave spectral teeth clamped on the target: its Speed is 0, and it makes a DC 13 Str save at the end of each of its turns to end the effect.",
	descriptionFull: [
		"You gain a +1 bonus to attack and damage rolls made with these Steel Jaws.",
		"The teeth have 4 charges. When you hit with an attack using them, you can expend 1 charge to leave a set of spectral teeth clamped around the target. The target's Speed is reduced to 0. At the end of each of its turns, the target can make a DC 13 Strength saving throw, ending the effect on a success. The teeth regain all expended charges at dawn.",
	],
	usages: 4,
	recovery: "dawn",
	weaponOptions: [{
		regExpSearch: /^(?=.*trapper)(?=.*teeth).*$/i,
		name: "Trapper's Teeth",
		source: [["FoEQ", 185]],
		list: "melee",
		type: "Martial",
		ability: 1,
		abilitytodamage: true,
		damage: [2, 6, "piercing"],
		range: "Melee",
		description: "Finesse; Mastery: Topple; Worg only; 1 charge: target Speed 0 (DC 13 Str save ends)",
		weight: 2,
		modifiers: [1, 1],
		isMagicWeapon: true,
		selectNow: true,
	}],
};

MagicItemsList["trollgut rope"] = {
	name: "Trollgut Rope",
	source: [["FoEQ", 185]],
	type: "wondrous item",
	rarity: "common",
	description: "50 ft of treated troll entrails (6 lb) that holds up to 3,000 lb. If cut, I can press two ends from the same coil together as a Magic action to merge them. If it takes Fire or Acid damage, it stops regenerating and becomes nonmagical.",
	descriptionFull: [
		"This 'rope' is made from treated troll entrails. Typically, it is found in a 50-ft length that weighs 6 pounds and can hold up to 3,000 pounds.",
		"If Trollgut Rope is cut, you can use a Magic action to press two ends together, causing them to merge together into a single length of rope. This only works with pieces of Trollgut Rope from the same original coil. If the Trollgut Rope takes Fire or Acid damage, it no longer regenerates and becomes nonmagical.",
	],
	weight: 6,
};
