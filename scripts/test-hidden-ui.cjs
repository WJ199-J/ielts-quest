/* Run the actual page controller with an isolated DOM/storage harness; no user records are used. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
function setup(seed,search='?chapter=1',extra=[]){
 const memory=new Map([['ieltsQuestV1',JSON.stringify(seed)],...extra]),elements=new Map(),events={};let href='https://example.test/unit.html'+search;
 const decode=s=>s.replaceAll('&#39;',"'").replaceAll('&quot;','"').replaceAll('&amp;','&');
 function element(id){if(elements.has(id))return elements.get(id);const e={id,hidden:['articleShell','articlePath','resultPanel','quizActions','translation','showTranslation'].includes(id),textContent:'',checked:false,disabled:id==='hiddenToggle',dataset:{},style:{},scrollIntoView(){},setAttribute(){},children:[]};
 Object.defineProperty(e,'innerHTML',{get(){return e.html||''},set(html){e.html=html;e.children=[];for(const match of html.matchAll(/<(button|input)[^>]*>/g)){const tag=match[0],word=/data-word="([^"]*)"/.exec(tag),index=/data-index="([^"]*)"/.exec(tag),value=/value="([^"]*)"/.exec(tag);e.children.push({dataset:word?{word:decode(word[1])}:index?{index:index[1]}:{},value:value?decode(value[1]):'',disabled:/\sdisabled/.test(tag),type:match[1]});}}});
 e.querySelectorAll=selector=>e.children.filter(x=>selector.includes('input')?x.type==='input':selector.includes('data-index')?'index'in x.dataset:x.type==='button');elements.set(id,e);return e;}
 const document={getElementById:element,documentElement:{dataset:{}},querySelectorAll:()=>[]};const window={document,addEventListener:(name,fn)=>events[name]=fn,IELTS_QUEST_SYNC:{schedule(){}}};
 const context={window,document,localStorage:{getItem:k=>memory.get(k)||null,setItem:(k,v)=>memory.set(k,v)},location:{search,get href(){return href},set href(v){href=v}},history:{replaceState:(_a,_b,u)=>href=String(u)},URL,URLSearchParams,console,confirm:()=>true,Date};vm.createContext(context);
 for(const file of ['data/missions.js',...Array.from({length:21},(_,i)=>`data/chapter${i+2}.js`),'data/additional-missions.js','data/hidden-chapter1.js','data/hidden-chapters16-22.js','data/source-review-supplements.js','data/hidden-supplements.js','data/source-lexicon.js','assets/vocabulary-pattern.js','assets/source-lexicon.js','assets/quiz-session.js','assets/hidden-course.js','assets/unit.js'])vm.runInContext(fs.readFileSync(file,'utf8'),context);
 return {context,element,memory,events,record:()=>JSON.parse(memory.get('ieltsQuestV1')),href:()=>href};
}
const base={missions:Object.fromEntries([1,2,3,4,5,6].map(id=>[id,{bestScore:94,lastScore:94,progressScore:94,completed:true,completionScore:94,completionRuleVersion:3,completionMethod:'first-submit-90-plus',attempts:3}])),words:{beach:{seen:3}},units:{'unit-ch1':{bestScore:100,completed:true,attempts:1}}};
const locked=setup({missions:{}});assert(locked.element('hiddenToggle').disabled);assert(locked.element('articleShell').hidden);
const bypass=setup({missions:{}},'?chapter=1&article=1');assert(bypass.element('articleShell').hidden);
for(const chapter of [23,24,99]){const t=setup(base,`?chapter=${chapter}&article=1`);assert(t.element('hiddenToggle').disabled);assert(t.element('articleShell').hidden);assert(!t.element('articlePath').innerHTML);}
const chapter2base={missions:Object.fromEntries([7,8,9,10,11,12].map(id=>[id,{bestScore:94,progressScore:94,completed:true,completionMethod:'first-submit-90-plus',attempts:1}]))};
const locked2=setup(base,'?chapter=2&article=1');assert(locked2.element('hiddenToggle').disabled);assert(!locked2.href().includes('mission.html'));
const chapter2=setup(chapter2base,'?chapter=2');assert(!chapter2.element('hiddenToggle').disabled);const entries2=chapter2.element('articlePath').querySelectorAll('[data-index]');assert.equal(entries2.length,7);assert.equal(entries2[0].disabled,false);assert.equal(entries2[1].disabled,true);entries2[1].onclick();assert(!chapter2.href().includes('mission.html'));entries2[0].onclick();assert.equal(chapter2.href(),'mission.html?id=13');assert.deepEqual(chapter2.record(),chapter2base);
const withFirst=JSON.parse(JSON.stringify(chapter2base));withFirst.missions[13]={bestScore:95,progressScore:95,completed:true,completionMethod:'first-submit-90-plus',attempts:2};
const chapter2next=setup(withFirst,'?chapter=2&article=2');assert.equal(chapter2next.href(),'mission.html?id=14');assert.deepEqual(chapter2next.record(),withFirst);
const h=setup(base);const $=h.element;assert(!$('hiddenToggle').disabled);$('articlePath').querySelectorAll('[data-index]')[0].onclick();assert(!$('articleShell').hidden);assert($('showTranslation').hidden);
$('startStoryQuiz').onclick();assert($('wordDetail').hidden);assert(!$('quizActions').hidden);
let inputs=$('storyBody').querySelectorAll('.story-input');inputs.forEach((x,i)=>{x.value=i===0?'wrong':x.dataset.word;x.oninput();});
const restored=setup(h.record(),'?chapter=1&article=1',[['ieltsQuestQuizSessionsV1',h.memory.get('ieltsQuestQuizSessionsV1')]]);assert.equal(restored.element('storyBody').querySelectorAll('.story-input')[0].value,'wrong');
$('submitStoryQuiz').onclick();assert.equal($('roundScore').textContent,'92%');assert.equal($('formalBest').textContent,'92%');assert.equal($('formalAttempts').textContent,'1');const url=h.href();
inputs=$('storyBody').querySelectorAll('.story-input');inputs.forEach(x=>{x.value=x.dataset.word;x.oninput();});$('submitStoryQuiz').onclick();assert.equal($('roundScore').textContent,'100%');assert.equal($('formalBest').textContent,'92%');assert.equal($('formalAttempts').textContent,'1');assert.equal(h.href(),url);assert(!$('resultPanel').hidden);assert(!$('nextStory').disabled);
const record=h.record();for(const id of [1,2,3,4,5,6])assert.deepEqual(record.missions[id],base.missions[id]);assert.deepEqual(record.words,base.words);assert.deepEqual(record.units,base.units);
const draft=JSON.parse(h.memory.get('ieltsQuestQuizSessionsV1')).guest['ch1-hidden-01'];assert.equal(draft.firstScore,92);assert.equal(draft.score,100);assert.equal(draft.submissions,2);
const again=setup(h.record(),'?chapter=1&article=1',[['ieltsQuestQuizSessionsV1',h.memory.get('ieltsQuestQuizSessionsV1')]]);assert.equal(again.element('roundScore').textContent,'100%');assert.equal(again.element('formalBest').textContent,'92%');assert.equal(again.element('formalAttempts').textContent,'1');
$('nextStory').onclick();assert.match($('articleTitleZh').textContent,/2\/24/);assert($('showTranslation').hidden);assert($('resultPanel').hidden);
const nativeDone=JSON.parse(JSON.stringify(withFirst));nativeDone.missions[14]={bestScore:95,progressScore:95,completed:true,completionMethod:'first-submit-90-plus',attempts:1};
const supplement=setup(nativeDone,'?chapter=2&article=3');assert(!supplement.element('articleShell').hidden);assert.match(supplement.element('articleTitleZh').textContent,/3\/7/);assert(!supplement.href().includes('mission.html'));const get=supplement.element;
get('startStoryQuiz').onclick();get('storyBody').querySelectorAll('.story-input').forEach((x,i)=>{x.value=i===0?'incorrect':x.dataset.word;x.oninput();});get('submitStoryQuiz').onclick();const formal=Number(get('formalBest').textContent.replace('%',''));assert(formal>=90&&formal<100);get('storyBody').querySelectorAll('.story-input').forEach(x=>{x.value=x.dataset.word;x.oninput()});get('submitStoryQuiz').onclick();assert.equal(Number(get('formalBest').textContent.replace('%','')),formal);assert.equal(get('formalAttempts').textContent,'1');assert.equal(supplement.record().missions[13].bestScore,95);assert.equal(supplement.record().missions[14].bestScore,95);
const lastBase={missions:Object.fromEntries([95,96,97,98,133,134].map(id=>[id,{bestScore:94,progressScore:94,completed:true,completionMethod:'first-submit-90-plus',attempts:1}]))};
const lastChapter=setup(lastBase,'?chapter=22&article=1');assert(!lastChapter.element('hiddenToggle').disabled);assert(!lastChapter.element('articleShell').hidden);assert(lastChapter.element('courseHeading').textContent.includes('时间与变化'));const wrongBase=setup(base,'?chapter=22&article=1');assert(wrongBase.element('hiddenToggle').disabled);assert(wrongBase.element('articleShell').hidden);
console.log('PASS actual UI controller: prerequisites, URL guard, Chapter 2 native/supplement routing and correction isolation; Chapter 22 independent gate; unknown chapters blocked, study/test isolation, 92→correction100 keeps formal92/attempts1, result retained, next by click, unrelated user data preserved.');
// Exercise all hidden articles in Chapters 3–22 through the actual controller, not a parallel grading model.
const catalog=setup({missions:{}}).context.window,allCourses=catalog.IELTS_QUEST_HIDDEN_COURSES;
let tested=0;
for(let chapter=3;chapter<=22;chapter++){
 const baseIds=catalog.IELTS_QUEST_MISSIONS.filter(m=>m.chapter===chapter&&m.courseTrack!=='hidden').map(m=>m.id);
 const passed={bestScore:94,lastScore:94,progressScore:94,completed:true,completionMethod:'first-submit-90-plus',attempts:2};
 const seed={missions:Object.fromEntries(baseIds.map(id=>[id,{...passed}])),words:{retained:{seen:7}},units:{retained:{score:81}}};
 const initial=setup(seed,`?chapter=${chapter}`);assert(!initial.element('hiddenToggle').disabled);assert.equal(initial.element('articlePath').children.length,allCourses[chapter].length);
 const otherBase=setup(base,`?chapter=${chapter}&article=1`);assert(otherBase.element('hiddenToggle').disabled);assert(otherBase.element('articleShell').hidden);
 for(let i=0;i<allCourses[chapter].length;i++){
  const article=allCourses[chapter][i],trial=setup(seed,`?chapter=${chapter}&article=${i+1}`),el=trial.element;
  assert(!el('articleShell').hidden,article.id);assert(el('articleTitle').textContent===article.title);
  const wordButtons=el('storyBody').querySelectorAll('.story-word');
  for(const button of wordButtons){button.onclick();const item=article.newCoreWords.find(w=>w.word===button.dataset.word),book=catalog.IELTS_QUEST_LEXICON.describe(item,chapter);for(const row of book.rows)assert(el('wordDetail').innerHTML.includes(row.meaning.replaceAll('&','&amp;').replaceAll('\"','&quot;').replaceAll("'",'&#39;').replaceAll('<','&lt;').replaceAll('>','&gt;')),article.id+'/'+item.word+' truncated sense');}
  el('startStoryQuiz').onclick();let fields=el('storyBody').querySelectorAll('.story-input');
  const words=new Set(fields.map(f=>f.dataset.word));assert.equal(words.size,article.newCoreWords.length,article.id+': obscured/overlapping target has no field');
  const wrong=article.newCoreWords[0].word;fields.forEach(f=>{f.value=f.dataset.word===wrong?'deliberately-wrong':f.dataset.word;f.oninput();});
  const url=trial.href();el('submitStoryQuiz').onclick();const official=Math.round((article.newCoreWords.length-1)/article.newCoreWords.length*100);
  assert.equal(el('formalBest').textContent,`${official}%`);assert.equal(el('formalAttempts').textContent,'1');assert(!el('resultPanel').hidden);assert.equal(trial.href(),url);
  fields=el('storyBody').querySelectorAll('.story-input');fields.forEach(f=>{f.value=f.dataset.word;f.oninput();});el('submitStoryQuiz').onclick();
  assert.equal(el('roundScore').textContent,'100%');assert.equal(el('formalBest').textContent,`${official}%`);assert.equal(el('formalAttempts').textContent,'1');assert.equal(trial.href(),url);
  const result=trial.record();for(const id of baseIds)assert.deepEqual(result.missions[id],seed.missions[id]);assert.deepEqual(result.words,seed.words);assert.deepEqual(result.units,seed.units);
  // A genuine new clean round may improve the official best; assisted resubmission above did not.
  el('newStoryRound').onclick();el('storyBody').querySelectorAll('.story-input').forEach(f=>{f.value=f.dataset.word;f.oninput();});el('submitStoryQuiz').onclick();
  assert.equal(el('formalBest').textContent,'100%');assert.equal(el('formalAttempts').textContent,'2');
  seed.missions[article.id]={...passed};tested++;
 }
}
assert.equal(tested,146);
console.log('PASS 146 actual-controller article flows across Chapters 3–22: own-chapter six-Mission gate, all 3832 targets visible as quiz fields, first-score/correction isolation, results retained, fresh-round improvement, unrelated state preserved.');
// The newly reviewed source targets must have actual editable fields and isolated formal records.
let addedTargets=0;
for(const article of catalog.IELTS_QUEST_SOURCE_REVIEW_SUPPLEMENTS){
 const chapter=article.chapter,course=allCourses[chapter],index=course.findIndex(a=>a.id===article.id),pass={bestScore:94,progressScore:94,completed:true,completionMethod:'first-submit-90-plus',attempts:2};
 const ids=catalog.IELTS_QUEST_MISSIONS.filter(a=>a.chapter===chapter&&a.courseTrack!=='hidden').map(a=>a.id);
 const seed={missions:Object.fromEntries([...ids,...course.slice(0,index).map(a=>a.id)].map(id=>[id,{...pass}])),words:{untouched:{seen:3}},units:{untouched:{score:81}}};
 const blocked=setup({...seed,missions:Object.fromEntries(ids.map(id=>[id,{...pass}]))},`?chapter=${chapter}&article=${index+1}`);assert(blocked.element('articleShell').hidden);
 const trial=setup(seed,`?chapter=${chapter}&article=${index+1}`),el=trial.element;assert(!el('articleShell').hidden);el('startStoryQuiz').onclick();
 let fields=el('storyBody').querySelectorAll('.story-input');assert.equal(new Set(fields.map(f=>f.dataset.word)).size,article.newCoreWords.length,article.id+' hidden quiz target');addedTargets+=article.newCoreWords.length;
 const wrong=article.newCoreWords[0].word;fields.forEach(f=>{f.value=f.dataset.word===wrong?'wrong':f.dataset.word;f.oninput();});el('submitStoryQuiz').onclick();const best=el('formalBest').textContent,url=trial.href();assert.notEqual(best,'100%');
 fields=el('storyBody').querySelectorAll('.story-input');fields.forEach(f=>{f.value=f.dataset.word;f.oninput();});el('submitStoryQuiz').onclick();assert.equal(el('roundScore').textContent,'100%');assert.equal(el('formalBest').textContent,best);assert.equal(el('formalAttempts').textContent,'1');assert.equal(trial.href(),url);assert(!el('resultPanel').hidden);
 for(const [id,record] of Object.entries(seed.missions))assert.deepEqual(trial.record().missions[id],record);assert.deepEqual(trial.record().words,seed.words);assert.deepEqual(trial.record().units,seed.units);
}
assert.equal(addedTargets,108);console.log('PASS 10 source-review stories: all 108 targets have actual fields; prerequisites, assisted-score isolation and existing records preserved.');
// Pronunciation request uses the word's declared accent; no real-device sound quality is claimed.
for(const [chapter,index,word,accent] of [[3,0,'buffalo','en-US'],[4,2,'synthetic','en-GB']]){
 const articles=allCourses[chapter],ids=catalog.IELTS_QUEST_MISSIONS.filter(a=>a.chapter===chapter&&a.courseTrack!=='hidden').map(a=>a.id),pass={bestScore:94,progressScore:94,completed:true,completionMethod:'first-submit-90-plus'};
 const seed={missions:Object.fromEntries([...ids,...articles.slice(0,index).map(a=>a.id)].map(id=>[id,{...pass}]))};
 const h=setup(seed,`?chapter=${chapter}&article=${index+1}`);let utterance;
 h.context.SpeechSynthesisUtterance=function(word){this.text=word;};h.context.speechSynthesis=h.context.window.speechSynthesis={cancel(){},speak(u){utterance=u}};
 const button=h.element('storyBody').querySelectorAll('.story-word').find(b=>b.dataset.word===word);assert(button);button.onclick();h.element('speakWord').onclick();assert.equal(utterance.lang,accent);assert.equal(utterance.text,word);
}
console.log('PASS hidden word accent label and en-US/en-GB speech request routing.');
