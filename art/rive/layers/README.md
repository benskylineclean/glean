# Barley layers for Rive

Every PNG is the full 171 × 241 frame, so they line up when they're all dropped at the same spot.
Import them in this order, bottom to top: tail, body, ear-left, ear-right, head, eyes-patch, brow-left, brow-right, mouth-patch, mouth, sprig.
(The ear-*-0..3, -base and -cap files are the ear split into bendable pieces; use them only for bones.)

Pivot points (x, y in the 171 × 241 frame) — set each layer's origin here before animating:

| Layer | Pivot | Moves |
|---|---|---|
| body | 85, 236 | breathing squash, hop |
| head | 85, 162 | tilt, chin up, heehaw |
| ear-left | 44.4, 69.3 | flap, droop |
| ear-right | 104, 57 | flap, droop |
| tail | 31, 207 | swish, wag |
| sprig | 124, 141 | bob |
