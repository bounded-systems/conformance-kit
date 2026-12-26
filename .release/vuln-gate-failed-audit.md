---
bump: minor
---
`ck-vuln-gate` exits 1 when `npm audit` answers with an error or without vulnerability counts. Offline runs, which used to report 0, now fail.
