/* Read source-book senses without changing article identity, answer keys or quiz drafts. */
(function(){
 'use strict';
 const entries=window.IELTS_QUEST_SOURCE_LEXICON||[],byWord=new Map();
 const key=s=>String(s||'').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]/g,'');
 for(const row of entries){const k=key(row.word);if(!byWord.has(k))byWord.set(k,[]);byWord.get(k).push(row);}
 const bySurface=new Map();
 for(const rows of byWord.values()){
  if(!/^[a-z]+$/i.test(rows[0].word))continue;
  for(const form of window.IELTS_QUEST_VOCABULARY?.forms({word:rows[0].word.toLowerCase()})||[])if(!bySurface.has(key(form)))bySurface.set(key(form),rows);
 }
 function records(item,chapter){
  const forms=[item.sourceIndexWord,item.word,...(item.answers||[])].filter(Boolean);let result=[];
  for(const f of forms){if(byWord.has(key(f))){result=byWord.get(key(f));break;}}
  if(!result.length)result=bySurface.get(key(item.word))||[];
  return [...result].sort((a,b)=>(b.chapter===chapter)-(a.chapter===chapter)||a.chapter-b.chapter||a.sourcePage-b.sourcePage);
 }
 function describe(item,chapter){
  const rows=records(item,chapter),seen=new Set(),unique=rows.filter(r=>{const k=r.chapter+':'+r.sourcePage+':'+r.meaning;if(seen.has(k))return false;seen.add(k);return true;});
  return {sourceBacked:!!unique.length,rows:unique,contextMeaning:item.meaning||'',text:unique.length?unique.map(r=>`${r.meaning}\n（词书 Chapter ${r.chapter}，第${r.sourcePage}页${r.sourceHeadword?'，词头 '+r.sourceHeadword:''}）${r.editorialNote?'\n'+r.editorialNote:''}`).join('\n\n'):`课程补充释义（非词书独立词条）\n${item.meaning||'暂无补充释义'}`};
 }
 function pos(item,chapter){
  const labels=[...new Set(records(item,chapter).flatMap(r=>r.meaning.match(/(?:adj|adv|vt|vi|prep|pron|conj|interj|n|v)\./gi)||[]))];
  return labels.length?labels.join('/'):(item.pos||'');
 }
 function text(item,chapter){return describe(item,chapter).text;}
 window.IELTS_QUEST_LEXICON=Object.freeze({records,describe,text,pos});
})();
