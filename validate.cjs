// Run with Node.js from the project root. No external packages are required.
const assert=require('node:assert/strict');
global.window=global;
require('./topics.js');
for(const file of ['la','stat','opt','extended','mock'])require('./data/'+file+'.js');
const katex=require('./vendor/katex/katex.min.js'), count={},hw={},keys=new Set(),types={},classes={},levels={},answers=[0,0,0,0];
let n=0;
function check(x,english){
  assert.equal(typeof x,'string');
  assert(x.trim().length);
  if(english)assert(!/[\u4e00-\u9fff]/.test(x),x);
  x.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).forEach((s,k)=>{
    if(k%2===0){assert(!s.includes('$'),x);return}
    const d=s.startsWith('$$'),l=d?2:1;
    katex.renderToString(s.slice(l,-l),{displayMode:d,throwOnError:true,strict:'error'});n++;
  });
}
for(const entry of BANK){
  const [sec,type,level,num,en,zh,opts,key,cn,eng]=entry,c=sec[0];
  try{
    assert.equal(entry.length,entry[10]?11:10);
    assert(TOPICS.some(t=>t[0]===sec));
    assert(['concept','calc','proof'].includes(type));
    assert(level===1||level===2);
    assert(!keys.has(en));keys.add(en);
    check(en,true);check(zh,false);check(cn,false);check(eng,true);
    assert(/[\u4e00-\u9fff]/.test(zh)&&/[\u4e00-\u9fff]/.test(cn));
    if(type==='proof'){assert.equal(opts,null);assert.equal(key,null)}
    else {
      assert.equal(opts?.length,4);assert.equal(new Set(opts.map(a=>a[0])).size,4);
      for(const pair of opts){assert.equal(pair.length,2);check(pair[0],true);check(pair[1],false)}
      assert([0,1,2,3].includes(key));answers[key]++;
    }
    if(num){assert(Number.isInteger(num));(hw[c]??=[]).push(num)}
    for(const [o,p] of [[count,sec],[types,type],[classes,c],[levels,level]])o[p]=(o[p]||0)+1;
  }catch(err){console.error('Error in',sec,en);throw err}
}
for(const [s] of TOPICS)assert(count[s]>0);
assert.deepEqual(BANK.filter(e=>e[10]).map(e=>e[10]),Array.from({length:13},(_,k)=>k+1));
for(const c of [1,2,3])assert.deepEqual(hw[c].sort((a,b)=>a-b),Array.from({length:c===3?10:11},(_,i)=>i+1));
console.log({total:BANK.length,sections:Object.keys(count).length,formulas:n,types,levels,classes,answers,count});
