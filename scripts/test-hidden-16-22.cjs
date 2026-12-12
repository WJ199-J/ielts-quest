const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),zlib=require('zlib');
const c={window:{}};vm.createContext(c);for(const f of ['missions',...Array.from({length:21},(_,i)=>'chapter'+(i+2)),'additional-missions','hidden-chapter1','hidden-chapters16-22','source-review-supplements','hidden-supplements'])vm.runInContext(fs.readFileSync(`data/${f}.js`,'utf8'),c);vm.runInContext(fs.readFileSync('assets/vocabulary-pattern.js','utf8'),c);
const all=c.window.IELTS_QUEST_HIDDEN_SUPPLEMENTS,added=all.filter(a=>a.chapter>=16&&(a.chapter!==22||a.order>=2)),expected=[10,6,11,6,13,22,1];
assert.equal(added.length,69);assert.equal(added.reduce((n,a)=>n+a.newCoreWords.length,0),1768);
for(let ch=16;ch<=22;ch++){
 const articles=added.filter(a=>a.chapter===ch);assert.equal(articles.length,expected[ch-16]);
 const base=c.window.IELTS_QUEST_MISSIONS.filter(a=>a.chapter===ch&&a.courseTrack!=='hidden');assert.equal(base.length,6);
 const minimum=base.at(-1).story.map(p=>p.en).join(' ').split(/\s+/).length;
 articles.forEach((a,i)=>{assert.equal(a.id,`ch${ch}-hidden-${String(i+1+(ch===22?1:0)).padStart(2,'0')}`);assert.equal(a.story.length,5);assert(a.story.every(p=>p.en&&p.zh));assert(a.story.map(p=>p.en).join(' ').split(/\s+/).length>=minimum);assert(!a.level.includes('Easy'));assert(a.progressionBasis);if(i)assert(a.progressionStage>=articles[i-1].progressionStage);assert.equal(a.quizCount,a.newCoreWords.length);
 const visible=new Set(a.story.flatMap(p=>c.window.IELTS_QUEST_VOCABULARY.matches(p.en,[...a.newCoreWords].sort((a,b)=>b.word.length-a.word.length))).map(m=>m.item.word));
 for(const w of a.newCoreWords){assert(w.ipa&&w.ipaAccent&&w.ipaSource&&w.pos&&w.sourcePage&&w.meaning&&!w.meaning.includes('待校订'));assert(visible.has(w.word),`${a.id}: ${w.word}`);}
 });
}
const report=JSON.parse(zlib.gunzipSync(fs.readFileSync('docs/source-coverage-current.json.gz')));
for(let ch=16;ch<=22;ch++){const chapter=report.chapters.find(c=>c.chapter===ch);assert.equal(chapter.indexMissing,0);assert.equal(chapter.reviewedNotes,chapter.reviewedNotesCovered);assert.equal(chapter.pendingSourceReview,0);}
assert.equal(report.summary.fullBookComplete,true);assert.equal(report.summary.indexCovered,3673);assert.equal(report.summary.indexMissing,0);
console.log('PASS Chapter 16–22: 69 added connected stories, 1768 targets including 16 reviews; all chapter index entries and approved notes in stories; reviewed-inventory coverage gate passed.');

const crypto=require('crypto'),baseline=JSON.parse(fs.readFileSync('docs/hidden-16-22-preserved-hashes.json'));
for(const [key,hashes] of Object.entries(baseline.groups))for(const [id,hash] of Object.entries(hashes)){const article=c.window[key].find(a=>String(a.id)===id);assert(article);assert.equal(crypto.createHash('sha256').update(JSON.stringify(article)).digest('hex'),hash,`${key}/${id} changed`);}
console.log('PASS baseline preservation: all 134 numeric articles, 15 Chapter 1 hidden articles and 81 previously published supplements unchanged.');
