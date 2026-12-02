# Glean character look specs

Each character is one JSON object rendered by `render.js` (`GleanCharacters.draw(spec)`), in the style of the approved reference
sheet: flat chibi figures, big glossy eyes, soft shading, belted robes, small brown feet, a prop in front or in the right hand.

Write ONE object per character, keyed by the character's exact name from `../cast-plan/cast.json` (`n`).

## Fields (all optional except skin and robe)
| field | values |
|---|---|
| `skin` | `light` `olive` `tan` `brown` `deep` (or a hex) |
| `hair` | `black` `dark` `brown` `auburn` `blond` `gray` `white` (or hex) |
| `hairStyle` | `short` `curly` `long` `wavy` `curlylong` `wild` `bald` `bun` `receding` |
| `beard` | `short` `full` `long` `goatee` `stubble` ; `beardC` to colour it differently from hair (e.g. `white`) |
| `age` | `child` (drawn smaller) `adult` `old` |
| `head` | `hood` `scarf` (shows a little hair) `veil` `headcloth` (Israelite head cloth with a band) `turban` `mitre` (high priest) `cap` `helmet` `feathers` (Philistine) `nemes` (Pharaoh) |
| `headC` | colour of the head covering ; `band` (and `band2`) band colours on headcloth/hood ; `jewel` on turban/crown |
| `crown` | `true` (gold) or a colour ; `crownStyle: "tall"` = Persian tiara |
| `halo` `wings` `glow` `flowers` | true (angels only get halo/wings; `glow` = heavenly light; `flowers` = flower crown) |
| `plume` | helmet crest colour (Roman red) |
| `robe` | main garment colour (hex) ; `trim` hem/neck colour ; `stripes` two vertical stripes colour (tallit-like) |
| `mantle` | open over-cloak colour (also colours the sleeves) ; `cape` cloak behind the body (kings, officers) |
| `toga` | Roman toga colour ; `togaStripe` (officials: `#8E2A3A`) |
| `coat` | array of 3–5 colours: a striped coat (Joseph) |
| `ephod` | high priest's ephod colour (adds the 12-stone breastpiece) |
| `armor` | armour colour (Roman `#B0B6BE`, bronze `#B8864A`) ; with `short: true` and `legs` (skin or legging hex) |
| `collar` | broad collar colour (Egyptians) |
| `sash` | diagonal sash colour ; `belt` colour or `false` ; `buckle` colour |
| `fur` | true = camel-hair texture (John the Baptist, Elijah) |
| `satchel` | bag colour (cross-body strap) ; `firewood: true` bundle on the back |
| `short` | true = knee-length tunic (soldiers, working boys, Egyptians) |
| `shoes` | shoe colour |
| `prop` | one of: `crook` `staff` `rod` `serpentstaff` `starstaff` `scepter` `spear` `palm` `sword` `sling` `torch` `trumpet` `reed` `cross` `sickle` (held in right hand) · `jar` `water` `perfume` `oil` `flask` `scroll` `book` `tablets` `chest` `gift` `basket` `reedbasket` `loaves` `bread` `cup` `bowl` `pouch` `coin` `letter` `fish` `net` `fleece` `cloth` `sheaf` `grain` `lamb` `dove` `tambourine` `shofar` `harp` `lamp` `keys` `stones` `hammer` `tools` `shield` `plate` `wax` `needle` `figs` `chains` `tent` (held in front with both hands) ; `basketOf: "fruit"`, `shieldC`, `clothC` |
| `prop2` | a second prop (rare) |
| `pose` | `up` = both arms raised (praise, victory). Normally leave unset: the prop decides the pose. |
| `big` | true = drawn larger (Goliath only) |
| `note` | REQUIRED: one sentence of historical/biblical reasoning for the look (dress, culture, colours, prop), with a reference |

## Historical guidance
- Israelites/Hebrews (patriarchs to Jesus' day): olive to tan skin, dark hair, wool or linen tunics in earth tones (undyed cream, brown, madder red, indigo blue, olive), belts or sashes, men bearded, head cloths for travel and sun; women in long robes with head scarves or veils. Shepherds: crook, satchel, rough brown/cream wool.
- Wealthy/royalty: purple (costly murex dye), crimson, fine linen, gold trim; kings with crowns, capes, scepters.
- Egyptians: lighter brown to brown skin, white linen, broad blue/gold collars, short kilts (`short`) for workers and soldiers, shaved heads or black wigs; Pharaoh with `nemes`.
- Priests: white linen; the high priest with `mitre`, `ephod`, blue robe (Exodus 28). Levites in white linen.
- Philistines: `feathers` headdress, bronze armour, round shields.
- Babylonians/Persians: rich embroidered robes, tall caps (`crownStyle: "tall"` for kings), curled beards (`beard: "full"`), turbans; Persian purple and gold.
- Romans: lighter skin varies; soldiers `helmet` + `plume` + `armor` + `short`; officials `toga` with `togaStripe`.
- Cushites/Ethiopians (the Ethiopian official, Ebed-melech, Zipporah possibly): `deep` skin, rich colours.
- First-century Jews: tunics with mantles, prayer-shawl stripes (`stripes`) for devout men, Pharisees with fuller robes and stripes; fishermen in short practical tunics, nets/fish.
- Children (`age: "child"`): Samuel, David as a boy, Miriam as a girl, Josiah, Rhoda (young), the boy with the loaves, Naaman's servant girl, Jairus's daughter, Baby John (draw as a small child), Ishmael, Benjamin can be young.
- Angels: never frightening; `wings`, `halo`, white/gold/soft robes, `glow` for the heavenly host. Cherubim/seraphim: same base with `wings` and `glow`.
- Avoid stereotypes: give every culture dignity; vary skin tones realistically for the Ancient Near East (mostly olive and tan, Egyptians tan/brown, Cushites deep, Romans light/olive).
- Make every character distinguishable at a glance: vary robe colours, headwear and props within each act.
- Keep villains readable but not scary: Goliath `big: true`, Haman sly purple, Pharaoh grand.
- Groups (e.g. "Pharisees and scribes"): design ONE representative member.
- Characters with two looks: design the main look (the one used most in lessons); mention the second look in `note`.
- Do NOT create Jesus, God the Father or the Holy Spirit (they are symbols, not people). Do not create animals or symbols.

## Output
A JSON file: `{ "Exact Name": { ...spec, "note": "..." }, ... }`. Validate with `node validate.mjs specs/partN.json`.
