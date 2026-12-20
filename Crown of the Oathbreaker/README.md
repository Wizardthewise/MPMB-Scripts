# Crown of the Oathbreaker for MPMB

Add-on scripts for [MorePurpleMoreBetter's character sheet](https://www.flapkan.com/) with the player content from
*Crown of the Oathbreaker* (Elderbrain, 2022). The book uses the 2014 rules, so these scripts are written for the
**5e (2014) sheet, v13.1 or later** (this includes the current v14 releases of the 2014 sheet).

## Which file to import

Import with the sheet's **Add Extra Materials > Import / Export > Import a file with additional material** menu.

| File | What it adds |
|---|---|
| `CotO All-in-One.js` | Everything below in one file. Easiest choice. |
| `CotO Subclasses.js` | All 36 subclasses from Appendix E, three per class (see below) |
| `CotO Feats.js` | Adaptive Personality, Blessed Spirit, Braveheart, Focused Aim, Gravetouched, Guardian, Hellfire Channeler, Mounted Charger, Scourge of the Undead, Shadowcaster, Spell Tattoo, Stern Justicar, Trap Engineer |
| `CotO Spells.js` | Disable Construct, Fortify Soul, Immobilize, Infuse with Entropy, Instant Tent, Lungrot Vapor, Melancholic Melody, Melt Flesh, Music of the Spheres, Rally, Shadowcraft Conjuration, Shadowcraft Evocation, Shout, Steadfast, Suffocate, Wither Limb |
| `CotO Magic Items.js` | All 46 magic items from Appendix C |

### Subclasses

| Class | Subclasses |
|---|---|
| Barbarian | Fear Rager, Frenzied Mutant, Spelleater |
| Bard | College of Dirge Singers, High Speaker, Pretender |
| Cleric | Congregation Domain, Darkness Domain, Ooze Domain |
| Druid | Circle of the Bloom, Circle of the Savage Blood, Inheritor of the Unbegotten |
| Fighter | Commander, Mercenary, Royal Guard |
| Monk | Stonefist, Way of the Nine Seals, Way of the Tentacle |
| Paladin | Oath of the Inquisitor, Oath of Cleansing, Oath of Protection |
| Ranger | Feyfriend, Monster Tamer, Siege Beast Master |
| Rogue | Spellthief, Spy, Umbral Stalker |
| Sorcerer | Entropist Bloodline, Lycanthropic Bloodline, Primordial Energy Savant |
| Warlock | the Chaos Wielder, the Dragon Patron, the Witchservant |
| Wizard | Academic Wizard, Arcane Sentinel, School of Shadow |

## Notes

- Feats that give a +1 to an ability score add it automatically.
- **Dragon Patron**: pick your dragon type with the *Choose Feature* button on the Draconic Ancestry feature (6th level).
  The breath weapon scales like the dragonborn's (2d6, +1d6 at character levels 6, 11, and 16).
- **Way of the Nine Seals**: put the word "Hellfire" in the name of an attack (e.g. "Hellfire Unarmed Strike") to show
  the extra 1d4 fire damage of Hellfire Fist on the attack line.
- **Torcs of the Tower**: pick the torc's material (Adamantine, Mithral, Silver, Iron, Clay, Stone) with the button in
  the magic item line.
- Attacks that only exist while a feature is active (Monstrous Aspect, Hybrid Form, Fey Armament, Ooze Form) are
  available in the attack drop-down, but not added automatically.
- Fixes for typos in the book: the Oath of Protection spell table is titled "Oath of the Crown Spells" in the book;
  the Rally spell lists a 30-foot cube as its range but a 50-foot cube in its text (the script keeps both); the
  Shadow Step feature (Umbral Stalker) is read as "within your speed".
- The book's own spell named Shout is added as `shout-coto`, so it won't clash with another Shout spell.

After editing one of the four separate files, run `./make-all-in-one.sh` to rebuild the all-in-one file.
