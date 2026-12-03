# Chapter 3–10 hidden connected stories — 2026-12-03

Status: implemented and automated checks passed. Publication requires the corresponding commit/Pages run; user acceptance remains separate.

48 original bilingual connected stories replace no existing article. Stable new IDs are ch3-hidden-01 through the chapter-specific final ID; original numeric IDs, Chapter 1 hidden IDs and all five previously released supplements remain semantically unchanged. The base-course denominator stays 132.

The batch configures 1316 source targets: 804 previously missing chapter-index entries and 512 reviewed note/derivative/expression entries. Expressions and chapter repeats are entries, not 1316 globally unique headwords. Every target occurs in connected prose, has a source page, a contextual gloss, POS and labelled IPA, and is exposed by the actual cloze renderer. All 240 paragraphs have Chinese translations. There is no isolated 50-question pool or word-card lesson.

| Chapter | New hidden stories | Index coverage including base | Reviewed notes/expressions | New targets |
|---|---:|---:|---:|---:|
| 3 | 6 | 168/168 | 50/50 | 156 |
| 4 | 4 | 75/75 | 21/21 | 78 |
| 5 | 17 | 401/401 | 216/216 | 548 |
| 6 | 5 | 122/122 | 73/73 | 132 |
| 7 | 3 | 79/79 | 36/36 | 57 |
| 8 | 2 | 68/68 | 32/32 | 40 |
| 9 | 6 | 176/176 | 66/66 | 182 |
| 10 | 5 | 152/152 | 18/18 | 123 |

## Source review

The original PDF is the same 337-page source already supplied by the owner; printed page + 11 = PDF page. The frozen expectation ledger retains source SHA-256 and per-entry pages. For Chapters 3–10, all known candidate rows are approved or rejected with reasons. The 25 previously unresolved headings in these chapters were inspected in page images. Truncated OCR rows inent/student/work/food are rejected rather than taught as the apparent source entry. Whole expressions graduate student, by work and junk food replace three of those; the cross-line note logically and overhead projector were added. fragment remains its existing index entry. Source collocations have their own type and must not inflate a claim about unique single words. The unidiomatic source phrase on the hedge is not introduced as a correct idiom.

Source candidate closure is an audit result for this inventory, not proof that every sense or every token in example sentences has become a learning target. Remaining chapters still require review; an additional genuine learning entry found later must be added, not hidden by a frozen denominator.

## Difficulty and sequencing

Hidden stories continue beyond each chapter’s sixth base Mission; none restarts at Easy. Ordered editorial stages progress from condition/evidence checks through competing explanations and multiple variables to limits and a justified, revisable decision. Short chapters use fewer stages; longer chapters consolidate within a stage. Difficulty is based on the reading task and inference demands, not merely word count or a certified CEFR score. Each story has a progressionStage and progressionBasis. Story length exceeds that chapter’s current final-base article baseline. Actual reading difficulty and audio quality remain device/user acceptance items.

## Rules and narrow runtime changes

- Own-chapter six base Missions must each have a formal first-submission score >=90. Earlier hidden articles must then pass in order. Other chapters’ records and direct URLs cannot bypass this.
- Each clean round’s first submission is official. A corrected 100 after seeing answers preserves the original best/last/progress, attempts and unlock result. A genuinely new round may improve it.
- All results remain until the learner chooses another action. Existing records are never cleared or rewritten by this content batch.
- In the hidden renderer only, longer explicit lexical targets win ties over generated inflections, so understanding/detailed/etc. each obtain their own field. Separate occurrences preserve the shorter targets too. This prevents an invisible configured question.
- Hidden pronunciation requests now follow the selected word’s declared en-US/en-GB accent and show that label. CMU-derived broad transcriptions and editorial exceptions are identified; they are not a claim of human listening acceptance on every device.

## Verification

All seven applicable suites pass: test-course-expansion, test-feedback, test-hidden-ui, test-learning, test-source-coverage, test-units, test-hidden-expansion. Actual unit controller/storage runs cover all 48 new stories and 1316 rendered targets, own-chapter gates, first official score -> assisted 100 isolation, retained results, a fresh clean round, and preservation of unrelated Mission/word/Unit state. Original 98 semantic hashes pass; all original 134 numeric article objects and five older supplement objects also compare unchanged against the starting snapshot. git diff --check passes.

Whole-book coverage now stands at 2184/3673 index entries, 1489 missing, 570/570 approved supplementary entries covered, 1137 source candidates pending and 38 heading anchors pending. The complete-file gate remains deliberately BLOCKED; Chapters 11–21 and further approved omissions are not delivered by this batch. Real-device layout, synthesis voice and owner reading acceptance are not replaced by controller tests.

## Story inventory

