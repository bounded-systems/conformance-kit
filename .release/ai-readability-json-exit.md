---
bump: patch
---
`ck-ai-readability-gate --json` exits 1 when the gate fails, as it already did without `--json`. `AIR_STRICT=0` still turns the failure into a report.
