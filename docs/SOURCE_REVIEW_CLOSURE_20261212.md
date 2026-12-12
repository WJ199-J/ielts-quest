# 环节1：源词条核对与文章补漏 — 2026-12-12

## 结果

- 115条待核候选：110条有效学习词或搭配、5条词性OCR碎片（ai、at×3、ar）。北半球搭配删除OCR尾字母i，未丢弃真正词条。
- 110条中，disastrous、precipitation已配置在原文章中；另外108条新增到10篇完整双语故事（Chapter 1的16–24，Chapter 2的7）。
- 38处词头定位对照原书图像核实；保留源PDF SHA-256、印刷页、PDF页及裁剪坐标。penicillin核对正文词头，排除页脚索引的假定位。
- 全部3673条按章索引、1683条已确认补充词/搭配有文章目标映射；覆盖门禁通过。5356是条目，不是全局去重单词数。
- evitable、shallow-hearted、bite on granite保留原书来源，用故事明确解释罕见语域或原书用语，不冒充现代常用表达。

## 保持与校验

- 原299篇文章语义哈希逐一一致，含134篇数字文章、Chapter 1原15篇和其他150篇补充。没有清空、修正或重算真实账号成绩。
- 每章6篇基础、132基础分母、正式首交>=90%逐篇解锁、纠错不改正式分与次数、结果停留全部保持。
- 新文每篇5段双语，承接已有最后隐藏故事，逐步加入多来源、条件约束、竞争解释、证据反思；每个新目标都有真实可答字段。
- 测试脚本共10组，含新增108目标的实际控制器、首交→纠错100隔离、结果停留、先修及原记录保留。

## 新增文章

| 章/顺序 | 标题 | 新目标 |
|---|---|---:|
| 1/16 | 两张不一致的地图 · The Map That Did Not Agree | 10 |
| 1/17 | 港湾路线复核 · The Harbour Route Review | 10 |
| 1/18 | 三个站点，一份数据 · Three Shelters, One Dataset | 13 |
| 1/19 | 被打断的补给试验 · The Interrupted Supply Trial | 14 |
| 1/20 | 解读不稳定的山坡 · Reading the Unstable Slope | 10 |
| 1/21 | 湿地证据听证 · The Wetland Evidence Hearing | 10 |
| 1/22 | 修复方案的比较 · The Restoration Comparison | 12 |
| 1/23 | 展览与它的观众 · The Exhibition and Its Audience | 10 |
| 1/24 | 最终报告不能终结追问 · The Final Report Cannot Close the Question | 12 |
| 2/7 | 共享花园档案 · The Shared Garden Archive | 7 |

## 查阅证据

- `source-review-decisions-20261212.json`：115条决定与38处定位证据。
- `source-word-article-map-20261212.csv.gz`：逐条页码、状态、文章ID与链接，含245条历史及新排除项供追溯。
- `source-coverage-current.json.gz`、`source-coverage-summary.json`：当前覆盖明细及按章汇总。
- `source-review-preserved-hashes.json`、`scripts/test-source-review.cjs`：原299篇不变与新文源目标覆盖。

## 边界

这次完成的是原书确认学习词条到文章目标的覆盖闭环。非任意英文字符、所有释义或设备发音的完成保证；语义、难度、手机布局、音质和账号跨设备真实测试属于后续验收。部署须以同批实际Git提交与Pages成功运行证明，不用本地文件替代上线证据。
