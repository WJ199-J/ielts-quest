/* Chapter-specific connected stories replace the retired checkpoint page. */
(function () {
  'use strict';
  const $=id=>document.getElementById(id);
  const rules=window.IELTS_QUEST_HIDDEN_RULES;
  const sessions=window.IELTS_QUEST_QUIZ_SESSIONS;
  const chapter=Number(new URLSearchParams(location.search).get('chapter'))||1;
  const articles=window.IELTS_QUEST_HIDDEN_COURSES?.[chapter] || (chapter===1?window.IELTS_QUEST_HIDDEN_CHAPTER1:chapter===2?window.IELTS_QUEST_HIDDEN_CHAPTER2:[])||[];
  const escape=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const read=()=>{try{return JSON.parse(localStorage.getItem('ieltsQuestV1'))||{missions:{},words:{},units:{}};}catch(_){return {missions:{},words:{},units:{}};}};
  const owner=()=>{try{return JSON.parse(localStorage.getItem('ieltsQuestAuthSession'))?.user?.id||'guest';}catch(_){return 'guest';}};
  let state=read(), index=-1, draft=null, currentOwner=owner(), feedbackWord=null;
  window.IELTS_QUEST_FEEDBACK_CONTEXT=()=>({chapter,mission:index>=0?`隐藏文章 ${index+1}`:"",title:articles[index]?.titleZh||"",word:feedbackWord?.word||"",ipa:feedbackWord?.ipa||""});
  const signature=a=>JSON.stringify([a.id,a.story,a.newCoreWords.map(w=>[w.word,w.answers,w.acceptedAlternatives])]);
  const progress=()=>state.missions||{};
  function persist() {
    if(!draft || index<0)return;
    const ok=sessions.save(articles[index].id,{...draft,signature:signature(articles[index])});
    $('saveNotice').textContent=ok?'本轮作答已保存在本设备，刷新后可继续。':'本设备保存失败，请不要关闭页面。正式成绩保存状态见下方提示。';
  }
  function drawList() {
    const enabled=chapter>=1&&chapter<=22&&articles.length>0;
    if(chapter!==1&&enabled){
      const introductions={
        2:['植物研究：从设计到综合论证','基础六篇后继续进阶：从森林风险与植物园设计，进入现场验证、证据分类、遗传研究和综合论证。'],
        3:['动物保护：从观察到生态判断','从农场普查进入繁育、疾病、声光记录与动物通道，比较不同解释，再形成有条件的保护建议。'],
        4:['太空探索：从信号到任务决策','从月面信号排查进入彗星成分、样本证据和考察决策，逐步分析测量误差、竞争解释与证据边界。'],
        5:['教育与学习：从参与到证据评估','围绕一场学习展览，经历招生、学科、图书、数学、实验与调查，逐步进入评估、公平性和综合论证。'],
        6:['科技与发明：从原型到可靠系统','围绕工坊设备试验，分析水路、测量、操作与记录，比较技术方案，并核查修复是否真正解决原问题。'],
        7:['文化与历史：从遗迹到多元叙事','从老城参观规则进入考古证据与迁居者记录，逐步辨析解释、权力和展示边界。'],
        8:['语言与交流：从标牌到协商','先比较文字、语音、手势与位置，再进入多语讨论和协商，检验不同沟通方式对理解的影响。'],
        9:['媒体与休闲：从宣传到活动设计','围绕社区节庆，分析媒体、艺术、音乐、运动和旅行，逐步权衡表达、参与、安全与实际条件。'],
        10:['材料与制造：从物品到系统核查','从储物间盘点进入接待、清洁、工坊和冷藏展示，逐步分析用途、材料、维护与责任之间的联系。'],
        11:["服装与时尚：从物件到主张", "从衣橱、修补与照片记录进入时尚展示，区分外观、来源、所有权和解释。"],
        12:["食物与饮食：从菜单到参与", "围绕社区餐桌核查食材、器具、标签和个人选择，再评估服务如何回应不同需要。"],
        13:["建筑与居住：从模型到公共空间", "从建筑模型、居住记录进入入口、维护和公共档案，比较设计与实际使用条件。"],
        14:["交通与旅行：从路线到可靠记录", "比较预订、投递、夜间通行与历史航行，检验时间、路线与文书之间的联系。"],
        15:["政府与政治：从章程到公共论证", "围绕虚构展览和社区章程，比较代表权、迁居叙述、历史材料与公共承诺。"],
        16:["经济与商业：从柜台到账目核查", "追踪合作社的资金、价格、劳动、招聘与合同，逐步分析风险、责任及证据边界。"],
        17:["法律与规则：从许可到证据审查", "在虚构档案审查中区分规则、指控和证明，比较程序、申诉及语言对人的影响。"],
        18:["冲突与和平：从报告到多方解释", "围绕历史展览比较记录、物件和证人叙述，再权衡解释、记忆与展示责任。"],
        19:["人物与关系：从姓名到尊重边界", "从家谱和照片进入关系、工作身份、称谓与隐私，检验标签是否准确代表一个人。"],
        20:["行为与能力：从行动到可复核决策", "围绕社区项目追踪沟通、承诺、误解与应急安排，逐步进入证据比较和取舍。"],
        21:["健康与医疗：从观察到审慎解释", "围绕虚构展览与服务调查，比较身体描述、术语、感受、证据和隐私边界；故事不是诊疗建议。"],
        22:['时间与变化：检验时间记录','基础学习后，继续通过完整故事分析时间尺度、记录先后与因果推断。']
      };
      const intro=introductions[chapter]||['本章隐藏故事','通过连贯故事比较证据，逐步进入条件推理与综合判断。'];
      $('courseHeading').textContent=intro[0];
      $('courseIntro').textContent=intro[1];
      $('scopeNote').textContent='按原书词条及明确列出的注释补入连贯文章；已有正式成绩保持，后续文章逐篇过关解锁。';
      $('hiddenChapterLabel').textContent=`CHAPTER ${chapter} · HIDDEN STORIES`;
    }
    if(!enabled){$('courseHeading').textContent=`Chapter ${chapter} 拓展尚未开放`;$('courseIntro').textContent='本章隐藏故事正在编写与逐词核对，完成后开放。';}

    const base=rules.prerequisites(articles).filter(id=>rules.formal(progress()[id])).length;
    $('gateNote').textContent=enabled?`基础 Mission：${base}/6 过关。六篇正式成绩均达到90%后，可打开隐藏文章开关；随后逐篇过关解锁。`:'本章拓展文章尚未开放。旧独立单句测验已移除，请先测试Chapter 1。';
    $('hiddenToggle').disabled=!enabled||base<6;
    if($('hiddenToggle').disabled){$('hiddenToggle').checked=false;$('articlePath').hidden=true;}
    $('articlePath').innerHTML=enabled?articles.map((a,i)=>{
      const unlocked=rules.gate(state,articles,i),r=progress()[a.id]||{};
      return `<button class="story-entry" data-index="${i}" ${unlocked?'':'disabled'}><span>${String(i+1).padStart(2,'0')}</span><span><b>${escape(a.titleZh)}</b><small>${escape(a.title)} · ${escape(a.level)} · ${a.newCoreWords.length}个目标词/词组${Number(r.attempts)?` · 正式最高${Number(r.bestScore)||0}%`:''}</small></span><span>${!unlocked?'未解锁':rules.formal(r)?'✓ 复习':'阅读'}</span></button>`;
    }).join(''):'';
    $('articlePath').querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>openArticle(Number(b.dataset.index)));
    const finished=articles.filter(a=>rules.formal(progress()[a.id])).length;
    $('hiddenProgress').textContent=enabled?`${finished}/${articles.length} 篇过关`:'本章内容尚未开放';
  }
  function openArticle(i) {
    state=read();
    if(!articles.length || !rules.gate(state,articles,i)){drawList();return;}
    if(typeof articles[i].id==='number'){ location.href=`mission.html?id=${articles[i].id}`;return; }
    index=i;feedbackWord=null;const a=articles[i];draft=sessions.get(a.id,signature(a));
    $('articleTitle').textContent=a.title;
    $('articleTitleZh').textContent=`隐藏文章 ${i+1}/${articles.length} · ${a.titleZh} · ${a.level} · ${a.time}`;
    $('articleShell').hidden=false;
    const target=new URL(location.href);target.searchParams.set('article',String(i+1));history.replaceState(null,'',target);
    renderArticle();
    $('articleShell').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function studyText(a) {
    return a.story.map(p=>`<p>${decorate(p.en,a,false)}</p>`).join('');
  }
  function decorate(text,a,quiz) {
    // A named derivative (e.g. understanding) takes priority over an automatic
    // inflection of a shorter target (understand), so each configured word has a field.
    const matches=window.IELTS_QUEST_VOCABULARY.matches(text,[...a.newCoreWords].sort((a,b)=>b.word.length-a.word.length));
    let cursor=0,html='';
    matches.forEach(m=>{
      html+=escape(text.slice(cursor,m.start));cursor=m.end;
      if(quiz){const value=draft.answers[m.item.word]||'',marked=draft.submitted,ok=draft.feedback?.[m.item.word];
        html+=`<input class="story-input ${marked?(ok?'correct':'wrong'):''}" data-word="${escape(m.item.word)}" value="${escape(value)}" autocomplete="off" autocapitalize="none" spellcheck="false" aria-label="第${a.newCoreWords.findIndex(w=>w.word===m.item.word)+1}空"/>`;
      }else html+=`<button class="story-word" data-word="${escape(m.item.word)}">${escape(m.text)}</button>`;
    });
    return html+escape(text.slice(cursor));
  }
  function renderArticle() {
    if(index<0)return;
    const a=articles[index],testing=draft?.stage==='quiz'||draft?.stage==='result';
    $('storyBody').innerHTML=testing?a.story.map(p=>`<p>${decorate(p.en,a,true)}</p>`).join(''):studyText(a);
    $('wordDetail').textContent=testing?'测试时词义与译文暂时收起。':'点击文章中的下划线词语查看释义并听发音。';
    $('wordDetail').hidden=testing;
    $('startStoryQuiz').hidden=testing;
    $('quizActions').hidden=!testing;
    $('showTranslation').hidden=testing&&!draft?.submitted;
    $('translation').hidden=true;
    $('translation').textContent='';
    $('studyNote').textContent=testing?`保留完整故事语境，隐藏${a.newCoreWords.length}个目标词；同词重复出现只计一题。首次提交计正式成绩，之后修改只算纠错。`:'先读完整故事，点击词语学习。句级翻译默认隐藏；测试提交后可查看。';
    $('showTranslation').hidden=!draft?.firstScore&&draft?.firstScore!==0;
    $('resultPanel').hidden=!draft?.submitted;
    if(draft?.submitted){
      $('resultHeading').textContent=draft.submissions>1?'本轮纠错结果':'本轮正式结果';
      $('roundScore').textContent=`${draft.score}%`;
      $('resultMessage').textContent=`首次正式分：${draft.firstScore}% · 本轮${draft.correct}/${a.newCoreWords.length}正确。纠错不改变正式最高分、进度和测试次数。下一步由你选择。`;
      $('answerList').innerHTML=a.newCoreWords.filter(w=>!draft.feedback?.[w.word]).map(w=>`<li>${escape(w.word)}：${escape(window.IELTS_QUEST_LEXICON?.text(w,chapter)||w.meaning)}</li>`).join('')||'<li>本轮全部答对。</li>';
    }
    const record=progress()[a.id]||{};
    $('formalBest').textContent=`${Number(record.bestScore)||0}%`;
    $('formalAttempts').textContent=String(Number(record.attempts)||0);
    $('formalBar').style.width=`${Number(record.progressScore)||0}%`;
    $('submitStoryQuiz').textContent=draft?.submissions?'检查纠错答案':'提交正式测试';
    $('nextStory').disabled=index+1>=articles.length||!rules.gate(state,articles,index+1);
    $('nextStory').textContent=index+1>=articles.length?'本章隐藏文章已到最后一篇':'阅读下一篇';
    $('storyBody').querySelectorAll('.story-word').forEach(b=>b.onclick=()=>{
      const item=a.newCoreWords.find(w=>w.word===b.dataset.word);feedbackWord=item;
      $('wordDetail').innerHTML=`<b>${escape(item.word)}</b><small>${escape(item.ipa)} · ${item.ipaAccent==='en-US'?'美式':'英式'} · ${escape(window.IELTS_QUEST_LEXICON?.pos(item,chapter)||item.pos)}</small><p class="source-definition">${escape(window.IELTS_QUEST_LEXICON?.text(item,chapter)||item.meaning)}</p><p>本篇用法：${escape(item.meaning)}</p>${item.editorialNote?`<small>${escape(item.editorialNote)}</small>`:""}<small>原书第${item.sourcePage}页</small> <button id="speakWord" type="button">听发音</button>`;
      $('speakWord').onclick=()=>speak(item.word,item.ipaAccent);
    });
    $('storyBody').querySelectorAll('.story-input').forEach(input=>input.oninput=()=>{
      draft.answers[input.dataset.word]=input.value;
      $('storyBody').querySelectorAll('.story-input').forEach(other=>{if(other.dataset.word===input.dataset.word)other.value=input.value;});
      persist();
    });
  }
  function speak(word,accent='en-GB') {
    if(!('speechSynthesis' in window)){ $('saveNotice').textContent='当前浏览器不支持发音，请换用系统浏览器。';return; }
    const utterance=new SpeechSynthesisUtterance(word);utterance.lang=accent;utterance.rate=.85;
    utterance.onerror=()=>{$('saveNotice').textContent='发音暂不可用，请检查系统英语语音或稍后重试。';};
    speechSynthesis.cancel();speechSynthesis.speak(utterance);
  }
  function startRound() {
    if(index<0||!rules.gate(read(),articles,index))return;
    draft={stage:'quiz',answers:{},submissions:0,submitted:false,firstScore:null,score:null,feedback:{}};
    persist();renderArticle();
  }
  function submit() {
    state=read();
    if(index<0||!draft||!rules.gate(state,articles,index))return;
    $('storyBody').querySelectorAll('.story-input').forEach(input=>{draft.answers[input.dataset.word]=input.value;});
    const a=articles[index],result=rules.grade(a,draft.answers),first=draft.submissions===0;
    if(first){
      // Re-read immediately before writing, preserving unrelated Mission/word/unit records.
      rules.recordFirst(state,a,result);
      try{localStorage.setItem('ieltsQuestV1',JSON.stringify(state));}
      catch(_){$('saveNotice').textContent='正式成绩保存失败，尚未提交；请清理设备存储后重试。';return;}
      draft.firstScore=result.score;
    }
    Object.assign(draft,result,{submissions:draft.submissions+1,submitted:true,stage:'result'});
    persist();
    if(first)window.IELTS_QUEST_SYNC?.schedule();
    drawList();renderArticle();
    // Deliberately no navigation or scroll: all scores stay on this result page.
  }
  function returnToReading() {
    if(!draft)return;
    // Reading after an unfinished test abandons it; a subsequent test starts a fresh round.
    if(draft.submissions===0&&!confirm('返回阅读会结束当前未提交测试；再次开始时将重新作答。'))return;
    if(draft.submissions===0){draft=null;sessions.save(articles[index].id,{signature:signature(articles[index]),stage:'study'});}
    else {draft.stage='study';persist();}
    renderArticle();
  }
  $('hiddenToggle').onchange=()=>{ $('articlePath').hidden=!$('hiddenToggle').checked; if(!$('hiddenToggle').checked)$('articleShell').hidden=true; };
  $('startStoryQuiz').onclick=()=>{if(draft?.submissions&&!confirm('开始新一轮正式测试？当前正式成绩会保留，本轮答案将清空。'))return;startRound();};
  $('submitStoryQuiz').onclick=submit;
  $('newStoryRound').onclick=()=>{if(confirm('清空本轮答案并重新正式测试？历史正式成绩保持不变。'))startRound();};
  $('returnReading').onclick=returnToReading;
  $('nextStory').onclick=()=>openArticle(index+1);
  $('showTranslation').onclick=()=>{
    const allowed=draft&&Number(draft.submissions)>0;
    if(!allowed)return;
    $('translation').hidden=!$('translation').hidden;
    $('translation').innerHTML=articles[index].story.map(p=>`<p>${escape(p.en)}<br><span>${escape(p.zh)}</span></p>`).join('');
  };
  $('themeToggle').onclick=()=>{
    const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;localStorage.setItem('ieltsQuestTheme',next);
  };
  document.documentElement.dataset.theme=localStorage.getItem('ieltsQuestTheme')||'light';
  function refresh() {
    const changedOwner=owner()!==currentOwner;currentOwner=owner();state=read();drawList();
    if(index>=0 && (!rules.gate(state,articles,index)||changedOwner)){
      index=-1;draft=null;$('articleShell').hidden=true;
    }else if(index>=0)renderArticle();
    else {
      const n=Number(new URLSearchParams(location.search).get('article'));
      if(n>0&&articles.length>0&&rules.gate(state,articles,n-1)){
        $('hiddenToggle').checked=true;$('articlePath').hidden=false;openArticle(n-1);
      }
    }
  }
  window.addEventListener('ieltsquest:progress-synced',refresh);
  window.addEventListener('ieltsquest:auth-change',refresh);
  window.addEventListener('storage',refresh);
  refresh();
})();
