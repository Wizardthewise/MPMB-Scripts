var iFileName = "CotO Magic Items [Crown of the Oathbreaker].js";
RequiredSheetVersion("13.1.0");
/*	-INFORMATION-
	Subject:	Magic Items
	Effect:		Adds the 45 magic items from Appendix C of "Crown of the Oathbreaker" (Elderbrain, 2022)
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

MagicItemsList["amulet of find the path"] = {
	name: "Amulet of Find the Path",
	source: [["CotO", 730]],
	type: "wondrous item",
	rarity: "rare",
	attunement: true,
	description: "This wooden amulet is carved with a forest of trees that shift about, forming paths. Once per week as an action, I can activate it to cast Find the Path.",
	descriptionFull: "This magical amulet is carved from wood, depicting a forest of trees that shift about forming paths. Once per week as an action, you can activate the amulet to cast the find the path spell.",
	usages: 1,
	recovery: "week",
	spellcastingBonus: [{
		name: "Once per week",
		spells: ["find the path"],
		selection: ["find the path"],
		firstCol: "checkbox",
	}],
};

MagicItemsList["amulet of positive energy"] = {
	name: "Amulet of Positive Energy",
	source: [["CotO", 730]],
	type: "wondrous item",
	rarity: "very rare",
	attunement: true,
	description: "As an action, I create a 200-ft radius barrier that hedges out undead until dismissed. Once per day as an action, a creature in 50 ft regains 70 HP and is cured of blindness, deafness, and disease; undead take 14d6 radiant instead (DC 16 Con half; see notes). Breaking its vial casts True Resurrection, ending its magic.",
	descriptionFull: [
		"The amulet of positive energy contains condensed life essence that can be used to heal or keep undead creatures at bay. As an action, you can speak the command word of the amulet to create an immobile shimmering barrier that extends out from the amulet in a 200-foot radius, hedging out undead creatures. Undead already within the area are unaffected. The barrier lasts until dismissed and prevents undead from passing or reaching through. An affected creature can cast spells or make attacks with ranged or reach weapons through the barrier.",
		"Once per day as an action, you can also choose a creature within 50 feet. A surge of positive energy washes through the creature, causing it to regain 70 hit points. This effect also ends blindness, deafness, and any disease affecting the target. If you choose a target that is an undead, the target must make a DC 16 Constitution saving throw. On a failed save, it takes 49 (14d6) radiant damage, or half as much damage on a successful save. The damage can't reduce the target's hit points below 1. If the target fails the saving throw, its hit point maximum is reduced for 1 hour by an amount equal to the radiant damage dealt. Any effect that removes a disease allows a creature's hit point maximum to return to normal before that time passes.",
		"Additionally, you can break the vial of the amulet to cast the true resurrection spell, and the amulet's magic is lost.",
	],
	usages: 1,
	recovery: "dawn",
	limfeaname: "Amulet of Positive Energy (surge)",
	action: [["action", "Amulet of Positive Energy (barrier)"], ["action", "Amulet of Positive Energy (surge)"]],
	spellcastingBonus: [{
		name: "Break the vial (once)",
		spells: ["true resurrection"],
		selection: ["true resurrection"],
		firstCol: "checkbox",
	}],
};

MagicItemsList["azure bridge control rod"] = {
	name: "Azure Bridge Control Rod",
	source: [["CotO", 731]],
	type: "rod",
	rarity: "very rare",
	attunement: true,
	description: "Once per day as an action, I can make the surface of the Azure Bridge sticky, and once per day as an action I can end that effect. Once per dawn, I can cast Web with it, conjuring a goo-like substance that is inflammable.",
	descriptionFull: [
		"The azure bridge control rod was crafted by Master Arlen himself from the same azure stone of which the bridge was built. Once per day as an action, the rod's wielder can activate the magical defenses of the Azure Bridge to turn the surface of the bridge sticky. Once per day as an action, the effect can be ended.",
		"Additionally, once per day, the wielder of the azure bridge control rod can cast the web spell, which conjures a goo-like substance that is inflammable. Once you use this ability of the rod, it can't be used again until the next dawn.",
	],
	spellcastingBonus: [{
		name: "Once per dawn",
		spells: ["web"],
		selection: ["web"],
		firstCol: "oncelr",
	}],
	action: [["action", "Azure Bridge (sticky on/off)"]],
};

MagicItemsList["barbed net of entanglement"] = {
	name: "Barbed Net of Entanglement",
	source: [["CotO", 731]],
	type: "weapon (net)",
	rarity: "rare",
	attunement: true,
	description: "As an action, I animate it at a Large or smaller creature in 20 ft: DC 15 Dex save or restrained, taking 1d4+2 piercing at the start of its turns. As a bonus action, I can retarget it or make it inanimate; it lasts 1 min. Escape: DC 16 Str check, or 25 slashing to the net (AC 16). I can pull a target with its leash (Athletics contest).",
	descriptionFull: "As an action, you can animate the net and command it to attack a single opponent of up to Large size. It flies towards a creature you can see within 20 feet of you. The target must succeed on a DC 15 Dexterity saving throw or become restrained. A creature hit by the net is restrained until it is freed and suffers 4 (1d4 + 2) points of piercing damage at the start of its turn as long as it remains restrained. As a bonus action, you can direct the net to release any creature currently restrained in it and direct it at a new target that is no more than 20 feet away. The net remains animate for 1 minute or until you command it as a bonus action to turn inanimate. It has no effect on creatures that are Huge or larger. A creature can use its action to make a DC 16 Strength check, freeing itself or another creature within its reach on a success. Dealing 25 slashing damage to the net (AC 16) also frees the creature without harming it, ending the effect and destroying the net. Using the leash attached to the net, you can drag or pull creatures restrained by the net towards you with a Strength (Athletics) check contested by the target's Strength (Athletics) or Dexterity (Acrobatics) check (the target chooses the ability to use). If you move while using the net this way, your speed is halved, unless the creature is two or more sizes smaller than you.",
	action: [["action", "Barbed Net (animate)"], ["bonus action", "Barbed Net (retarget/stop)"]],
	weaponOptions: [{
		baseWeapon: "net",
		regExpSearch: /^(?=.*barbed)(?=.*net).*$/i,
		name: "Barbed Net of Entanglement",
		source: [["CotO", 731]],
		description: "Animate (action): flies 20 ft, DC 15 Dex save or restrained, 1d4+2 piercing/turn; DC 16 Str to escape",
		selectNow: true,
	}],
};

MagicItemsList["blowgun of pain"] = {
	name: "Blowgun of Pain",
	source: [["CotO", 731]],
	type: "weapon (blowgun)",
	rarity: "rare",
	attunement: true,
	description: "I gain a +1 bonus to attack and damage rolls made with this blowgun. I can fire an additional needle each round as a bonus action. If a needle deals damage, the target must succeed on a DC 12 Con save or take 2d6 necrotic damage.",
	descriptionFull: "This vicious-looking blowgun is decorated with fetishes and necrotic runes. You gain a +1 bonus to attack and damage rolls made with this magic weapon. Additionally, you can fire an additional needle each round as a bonus action. If a needle deals damage, the target must succeed on a DC 12 Constitution saving throw or suffer 7 (2d6) points of necrotic damage as it is wracked with pain.",
	action: [["bonus action", "Blowgun of Pain (extra needle)"]],
	weaponOptions: [{
		baseWeapon: "blowgun",
		regExpSearch: /^(?=.*blowgun)(?=.*pain).*$/i,
		name: "Blowgun of Pain",
		source: [["CotO", 731]],
		description: "Ammunition, loading; Extra shot as bonus action; On damage, DC 12 Con save or +2d6 necrotic damage",
		modifiers: [1, 1],
		selectNow: true,
	}],
};

MagicItemsList["bow of the night"] = {
	name: "Bow of the Night",
	source: [["CotO", 732]],
	type: "weapon (longbow)",
	rarity: "rare",
	attunement: true,
	description: "While wielding it, I have 120-ft darkvision that sees through magical darkness, and I can cast Darkness once per dawn. Arrows I fire under cover of darkness ignore all but total cover; if the target is also in darkness, I have adv. and deal +2d6 necrotic. While an arrow is nocked, bright light within 120 ft becomes dim and dim becomes darkness.",
	descriptionFull: [
		"This ornately crafted longbow seems like an ordinary weapon until held in darkness when its magical energies awaken. While wielding the bow, you gain darkvision 120 ft. and can even see through magical darkness. You can also cast the darkness spell, but you can't cast the spell again until the next dawn.",
		"When you fire an arrow from the bow of the night under cover of darkness, your target gains no benefit from cover other than total cover. If your target is also in darkness, the bow of the night grants advantage on attack rolls made with it and deals an extra 7 (2d6) necrotic damage on each hit. When you have an arrow notched, the bow of the night also reduces all brightly lit areas to dim lit, and dimly lit areas to darkness in a 120 feet radius.",
	],
	vision: [["Darkvision (wielding Bow of the Night)", 120]],
	spellcastingBonus: [{
		name: "Once per dawn",
		spells: ["darkness"],
		selection: ["darkness"],
		firstCol: "oncelr",
	}],
	weaponOptions: [{
		baseWeapon: "longbow",
		regExpSearch: /^(?=.*bow)(?=.*night).*$/i,
		name: "Bow of the Night",
		source: [["CotO", 732]],
		description: "Ammunition, heavy, two-handed; In darkness: ignores cover but total; Target in darkness: adv., +2d6 necrotic",
		selectNow: true,
	}],
};

MagicItemsList["branding iron of the hag queens"] = {
	name: "Branding Iron of the Hag Queens",
	source: [["CotO", 732]],
	type: "wondrous item",
	rarity: "rare",
	description: "This hellforged iron has 1d6+3 charges. I can expend 1 to brand a creature by touching it with the heated iron. Whoever placed the brand automatically succeeds on scrying attempts against that creature. Remove Curse or higher-level restorative magic removes the brand. With no charges left, it loses its magic.",
	descriptionFull: "Midnight hags use branding irons crafted in the fires of Hell to mark victims or even faithful servants to make them susceptible to scrying. The branding iron has 1d6 + 3 charges. You can expend one charge to brand a creature by touching its skin with the branding iron that has been heated over a fire. Once branded, the creature that placed the brand on the target automatically succeeds on scrying attempts made against the target. The brand can be removed with a remove curse or higher-level restorative spell. Once all charges of the branding iron are used up, it loses its magical power and its color grows dull.",
	usages: "1d6+3",
	recovery: "Never",
};

MagicItemsList["chest of magic nullification"] = {
	name: "Chest of Magic Nullification",
	source: [["CotO", 733]],
	type: "wondrous item",
	rarity: "rare",
	description: "This 2-ft cube chest of reddish metal opens with a simple latch. When closed, its inside is filled with an antimagic field. The chest is immune to magic and blocks all divination magic regarding itself and its contents.",
	descriptionFull: "The chest of magic nullification is a cubic chest, measuring 2 feet on a side, made of a strange reddish metal that is lighter than it looks. The corners of the chest are inlaid with large purple gemstones, its panels embossed with magical runes, and the centers of its sides fashioned into valves that seep and dissipate magical energies, all emanating a purplish glow. The chest can be opened with a simple latch on one of its edges. When closed, the inside of the chest is filled with an antimagic field. The chest of magic nullification is immune to magic and blocks all forms of divination magic regarding the contents of the chest and the chest itself.",
};

MagicItemsList["cloak of blinking"] = {
	name: "Cloak of Blinking",
	source: [["CotO", 733]],
	type: "wondrous item",
	rarity: "rare",
	attunement: true,
	description: "At the end of each of my turns, I roll a d20. On 11+, I vanish to the Ethereal Plane until the start of my next turn, then return within 10 ft of where I left. While there, I see my plane in gray to 60 ft and only interact with ethereal creatures. Damage stops it until my next turn; suppressed if I'm incapacitated, restrained, or can't move.",
	descriptionFull: [
		"When you wear this cloak, it makes you blink by temporarily making you vanish from your current plane of existence and appear on the Ethereal Plane. Roll a d20 at the end of each of your turns while you wear the cloak. On a roll of 11 or higher, you vanish from your current plane of existence and appear in the Ethereal Plane unless you were already on that plane. At the start of your next turn, or when you remove the cloak on the Ethereal Plane, you return to an unoccupied space of your choice that you can see within 10 feet of the space from where you vanished. If no unoccupied space is available within that range, you appear in the nearest unoccupied space (chosen at random if more than one space is equally near).",
		"While on the Ethereal Plane, you can see and hear the plane you originated from, which is cast in shades of gray, and you can't see anything there more than 60 feet away. You can only affect and be affected by other creatures on the Ethereal Plane. Creatures that aren't there can't perceive you or interact with you, unless they have the ability to do so.",
		"If you take damage, the property ceases to function until the start of your next turn. This property is suppressed while you are incapacitated, restrained, or otherwise unable to move.",
	],
};

MagicItemsList["cologne of dispelling"] = {
	name: "Cologne of Dispelling",
	source: [["CotO", 734]],
	type: "wondrous item",
	rarity: "uncommon",
	description: "This atomizer holds 10 doses. Spraying a dose on an object or creature within 5 ft functions as Dispel Magic: it ends spells of 3rd level or lower, and for higher-level spells it makes the check with a +3 modifier. Once empty, it's a simple spray bottle.",
	descriptionFull: "This intricate glass vial has an atomizer pump connected to its sprayer at its top. The vial contains 10 doses of cologne with a refreshing smell of the blue oceans. When a dose is sprayed on an object or creature within 5 feet, it functions as a dispel magic spell. The cologne of dispelling ends spells of 3rd level or lower on the target if it succeeds on the check against the spell's DC using a modifier of +3. When all 10 doses have been expended, the vial loses its magic and functions as a simple spray bottle.",
	usages: 10,
	recovery: "Never",
	action: [["action", ""]],
};

MagicItemsList["contingent applicator"] = {
	name: "Contingent Applicator",
	source: [["CotO", 732]],
	type: "wondrous item",
	rarity: "uncommon",
	description: "As an action, I can load a common or uncommon potion or a 1st-level spell scroll into this belt tube and describe a condition. The first time the condition is met, the item takes effect on me only (even if it could target others) and is used up. It holds one item at a time.",
	descriptionFull: "This cylindrical tube is made of glass and golden alloys with a carabiner that can attach to your belt or clothes. The applicator can house a single scroll or potion. As an action, you can remove the top cap of the applicator, load any potion of common or uncommon rarity or any scroll of 1st level into the device, and set a condition that will activate the item. You describe that condition when you insert the item into the applicator. For example, if the item is a potion of animal friendship, you might stipulate that the potion comes into effect when a beast attacks you. The item is used up immediately after the circumstance is met for the first time. The potion or scroll only affects you, even if it can normally target others. The applicator can hold only a single potion or scroll at a time, which disappears after use.",
	action: [["action", "Contingent Applicator (load)"]],
};

MagicItemsList["crown of aglarion"] = {
	name: "Crown of Aglarion",
	source: [["CotO", 734]],
	type: "wondrous item",
	rarity: "legendary",
	attunement: true,
	description: "+1 to ability checks, AC, and saves. Cast Control Weather, Move Earth, and Passwall once per day each. Once per dawn, create a 50-ft floating disk (20,000 lb, 1 hour) I can move as an action (fly 30 ft). Cursed sentient item (LE, Int/Wis/Cha 15): once per dawn it can try to charm me (DC 14 Cha); only Remove Curse or death removes it.",
	descriptionFull: [
		"Master Arlen created the crown of Aglarion to symbolize the integrity of the monarchy of Aglarion that was established hundreds of years ago by the first monarch, King Razmyrel Melkar the True. Its powers were designed to serve the first king in his campaign against the zealous Order of the Eternal Light.",
		"The wearer of the crown of Aglarion gains a +1 bonus to ability checks, AC, and saving throws, and can cast the following spells once per day: control weather, move earth, pass wall. The crown of Aglarion is impervious to all types of damage.",
		"The wearer of the crown of Aglarion can also create a floating disk that has a 50-foot diameter and can hold up to 20,000 pounds. The wearer of the crown of Aglarion and any other creature can stand on its surface. As an action, the wearer of the crown of Aglarion can move the floating disk with a fly speed of 30 ft. The disk disappears after 1 hour and cannot be recreated until the next dawn.",
		"In its current state, the crown of Aglarion is cursed and was given vile sentience and personality when the Matrons of Malice bound the horned devil Kalanistophle to it. The devil's soul advises their hagspawn daughters, the triplet Queen Aphinahs, in their rule. It is a lawful evil sentient magic item with an Intelligence, Wisdom, and Charisma score of 15. It communicates by transmitting emotions to the creature carrying or wearing it. It has hearing and darkvision in a 120 ft. radius. The crown of Aglarion demands its wearer to maintain the rule of the Matrons of Malice over Aglarion, pursuing this goal to the exclusion of all other goals. If the crown's wearer refuses to comply with its wishes, the item can attempt to take control of its wearer. If the crown of Aglarion attempts to take control of its wearer, the wearer must make a DC 14 Charisma saving throw. On a failed save, the wearer is charmed by the item for 1d12 hours. While charmed, the wearer must try to follow the commands of the crown of Aglarion. If the wearer takes damage, it can repeat the saving throw, ending the effect on a success. Whether the attempt to control its user succeeds or fails, the crown of Aglarion can't use this power again until the next dawn.",
		"Once donned, the crown of Aglarion can only be removed after the use of a remove curse spell or similar magic, or if its wearer dies. The curse on the crown of Aglarion can only be removed by all three of the Matrons of Malice, and only if it is laid on a pyre made from the Hagtree where the true heir of the crown is burnt, while the dead King Dasmag plays a melody (see Chapter 5 for details).",
	],
	extraAC: [{ mod: 1, name: "Crown of Aglarion", magic: true, text: "I gain a +1 bonus to AC while wearing the Crown of Aglarion." }],
	addMod: [
		{ type: "save", field: "all", mod: 1, text: "I gain a +1 bonus to all my saving throws." },
		{ type: "skill", field: "all", mod: 1, text: "I gain a +1 bonus to all my ability checks." },
	],
	spellcastingBonus: [{
		name: "Once per day each",
		spells: ["control weather", "move earth", "passwall"],
		selection: ["control weather", "move earth", "passwall"],
		firstCol: "oncelr",
		times: 3,
	}],
	usages: 1,
	recovery: "dawn",
	limfeaname: "Crown of Aglarion (floating disk)",
	action: [["action", "Crown of Aglarion (move disk)"]],
};

MagicItemsList["doppelganger mask"] = {
	name: "Doppelganger Mask",
	source: [["CotO", 735]],
	type: "wondrous item",
	rarity: "uncommon",
	attunement: true,
	description: "Once per dawn as an action, I can cast Polymorph on myself with this mask to become a Small or Medium humanoid I have seen. For the next hour, I can use my action to change between that form and my own. It ends if I remove the mask.",
	descriptionFull: "The doppelganger mask is crafted from the facial skin of a doppelganger, which has been surgically removed and treated with magic. The mask's wearer can use its action to cast the polymorph spell and change into a Small or Medium humanoid it has previously seen or back into its original form. The user of the doppelganger mask can change between these two forms for the next hour. The transformation ends if the mask is removed. Once used, the magical property of the doppelganger mask can't be used again until the next dawn.",
	usages: 1,
	recovery: "dawn",
	action: [["action", ""]],
};

MagicItemsList["dust of odorlessness"] = {
	name: "Dust of Odorlessness",
	source: [["CotO", 735]],
	type: "wondrous item",
	rarity: "uncommon",
	description: "This packet holds 1d6+4 pinches. As an action, I can sprinkle one over a creature, a 5-ft square, or an item to remove all its odors for 1 hour. A creature dusted this way has adv. on Stealth checks against creatures that rely on smell for that hour.",
	descriptionFull: "This small packet contains 1d6 + 4 pinches of yellow, very fine, odorless dust. You can use an action to sprinkle a pinch of it over a single creature, 5 ft. square, or an item. The dust immediately extinguishes all odors from the target for one hour. If sprinkled on a creature, it gains advantage on Dexterity (Stealth) skill checks against creatures that rely on smell to detect other creatures for 1 hour.",
	usages: "1d6+4",
	recovery: "Never",
	action: [["action", ""]],
};

MagicItemsList["falcon blade"] = {
	name: "Falcon Blade",
	source: [["CotO", 735]],
	type: "weapon (longsword)",
	rarity: "legendary",
	attunement: true,
	description: "I gain +2 to attack and damage rolls with this longsword. While wielding it, I have adv. on initiative and on attacks with it in a round against creatures with lower initiative than me. It has 3 charges, regaining all at dawn; once per turn, I can expend 1 to gain an additional action, usable only to Attack with the blade.",
	descriptionFull: [
		"The Falcon Blade is the legendary sword of Aglarion, passed down through the dynasties from the time of King Razmyrel Melkar. The pommel of the magical longsword is in the shape of a soaring falcon, the crest of House Melkar. The sword was crafted by none other than Master Arlen the Constructor to aid the first king in his battle against the theocracy of the Order of the Eternal Light. As a result, the sword has become a symbol of the kingdom and the person of the Monarch.",
		"The Falcon Blade has 3 charges and holds magical energies of the highest order that can bend time to the will of its wielder. You gain a +2 bonus to attack and damage rolls made with this magic weapon. While wielding the Falcon Blade, you also gain advantage on Initiative checks and on all attack rolls in the round if you have a higher initiative than the creature you attack with the Falcon Blade. You can expend 1 charge per turn to gain an additional action. This action can only be used to take the attack action with the Falcon Blade. The Falcon Blade regains all of its charges daily at dawn.",
	],
	usages: 3,
	recovery: "dawn",
	advantages: [["Initiative", true]],
	weaponOptions: [{
		baseWeapon: "longsword",
		regExpSearch: /^(?=.*falcon)(?=.*blade).*$/i,
		name: "Falcon Blade",
		source: [["CotO", 735]],
		description: "Versatile (1d10); Adv. vs. creatures with lower initiative; 1 charge: extra action to Attack",
		modifiers: [2, 2],
		selectNow: true,
	}],
};

MagicItemsList["feather of detection"] = {
	name: "Feather of Detection",
	source: [["CotO", 735]],
	type: "wondrous item",
	rarity: "uncommon",
	attunement: true,
	description: "This couatl tail feather works as a divining rod. It has 3 charges and regains 1d3 at dawn. I can expend 1 charge to cast Detect Evil and Good, Detect Magic, or Detect Thoughts.",
	descriptionFull: "The tail feathers of the most legendary couatls sometimes permanently hold the magical traits of the feathered serpents of wonder. The feather functions as a divining rod, pointing towards effects sought by its wielder. The feather has 3 charges. By expending 1 charge, you can cast any of these spells: detect evil and good, detect magic, detect thoughts. The feather regains 1d3 expended charges daily at dawn.",
	usages: 3,
	recovery: "dawn",
	additional: "regains 1d3",
	spellcastingBonus: [{
		name: "1 charge each",
		spells: ["detect evil and good", "detect magic", "detect thoughts"],
		selection: ["detect evil and good", "detect magic", "detect thoughts"],
		firstCol: 1,
		times: 3,
	}],
};

MagicItemsList["gloves of the satyr king"] = {
	name: "Gloves of the Satyr King",
	source: [["CotO", 736]],
	type: "wondrous item",
	rarity: "rare",
	attunement: true,
	description: "While wearing these gloves, my speed increases by 10 ft, I gain a +1 bonus to AC, and I gain proficiency in Performance. I can take the Dodge or Disengage action as a bonus action.",
	descriptionFull: "The famed gloves of King Dasmag, the satyr lord, were the favorite garments of the late king and were stolen by the Matrons of Malice when they slew him. The gloves bestow impossible grace in combat to those who wear them. While wearing these gloves and being attuned to them, your speed increases by 10 feet, you gain a +1 bonus to your AC, and proficiency in the Performance skill. Additionally, you can take the Dodge or Disengage action as a bonus action.",
	speed: { walk: { spd: "+10", enc: "+10" } },
	extraAC: [{ mod: 1, name: "Gloves of the Satyr King", magic: true, text: "I gain a +1 bonus to AC while wearing the Gloves of the Satyr King." }],
	skills: ["Performance"],
	action: [["bonus action", "Dodge or Disengage"]],
};

MagicItemsList["hellish sacrificial dagger"] = {
	name: "Hellish Sacrificial Dagger",
	source: [["CotO", 736]],
	type: "weapon (dagger)",
	rarity: "rare",
	attunement: true,
	description: "I gain +1 to attack and damage rolls with this dagger. A creature it kills, or hits while at 0 HP, dies and its soul goes to Hell; only Resurrection or Wish can revive it. Killing a creature with Int 6+ gives me the benefits of Aid for 1 hour. It deals +1d8 damage to celestials. A good-aligned creature touching it takes 1d8 necrotic at the start of its turns.",
	descriptionFull: "This curved and serrated magical dagger is made in the furnaces in Hell and crafted from steel hardened by blood from the sacrifices of mortals. You gain a +1 bonus to attack and damage rolls made with this weapon. If you use it against a creature with 0 hit points or kill a creature using the dagger, it automatically dies, its soul sent to Hell. Creatures slain in such a manner cannot be brought back to life, except by a spell like resurrection or wish. When killing a creature with an Intelligence score of 6 or more with this weapon, the wielder gains the benefits of an aid spell for 1 hour. When you hit a celestial with it, that target takes an extra 1d8 damage. If a good-aligned creature touches the dagger, it suffers 1d8 necrotic damage at the start of its turn as long as it remains in contact with it.",
	weaponOptions: [{
		baseWeapon: "dagger",
		regExpSearch: /^(?=.*hellish|sacrificial)(?=.*dagger).*$/i,
		name: "Hellish Sacrificial Dagger",
		source: [["CotO", 736]],
		description: "Finesse, light, thrown; +1d8 vs. celestials; Slain soul sent to Hell; Kill Int 6+: Aid for 1 h",
		modifiers: [1, 1],
		selectNow: true,
	}],
};

MagicItemsList["implement of construct control"] = {
	name: "Implement of Construct Control",
	source: [["CotO", 736]],
	type: "wondrous item",
	rarity: "rare",
	description: "Pressing this hand-sized metal box against a construct attaches it (1 of its 5 charges) and I gain control of the construct as if I had created it. Anyone can remove it easily; the box has AC 19, 5 HP, damage threshold 10, resistance to slashing/piercing, and immunity to poison/psychic. With no charges left, it falls to pieces.",
	descriptionFull: "This small metal box fits in one hand and automatically attaches itself to any construct creature if pressed against its body. You gain control of the construct to which you attached the box. The construct follows only your orders as if you had created it. The box can be removed by anyone with ease and it has AC 19, 5 hit points, a damage threshold of 10, damage resistance against slashing and piercing damage, and damage immunity against poison and psychic damage. The implement of construct control has five charges. Attaching it to a construct removes one charge. When all charges are lost, the implement of construct control falls to pieces and is rendered useless.",
	usages: 5,
	recovery: "Never",
};

MagicItemsList["instant trebuchet"] = {
	name: "Instant Trebuchet",
	source: [["CotO", 737]],
	type: "wondrous item",
	rarity: "rare",
	description: "As an action, I place this statuette and speak its command word to make it grow into a 20-ft square, 30-ft high trebuchet (DMG 256) for up to 6 hours. Creatures in the area take 8d10 bludgeoning (DC 15 Dex half) and are pushed out. It reverts at 0 HP or when I repeat the command word as an action. Once used, it can't be used again for 2 days.",
	descriptionFull: [
		"You can use an action to place this hand-sized wooden statuette of a trebuchet on the ground and speak its command word to make the statuette rapidly grow into a life-sized trebuchet.",
		"The trebuchet is 20 feet on a side and 30 feet high. Each creature in the area where the trebuchet appears must make a DC 15 Dexterity saving throw, taking 44 (8d10) bludgeoning damage on a failed save, or half as much damage on a successful one. In either case, the creature is pushed to an unoccupied space outside but next to the trebuchet. Objects in the area that aren't being worn or carried take this damage and are pushed automatically.",
		"The statuette can become a trebuchet for up to 6 hours. Once it has been used, it can't be used again until 2 days have passed. The trebuchet reverts to its statuette form at the end of the duration. It reverts to a statuette early if it drops to 0 hit points or if you use an action to repeat the command word while touching it.",
		"Trebuchet. See page 256 of the Dungeon Master's Guide.",
	],
	usages: 1,
	recovery: "2 days",
	action: [["action", ""]],
};

MagicItemsList["leash of the beast tamer"] = {
	name: "Leash of the Beast Tamer",
	source: [["CotO", 737]],
	type: "wondrous item",
	rarity: "rare",
	description: "As an action, I extend or retract this pommel's 50-ft wire. Once per dawn, when I place it around the neck of a beast or monstrosity with Int 4 or lower, it must make a DC 12 Wis save or be affected by Animal Friendship as if cast by me.",
	descriptionFull: "This object is a pommel featuring the visages of savage beasts and a metal wire extending from the mouth of one of the beasts with a clasp at its end. The wire can be extended up to 50 feet. As an action, you extend or retract the full length of the wire, which is 50 feet long. If the leash is placed around the neck of a beast or monstrosity with an Intelligence score of 4 or lower, it must make a DC 12 Wisdom saving throw. On a failed save, the beast or monstrosity is under the effect of an animal friendship spell as if cast by you. Once used, the magical property of the leash of the beast tamer can't be used again until the next dawn.",
	usages: 1,
	recovery: "dawn",
};

MagicItemsList["lorgnettes of the master scribe"] = {
	name: "Lorgnettes of the Master Scribe",
	source: [["CotO", 737]],
	type: "wondrous item",
	rarity: "rare",
	description: "When I cast a spell from a spell scroll that is on my class's spell list but of a higher level than I can normally cast, I have advantage on the required spellcasting ability check.",
	descriptionFull: "The lorgnettes of the master scribe highlight and emphasize specific passages of spell scrolls, leading spellcasters to a clearer comprehension of their complex formulae. If the spell you are casting from a spell scroll is on your class's spell list, but of a higher level than you can normally cast, you gain advantage on the required ability check with your spellcasting ability.",
};

MagicItemsList["manual of the archmage"] = {
	name: "Manual of the Archmage",
	source: [["CotO", 738]],
	type: "wondrous item",
	rarity: "rare",
	attunement: true,
	description: "If I study a topic in this self-indexing encyclopedia for 10 minutes, I gain advantage on one Intelligence (Arcana) check within the next hour.",
	descriptionFull: "This thick tome with over a 1,000 pages is an encyclopedia covering topics of the highest complexity related to academic studies and magic. The manual entries are connected in webs of cross-reference and automatically shift their appearance to list the corresponding entries, making research fast and comprehensive. If you study a topic for 10 minutes, your newfound understanding grants you advantage on one Intelligence (Arcana) skill check within the next one hour.",
};

MagicItemsList["master key"] = {
	name: "Master Key",
	source: [["CotO", 738]],
	type: "wondrous item",
	rarity: "rare",
	description: "This key opens any lock, even magically protected ones, and suppresses mundane or magical traps that would trigger on opening it. Once per dawn, I can use it to cast a silent Knock that also suppresses Alarm, glyphs, symbols, and similar protective spells on the object for 10 minutes.",
	descriptionFull: "The Master Key opens any lock, even those protected by magical means, and suppresses any mundane or magical traps on the object that would activate when opening it. You can use the Master Key to cast a knock spell, which is silent without any audible effects and which suppresses alarm or other protective spells like glyphs or symbols on the object for 10 minutes. Once used, the magical property of the master key can't be used again until the next dawn.",
	spellcastingBonus: [{
		name: "Once per dawn",
		spells: ["knock"],
		selection: ["knock"],
		firstCol: "oncelr",
	}],
	spellChanges: {
		"knock": {
			components: "",
			description: "Silently unlock 1 object; suppresses traps, Alarm, glyphs, and symbols on it for 10 min",
			changes: "Cast with the Master Key, Knock is silent and suppresses alarm and other protective spells on the object for 10 minutes.",
		},
	},
};

MagicItemsList["powder of true form"] = {
	name: "Powder of True Form",
	source: [["CotO", 738]],
	type: "wondrous item",
	rarity: "uncommon",
	description: "This brass decanter holds 6 doses. As an action, I can throw a dose into the air to reveal the true forms of all creatures within 10 ft of me for 1d4 minutes, showing shapechangers' and magically transformed creatures' original forms without forcing them to revert.",
	descriptionFull: "A brass decanter holds a fine powder with a golden sheen. There is enough for 6 doses. When you use an action to throw a dose of powder into the air, the true forms of all creatures that are within 10 feet from you are revealed for 1d4 minutes. The duration is the same for all subjects, and the powder is consumed when its magic takes effect. The powder shows the original form of a shapechanger or a creature that is transformed by magic into another form. However, it does not force the subjects to revert to their original forms.",
	usages: 6,
	recovery: "Never",
	action: [["action", ""]],
};

MagicItemsList["practice mirror"] = {
	name: "Practice Mirror",
	source: [["CotO", 739]],
	type: "wondrous item",
	rarity: "uncommon",
	description: "This 5-ft mirror shows a crowd of illusory spectators behind any reflection. Command words: \"Light\" (bright light 15-ft cone + 30 ft dim, until repeated as a bonus action), \"Cheers\" (cheering and laughter for 1 round), and as a bonus action \"Costume\" or \"Stage\" (random costume for a reflection or random stage props).",
	descriptionFull: [
		"This magical mirror is 5 feet high and decorated with silver filigree, showing various musical instruments in the tracery. The mirror reflects the image of any creature that stands before it, however, the background shows the animated illusion of a crowd of spectators of all races and cultures. The mirror has four command words that create various effects:",
		"\"Light\" causes the mirror to shed bright light in a 15-foot cone and dim light for an additional 30 feet. It lasts until you use a bonus action to repeat the command word.",
		"\"Cheers\" causes the mirrors to emit the sounds of cheers and laughter and creates the illusion of the spectators cheering in the background. The cheers last for 1 round.",
		"\"Costume\" causes the mirror to change the costume of the reflection of any creature that stands in front of it. As a bonus action, you can use the command word to generate a random costume with an infinite number of combinations. Stepping out of the reflection of the mirror ends the effect.",
		"\"Stage\" causes the mirror to change the reflection of the stage around the reflected creatures. As a bonus action, you can use the command word to generate a random set of stage props with an infinite number of combinations. Stepping out of the reflection of the mirror ends the effect.",
	],
};

MagicItemsList["rapier of smelting"] = {
	name: "Rapier of Smelting",
	source: [["CotO", 739]],
	type: "weapon (rapier)",
	rarity: "rare",
	attunement: true,
	description: "I gain +1 to attack and damage rolls with this always-warm rapier. It has 3 charges and regains 1d3 at dawn. As part of a melee attack with it, I can expend 1 charge: on a hit, the target is affected by Heat Metal for 3 rounds. As an action, I can expend 1 charge to smelt an unattended metal object, dealing 6d6 fire damage that bypasses its damage threshold.",
	descriptionFull: "This magical rapier is always warm to the touch. You gain a +1 bonus to attack and damage rolls made with this magic weapon. The rapier has 3 charges. While attuned to it, you can expend 1 charge as part of a melee attack with the rapier. If the attack hits, the rapier causes the target to become affected by a heat metal spell with a duration of 3 rounds. As an action, you can also expend a charge to smelt through an unattended metal object, causing 21 (6d6) fire damage that bypasses the object's damage threshold. The rapier regains 1d3 expended charges daily at dawn.",
	usages: 3,
	recovery: "dawn",
	additional: "regains 1d3",
	action: [["action", "Rapier of Smelting (smelt object)"]],
	weaponOptions: [{
		baseWeapon: "rapier",
		regExpSearch: /^(?=.*rapier)(?=.*smelting).*$/i,
		name: "Rapier of Smelting",
		source: [["CotO", 739]],
		description: "Finesse; 1 charge: on hit, target affected by Heat Metal for 3 rounds",
		modifiers: [1, 1],
		selectNow: true,
	}],
};

MagicItemsList["ring of mental stability"] = {
	name: "Ring of Mental Stability",
	source: [["CotO", 739]],
	type: "ring",
	rarity: "rare",
	attunement: true,
	description: "While wearing this golden, brain-shaped ring, I'm immune to madness and have advantage on saving throws against being charmed or frightened.",
	descriptionFull: "This golden ring is crafted in the form of a brain, held in fanglike spikes, and decorated with amethyst gems. While wearing this ring, you gain immunity to madness and have advantage on saving throws against being charmed or frightened.",
	savetxt: { immune: ["madness"], adv_vs: ["charmed", "frightened"] },
};

MagicItemsList["ring of prestidigitation"] = {
	name: "Ring of Prestidigitation",
	source: [["CotO", 739]],
	type: "ring",
	rarity: "uncommon",
	attunement: true,
	description: "While wearing this ring, I can cast the Prestidigitation cantrip at will.",
	descriptionFull: "While wearing this ring, you can cast the prestidigitation spell at will.",
	spellcastingBonus: [{
		name: "At will",
		spells: ["prestidigitation"],
		selection: ["prestidigitation"],
		firstCol: "atwill",
	}],
};

MagicItemsList["ring of shadow manipulation"] = {
	name: "Ring of Shadow Manipulation",
	source: [["CotO", 739]],
	type: "ring",
	rarity: "common",
	attunement: true,
	description: "While wearing this ring, I can use a bonus action to change the shape of my shadow into any form, up to two size categories larger than my size.",
	descriptionFull: "While wearing this ring, you can use a bonus action to change the shape of your shadow into any form and up to two size categories larger than your size.",
	action: [["bonus action", ""]],
};

MagicItemsList["robe of the wardrobe"] = {
	name: "Robe of the Wardrobe",
	source: [["CotO", 740]],
	type: "wondrous item",
	rarity: "common",
	description: "While wearing this robe, I can use a bonus action to transform it into any clothing of any style, color, or appearance, including jewelry, headpieces, and footwear. It can also emit smells to match the outfit.",
	descriptionFull: "While wearing this robe, you can use a bonus action to transform the robe into any piece of clothing of any style, color, or appearance, including accessories like jewelry, head-pieces, and footwear. The robe can also emit smells to match your outfit.",
	action: [["bonus action", ""]],
};

MagicItemsList["seed of the hagtree"] = {
	name: "Seed of the Hagtree",
	source: [["CotO", 740]],
	type: "wondrous item",
	rarity: "rare",
	attunement: true,
	description: "This thorny, eye-like seed holds a fragment of a hag's soul. It has 3 charges and regains 1d3 at midnight. I can expend 1 charge to cast Tree Stride.",
	descriptionFull: "The seed of the Hagtree holds a fragment of a hag's soul and resembles a monstrous eye, covered by a thick seed coat and prickly thorns. The seed has 3 charges. While attuned to it, you can expend 1 charge to cast the tree stride spell. The seed of the Hagtree regains 1d3 expended charges at midnight.",
	usages: 3,
	recovery: "midnight",
	additional: "regains 1d3",
	spellcastingBonus: [{
		name: "1 charge",
		spells: ["tree stride"],
		selection: ["tree stride"],
		firstCol: 1,
	}],
};

MagicItemsList["slime slinger"] = {
	name: "Slime Slinger",
	source: [["CotO", 740]],
	type: "weapon (sling)",
	rarity: "uncommon",
	description: "When I speak its command word, this staff sling generates a globule of corrosive slime, up to 5 per day. On a hit, a globule deals 2d6 acid damage, and nonmagical metal armor worn by the target takes a permanent, cumulative -1 penalty to AC (destroyed at AC 10). Otherwise it's a regular sling.",
	descriptionFull: "This staff sling is usually crafted by shamans of wild tribes, clerics who venerate deities of oozes, or warlocks dedicated to ooze patrons. When you speak a command word, the slinger generates globules of corrosive slime that you can sling at your opponents. The slinger can generate 5 globules per day. After all 5 daily globules have been slung, the sling functions as a regular sling. On a hit, the corrosive slime deals 7 (2d6) points of acid damage, and if the target is wearing nonmagical metal armor, its armor is partly corroded. The target takes a permanent and cumulative -1 penalty to its AC on each hit. The armor is destroyed if the penalty reduces its AC to 10.",
	usages: 5,
	recovery: "dawn",
	limfeaname: "Slime Slinger globules",
	weaponOptions: [{
		baseWeapon: "sling",
		regExpSearch: /^(?=.*slime)(?=.*sling).*$/i,
		name: "Slime Slinger globule",
		source: [["CotO", 740]],
		damage: [2, 6, "acid"],
		description: "Ammunition; 5/day; Nonmagical metal armor of target takes permanent -1 AC",
		selectNow: true,
	}],
};

MagicItemsList["spell focus of the shadowcaster"] = {
	name: "Spell Focus of the Shadowcaster",
	source: [["CotO", 741]],
	type: "wondrous item",
	rarity: "rare",
	attunement: true,
	description: "This focus can replace a material component worth up to 100 gp that isn't consumed. It has 3 charges, regaining all at dawn. When I cast an illusion spell, I can expend 1 charge to give disadvantage on Investigation checks to disbelieve it, and/or 1 charge to add +1 to its DC.",
	descriptionFull: "This item that bears the raw energies of the Shadowrealm can be utilized to heighten the effects of illusion spells. The spell focus can function as a material component of up to 100 gold pieces in value that doesn't need to be expended. The spell focus of the shadowcaster has 3 charges. While attuned to it, you can expend 1 charge to make an illusion spell you cast harder to disbelieve, granting disadvantage on Intelligence (Investigation) skill checks to disbelieve the illusion. Additionally, you can expend 1 charge to add +1 DC to an illusion spell you cast. You can expend multiple charges to use both effects on your spell. The spell focus of the shadowcaster regains all expended charges at dawn.",
	usages: 3,
	recovery: "dawn",
};

MagicItemsList["spellbreaker crossbow"] = {
	name: "Spellbreaker Crossbow",
	source: [["CotO", 741]],
	type: "weapon (heavy crossbow)",
	rarity: "rare",
	attunement: true,
	description: "I gain +1 to attack and damage rolls with this heavy crossbow, increasing to +3 against targets with the Spellcasting trait, which also take +1d6 force damage. A creature concentrating on a spell that I damage with it makes its concentration save with disadvantage.",
	descriptionFull: [
		"King Waldrann is famous for mistrusting spellcasters. He has always feared their powers and been cautious when dealing with magic users. The Spellbreaker crossbow was gifted to King Daerios by the neighboring tribe of Vordani barbarians who live high up in the mountains north of Aglarion. The savage tribes revere physical aptitude and despise magic, which they deem as a sin, and eradicate it where they can. The only form of magic their clan chieftains have accepted for centuries was that which could be used against spellcasters. This mighty heavy crossbow was traded to them a century ago by sailors from afar, in exchange for protection of their inland caravan routes. Later, the weapon was given to King Daerios as a reward for helping in defeating the doppeldrake Malzdreziret, otherwise known as the Scaled Impostor. The heavy crossbow deals tremendous pain to those who are able to cast spells or call forth innate magic in any form. The pain is so intensely nerve-racking that most casters immediately fail to concentrate on maintaining their spells.",
		"You gain a +1 bonus to attack and damage rolls made with this magic weapon. In addition, while you are attuned to it, the bonus increases to +3 if you use it against a target that has the Spellcasting trait. If you deal damage with the crossbow to a creature that is maintaining concentration on a spell, that creature makes its Constitution saving throw with disadvantage to maintain its spell. Additionally, the crossbow deals an additional 3 (1d6) force damage to creatures with the spellcasting trait.",
	],
	weaponOptions: [{
		baseWeapon: "heavy crossbow",
		regExpSearch: /^(?=.*spellbreaker)(?=.*crossbow).*$/i,
		name: "Spellbreaker Crossbow",
		source: [["CotO", 741]],
		description: "Ammunition, heavy, loading, two-handed; vs. Spellcasting trait: +3 instead of +1, +1d6 force; Disadv. on concentration saves",
		modifiers: [1, 1],
		selectNow: true,
	}],
};

MagicItemsList["spriggan shield"] = {
	name: "Spriggan Shield",
	source: [["CotO", 742]],
	type: "shield",
	rarity: "uncommon",
	attunement: true,
	description: "This steel shield has 3 charges and regains 1d3 at dawn. I can expend 1 to become Large for 1 minute, with my gear. While enlarged, my Strength-based weapon damage dice are doubled, I have adv. on Strength checks and saves, and I gain +1 AC on top of the shield's bonus. With less room, I grow as large as the space allows.",
	descriptionFull: "King Waldrann Azennar received the Spriggan Shield as a gift from the Matrons of Malice, who posed as the late satyr lord King Dasmag, the previous lord of the Feyrealm now known as the Bleak Mire. This large steel shield depicts the screaming faces of fey creatures named spriggans that can grow in size from small to large. The shield has 3 charges. You can expend a charge to enlarge your form and anything you are wearing or carrying for 1 minute. While enlarged, your size becomes Large, your damage dice on Strength-based weapon attacks is doubled, you make Strength checks and Strength saving throws with advantage, and you gain a +1 bonus to AC while you wield the shield. This bonus is in addition to the shield's normal bonus to AC. If you lack the room to become large, you attain the maximum size possible in the space available. The shield regains 1d3 of its expended charges daily at dawn.",
	shieldAdd: ["Spriggan Shield", 2, 6],
	usages: 3,
	recovery: "dawn",
	additional: "regains 1d3",
};

MagicItemsList["spyglass of devilish revealing"] = {
	name: "Spyglass of Devilish Revealing",
	source: [["CotO", 742]],
	type: "wondrous item",
	rarity: "rare",
	attunement: true,
	description: "Objects viewed through this spyglass are magnified 4 times, and I have darkvision through it that magical darkness doesn't impede. Once per day as an action, I can activate it to gain truesight for 10 minutes.",
	descriptionFull: [
		"This magic spyglass has the functioning eye of a bone devil bound to it. Objects viewed through the spyglass are magnified to four times their size. While viewing through the spyglass, the item confers darkvision that is not impeded by magical darkness.",
		"In addition, once per day as an action, the user of the spyglass can activate it to gain Truesight for 10 minutes.",
	],
	usages: 1,
	recovery: "dawn",
	action: [["action", "Spyglass (truesight)"]],
};

MagicItemsList["table of cornucopia"] = {
	name: "Table of Cornucopia",
	source: [["CotO", 742]],
	type: "wondrous item",
	rarity: "rare",
	description: "Once per day, I can make this wooden table fill with the food and drink I desire most, which vanishes at dawn if uneaten. Eating it all takes 1 hour; a single creature that eats everything is nourished for a day and gains the benefits of Heroes' Feast.",
	descriptionFull: "This simple-looking magical table is made out of wood. Once per day, you can cause the table to become filled with the food and drink you desire the most. If uneaten, the food remains until dawn, at which point it disappears. It takes 1 hour to consume the food and drink on the table. A single creature who eats everything from the table is completely nourished for one day and benefits from the effects of a heroes' feast spell.",
	usages: 1,
	recovery: "dawn",
};

MagicItemsList["tombstone amulet"] = {
	name: "Tombstone Amulet",
	source: [["CotO", 742]],
	type: "wondrous item",
	rarity: "artifact",
	attunement: true,
	description: "When damage that isn't a critical hit drops me to 0 HP, I can make a Con save (DC 10 or half the damage) to drop to 1 HP instead. I'm automatically stable at 0 HP. I have adv. on saves vs. instant death or dropping to 0 HP, and vs. necromancy spells and undead abilities. If I die, it restores my life as per Raise Dead, once per dawn.",
	descriptionFull: [
		"The tombstone amulet was crafted by the followers of the god of Life from the tombstone of Sarath, the legendary high priest of the Shining Light who banished the Dark Star. It grants you protection from the powers of the undead and death itself. You gain the following benefits:",
		" \u2022 If damage reduces you to 0 hit points, you can make a Constitution saving throw unless the damage is from a critical hit. The DC equals 10 or half the damage you take, whichever number is higher. On a success, you drop to 1 hit point instead.",
		" \u2022 You are automatically stable when reduced to 0 hit points.",
		" \u2022 You gain advantage on saving throws against effects that would kill you instantly or reduce you to 0 hit points.",
		" \u2022 You gain advantage on saving throws against necromancy spells and the special abilities of undead creatures.",
		" \u2022 If you die, the tombstone amulet immediately restores your life as per the raise dead spell. This ability can't be used again until the next dawn.",
	],
	savetxt: { adv_vs: ["instant death", "dropping to 0 HP", "necromancy spells", "undead abilities"] },
	usages: 1,
	recovery: "dawn",
	limfeaname: "Tombstone Amulet (raise dead)",
};

MagicItemsList["torcs of the tower"] = {
	name: "Torcs of the Tower",
	source: [["CotO", 743]],
	type: "wondrous item",
	rarity: "rare",
	attunement: true,
	description: "Six torcs keyed to one another: I sense the direction (and movement) of another torc within 1 hex on the map of Aglarion. Together, the torcs can recall the Arcane Tower from the Astral Plane (no attunement needed). Select the torc's material with the button in the magic item line.",
	descriptionFull: [
		"Created by Master Arlen the Constructor at the order of King Razmyrel Melkar the True, the six Torcs of the Tower were crafted to provide a counter to the powers of the magical academy and as a failsafe mechanism so the Arcane Tower could be recalled from the Astral Plane if needed. Each bracelet was entrusted to one of the six founders of the Red Cloak Lawgivers to be arbiters of their rightful use. Over the past centuries, the true function of the torcs has become shrouded in the past. Some have been handed down through the generations, some have become lost, and some have turned up in the hands of those who have no inkling of their true natures.",
		"The torcs are keyed to one another, and their wearers can sense the direction to a nearby torc of the tower's location, as long as that object is within 1 hex distance in any direction on the map of the Kingdom of Aglarion. If the object is in motion, the wearer knows the direction of its movement.",
		"The torcs each have unique properties, but they can be used together in conjunction to recall the Arcane Tower to the Material Plane from the Astral plane. This use of the torcs does not require attunement.",
		"Adamantine. Once per day as a reaction, you can activate the torc and gain resistance to bludgeoning, piercing, and slashing damage from attacks that aren't adamantine for 3 rounds.",
		"Mithral. Once per day as a reaction, you can activate the torc to grant you AC. For 3 rounds, your AC can't be less than 21, regardless of what kinds of armor you are wearing.",
		"Silver. Once per day as a reaction, you can activate the torc and gain resistance to bludgeoning, piercing, and slashing damage from attacks that aren't silver for 3 rounds.",
		"Iron. Once per day as a reaction, you can activate the torc and gain fire absorption for 1 round. Whenever you are subjected to fire damage, you take no damage and instead regain a number of hit points equal to the fire damage dealt.",
		"Clay. Once per day as a reaction, you can activate the torc and gain lightning absorption for 1 round. Whenever you are subjected to lightning damage, you take no damage and instead regain a number of hit points equal to the lightning damage dealt.",
		"Stone. Once per day as a reaction, you can activate the torc and gain resistance to bludgeoning, piercing, and slashing damage from nonmagical attacks for 3 rounds.",
	],
	allowDuplicates: true,
	usages: 1,
	recovery: "dawn",
	action: [["reaction", ""]],
	choices: ["Adamantine", "Mithral", "Silver", "Iron", "Clay", "Stone"],
	"adamantine": {
		name: "Adamantine Torc of the Tower",
		description: "Once per day as a reaction, I can activate this torc to gain resistance to bludgeoning, piercing, and slashing damage from attacks that aren't adamantine for 3 rounds. I sense the direction of other torcs within 1 hex on the map of Aglarion.",
	},
	"mithral": {
		name: "Mithral Torc of the Tower",
		description: "Once per day as a reaction, I can activate this torc so that for 3 rounds my AC can't be less than 21, regardless of the armor I wear. I sense the direction of other torcs within 1 hex on the map of Aglarion.",
	},
	"silver": {
		name: "Silver Torc of the Tower",
		description: "Once per day as a reaction, I can activate this torc to gain resistance to bludgeoning, piercing, and slashing damage from attacks that aren't silver for 3 rounds. I sense the direction of other torcs within 1 hex on the map of Aglarion.",
	},
	"iron": {
		name: "Iron Torc of the Tower",
		description: "Once per day as a reaction, I can activate this torc to gain fire absorption for 1 round: fire damage instead heals me by that amount. I sense the direction of other torcs within 1 hex on the map of Aglarion.",
	},
	"clay": {
		name: "Clay Torc of the Tower",
		description: "Once per day as a reaction, I can activate this torc to gain lightning absorption for 1 round: lightning damage instead heals me by that amount. I sense the direction of other torcs within 1 hex on the map of Aglarion.",
	},
	"stone": {
		name: "Stone Torc of the Tower",
		description: "Once per day as a reaction, I can activate this torc to gain resistance to bludgeoning, piercing, and slashing damage from nonmagical attacks for 3 rounds. I sense the direction of other torcs within 1 hex on the map of Aglarion.",
	},
};

MagicItemsList["unicorn horn cudgel"] = {
	name: "Unicorn Horn Cudgel",
	source: [["CotO", 744]],
	type: "weapon (club)",
	rarity: "rare",
	attunement: true,
	description: "I gain +1 to attack and damage rolls with this club. It has 3 charges and regains 1d3 at dawn. Per charge, I can heal 2d8+2 HP, cure a disease, or neutralize a poison. For 2 charges, I teleport a willing creature I touch up to 1 mile to a space familiar to me. On a critical hit, I can teleport the target up to 30 ft to a space familiar to me (no charge).",
	descriptionFull: "The horn of a unicorn that has been fashioned into a weapon retains some of the magical properties of the legendary celestial. You gain a +1 bonus to attack and damage rolls made with this magic weapon. The cudgel has 3 charges. While attuned to it, you can expend 1 charge to heal 11 (2d8 + 2) hit points, cure a disease, or neutralize a poison. You can expend multiple charges to heal and/or remove multiple conditions affecting the target. You can expend 2 charges to teleport a willing creature you touch up to 1 mile away to a space that is familiar to you. Additionally, while attuned to the cudgel, on a critical hit, you can choose to teleport the target up to 30 ft. from you to a space that is familiar to you. This ability does not expend a charge. The unicorn horn cudgel regains 1d3 expended charges at dawn.",
	usages: 3,
	recovery: "dawn",
	additional: "regains 1d3",
	weaponOptions: [{
		baseWeapon: "club",
		regExpSearch: /^(?=.*unicorn)(?=.*(cudgel|horn)).*$/i,
		name: "Unicorn Horn Cudgel",
		source: [["CotO", 744]],
		description: "Light; On crit, teleport target up to 30 ft to a space familiar to me",
		modifiers: [1, 1],
		selectNow: true,
	}],
};

MagicItemsList["wand of fire manipulation"] = {
	name: "Wand of Fire Manipulation",
	source: [["CotO", 744]],
	type: "wand",
	rarity: "rare",
	description: "This wand has 7 charges and regains 1d6+1 at dawn. As an action, I can expend 1+ charges for a 15-ft cone dealing 1d6 fire damage per charge (DC 13 Dex half). As a reaction, I can siphon fire from spells targeting me: it regains 1 charge per fire damage die (max 7) and negates that many dice. If I expend the last charge, roll a d20; on a 1, it's destroyed.",
	descriptionFull: [
		"This wand has 7 charges. While holding it, you can use an action to expend 1 or more of its charges to deal 3 (1d6) fire damage in a 15-foot cone for every charge expended. Each creature in the area must make a DC 13 Dexterity saving throw. A creature takes the damage on a failed save, or half as much damage on a successful one.",
		"The wand can siphon fire. While holding it, you can use your reaction to draw in fire effects or damage from spells targeted at you to charge the wand. The wand regains 1 charge for every dice of fire damage siphoned in such a way and negates 1 dice of fire damage per charge regained. The wand cannot have more than 7 charges.",
		"The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.",
	],
	usages: 7,
	recovery: "dawn",
	additional: "regains 1d6+1",
	action: [["action", "Wand of Fire Manip. (cone)"], ["reaction", "Wand of Fire Manip. (siphon)"]],
};

MagicItemsList["wand of the mimic"] = {
	name: "Wand of the Mimic",
	source: [["CotO", 744]],
	type: "wand",
	rarity: "rare",
	description: "7 charges, regains 1d3 at dawn. As an action, I turn an object into a mimic for 1 hour (no conc.), using Animate Objects stats: 1 charge Tiny/Small, 2 Medium, 3 Large, 5 Huge. It's a monstrosity with a bite (piercing +1d4 acid), Adhesive, and False Appearance. Last charge: d20, on a 1 it's destroyed.",
	descriptionFull: [
		"This wand has 7 charges. While holding it, you can use an action to expend 1 or more of its charges to turn an inanimate object into a mimic. You can expend 1 charge to animate a Tiny or Small mimic, 2 charges to animate a Medium mimic, and 3 charges to animate a Large mimic, and 5 charges to animate a Huge mimic. The wand functions as an animate object spell with respect to statistics and rules. However, the object turns into a mimic of the appropriate size, remains animated for 1 hour, and does not require concentration. It is a monstrosity (shapechanger) rather than a construct and can make a bite attack that deals piercing damage with an additional 1d4 acid damage, instead of a slam attack and bludgeoning damage. It also gains the Adhesive and False Appearance traits of a mimic.",
		"The wand regains 1d3 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.",
	],
	usages: 7,
	recovery: "dawn",
	additional: "regains 1d3",
	action: [["action", ""]],
};

MagicItemsList["wand of the sleeping faerie"] = {
	name: "Wand of the Sleeping Faerie",
	source: [["CotO", 745]],
	type: "wand",
	rarity: "uncommon",
	description: "This wand has 7 charges and regains 1d6+1 at dawn. As an action, I can expend 1 charge to cast Sleep (1st level) that only affects fey, even those immune to sleep, +1 charge per spell level above 1st. If I expend the last charge, roll a d20; on a 1, it's destroyed.",
	descriptionFull: "This wand has 7 charges. While holding it, you can use an action to expend 1 or more of its charges to cast the sleep spell from it that only affects fey creatures, even if they are immune to sleep. For 1 charge, you cast the 1st-level version of the spell. You can cast the spell at higher levels by expending additional charges for each spell slot level above 1st. The wand regains 1d6 + 1 expended charges daily at dawn. If you expend the wand's last charge, roll a d20. On a 1, the wand crumbles into ashes and is destroyed.",
	usages: 7,
	recovery: "dawn",
	additional: "regains 1d6+1",
	spellcastingBonus: [{
		name: "1+ charges",
		spells: ["sleep"],
		selection: ["sleep"],
		firstCol: "1+",
		allowUpCasting: true,
	}],
	spellChanges: {
		"sleep": {
			description: "Only affects fey (even if immune to sleep); 5d8+2d8/SL HP of fey fall asleep, lowest HP first",
			changes: "Cast from the Wand of the Sleeping Faerie, Sleep only affects fey creatures, even those immune to sleep. It costs 1 charge, +1 per spell level above 1st.",
		},
	},
};

MagicItemsList["whip of tentacles"] = {
	name: "Whip of Tentacles",
	source: [["CotO", 745]],
	type: "weapon (whip)",
	rarity: "uncommon",
	description: "This whip of dried medusa tentacles counts as magical for overcoming resistance. On a hit, the target must succeed on a DC 11 Con save or be poisoned for 1 minute; it can repeat the save at the end of its turns, ending the effect on a success.",
	descriptionFull: "These whips are crafted from dried medusa tentacles that have been infused with magic to retain the poisoning effect of their stings. The whip of tentacles counts as a magic weapon for the purposes of overcoming damage resistance or vulnerability. Additionally, on a hit, the target of the weapon must succeed on a DC 11 Constitution save or become poisoned for one minute. The target can attempt a new save at the end of its turn. A successful save ends the poisoned condition.",
	weaponOptions: [{
		baseWeapon: "whip",
		regExpSearch: /^(?=.*whip)(?=.*tentacle).*$/i,
		name: "Whip of Tentacles",
		source: [["CotO", 745]],
		description: "Finesse, reach; Magical; DC 11 Con save or poisoned 1 min (save end of each turn)",
		selectNow: true,
	}],
};

MagicItemsList["zombie mask"] = {
	name: "Zombie Mask",
	source: [["CotO", 745]],
	type: "wondrous item",
	rarity: "rare",
	attunement: true,
	description: "While wearing this putrid mask, I have darkvision 60 ft and am invisible to zombies as per the Invisibility spell. When I don it and every hour while wearing it, I must make a DC 10 Con save or be poisoned for 1 hour.",
	descriptionFull: "A zombie mask is crafted from the skin that has been removed from the face of a zombie. The decayed flesh smells putrid, and wearing the mask can easily make you nauseated. While attuned to the mask and wearing it, you gain darkvision 60 ft., and you become invisible to zombies as if you were under the effects of an invisibility spell. When you don the mask and while wearing it, you must make a DC 10 Constitution saving throw against poison every hour or become poisoned for one hour.",
	vision: [["Darkvision", 60]],
};
