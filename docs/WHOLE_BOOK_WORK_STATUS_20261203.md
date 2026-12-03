# Whole-book hidden-story work — 2026-12-03

**Status: partial delivery; Chapters 2–22 and the complete source file are NOT finished.**

The previous 3,673-entry index is not an exhaustive list of every explicit learning word in the PDF. A source inventory now also records POS-tagged notes/derivatives and a separate queue of illustrated/collocation OCR candidates. Candidate counts are not approved word totals; rejected POS labels are retained with reasons. Exact source-heading mismatches and word-sense review remain outstanding.

The latest batch adds four original bilingual stories to Chapter 2 and one to Chapter 22, with 82 configured targets. The six original base articles in every chapter, all prior IDs, scores and attempts remain. The two native Chapter 2 stories retain their original engine; their manual next action continues to the new story 3. New stories use full-context cloze and the established clean-first-submission rule.

## Current source checks

- Index: 1380/3673 covered; 2293 still missing.
- Reviewed supplementary note/inflection entries: 58/58 covered.
- Source candidates awaiting approval/rejection: 1663 (includes overlapping/non-word OCR candidates; do not add to the approved word total).
- Source-heading anchors needing review: 63.
- Coverage is target-to-prose word-form evidence, not a claim to have independently verified every sense, IPA or real-device voice.

| Chapter | Index entries | In articles | Missing | Reviewed notes covered | Pending source candidates |
|---|---:|---:|---:|---:|---:|
| 1 | 241 | 241 | 0 | 0/0 | 108 |
| 2 | 130 | 130 | 0 | 53/53 | 7 |
| 3 | 168 | 62 | 106 | 0/0 | 51 |
| 4 | 75 | 18 | 57 | 0/0 | 26 |
| 5 | 401 | 69 | 332 | 0/0 | 219 |
| 6 | 122 | 63 | 59 | 0/0 | 74 |
| 7 | 79 | 58 | 21 | 0/0 | 38 |
| 8 | 68 | 60 | 8 | 0/0 | 32 |
| 9 | 176 | 60 | 116 | 0/0 | 67 |
| 10 | 152 | 47 | 105 | 0/0 | 19 |
| 11 | 113 | 41 | 72 | 0/0 | 31 |
| 12 | 173 | 51 | 122 | 0/0 | 36 |
| 13 | 134 | 58 | 76 | 0/0 | 50 |
| 14 | 134 | 52 | 82 | 0/0 | 41 |
| 15 | 149 | 52 | 97 | 0/0 | 128 |
| 16 | 171 | 48 | 123 | 0/0 | 144 |
| 17 | 117 | 45 | 72 | 0/0 | 72 |
| 18 | 212 | 40 | 172 | 0/0 | 128 |
| 19 | 121 | 46 | 75 | 0/0 | 58 |
| 20 | 268 | 43 | 225 | 0/0 | 112 |
| 21 | 417 | 44 | 373 | 0/0 | 217 |
| 22 | 52 | 52 | 0 | 5/5 | 5 |

## Acceptance gate

`node scripts/audit-source-coverage.cjs --require-complete` deliberately exits with BLOCKED while any approved target is absent, source candidate unresolved or source heading outstanding. It is not bypassed by assigning words to plans, adding cards, mentioning a word only in unconfigured prose, or creating draft files. The normal report only loads data referenced by actual entry pages.

Compressed JSON files retain the detailed expectation and coverage ledgers without adding them to the learner page download path. Generate the compact readable summary with `node scripts/audit-source-coverage.cjs --write`.

## Checks passed

- Existing learning, hidden rule/UI, feedback and original semantic-preservation regressions.
- Every new target has a source page, meaning, POS, editorial IPA and an actual configured occurrence in connected prose; all paragraphs have Chinese translations.
- Chapter 2 native-to-supplement handoff, new-story score/correction isolation, old numeric scores retained, Chapter 22 independent prerequisites, and inactive chapters staying closed.
- No new authentication/backend action is required for this batch; existing JSON progress supports the distinct string IDs.
- Real-device pronunciation, visual layout and reading-difficulty acceptance remain user tests.

## Still required

Review the remaining source candidates and 63 heading discrepancies; author Chapter 3–21 and any further approved missing terms for other chapters as connected narratives; review vocabulary senses and difficulty progression; then rerun the full-word gate. Do not claim completion or stop at index-only coverage.
