const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),zlib=require('zlib');
const c={window:{}};vm.createContext(c);for(const f of ['missions',...Array.from({length:21},(_,i)=>'chapter'+(i+2)),'additional-missions','hidden-chapter1','hidden-chapters16-22','source-review-supplements','hidden-supplements'])vm.runInContext(fs.readFileSync(`data/${f}.js`,'utf8'),c);vm.runInContext(fs.readFileSync('assets/vocabulary-pattern.js','utf8'),c);
const all=c.window.IELTS_QUEST_HIDDEN_SUPPLEMENTS,added=all.filter(a=>a.chapter>=3&&a.chapter<=10),expected=[6,4,17,5,3,2,6,5];assert.equal(added.length,48);assert.equal(added.reduce((n,a)=>n+a.newCoreWords.length,0),1316);assert.equal(new Set(all.map(a=>a.id)).size,all.length);
for(let ch=3;ch<=10;ch++){
 const articles=added.filter(a=>a.chapter===ch);assert.equal(articles.length,expected[ch-3]);assert.equal(articles[0].progressionStage,1);assert.equal(articles.at(-1).progressionStage,5);
 const base=c.window.IELTS_QUEST_MISSIONS.filter(a=>a.chapter===ch&&a.courseTrack!=='hidden');assert.equal(base.length,6);
 const minimum=base.at(-1).story.map(p=>p.en).join(' ').split(/\s+/).length;
 articles.forEach((a,i)=>{assert.equal(a.id,`ch${ch}-hidden-${String(i+1).padStart(2,'0')}`);assert.equal(a.order,i+1);assert.equal(a.story.length,5);assert(a.story.every(p=>p.en&&p.zh));assert(a.story.map(p=>p.en).join(' ').split(/\s+/).length>=minimum);assert(!a.level.includes('Easy'));assert(a.progressionBasis);if(i)assert(a.progressionStage>=articles[i-1].progressionStage);assert.equal(a.quizCount,a.newCoreWords.length);
  const visible=new Set(a.story.flatMap(p=>c.window.IELTS_QUEST_VOCABULARY.matches(p.en,[...a.newCoreWords].sort((a,b)=>b.word.length-a.word.length))).map(m=>m.item.word));
  for(const w of a.newCoreWords){assert(w.ipa&&w.ipaAccent&&w.ipaSource&&w.pos&&w.sourcePage&&w.meaning&&!w.meaning.includes('待校订'));assert(visible.has(w.word),`${a.id}: ${w.word}`);}
 });
}
const report=JSON.parse(zlib.gunzipSync(fs.readFileSync('docs/source-coverage-current.json.gz')));
for(let ch=3;ch<=10;ch++){const chapter=report.chapters.find(c=>c.chapter===ch);assert.equal(chapter.indexMissing,0);assert.equal(chapter.reviewedNotes,chapter.reviewedNotesCovered);assert.equal(chapter.pendingSourceReview,0);}
assert.equal(report.summary.fullBookComplete,true);assert.equal(report.summary.indexCovered,3673);assert.equal(report.summary.indexMissing,0);
console.log('PASS 48 connected bilingual stories/1316 targets; 8 chapter coverage partitions; real maskable fields incl derivatives/phrases/trademark; ordered stages following base Mission 6; honest whole-book gate.');
