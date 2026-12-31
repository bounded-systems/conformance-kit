---
bump: minor
---
`ck-target-size-gate` fails when a declared target has a size it cannot resolve, such as a reference to a token that does not exist. It used to pass. Targets with an exception still pass.
