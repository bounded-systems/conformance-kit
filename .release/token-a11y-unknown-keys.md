---
bump: minor
---
`ck-token-a11y` fails when its config has an unknown key, or declares no member to run. Both used to pass. Keys that start with `$`, such as `$comment`, are still ignored.
