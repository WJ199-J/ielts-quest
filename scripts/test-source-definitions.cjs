const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),zlib=require('node:zlib'),crypto=require('node:crypto');
const c={window:{}};vm.createContext(c);
for(const page of ['index.html','mission.html','unit.html'])for(const m of fs.readFileSync(page,'utf8').matchAll(/<script\s+src="(data\/[^"?]+)/g)){c.loaded||=new Set();if(c.loaded.has(m[1]))continue;c.loaded.add(m[1]);vm.runInContext(fs.readFileSync(m[1],'utf8'),c);}
for(const f of ['assets/vocabulary-pattern.js','assets/source-lexicon.js'])vm.runInContext(fs.readFileSync(f,'utf8'),c);
const lex=c.window.IELTS_QUEST_LEXICON,source=c.window.IELTS_QUEST_SOURCE_LEXICON,manifest=JSON.parse(zlib.gunzipSync(fs.readFileSync('docs/source-definitions-20261212.json.gz')));
assert.equal(source.length,5356);assert.equal(manifest.length,5356);
for(const x of manifest){const rows=lex.records({word:x.word},x.chapter);assert(rows.some(r=>r.chapter===x.chapter&&r.sourcePage===x.sourcePage&&r.meaning===x.definition));assert(x.definition&&x.sourcePage&&x.reviewMethod);assert(!/[■□!！]/.test(x.definition),x.word);}
for(const [word,chapter,senses] of [['warm',1,['温暖的','变暖']],['perennial',2,['多年生植物','长期的','持久的']],['shade',1,['阴影部分','背阴处','遮挡']],['fine',17,['罚款','美好的']],['core',1,['中心','地核','果核']],['spring',1,['春天','泉水','跳']],['mean',5,['平均数','平均的','卑鄙的','吝啬的','意思是']],['abstract',5,['摘要','抽象的','提取','抽象出']]]){const text=lex.text({word,meaning:'context only'},chapter);for(const sense of senses)assert(text.includes(sense),word+': lost '+sense);}
assert(lex.pos({word:'perennial'},2).includes('n.'));assert(lex.pos({word:'perennial'},2).includes('adj.'));
assert(!fs.readFileSync('mission.html','utf8').includes('词性待补'));
assert(lex.text({word:'definitely-not-a-book-entry',meaning:'课程说明'},1).includes('非词书独立词条'));assert(lex.text({word:'nutrients',meaning:'营养物质'},2).includes('营养'));
assert.equal(lex.records({word:'engine'},6)[0].meaning,'n. 引擎');
assert.equal(lex.records({word:'political'},5)[0].meaning,'adj. 政治的');
assert.equal(lex.records({word:'bureau'},15)[0].meaning,'n. 局，处，科；办事处');
const groups=JSON.parse(fs.readFileSync('docs/lexical-review-preserved-hashes.json'));for(const [key,hashes] of Object.entries(groups))for(const [id,hash] of Object.entries(hashes)){const a=c.window[key].find(a=>String(a.id)===id);assert.equal(crypto.createHash('sha256').update(JSON.stringify(a)).digest('hex'),hash,key+'/'+id+' changed');}
for(const page of ['mission.html','unit.html']){const html=fs.readFileSync(page,'utf8');assert(html.indexOf('data/source-lexicon.js')<html.indexOf('assets/source-lexicon.js'));assert(html.indexOf('assets/vocabulary-pattern.js')<html.indexOf('assets/source-lexicon.js'));assert(html.includes('v=20261212-4'));}
console.log('PASS source definitions: all 5356 source entries retained, multi-sense and cross-chapter meanings visible; non-book supplements labelled; all 309 article objects/draft identities unchanged.');
