# Chapter 11–15 隐藏故事交付 — 2026-12-04

状态：实现与8组自动回归通过；发布证据见对应Git提交、GitHub Pages成功运行和线上文件字节核验。用户体验验收单独进行。

本批新增28篇连贯双语故事、730条配置目标（449条此前未入文的本章索引词＋281条此前未入文的派生/注释/词组条目，非全局去重单词）。每篇5段、逐段中文翻译，配语境释义、词性、口音标注音标和来源页码。目标在实际全文填空中均有可答输入框。不是独立单句50题池，也不是词卡课程。

| Chapter | 新隐藏篇数 | 新目标条目 | 本章索引入文 | 已批准补充条目入文 |
|---|---:|---:|---:|---:|
| 11 | 4 | 101 | 113/113 | 31/31 |
| 12 | 6 | 156 | 173/173 | 35/35 |
| 13 | 5 | 125 | 134/134 | 49/49 |
| 14 | 5 | 123 | 134/134 | 41/41 |
| 15 | 8 | 225 | 149/149 | 128/128 |

## 学习规则与边界

- 每章6篇基础文章不改，总基础分母132不改。原134个数字文章、Chapter 1的15篇隐藏及此前53篇补充文章均与07d25a660e29dcba370a13525f5a5ca23794c8c8起点JSON语义哈希一致。测试夹具保存在hidden-11-15-preserved-hashes.json。
- 新ID为ch11-hidden-01等，独立写入既有进度结构；没有读取或修改真实用户成绩。没有更改认证、SQL或同步协议。
- 本章6篇基础正式首交均>=90%后开放隐藏入口，再按本章隐藏顺序过关。其它章节成绩和直接URL不能绕过；纠错后的100%不改变正式最高/最后分、进度、次数或解锁。全新一轮正式首交可提高纪录。提交后停留结果，由用户选择下一步。
- 难度承接各章第6篇，按照条件/证据核对、解释比较、多变量、反证与局限、综合判断的编辑阶段递进；短章可跨阶段。长度均超过现有基础第6篇。标签不是外部CEFR认证，不保证每个读者的主观难度单调。
- 原词与搭配分别有独立正文出现，避免长短目标遮蔽；不只检查字面出现。音标元数据包含CMU宽式映射、已有课程和人工编辑来源，不代表真机语音已逐词试听验收。
- 原书少见/旧式措辞在故事语境中解释，不将不自然的旧表达冒充常用现代惯用法。故事为原创，书中词头、明确注释与词组保留来源类型及页码。

## 验证证据

8组回归：test-course-expansion、test-feedback、test-learning、test-units、test-source-coverage、test-hidden-expansion、test-hidden-11-15、test-hidden-ui。实际页面控制器共运行77篇（保留48篇Chapter 3–10＋本批28篇＋既有Chapter 22一篇）、2064个输入目标，验证先修、顺序、正式首交→纠错100隔离、结果停留、新一轮提升和无关状态保持。134＋15＋53篇旧文章的语义保存有独立哈希断言。git diff --check必须通过。

## 尚未完成

本次按甲方最新指令仅发布11–15。先前Chapter 16–22新增草稿仍未发布；Chapter 22既有首篇保持。全书索引当前2633/3673入文，仍缺1040；已批准补充词/词组854/854入文，851个源候选及38处词头定位仍待核。fullBookComplete=false，整份文件完成检查仍应BLOCKED，不能把本批完成称作整书完成。部分源候选是OCR碎片或重叠，不能把候选数直接当词数。手机布局、词义细节、阅读难度与设备音频需用户体验验收。

## 故事目录

| ID | 故事 | 目标条目 | 阶段 |
|---|---|---:|---:|
| ch11-hidden-01 | The Wardrobe with Two Owners / 有两个主人的衣橱 | 24 | 1 |
| ch11-hidden-02 | The Thread across the Repair Table / 修补桌上的线 | 23 | 2 |
| ch11-hidden-03 | The Necklace in the Photograph / 照片里的项链 | 24 | 4 |
| ch11-hidden-04 | The Fashion Show That Changed Its Question / 改变问题的时装展示 | 30 | 5 |
| ch12-hidden-01 | The Menu before the Harvest / 收获之前的菜单 | 26 | 1 |
| ch12-hidden-02 | The Bowl That Changed the Order / 改变点单的一只碗 | 33 | 2 |
| ch12-hidden-03 | The Labels on the Fruit Table / 水果桌上的标签 | 33 | 3 |
| ch12-hidden-04 | The Bakery beside the Supper Room / 晚餐厅旁的面包房 | 31 | 3 |
| ch12-hidden-05 | The Guest Whose Choices Were Missing / 选择未被记录的宾客 | 21 | 4 |
| ch12-hidden-06 | The Bar with a Different Purpose / 用途不同的吧台 | 12 | 5 |
| ch13-hidden-01 | The Building beside the Model / 模型旁的建筑 | 26 | 1 |
| ch13-hidden-02 | A Room for More than One Life / 容纳不同生活的一间房 | 31 | 2 |
| ch13-hidden-03 | The Entrance Nobody Had Drawn / 图上遗漏的入口 | 30 | 3 |
| ch13-hidden-04 | The Water beneath the Floor / 地板下的水 | 27 | 4 |
| ch13-hidden-05 | The Terrace in the Public Record / 公共记录中的露台 | 11 | 5 |
| ch14-hidden-01 | The Journey beyond the Booking Screen / 预订页面之外的旅程 | 29 | 1 |
| ch14-hidden-02 | The Packet That Took the Wrong Route / 走错路线的小包 | 30 | 2 |
| ch14-hidden-03 | The Crossing That Changed at Night / 夜里改变的换乘点 | 28 | 3 |
| ch14-hidden-04 | The River Voyage on the Old Chart / 旧图上的河流航程 | 22 | 4 |
| ch14-hidden-05 | The Memorial at the End of the Route / 路线终点的纪念地 | 14 | 5 |
| ch15-hidden-01 | The Charter with Two Margins / 留着两种批注的章程 | 33 | 1 |
| ch15-hidden-02 | The Delegation That Had No Mandate / 没有授权的代表团 | 30 | 2 |
| ch15-hidden-03 | The Address between Two Countries / 两国之间的地址 | 36 | 2 |
| ch15-hidden-04 | The European Labels on the Crates / 货箱上的欧洲标签 | 28 | 3 |
| ch15-hidden-05 | The Map That Could Not Fit One Story / 装不下单一故事的地图 | 29 | 3 |
| ch15-hidden-06 | The Common Room in the New Charter / 新章程中的公共房间 | 23 | 4 |
| ch15-hidden-07 | The Crown in the Election Display / 选举展里的王冠 | 24 | 4 |
| ch15-hidden-08 | The Promise That Needed an Explanation / 需要解释的承诺 | 22 | 5 |
