# Chapter 16–22 隐藏故事 — 2026-12-05

本批实现完成，发布以对应Git提交、Pages成功运行及线上文件字节核验为证。用户体验、实际设备音质及整书终验单独进行。

本批新增69篇连贯双语故事、1768条配置测试目标：1752条此前未覆盖的源条目（1040条章节索引＋712条派生/注释/搭配）与16条明确复习目标。这不是1768个全局去重单词。Chapter 22保留既有ch22-hidden-01，新增ch22-hidden-02；其余章从稳定IDch16-hidden-01等开始。每篇5段完整故事和逐段翻译，不恢复单句50题池或词卡课程。

| Chapter | 新增隐藏篇数 | 本章隐藏总篇数 | 新测试目标（含复习） | 本章索引入文 | 已批准补充入文 |
|---|---:|---:|---:|---:|---:|
| 16 | 10 | 10 | 265 | 171/171 | 143/143 |
| 17 | 6 | 6 | 141 | 117/117 | 70/70 |
| 18 | 11 | 11 | 296 | 212/212 | 125/125 |
| 19 | 6 | 6 | 135 | 121/121 | 60/60 |
| 20 | 13 | 13 | 336 | 268/268 | 111/111 |
| 21 | 22 | 22 | 577 | 417/417 | 208/208 |
| 22 | 1 | 2 | 18 | 52/52 | 7/7 |

## 内容、难度与保留规则

- 连贯情境分别围绕合作社经营核查、虚构档案和规则审查、历史展览、家庭与身份记录、社区项目、健康服务展览与反馈、时间记录验证。它们是词汇学习故事，不是投资、医疗或法律操作指南。
- 每篇长度超过本章基础第6篇。以条件证据核对、解释比较、多变量、反证边界、综合判断逐步增加推理要求；较长章节在阶段内巩固。Chapter 22第二篇承接首篇记录冲突，进一步比较文书目的、时间精度与不同解释。编辑阶段不是CEFR认证，也不代表每名读者对每篇的主观难度严格单调。
- 每个目标有语境释义、词性、来源页码与标注口音的音标，并在实际全文填空中有可答字段。resume按Chapter 16“简历”名词与Chapter 21“恢复”动词区分释义、重音及音标。corpus在正文中用于资料集，不把它误教成corpse。
- 原书罕见或旧式表述以来源语境保留说明，不当作现代推荐用语。音标包含既有元数据、CMU宽式转换和人工编辑项；真实设备合成发音仍须试听验收。
- 134个原数字文章、Chapter 1全部15篇隐藏及此前81篇补充文章保持JSON语义哈希一致，含Chapter 11–15和Chapter 22既有首篇。基线bcce44276a0249db5bcfdd43211be26c17151c7d，保留夹具hidden-16-22-preserved-hashes.json。
- 每章基础6篇/132总分母不变。各章自己的6篇基础正式首交均>=90%才解锁隐藏，再逐篇过关。纠错到100%不改正式最高/最后分、次数、进度、完成或下一篇解锁；新一轮正式首交可提高纪录。结果停留，由用户主动决定下一步。
- 新目标使用独立字符串ID，沿用既有JSON同步结构；不修改真实账号记录、认证、SQL、同步协议或其它章节课程正文。

## 验证

9组适用回归：test-course-expansion、test-feedback、test-learning、test-units、test-source-coverage、test-hidden-expansion、test-hidden-11-15、test-hidden-16-22、test-hidden-ui。实际页面控制器覆盖Chapter 3–22共146篇、3832个测试目标，逐篇验证先修与顺序、每个目标字段、首交后纠错100隔离、新轮次、结果停留和无关记录保留。既有134＋15＋81篇语义保留及原98篇基准有断言。git diff --check必须通过。此证据不等于真实账号跨设备端到端验收。

## 整书核验边界

书末按章索引3673/3673条已配置入文（全局去重3630词头），已批准正文补充条目1573/1573入文。另有115条源候选及38处词头定位仍待审，完整文件检查仍BLOCKED/fullBookComplete=false。索引全覆盖不能误报为整份PDF全部学习词、词义、发音都已验收。候选含OCR与重叠，不能直接相加为单词总数。

## 新故事目录

