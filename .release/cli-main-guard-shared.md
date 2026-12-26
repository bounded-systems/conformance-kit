---
bump: minor
---
Every gate and generator CLI now checks whether it was started directly with a shared `lib/is-main` helper instead of its own copy, and that check follows a symlink (an npm bin) or a path with a space to the real file.
