/* Audit actual page-loaded learning targets. Drafts, prose-only mentions and word cards do not count. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),zlib=require('node:zlib');
const root=path.resolve(__dirname,'..'),ctx={window:{}};vm.createContext(ctx);
const seen=new Set();
for(const page of ['index.html','unit.html','mission.html'])for(const match of fs.readFileSync(path.join(root,page),'utf8').matchAll(/<script\s+src="(data\/[^"?]+)(?:\?[^" ]*)?"/g)){
 const file=match[1];if(seen.has(file))continue;seen.add(file);vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),ctx);
}
vm.runInContext(fs.readFileSync(path.join(root,'assets/vocabulary-pattern.js'),'utf8'),ctx);
const all=[...(ctx.window.IELTS_QUEST_MISSIONS||[]),...(ctx.window.IELTS_QUEST_HIDDEN_CHAPTER1||[]),...(ctx.window.IELTS_QUEST_HIDDEN_SUPPLEMENTS||[])];
const articles=[...new Map(all.map(a=>[a.id,a])).values()],catalog=new Map();
for(const a of articles)for(const w of a.newCoreWords)if(!catalog.has(w.word.toLowerCase()))catalog.set(w.word.toLowerCase(),w);
for(const w of ctx.window.IELTS_QUEST_REVIEW_VOCABULARY||[])if(!catalog.has(w.word.toLowerCase()))catalog.set(w.word.toLowerCase(),w);
const expected=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root,'docs/source-expectations.json.gz'))).toString('utf8'));
function norm(s){return s.normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');}
const rows=expected.items.map(item=>{
 const matched=articles.filter(a=>a.chapter===item.chapter&&[...a.newCoreWords,...a.reviewWords.map(w=>catalog.get(w.toLowerCase())).filter(Boolean)].some(w=>{
  const forms=[w.word,...(w.answers||[]),...(w.acceptedAlternatives||[])];
  return forms.some(f=>norm(f)===norm(item.word))&&a.story.some(p=>ctx.window.IELTS_QUEST_VOCABULARY.pattern(w,'i').test(p.en));
 }));
 return {...item,publishedArticleIds:matched.map(a=>a.id),status:matched.length?'covered':'missing'};
});
const approved=rows.filter(x=>x.reviewStatus==='approved');
const summary={publishedArticles:articles.length,indexEntries:rows.filter(x=>x.kind==='index-headword').length,indexCovered:rows.filter(x=>x.kind==='index-headword'&&x.status==='covered').length,indexMissing:rows.filter(x=>x.kind==='index-headword'&&x.status==='missing').length,reviewedSupplementary:approved.filter(x=>x.kind!=='index-headword').length,reviewedSupplementaryCovered:approved.filter(x=>x.kind!=='index-headword'&&x.status==='covered').length,pendingSourceCandidates:rows.filter(x=>x.reviewStatus==='pending').length,pendingSourceHeadings:expected.unresolvedHeadingAnchors.length,fullBookComplete:false};
summary.fullBookComplete=summary.pendingSourceCandidates===0&&summary.pendingSourceHeadings===0&&approved.every(x=>x.status==='covered');
const report={summary,scope:expected.scope,chapters:Array.from({length:22},(_,i)=>{const chapter=i+1,part=rows.filter(r=>r.chapter===chapter&&r.kind==='index-headword'),notes=approved.filter(r=>r.chapter===chapter&&r.kind!=='index-headword');return {chapter,indexTerms:part.length,indexCovered:part.filter(r=>r.status==='covered').length,indexMissing:part.filter(r=>r.status==='missing').length,reviewedNotes:notes.length,reviewedNotesCovered:notes.filter(r=>r.status==='covered').length,pendingSourceReview:rows.filter(r=>r.chapter===chapter&&r.reviewStatus==='pending').length};}),items:rows};
if(process.argv.includes('--write')){
 fs.writeFileSync(path.join(root,'docs/source-coverage-current.json.gz'),zlib.gzipSync(Buffer.from(JSON.stringify(report))));
 fs.writeFileSync(path.join(root,'docs/source-coverage-summary.json'),JSON.stringify({summary,scope:report.scope,chapters:report.chapters},null,2)+'\n');
}
console.log(JSON.stringify(summary,null,2));
if(process.argv.includes('--require-complete')&&!summary.fullBookComplete){console.error('BLOCKED: source review or story coverage remains incomplete; do not claim full-book delivery.');process.exitCode=1;}
