# Frontiers of Eberron: Quickstone for MPMB

Add-on scripts for [MorePurpleMoreBetter's character sheet](https://www.flapkan.com/) with the player content from
*Frontiers of Eberron: Quickstone* (Keith Baker & Imogen Gingell, 2024). The book uses the 2024 rules, so these
scripts are written for the **5.5e (2024) sheet, v24.0.0 or later**.

## Which file to import

Import with the sheet's **Add Extra Materials > Import / Export > Import a file with additional material** menu.

| File | What it adds |
|---|---|
| `FoEQ All-in-One.js` | Everything below in one file. Easiest choice. |
| `FoEQ Species.js` | Gargoyle, Gnoll, Harpy, Medusa, Eberron Tiefling (7 Fiendish Legacies), Warforged, Worg, and the Steel Jaws weapon |
| `FoEQ Spells.js` | New: Gray Gaze, Orien Step. Reprinted: Earthbind, Earth Tremor, Enemies Abound, Magecraft, Mold Earth |
| `FoEQ Feats.js` | Lesser Dragonmark (12 marks), the 5 druidic order Initiate feats, Orb/Rod/Staff/Wand Expert, Hewn for Battle, Wings of Stone, Shadow's Gift of Stone, Stone Eyes, Voice of the Fury, and the Wandslinger Fighting Style |
| `FoEQ Magic Items.js` | All 37 magic items from chapter 5 |

If you import the files separately, import `FoEQ Spells.js` as well: the Medusa, Harpy, Mark of Passage,
Voice of the Fury, Shock and Ore, and Quickstone Whisperer use its spells.

## Notes

- Species have no ability score increases, as in the 2024 rules. Feats that give a +1 list it in the Ability Scores
  dialog; set it there yourself.
- Pick a Tiefling legacy with the **Racial Options** button after typing "Eberron Tiefling" (or e.g. "Risian Tiefling").
- Pick a dragonmark with the small button in the Lesser Dragonmark feat line.
- Reprinted Xanathar's spells are only added if your sheet doesn't have them already.
- A few spells these options grant come from *Xanathar's Guide to Everything* (Control Flames, Enervation) and need
  that book's content on the sheet to show up.
- The book doesn't give a damage type for Steel Jaws; the script uses Piercing, like the Worg's Bite.
- Age and weight lines are left out where the book doesn't give them.

After editing one of the four separate files, run `./make-all-in-one.sh` to rebuild the all-in-one file.
