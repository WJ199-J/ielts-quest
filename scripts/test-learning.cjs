const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
function classes() {
  const values = new Set();
  return { add: (...v) => v.forEach(x => values.add(x)), remove: (...v) => v.forEach(x => values.delete(x)), contains: v => values.has(v), toggle: (v, yes) => yes ? values.add(v) : values.delete(v) };
}
const memory = new Map();
const elements = new Map();
let inputs = [];
function element() { return { classList: classes(), dataset: {}, value: '', textContent: '', disabled: false, scrollIntoView() {}, appendChild() {}, setAttribute() {}, removeAttribute() {}, focus() {} }; }
const doc = {
  getElementById(id) { if (!elements.has(id)) elements.set(id, element()); return elements.get(id); },
  querySelectorAll() { return inputs; }, querySelector() { return element(); }, createElement() { return element(); }
};
const ctx = { window: { location: { search: '?id=4' }, matchMedia: () => ({ matches: false }), scrollTo() {}, addEventListener() {} }, document: doc,
  localStorage: { getItem: k => memory.get(k) ?? null, setItem: (k, v) => memory.set(k, v) },
  URLSearchParams, URL, console, Date, Set, Map };
vm.createContext(ctx);
for (const file of ['data/missions.js', ...Array.from({ length: 21 }, (_, i) => `data/chapter${i + 2}.js`), 'data/additional-missions.js', 'data/hidden-chapters16-22.js','data/source-review-supplements.js','data/hidden-supplements.js','data/review-vocabulary.js', 'data/source-lexicon.js','assets/vocabulary-pattern.js','assets/source-lexicon.js', 'assets/quiz-session.js','assets/hidden-course.js']) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), ctx);
const html = fs.readFileSync(path.join(root, 'mission.html'), 'utf8');
const inline = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)].map(m => m[1]).find(s => s.includes('function gradeQuiz'));
new Function(inline);
assert(!html.split('</html>')[1].trim(), 'No script text outside HTML');
vm.runInContext(inline.slice(0, inline.indexOf('    // EVENTS')), ctx);
vm.runInContext('renderMissionRecord = () => {}; renderWordProgress = () => {}; setVocabularyVisible = () => {}; currentMission = missions.find(m => m.id === 4);', ctx);
function run(s) { return vm.runInContext(s, ctx); }
function input(word, value, surface = word) {
  const x = element(); x.dataset = { word, surface }; x.value = value;
  x.closest = () => ({ querySelector: () => null, appendChild() {} }); return x;
}
run('currentQuizWords = getAllCoreWords(currentMission).slice(0,2); quizSession = {signature:quizSignature(),words:currentQuizWords.map(w=>w.word),answers:{},assisted:false,stage:"quiz"}');
inputs = [input('weather', 'wrong'), input('sunshine', 'sunshine')];
run('gradeQuiz()');
assert.equal(run('getMissionState(4).attempts'), 1);
assert.equal(run('getMissionState(4).completed'), false);
inputs[0].value = 'weather';
run('resubmitAnswers()');
assert.equal(run('getMissionState(4).completed'), false, 'Correction never completes');
assert.equal(run('getMissionState(4).attempts'), 1, 'Correction does not add attempts');
assert.equal(run('getMissionState(4).bestScore'), 50, 'Correction cannot inflate best score');
assert.equal(run('getMissionState(4).lastScore'), 50, 'Correction cannot replace formal last score');
const draft = run('window.IELTS_QUEST_QUIZ_SESSIONS.get(4,quizSignature())');
assert.equal(draft.firstScore, 50);
assert.equal(draft.score, 100);
assert.equal(draft.submitted, true);
assert.equal(draft.isCorrection, true);
assert.equal(draft.answers.weather, 'weather');
run('currentMission = missions.find(m => m.id === 4); currentQuizWords = getAllCoreWords(currentMission).slice(0,17)');
inputs = run('currentQuizWords').map((word, index) => input(word.word, index === 0 ? 'wrong' : word.word));
run('quizSubmitted = false; quizSession = {signature:quizSignature(),words:currentQuizWords.map(w=>w.word),answers:{},assisted:false}; gradeQuiz()');
assert.equal(run('getMissionState(4).completed'), true);
assert.equal(run('getMissionState(4).completionMethod'), 'first-submit-90-plus');
assert.equal(run('getMissionState(4).completionScore'), 94, 'Formal completion keeps the real score');
assert.equal(run('getMissionState(4).progressScore'), 94, 'Progress grows to the real score, not 100');
inputs[0].value = run('currentQuizWords[0].word');
run('resubmitAnswers()');
assert.equal(run('getMissionState(4).completionScore'), 94, 'Correction to 100 cannot inflate formal completion');
assert.equal(run('getMissionState(4).progressScore'), 94, 'Correction to 100 cannot inflate progress');
assert.equal(run('getMissionState(4).bestScore'), 94, 'Best score stays at formal 94');
run('quizSubmitted = false; quizSession = {signature:quizSignature(),words:currentQuizWords.map(w=>w.word),answers:{},assisted:false}; gradeQuiz()');
assert.equal(run('getMissionState(4).completionScore'), 100, 'A later clean first submission may improve the formal score');
assert.equal(run('getMissionState(4).progressScore'), 100);
run('currentMission = missions.find(m=>m.id===6); quizSubmitted=false; quizSession={signature:quizSignature(),words:[],answers:{},assisted:true}; gradeQuiz()');
assert.equal(run('getMissionState(6).completed'), false, 'Reading answers mid-attempt makes practice only');
run('currentMission=missions.find(m=>m.id===2); quizSubmitted=false; quizSession={signature:quizSignature(),words:[],answers:{},assisted:false}');
inputs = [input('island', 'wrong'), input('cliff', 'cliff')];
run('gradeQuiz()');
inputs[0].value = 'island';
run('resubmitAnswers()');
assert.equal(run('getMissionState(2).completed'), false, 'New correction on Mission 2 cannot trigger historical repair');
assert.equal(run('storyContainsWord(missions.find(m=>m.id===24), findVocabulary("rotate"))'), true);
assert.equal(run('storyContainsWord(missions.find(m=>m.id===26), findVocabulary("equip"))'), true);
assert.equal(run('acceptedAnswers(findVocabulary("rotate"),{dataset:{word:"rotate",surface:"rotated"}}).includes("rotated")'), true);
run(`for (const mission of missions) {
  currentMission = mission;
  currentQuizWords = getAllCoreWords(mission).filter(word => storyContainsWord(mission, word));
  const used = new Set();
  const text = mission.story.map(sentence => createQuizSentence(sentence.en, used)).join(' ');
  if (used.size !== currentQuizWords.length) throw new Error('Unrendered candidates in Mission ' + mission.id);
  if ((text.match(/class="quiz-input"/g)||[]).length !== used.size) throw new Error('Input count mismatch in Mission ' + mission.id);
  const decorated = mission.story.map(sentence => decorateStoryText(sentence.en)).join(' ');
  if (decorated.includes('$1')) throw new Error('Replacement artifact in Mission ' + mission.id);
}`);
for (const mission of run('missions.filter(m=>m.id>=99)')) {
  run(`currentMission=missions.find(m=>m.id===${mission.id}); currentQuizWords=getAllCoreWords(currentMission).filter(w=>storyContainsWord(currentMission,w)); quizSubmitted=false; quizSession={signature:quizSignature(),words:currentQuizWords.map(w=>w.word),answers:{},assisted:false}`);
  inputs=run('currentQuizWords').map(word=>input(word.word,word.word));
  run('gradeQuiz()');
  assert.equal(run(`getMissionState(${mission.id}).bestScore`),100);
  inputs.forEach(x=>x.value='wrong');run('resubmitAnswers()');
  assert.equal(run(`getMissionState(${mission.id}).bestScore`),100);
  assert.equal(run(`getMissionState(${mission.id}).attempts`),1);
}
assert.deepEqual(Array.from(run('navigationTrack(missions.find(m=>m.id===12)).filter(m=>m.chapter===2).map(m=>m.id)')),[7,8,9,10,11,12]);
assert.deepEqual(Array.from(run('navigationTrack(missions.find(m=>m.id===13)).map(m=>m.id)')),[13,14]);
run('loadMission(13)');assert.equal(ctx.window.location.href,'unit.html?chapter=2','Old bookmarked hidden URL requires prerequisites');
const trackSeed={missions:Object.fromEntries([7,8,9,10,11,12].map(id=>[id,{bestScore:94,progressScore:94,completed:true,completionMethod:'first-submit-90-plus',attempts:1}])),words:{},units:{}};
memory.set('ieltsQuestV1',JSON.stringify(trackSeed));run('appState=loadAppState()');assert.equal(run('canOpenMission(missions.find(m=>m.id===13))'),true);assert.equal(run('canOpenMission(missions.find(m=>m.id===14))'),false);
run('currentMission=missions.find(m=>m.id===13);currentQuizWords=getAllCoreWords(currentMission).filter(w=>storyContainsWord(currentMission,w));quizSubmitted=false;quizSession={signature:quizSignature(),words:currentQuizWords.map(w=>w.word),answers:{},assisted:false}');
inputs=run('currentQuizWords').map((word,i)=>input(word.word,i?'wrong':word.word));run('gradeQuiz()');const lowScore=run('getMissionState(13).bestScore');inputs.forEach(x=>x.value=x.dataset.word);run('resubmitAnswers()');assert.equal(run('getMissionState(13).bestScore'),lowScore);assert.equal(run('getMissionState(13).attempts'),1);assert.equal(run('canOpenMission(missions.find(m=>m.id===14))'),false,'Correction cannot unlock second hidden story');
run('quizSubmitted=false;quizSession={signature:quizSignature(),words:currentQuizWords.map(w=>w.word),answers:{},assisted:false};gradeQuiz()');assert.equal(run('canOpenMission(missions.find(m=>m.id===14))'),true,'Clean formal pass unlocks the next story');
run("appState.missions[14]={completed:true,bestScore:94,progressScore:94,completionMethod:'first-submit-90-plus'};currentMission=missions.find(m=>m.id===14);goToNextMission()");assert.equal(ctx.window.location.href,'unit.html?chapter=2&article=3','Manual next enters the first new supplement after the retained native stories');
run('window.IELTS_QUEST_QUIZ_SESSIONS.save(4,{signature:"test",words:["weather"]})');
assert.equal(run('window.IELTS_QUEST_QUIZ_SESSIONS.get(4,"other")'), null);
memory.set('ieltsQuestAuthSession', JSON.stringify({ user: { id: 'test-user' } }));
assert.equal(run('window.IELTS_QUEST_QUIZ_SESSIONS.get(4,"test")'), null, 'Drafts do not leak between guest and accounts');
const cloud = fs.readFileSync(path.join(root, 'assets/cloud-progress.js'), 'utf8');
vm.runInContext(cloud.slice(0, cloud.indexOf('  function mergeWord')) + 'window.testMerge = mergeMission;})();', ctx);
const historical = { bestScore: 100, completed: true, completionMethod: 'user-confirmed-legacy-completion', attempts: 1 };
ctx.fixture = historical;
assert.equal(run('window.testMerge(2,fixture,{}).completed'), true, 'Keep accepted Mission 2 completion');
assert.equal(run('window.testMerge(3,{},fixture).completed'), true, 'Keep accepted Mission 3 completion');
assert.equal(run('window.testMerge(5,{bestScore:94,completed:false,attempts:1,completionRuleVersion:2},{}).completed'), true, 'Migrate an existing clean 90-99 score to the new rule');
assert.equal(run('window.testMerge(5,{bestScore:89,completed:false,attempts:1,completionRuleVersion:2},{}).completed'), false, 'Do not migrate scores below 90');
assert.equal(run('window.testMerge(2,{bestScore:100,completed:false,completionRuleVersion:2},{}).completed'), false, 'Cloud cannot promote new correction to historical completion');
const ninety = { bestScore: 94, progressScore: 94, completionScore: 94, completed: true, completionMethod: 'first-submit-90-plus', attempts: 1 };
ctx.fixture = ninety;
assert.equal(run('window.testMerge(5,fixture,{}).completed'), true, 'Keep accepted 90-plus completion');
assert.equal(run('window.testMerge(5,fixture,{}).completionScore'), 94, 'Keep real completion score in cloud merge');
console.log('PASS: syntax, 90-plus formal completion, real-score progress, correction isolation, attempt count, local draft, source signature, account separation, assisted attempt, inflected forms');

run('showWordDetail("core", "/kɔː/", "中心", "New")');
assert(elements.get('selectedMeaning').textContent.includes('地核'));
assert(elements.get('selectedMeaning').textContent.includes('果核'));
run('showWordDetail("perennial", "/pəˈreniəl/", "多年生植物", "New")');
assert(elements.get('selectedMeaning').textContent.includes('长期的'));
assert(elements.get('selectedMeaning').textContent.includes('持久的'));
console.log('PASS actual Mission detail: full multi-sense and cross-chapter source definitions displayed.');
