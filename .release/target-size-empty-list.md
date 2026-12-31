---
bump: minor
---
`ck-target-size-gate` no longer reports `minSizeAA: true` when no target is declared, and fails when its config has no `targets` list, for example because the key is misspelled. Units are read in any case, so `44PX` is 44 pixels.
