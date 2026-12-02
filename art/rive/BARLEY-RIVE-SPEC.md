# Barley in Rive: the file contract

Build Barley in the Rive editor and export one file, **`art/rive/barley.riv`**. The app loads it on its own.
Until the file exists, or if anything about it fails, the app keeps using today's SVG Barley, so nothing breaks.

## Turning it on

The pilot is switched off by default. Open the app with **`?rive=1`** once (for example
`https://benskylineclean.github.io/glean/?rive=1`) and that browser keeps using the Rive Barley.
`?rive=0` switches it back. Once Barley looks right everywhere, the switch can be removed so everyone gets him.

## Art direction

- Match the approved style: flat chibi, big glossy eyes, seated and facing front (like `art/barley/donkey-with-wheat.png`).
- Keep the sprig of barley in his mouth.
- **Leave out** the ground shadow, dust puffs, sparkles, hearts and the HEE-HAW sign. The app still draws those around him.

## Artboard

| Setting | Value |
|---|---|
| Artboard name | **`Barley`** (exactly) |
| Size | 512 × 512 (square) |
| Placement | Barley sits on the bottom edge, centered, his body filling about 70% of the height. The app fits the artboard to the bottom center. |
| Background | Transparent |

## State machine

Name it **`Barley`** (exactly). Barley should idle on his own: breathing, blinking, ear twitches, a swishing tail and a bobbing sprig.

### Inputs

| Input | Type | What the app sends | What Barley should do |
|---|---|---|---|
| `mood` | Number | `0` happy · `1` cheer · `2` kind · `3` proud · `4` wow | 0 calm smile · 1 eyes closed, big grin, ears flapping, tail wagging · 2 soft smile, ears down, head tilted · 3 eyes closed, chin up, small smile · 4 wide eyes, "o" mouth, ears up |
| `ask` | Boolean | `true` while Barley is asking a question | Head tilts side to side and the ears wiggle, as if he's curious |
| `wink` | Trigger | Tapping him, random antics | One-eyed wink |
| `kick` | Trigger | Random antics | Back-leg kick with a tail flick |
| `ears` | Trigger | Random antics | Quick ear flaps |
| `heehaw` | Trigger | When he brays (a sound also plays) | Head back, mouth open, ears up |
| `tickle` | Trigger | Random antics | Wiggle and giggle |
| `hop` | Trigger | Reserved for later | A small hop in place |

The app sets `mood` and `ask` once when Barley appears. The triggers fire whenever the app plays that trick.
Spell the names exactly as shown; an input the app doesn't find is skipped.

## Where Barley appears

About 40 places, from 44 px (coach tips) to 180 px (big moments). Check that his face still reads at small sizes.
How often each mood is used today: cheer and happy are the most common, then kind, proud and wow.

## Testing a new file

1. Put the export at `site/art/rive/barley.riv`.
2. Run the preview and open `index.html?rive=1`.
3. Check the welcome screen, the end of a lesson (cheer), a wrong answer (kind) and tapping Barley (wink).
4. Deploy as usual with `npm run deploy`.