| ID | 标题 | 目标条目 | 编辑阶段 |
|---|---|---:|---:|
| ch16-hidden-01 | The Shop That Outgrew Its Counter / 长大得太快的小店 | 33 | 1 |
| ch16-hidden-02 | The Fund with Two Different Totals / 两种总额的基金 | 33 | 1 |
| ch16-hidden-03 | The Price beneath the Receipt / 收据之下的价格 | 28 | 2 |
| ch16-hidden-04 | The Work Hidden from the Payroll / 工资表看不到的工作 | 34 | 2 |
| ch16-hidden-05 | The Interview That Changed Its Question / 改变提问的面试 | 24 | 3 |
| ch16-hidden-06 | The Notice before the Restructuring / 重组之前的通知 | 31 | 3 |
| ch16-hidden-07 | The Auction with an Unclear Owner / 所有者未明的拍卖 | 27 | 4 |
| ch16-hidden-08 | The Shipment in the Contract Margin / 合同页边的货运安排 | 19 | 4 |
| ch16-hidden-09 | The Growth Line That Turned Down / 向下转折的增长线 | 27 | 5 |
| ch16-hidden-10 | The Case That Belonged Elsewhere / 不该归在这里的案卷 | 9 | 5 |
| ch17-hidden-01 | The Rule beneath the Permission Slip / 许可单下的规则 | 26 | 1 |
| ch17-hidden-02 | The Complaint with an Empty Evidence Box / 证据栏空着的投诉 | 28 | 2 |
| ch17-hidden-03 | The Allegation That Changed in Retelling / 转述中改变的指控 | 33 | 3 |
| ch17-hidden-04 | The Hearing beyond the Loudest Voice / 不只听最大声音的听审 | 24 | 3 |
| ch17-hidden-05 | The Gate in the Prison Model / 监狱模型中的门 | 17 | 4 |
| ch17-hidden-06 | The Words the Archive Chose to Keep / 档案决定保留的词 | 13 | 5 |
| ch18-hidden-01 | The Report across the Dividing Line / 分界线两侧的报告 | 29 | 1 |
| ch18-hidden-02 | The Objects behind the Battle Painting / 战斗画背后的物件 | 31 | 1 |
| ch18-hidden-03 | The Fleet on the Planning Map / 规划图上的舰队 | 28 | 2 |
| ch18-hidden-04 | The Camp beyond the Supply List / 供应清单之外的营地 | 27 | 2 |
| ch18-hidden-05 | The Warning That Changed in Volume / 音量变化的警报 | 28 | 3 |
| ch18-hidden-06 | The Contest with a Borrowed Strategy / 借来战略的竞赛 | 28 | 3 |
| ch18-hidden-07 | The Protest at the Museum Gate / 博物馆门口的抗议 | 27 | 3 |
| ch18-hidden-08 | The Drill That Stopped before the Storm / 暴风雨前停止的演练 | 23 | 4 |
| ch18-hidden-09 | The Monument beyond the Medal / 奖章之外的纪念碑 | 25 | 4 |
| ch18-hidden-10 | The Withdrawal That Preserved the Record / 保住记录的撤离 | 23 | 5 |
| ch19-hidden-01 | The Names inside the Family Album / 家庭相册里的名字 | 29 | 1 |
| ch19-hidden-02 | The Wedding with Two Sets of Captions / 有两套注释的婚礼 | 25 | 2 |
| ch19-hidden-03 | The Council beyond the Job Titles / 职位之外的委员会 | 24 | 3 |
| ch19-hidden-04 | The Stage beside the Public Record / 公共记录旁的舞台 | 23 | 3 |
| ch19-hidden-05 | The Form That Misread a Person / 误读一个人的表格 | 19 | 4 |
| ch19-hidden-06 | The Host at the Last Door / 最后一扇门的主人 | 15 | 5 |
| ch20-hidden-01 | The Work behind the Reminder / 提醒背后的工作 | 29 | 1 |
| ch20-hidden-02 | The Garden before the Guests Arrived / 宾客到来前的花园 | 26 | 1 |
| ch20-hidden-03 | The Message That Lost Its Attachment / 丢掉附件的通知 | 27 | 2 |
| ch20-hidden-04 | The Meeting That Reshuffled Its Agenda / 重新排议程的会议 | 25 | 2 |
| ch20-hidden-05 | The Greeting That Became a Performance / 变成表演的问候 | 27 | 2 |
| ch20-hidden-06 | The Advertisement That Promised Too Much / 许诺过多的广告 | 25 | 3 |
| ch20-hidden-07 | The Comment That Turned into a Dispute / 变成争执的一条评论 | 22 | 3 |
| ch20-hidden-08 | The Image That Magnified a Rumour / 放大传闻的图像 | 27 | 3 |
| ch20-hidden-09 | The Emergency Plan That Stayed on Paper / 仍在纸上的应急方案 | 28 | 4 |
| ch20-hidden-10 | The Route behind the Closed Door / 关闭的门后的路线 | 20 | 4 |
| ch20-hidden-11 | The Decision beyond the First Impression / 第一印象之外的决定 | 26 | 4 |
| ch20-hidden-12 | The Proposal That Could Be Declined / 可以拒绝的提案 | 16 | 5 |
| ch21-hidden-01 | The Face on the Clinic Poster / 诊所海报上的脸 | 30 | 1 |
| ch21-hidden-02 | The Handrail in the Access Trial / 通行试验中的扶手 | 32 | 1 |
| ch21-hidden-03 | The Labels inside the Body Model / 身体模型里面的标签 | 26 | 1 |
| ch21-hidden-04 | The Survey before the Diagnosis / 诊断之前的问卷 | 30 | 2 |
| ch21-hidden-05 | The Medicine Cabinet in the Exhibition / 展览里的药柜 | 26 | 2 |
| ch21-hidden-06 | The Clinic beyond the Procedure Diagram / 操作图之外的诊所 | 24 | 2 |
| ch21-hidden-07 | The Door That Made a Visit Difficult / 让来访变难的一扇门 | 25 | 2 |
| ch21-hidden-08 | The Instructions beside the Washbasin / 洗手池旁的说明 | 23 | 2 |
| ch21-hidden-09 | The Case Notes with Different Conditions / 病历里的不同情况 | 25 | 3 |
| ch21-hidden-10 | The Smile in the Feedback Form / 反馈表中的笑容 | 30 | 3 |
| ch21-hidden-11 | The Complaint Written in Anger / 愤怒中写下的投诉 | 29 | 3 |
| ch21-hidden-12 | The Room beside the Memorial / 纪念展旁的房间 | 25 | 3 |
| ch21-hidden-13 | The Person beyond the Personality Score / 人格分数之外的人 | 30 | 3 |
| ch21-hidden-14 | The Invitation That Allowed Hesitation / 允许犹豫的邀请 | 24 | 3 |
| ch21-hidden-15 | The Welcome without an Assumption / 不带预设的欢迎 | 22 | 4 |
| ch21-hidden-16 | The Caption That Needed More Evidence / 需要更多证据的注释 | 31 | 4 |
| ch21-hidden-17 | The Record That Respected a Closed Door / 尊重关闭之门的记录 | 18 | 4 |
| ch21-hidden-18 | The Temper beneath the Timetable / 时间表之下的情绪 | 28 | 4 |
| ch21-hidden-19 | The Apology after the Wrong Label / 贴错标签之后的道歉 | 21 | 4 |
| ch21-hidden-20 | The Last Question on the Survey / 问卷上的最后一个问题 | 19 | 5 |
| ch18-hidden-11 | The Pause before the Exhibition Reopened / 展览重开前的停顿 | 27 | 5 |
| ch20-hidden-13 | The Explorer beside the Garden Maze / 花园迷宫旁的探索者 | 38 | 5 |
| ch21-hidden-21 | The Quiet Hour after the Survey / 调查后的安静时段 | 36 | 5 |
| ch21-hidden-22 | The Message beyond the Waiting Room / 候诊室之外的消息 | 23 | 5 |
| ch22-hidden-02 | The Morning after the Archive Changed Its Clock / 档案馆改钟后的清晨 | 18 | 5 |

## 内容模块与发布

本批新故事位于data/hidden-chapters16-22.js，在公共课程注册表之前由真实入口加载。既有故事仍在hidden-supplements.js；聚合注册表统一保持原ID、排序与进度键。文件分章传输，避免一次上传完整合并大文件；这不是隐藏旧课程或追加删词补丁。三入口及实际控制器测试均加载同一模块。
