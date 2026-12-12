const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),cp=require('child_process');
const c={window:{}};vm.createContext(c);
for(const file of ['data/missions.js',...Array.from({length:21},(_,i)=>`data/chapter${i+2}.js`),'data/additional-missions.js','data/hidden-chapter1.js','data/hidden-chapters16-22.js','data/source-review-supplements.js','data/hidden-supplements.js','assets/vocabulary-pattern.js','assets/hidden-course.js'])vm.runInContext(fs.readFileSync(file,'utf8'),c);
const extras=c.window.IELTS_QUEST_HIDDEN_SUPPLEMENTS;assert.equal(extras.length,151);assert.equal(extras.reduce((n,a)=>n+a.newCoreWords.length,0),3903);
for(const a of extras){assert(a.story.length>=5&&a.story.every(p=>p.en&&p.zh));for(const w of a.newCoreWords){assert(w.ipa&&w.pos&&w.sourcePage&&w.meaning);assert(a.story.some(p=>c.window.IELTS_QUEST_VOCABULARY.pattern(w,'i').test(p.en)),`${a.id}/${w.word} absent`);}}
const ch2=c.window.IELTS_QUEST_HIDDEN_COURSES[2];assert.deepEqual(Array.from(ch2,a=>a.id),[13,14,'ch2-hidden-03','ch2-hidden-04','ch2-hidden-05','ch2-hidden-06','ch2-hidden-07']);
const rules=c.window.IELTS_QUEST_HIDDEN_RULES,pass={completed:true,progressScore:94,completionMethod:'first-submit-90-plus'},seed={missions:Object.fromEntries([7,8,9,10,11,12,13,14].map(id=>[id,{...pass}]))};assert(rules.gate(seed,ch2,2));assert(!rules.gate(seed,ch2,3));
for(const chapter of [11,12,13,14,15])assert(c.window.IELTS_QUEST_HIDDEN_COURSES[chapter].length>0,'All requested chapters must have connected stories');
for(const chapter of [16,17,18,19,20,21])assert(c.window.IELTS_QUEST_HIDDEN_COURSES[chapter].length>0,'Requested hidden courses are registered');
const audit=cp.spawnSync(process.execPath,['scripts/audit-source-coverage.cjs'],{encoding:'utf8'});assert.equal(audit.status,0);const report=JSON.parse(audit.stdout);assert.equal(report.indexEntries,3673);assert.equal(report.indexCovered,3673);assert.equal(report.reviewedSupplementaryCovered,1683);assert.equal(report.fullBookComplete,true);
const gate=cp.spawnSync(process.execPath,['scripts/audit-source-coverage.cjs','--require-complete'],{encoding:'utf8'});assert.equal(gate.status,0);assert(!gate.stderr);
console.log('PASS: 151 connected supplements/3903 targets, staged unlocks, 3673 index entries verified, 1683 reviewed notes/expressions, reviewed-inventory coverage gate passed.');