| ID | Title | Targets | Editorial stage |
|---|---|---:|---:|
| ch3-hidden-01 | The Census beyond the Fence / 围栏之外的动物普查 | 26 | 1 |
| ch3-hidden-02 | The Nursery with Two Explanations / 育幼区的两个解释 | 25 | 2 |
| ch3-hidden-03 | A Pond after the Alarm / 警报之后的池塘 | 27 | 3 |
| ch3-hidden-04 | The Sounds above the Marsh / 湿地上空的声音 | 27 | 3 |
| ch3-hidden-05 | The Corridor through the Valley / 穿越山谷的通道 | 31 | 4 |
| ch3-hidden-06 | The Gate That Changed the Count / 改变统计的那扇门 | 20 | 5 |
| ch4-hidden-01 | The Signal beside the Crater / 陨坑旁的信号 | 23 | 1 |
| ch4-hidden-02 | The Tail with Two Colours / 两种颜色的彗尾 | 22 | 2 |
| ch4-hidden-03 | The Sample That Was Not a Fossil / 并非化石的样本 | 21 | 4 |
| ch4-hidden-04 | The Expedition That Chose to Wait / 选择等待的考察队 | 12 | 5 |
| ch5-hidden-01 | A Place on the Register / 注册名单上的位置 | 31 | 1 |
| ch5-hidden-02 | Who Gets to Speak for the School / 谁能代表学校发言 | 30 | 1 |
| ch5-hidden-03 | The Talent List Nobody Trusted / 无人信任的人才榜 | 32 | 1 |
| ch5-hidden-04 | The Library after the Power Cut / 停电之后的图书馆 | 32 | 2 |
| ch5-hidden-05 | The Shapes in the Courtyard / 庭院里的几何图形 | 31 | 2 |
| ch5-hidden-06 | One Decimal in the Budget / 预算里的一个小数位 | 43 | 2 |
| ch5-hidden-07 | The Laboratory Demonstration / 实验室里的演示 | 33 | 3 |
| ch5-hidden-08 | The Device That Counted Twice / 重复计数的装置 | 30 | 3 |
| ch5-hidden-09 | A Question Worth Investigating / 值得调查的问题 | 34 | 3 |
| ch5-hidden-10 | The Story behind a Historical Claim / 历史主张背后的故事 | 35 | 3 |
| ch5-hidden-11 | The Claims Hidden in a Sentence / 藏在句子里的主张 | 41 | 3 |
| ch5-hidden-12 | The Test before the Public Test / 公开测试前的测试 | 34 | 4 |
| ch5-hidden-13 | The Workshop on Working Methods / 学习方法工作坊 | 39 | 4 |
| ch5-hidden-14 | When Encouragement Becomes Pressure / 鼓励何时变成压力 | 35 | 4 |
| ch5-hidden-15 | The Report That Needed an Editor / 需要编辑的报告 | 23 | 5 |
| ch5-hidden-16 | The Schedule That Looked Fair / 看起来公平的日程 | 23 | 5 |
| ch5-hidden-17 | The Preview That Changed the Course / 改变课程的预览 | 22 | 5 |
| ch6-hidden-01 | The Workshop beneath the Library / 图书馆下的工坊 | 24 | 1 |
| ch6-hidden-02 | The Water That Reached the Basement / 流进地下室的水 | 26 | 2 |
| ch6-hidden-03 | The Attachment That Changed the Reading / 改变读数的附件 | 28 | 3 |
| ch6-hidden-04 | The Instructions beside the Loudspeaker / 扬声器旁的操作说明 | 35 | 4 |
| ch6-hidden-05 | The Fault That Survived a Correction / 纠正之后仍存在的故障 | 19 | 5 |
| ch7-hidden-01 | The Route through the Old Quarter / 老城区的参观路线 | 21 | 1 |
| ch7-hidden-02 | The Pot beneath the Foundation / 地基下的陶罐 | 24 | 3 |
| ch7-hidden-03 | The Visitor Written Out of the Record / 被记录遗漏的来访者 | 12 | 5 |
| ch8-hidden-01 | The Sign at the Language Junction / 语言交汇处的标牌 | 21 | 1 |
| ch8-hidden-02 | The Discussion without a Winner / 没有胜负的讨论 | 19 | 5 |
| ch9-hidden-01 | The Poster before the Festival / 节庆开始前的海报 | 31 | 1 |
| ch9-hidden-02 | The Portrait That Changed the Exhibition / 改变展览的一幅肖像 | 34 | 2 |
| ch9-hidden-03 | The Rehearsal with an Empty Chair / 空椅子旁的排练 | 31 | 3 |
| ch9-hidden-04 | The Games beside the Hall / 礼堂旁的运动项目 | 34 | 3 |
| ch9-hidden-05 | The Route That Ran behind Schedule / 落后于日程的路线 | 32 | 4 |
| ch9-hidden-06 | The Excursion beyond the Programme / 节目之外的短途旅行 | 20 | 5 |
| ch10-hidden-01 | The Stockroom after the Delivery / 交货后的储物间 | 25 | 1 |
| ch10-hidden-02 | The Room Prepared for a Storm / 为暴风雨准备的房间 | 26 | 2 |
| ch10-hidden-03 | The Cleaning Plan with Two Meanings / 有两层含义的清洁计划 | 32 | 3 |
| ch10-hidden-04 | The Workshop at the Old Mill / 旧磨坊里的工坊 | 32 | 4 |
| ch10-hidden-05 | The Window That Hid the Display / 遮住展品的窗口 | 8 | 5 |
