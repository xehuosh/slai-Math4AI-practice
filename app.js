(() => {
'use strict';
const $=s=>document.querySelector(s), byId=new Map(), counts={}, letters='ABCD';
const topics=Object.fromEntries(TOPICS.map(a=>[a[0],a]));
const bank=BANK.map(([sec,type,level,hw,en,zh,opts,key,cn,eng,mock=0])=>{
  const id=mock?'mock-'+mock:'s'+sec+'-'+String(counts[sec]=(counts[sec]||0)+1).padStart(2,'0');
  const q={sec,type,level,hw,en,zh,opts,key,cn,eng,id,mock,chapter:sec[0]};
  byId.set(id,q);
  return q;
}).sort((a,b)=>topics[a.sec][1]-topics[b.sec][1]);
const uiKey='math4ai.ui.1', storeKey='math4ai.records.1';
function read(key){try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
const records=read(storeKey),prefs=read(uiKey);
let en=prefs.en===true,scope=prefs.scope||'all',kind=prefs.kind||'',source=prefs.source||'',level=prefs.level||'',
    shuffle=!!prefs.shuffle,listMode=false,opened=scope.match(/^[123]/)?.[0]||'',pool=[],i=0,ink=null,toastTimer,broken=false;
const tr=(zh,eng)=>en?eng:zh;
const chapter=n=>tr(['全部章节','线性代数','概率与统计','优化方法'][+n],['All chapters','Linear Algebra','Probability & Statistics','Optimization'][+n]);
const topic=s=>topics[s][en?3:2];
const typeLabel=t=>({concept:tr('概念单选','Concept'),calc:tr('计算单选','Calculation'),proof:tr('证明与推导','Proof & derivation')})[t];
const levelLabel=n=>n==1?tr('基础','Basic'):tr('进阶','Intermediate');
const homework=q=>q.mock?tr('讲义附录 · ','Appendix · ')+'Q'+q.mock:q.hw?'HW'+q.chapter+' · Q'+q.hw:tr('原创题','Original');
const shelves=()=>({mock:['Timer',tr('综合练习卷','Mock exam')],wrong:['CircleAlert',tr('错题本','Mistakes')],stars:['Bookmark',tr('我的收藏','Bookmarks')],notes:['NotebookPen',tr('手写笔记','Handwriting')],hw:['BookText',tr('作业原题','Homework')],todo:['CircleDashed',tr('未完成','Unanswered')]});
const scopeName=()=>scope==='all'?chapter(0):shelves()[scope]?.[1]||(scope.length===1?chapter(scope):scope+' '+topic(scope));
const get=q=>records[q.id]||{},curr=()=>pool[i],hasInk=q=>!!Ink.cache.get(q.id)?.lines.length;
function change(q,data){
  records[q.id]={...get(q),...data,t:Date.now()};
  persist();
}
function toast(msg){
  clearTimeout(toastTimer);
  const el=$('#toast');el.hidden=false;el.textContent=msg;
  toastTimer=setTimeout(()=>el.hidden=true,2600);
}
function store(key,val){
  try{localStorage.setItem(key,JSON.stringify(val))}
  catch{if(!broken){broken=true;toast(tr('本机存储不可用，请及时导出进度','Storage unavailable. Export your work before leaving.'))}}
}
function persist(){store(storeKey,records)}
function remember(){
  store(uiKey,{en,scope,kind,source,level,shuffle,order:pool.map(q=>q.id),last:curr()?.id,listMode});
}
const icon=n=>'<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+GLYPHS[n]+'</svg>';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const mathCache=new Map();
function math(text){
  if(mathCache.has(text))return mathCache.get(text);
  const out=text.split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g).map((s,k)=>{
    if(k%2===0)return esc(s);
    const displayMode=s.startsWith('$$'),n=displayMode?2:1;
    return katex.renderToString(s.slice(n,-n),{displayMode,output:'htmlAndMathml',strict:'ignore',throwOnError:false,trust:false});
  }).join('');
  if(mathCache.size>175)mathCache.clear();
  mathCache.set(text,out);
  return out;
}
const btn=(act,label,ic,cls='btn',attr='')=>'<button type="button" data-act="'+act+'" class="'+cls+'" '+attr+'>'+(ic?icon(ic):'')+label+'</button>';
const titled=(act,n,label,cls='circle',attr='')=>btn(act,'',n,cls,'title="'+label+'" aria-label="'+label+'" '+attr);
const track=(k,n)=>'<div class="track"><i style="width:'+(n?100*k/n:0)+'%"></i></div>';
const answered=arr=>arr.filter(q=>get(q).done).length;
function match(q,s){
  switch(s){
    case 'all':return true;
    case 'wrong':return !!get(q).wrong;
    case 'stars':return !!get(q).star;
    case 'notes':return hasInk(q);
    case 'hw':return !!q.hw;
    case 'mock':return !!q.mock;
    case 'todo':return !get(q).done;
    default:return s===q.chapter||s===q.sec;
  }
}
const group=s=>bank.filter(q=>match(q,s));
function build(restore=false){
  pool=group(scope).filter(q=>(!kind||q.type===kind)&&(!level||q.level===+level)&&(!source||(source==='hw'?q.hw:source==='mock'?q.mock:!q.hw&&!q.mock)));
  if(scope==='mock')pool.sort((a,b)=>a.mock-b.mock);
  if(scope==='hw'&&!shuffle)pool.sort((a,b)=>a.chapter-b.chapter||a.hw-b.hw);
  if(shuffle){
    for(let j=pool.length-1;j>0;j--){
      const k=Math.floor(Math.random()*(j+1));[pool[k],pool[j]]=[pool[j],pool[k]];
    }
    if(restore&&prefs.order){
      const ord=new Map(prefs.order.map((id,k)=>[id,k]));
      pool.sort((a,b)=>(ord.get(a.id)??1e6)-(ord.get(b.id)??1e6));
    }
  }
  i=restore?Math.max(0,pool.findIndex(q=>q.id===prefs.last)):0;
}
function header(){
  document.documentElement.lang=en?'en':'zh-CN';
  $('#heading').textContent=tr('人工智能数学 · 期末练习','Mathematics for AI · Practice');
  $('#tools').innerHTML=titled('keys','Keyboard',tr('快捷键','Shortcuts'),'ico')+
    btn('data','<span>'+tr('学习记录','Study data')+'</span>','Database','','aria-label="'+tr('学习记录','Study data')+'"')+
    btn('lang',tr('EN','中'),'Languages','lang','aria-label="'+tr('Switch to English','切换到中文')+'"');
  $('#foot').innerHTML=icon('HardDriveDownload')+tr('答题记录和笔迹仅保存在当前浏览器，可在「学习记录」中备份。','Your work is saved in this browser. Back it up in Study data.');
}
function stats(){
  const rated=bank.filter(q=>get(q).done&&typeof get(q).ok==='boolean');
  const accuracy=rated.length?Math.round(100*rated.filter(q=>get(q).ok).length/rated.length)+'%':'—';
  $('#stats').innerHTML=[[bank.length,tr('题库总数','Questions')],[answered(bank),tr('已完成','Completed')],[accuracy,tr('正确率','Accuracy')],[group('wrong').length,tr('待复习','To review')]].map(([v,label],k)=>'<div class="stat" '+(k===2?'title="'+tr('按最近一次判分或自评统计','Latest graded answers and self-ratings')+'"':'')+'><strong>'+v+'</strong><span>'+label+'</span></div>').join('');
}
function navigation(){
  const active=s=>s===scope?' active':'';
  return '<div class="side"><h2>'+icon('BookOpen')+tr('章节目录','Chapters')+'<small>'+TOPICS.length+tr(' 节',' sections')+'</small></h2>'+
    btn('scope',chapter(0)+'<small>'+answered(bank)+' / '+bank.length+'</small>','Layers3','navbtn'+active('all'),'data-shelf="all"')+
    ['1','2','3'].map(n=>{
      const qs=group(n),k=answered(qs),show=opened===n;
      return '<div class="group">'+btn('scope','<span class="num">0'+n+'</span><div class="ns"><div class="chapterRow"><strong>'+chapter(n)+'</strong><small>'+k+' / '+qs.length+'</small></div>'+track(k,qs.length)+'</div>'+icon('ChevronRight'),'','navbtn'+active(n)+(show?' open':'')+(scope.startsWith(n+'.')?' soft':''),'data-shelf="'+n+'" aria-expanded="'+show+'"')+
        (show?'<div class="subtopics">'+TOPICS.filter(([s])=>s[0]===n).map(([s])=>{
          const sub=group(s);
          return btn('scope','<span class="snum">'+s+'</span>'+topic(s)+'<small>'+answered(sub)+'/'+sub.length+'</small>','','subbtn'+active(s),'data-shelf="'+s+'"');
        }).join('')+'</div>':'')+'</div>';
    }).join('')+'</div><div class="side"><h2>'+icon('FolderOpen')+tr('我的练习','My practice')+'</h2>'+
    Object.entries(shelves()).map(([s,[ic,label]])=>btn('scope',label+'<small>'+group(s).length+'</small>',ic,'navbtn'+active(s),'data-shelf="'+s+'"')).join('')+'</div>';
}
function sidebar(){
  const el=$('#nav'),top=el.scrollTop;
  el.innerHTML=navigation();el.scrollTop=top;stats();
}
const timerKey='math4ai.timer.1',duration=120*60*1000;
let timer=read(timerKey);
if(!Number.isFinite(timer.left))timer={left:duration,until:0};
const timeLeft=()=>timer.until?Math.max(0,timer.until-Date.now()):timer.left;
function clockText(){
  const secs=Math.ceil(timeLeft()/1000);
  return String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
}
function timerButtons(){
  return '<div class="examClock"><span>'+icon('Timer')+'<strong id="clock">'+clockText()+'</strong></span>'+
    btn('timer',timer.until?tr('暂停','Pause'):timer.left===duration?tr('开始计时','Start timer'):tr('继续计时','Resume'),'','btn small',timeLeft()?'':'disabled')+
    titled('rewind','RotateCcw',tr('重置计时','Reset timer'),'circle')+'</div>';
}
function setTimer(reset=false){
  if(reset)timer={left:duration,until:0};
  else if(timer.until)timer={left:timeLeft(),until:0};
  else timer.until=Date.now()+timer.left;
  store(timerKey,timer);
  if(scope==='mock')toolbar();
}
setInterval(()=>{
  if(!timer.until)return;
  if(!timeLeft()){
    setTimer();toast(tr('两小时已到，仍可继续核对答案。','Time is up. You can keep reviewing your answers.'));
  }
  if($('#clock'))$('#clock').textContent=clockText();
},500);
function toolbar(){
  if(scope==='mock'){
    $('#toolbar').innerHTML='<div class="examTitle">'+btn('nav','', 'Menu','btn mobileNav','aria-label="'+tr('切换章节','Chapters')+'"')+icon('FilePenLine')+tr('附录一 · 综合练习卷','Appendix I · Mock exam')+'</div>'+timerButtons();return;
  }
  const select=(id,name,values,now)=>'<label class="select"><select id="'+id+'" aria-label="'+name+'"><option value="">'+name+'</option>'+Object.entries(values).map(([v,t])=>'<option value="'+v+'"'+(now===v?' selected':'')+'>'+t+'</option>').join('')+'</select>'+icon('ChevronDown')+'</label>';
  $('#toolbar').innerHTML=btn('nav','<span>'+scopeName()+'</span>','Menu','btn mobileNav')+
    '<div class="tabs">'+btn('order',tr('顺序练习','In order'),'ListOrdered',shuffle?'':'active')+btn('shuffle',tr('随机练习','Shuffle'),'Shuffle',shuffle?'active':'')+'</div>'+
    '<div class="selectors">'+select('kind',tr('全部题型','All types'),{concept:typeLabel('concept'),calc:typeLabel('calc'),proof:typeLabel('proof')},kind)+
    select('source',tr('全部来源','All sources'),{hw:tr('作业原题','Homework'),original:tr('原创题','Original'),mock:tr('讲义附录','Appendix')},source)+
    select('level',tr('全部难度','All levels'),{1:levelLabel(1),2:levelLabel(2)},level)+'</div>';
}
function position(){
  $('#position').innerHTML='<div class="session"><span>'+(listMode?scopeName()+' · '+pool.length:tr('第 ','Question ')+'<strong>'+(pool.length?i+1:0)+'</strong> / '+pool.length+tr(' 题',''))+'</span>'+
    track(listMode?answered(pool):pool.length?i+1:0,pool.length)+
    (['wrong','notes','stars'].includes(scope)&&!listMode?btn('list',tr('返回列表','List'),'List','plain'):'')+
    btn('grid',tr('答题卡','Navigator'),'LayoutGrid','plain',pool.length?'':'disabled')+'</div>';
}
function empty(){
  const tip=kind||source||level?tr('当前筛选下没有匹配的题目，试试清除筛选。','Try clearing the filters.'):
    ({wrong:tr('暂时没有错题。选错的题和自评需复习的证明会显示在这里。','Incorrect choices and proofs marked for review will appear here.'),
      stars:tr('点击题目右上角的书签即可加入收藏。','Use the bookmark at the top right of a question.'),
      notes:tr('在证明题下方写下推导，已保存的题目将显示在这里。','Draw on a proof canvas to see the saved question here.'),
      todo:tr('你已完成全部练习。','You have completed every question.')}[scope]||'');
  return '<div class="empty">'+icon('BookOpen')+'<h3>'+scopeName()+'</h3><p>'+tip+'</p>'+btn('clearFilters',kind||source||level?tr('清除筛选','Clear filters'):tr('回到全部章节','All chapters'),'RotateCcw')+'</div>';
}
function bookmark(q){
  const star=get(q).star;
  return titled('star','Bookmark',star?tr('移出收藏','Remove bookmark'):tr('收藏本题','Bookmark'),'circle'+(star?' on':''),'aria-pressed="'+!!star+'"');
}
function options(q){
  const r=get(q);
  return q.opts.map(([t],k)=>{
    const picked=r.pick===k,good=r.done&&k===q.key,bad=r.done&&picked&&!good;
    return '<button type="button" data-act="pick" data-choice="'+k+'" aria-pressed="'+picked+'" aria-disabled="'+!!r.done+'" class="option'+(good?' good':bad?' bad':picked?' selected':'')+'"><span class="letter">'+letters[k]+'</span><span class="math" lang="en">'+math(t)+'</span>'+(good?icon('CircleCheck'):bad?icon('CircleX'):'')+'</button>';
  }).join('');
}
function next(){
  if(i<pool.length-1)return btn('next',tr('下一题','Next')+icon('ChevronRight'));
  return btn('grid',tr('查看进度','Overview'),'Grid2X2');
}
function actions(q){
  const r=get(q);
  return (r.done?btn('retry',tr('重新作答','Try again'),'RotateCcw'):
     btn('submit',q.opts?tr('提交答案','Submit'):tr('保存并核对','Save & check'),q.opts?'Check':'FileCheck2','btn primary',q.opts&&r.pick==null?'disabled':''))+
    '<div class="pagi">'+btn('prev',tr('上一题','Back'),'ChevronLeft','btn',i?'':'disabled')+next()+'</div>';
}
function compare(){
  const c=$('.paper canvas');
  const clone=$('.solution').cloneNode(true);
  clone.querySelector('.resultBar').remove();
  clone.querySelector('.endActions').remove();
  const q=curr();
  modal(tr('笔迹与解答','Compare your proof')+' · '+q.sec+' '+topic(q.sec),
    '<div class="pair"><div class="written"><img alt="'+tr('手写证明','Your proof')+'" src="'+c.toDataURL()+'"></div>'+
    '<div class="solution">'+clone.innerHTML+'</div></div>',true);
  $('#dialog').classList.add('compare');
}
function grading(q){
  const r=get(q);
  if(q.opts)return '<div class="resultBar '+(r.ok?'good':'bad')+'"><b>'+icon(r.ok?'CircleCheck':'CircleX')+(r.ok?tr('回答正确','Correct'):tr('回答错误','Incorrect'))+'</b><span>'+tr('你的选择 ','Your choice ')+letters[r.pick]+'　'+tr('正确答案 ','Answer ')+letters[q.key]+'</span></div>';
  return '<div class="resultBar '+(r.ok==null?'':r.ok?'good':'bad')+'"><b>'+icon(r.ok==null?'NotebookPen':r.ok?'CircleCheck':'CircleAlert')+
    (r.ok==null?tr('请对照解答自评','Compare your proof and self-assess'):r.ok?tr('自评已掌握','Self-rated as mastered'):tr('已加入错题本','Marked for review'))+'</b><div class="row">'+
    btn('compare',tr('对照笔迹','Compare'),'NotebookPen','btn small')+
    btn('miss',tr('需复习','Review'),'CircleAlert','btn small')+btn('pass',tr('已掌握','Mastered'),'Check','btn small')+'</div></div>';
}
function solution(q){
  return grading(q)+'<h3>中文题目</h3><div class="translation" lang="zh-CN"><div class="math">'+math(q.zh)+'</div>'+
    (q.opts?q.opts.map((a,k)=>'<div class="zhOption'+(q.key===k?' good':'')+'"><b>'+letters[k]+'.</b><span class="math">'+math(a[1])+'</span></div>').join(''):'')+
    '</div><h3>中文解析</h3><div class="math" lang="zh-CN">'+math(q.cn)+'</div><h3>English solution</h3><div class="math english" lang="en">'+math(q.eng)+'</div>'+
    '<div class="endActions">'+(q.opts?btn('retry',tr('重新作答','Try again'),'RotateCcw'):btn('paper',tr('回看笔迹','My proof'),'ArrowUp'))+next()+'</div>';
}
function shelfList(){
  const head='<div class="topLine"><h2>'+scopeName()+'</h2><div class="row">'+btn('markdown',tr('导出','Export'),'Download','btn small')+btn('practice',tr('开始练习','Practice'),'Play','btn primary small')+'</div></div>';
  return head+pool.map((q,j)=>'<div class="listrow"><div class="math" lang="en">'+(j+1)+'. '+math(q.en)+'</div><div class="between"><small>'+q.sec+' · '+homework(q)+' · '+typeLabel(q.type)+'</small><div class="row">'+
    (scope==='wrong'?btn('master',tr('移出错题本','Remove'),'Check','plain','data-i="'+j+'"'):scope==='stars'?btn('remove',tr('取消收藏','Unmark'),'BookmarkMinus','plain','data-i="'+j+'"'):'')+
    btn('jump',tr('查看','View'),'ArrowRight','plain','data-i="'+j+'"')+'</div></div></div>').join('');
}
function renderCard(){
  ink?.destroy();ink=null;
  const q=curr(),el=$('#card');
  position();
  $('#under').innerHTML='';
  if(!q){el.innerHTML=empty();return}
  if(listMode){el.innerHTML=shelfList();return}
  if(get(q).revising&&scope==='wrong'){change(q,{revising:false,pick:null,done:false,ok:null});sidebar()}
  const r=get(q);
  el.innerHTML='<div class="meta"><div class="labels"><span class="label '+q.type+'">'+typeLabel(q.type)+'</span><span class="label '+(q.level===1?'easy':'hard')+'">'+levelLabel(q.level)+'</span><span class="label source'+(q.hw?' hw':'')+'">'+homework(q)+'</span><span class="topic">'+q.sec+' '+topic(q.sec)+' · '+tr('讲义 ','')+'p.'+topics[q.sec][1]+'</span></div>'+bookmark(q)+'</div>'+
    '<div lang="en" class="stem math">'+math(q.en)+'</div>'+
    (q.opts?'<div class="options">'+options(q)+'</div>':'<div class="paper"></div>')+
    '<div class="cardActions">'+actions(q)+'</div><section class="solution" '+(r.done?'':'hidden')+'>'+(r.done?solution(q):'')+'</section>';
  $('#under').innerHTML='<span>'+icon(q.opts?'Keyboard':'PenLine')+(q.opts?tr('A–D 选择　Enter 提交　← → 切题','A–D select · Enter submit · ← → navigate'):tr('笔迹自动保存，核对后请自行评分','Ink is autosaved. Compare and self-assess.'))+'</span>'+
    btn('restart',shuffle?tr('重新打乱','Reshuffle'):tr('回到首题','First question'),shuffle?'Shuffle':'ListRestart','plain');
  if(!q.opts){
    let before=hasInk(q);
    ink=Ink.attach($('.paper'),q.id,{icon,tr,toast,changed:()=>{if(before!==hasInk(q)){before=hasInk(q);sidebar()}}});
  }
}
function render(){
  header();sidebar();toolbar();renderCard();remember();
}
function scrollBack(){
  if($('#toolbar').getBoundingClientRect().top<0)$('#toolbar').scrollIntoView({block:'start'});
}
function jump(j){
  if(!Number.isInteger(j)||!pool[j])return;
  i=j;listMode=false;renderCard();remember();scrollBack();
}
function pick(k){
  const q=curr();if(!q?.opts||get(q).done)return;
  change(q,{pick:k});
  document.querySelectorAll('.option').forEach((b,n)=>{
    b.classList.toggle('selected',n===k);b.setAttribute('aria-pressed',n===k);
  });
  $('[data-act=submit]').disabled=false;
}
async function submit(){
  const q=curr();if(!q)return;
  const r=get(q);
  if(!r.done){
    if(q.opts&&r.pick==null){toast(tr('请先选择答案','Choose an answer'));return}
    if(ink)await ink.save();
    if(q!==curr()||listMode)return;
    const ok=q.opts?r.pick===q.key:null;
    change(q,{done:true,revising:false,ok,wrong:q.opts?!ok:!!r.wrong,tries:(r.tries||0)+1});
    if(q.opts)$('.options').innerHTML=options(q);
    $('.cardActions').innerHTML=actions(q);
    $('.solution').innerHTML=solution(q);$('.solution').hidden=false;
    sidebar();
  }
  const anchor=$('.solution');
  if(anchor.getBoundingClientRect().bottom>innerHeight-16||anchor.getBoundingClientRect().top<0)
    anchor.scrollIntoView({block:'start',behavior:'smooth'});
}
function retry(q){
  change(q,{pick:null,done:false,ok:null});sidebar();jump(i);
}
function chooseScope(s){
  const mob=$('#dialog').open;
  if(s.length===1&&s===scope&&!mob){
    opened=opened===s?'':s;sidebar();

    return;
  }
  if(scope==='mock'&&s!=='mock'&&timer.until)setTimer();
  if(s==='mock')shuffle=false;
  scope=s;opened=s.match(/^[123]/)?.[0]||'';
  kind=source=level='';
  listMode=['wrong','notes','stars'].includes(s);
  build();render();
  if(mob&&s.length===1){
    $('.dBody').innerHTML='<p>'+btn('close',tr('练习本章全部题目','Practice entire chapter'),'Play','btn primary')+'</p>'+navigation();
    $('.dBody .navbtn.open')?.scrollIntoView({block:'nearest'});
  }else if(mob)$('#dialog').close();
  scrollBack();
}
function modal(title,html,wide=false){
  const el=$('#dialog');
  el.className=wide?'wide':'';
  el.innerHTML='<div class="dHeader"><h2 id="dialog-title">'+title+'</h2>'+titled('close','X',tr('关闭','Close'))+'</div><div class="dBody">'+html+'</div>';
  if(!el.open)el.showModal();
  el.scrollTop=0;
}
function grid(){
  const marks=[['good',tr('正确','Correct')],['bad',tr('需复习','Review')],['opened',tr('待自评','Unrated')],['',tr('未答','Unanswered')]];
  let body='<div class="legend">'+marks.map(([cls,l])=>'<span><i class="'+cls+'"></i>'+l+'</span>').join('')+'</div>';
  let last='';
  pool.forEach((q,j)=>{
    const r=get(q),cls=r.done?r.ok==null?'opened':r.ok?'good':'bad':'';
    if((!shuffle&&last!==q.chapter)||j===0){
      if(j)body+='</div>';
      body+='<h3>'+(shuffle?tr('随机练习','Shuffled'):chapter(q.chapter))+'</h3><div class="pgrid">';
    }
    last=q.chapter;
    body+=btn('jump',String(j+1),'','jump '+cls+(j===i?' current':'')+(r.star?' starred':''),'data-i="'+j+'" title="'+q.sec+' '+topic(q.sec)+' · '+homework(q)+'"');
  });
  modal(tr('答题卡','Question navigator')+' · '+answered(pool)+' / '+pool.length,body+'</div>',true);
  requestAnimationFrame(()=>$('#dialog .current')?.scrollIntoView({block:'nearest'}));
}
function keys(){
  modal(tr('键盘快捷键','Keyboard shortcuts'),[['A–D / 1–4',tr('选择答案','Choose an option')],['Enter',tr('提交或核对答案','Submit or check')],['←　→',tr('上一题、下一题','Previous / next')],['Ctrl + Z / Y',tr('撤销、重做笔迹','Undo / redo ink')],['Ctrl + S',tr('保存本题笔迹','Save handwriting')],['Esc',tr('关闭弹窗','Close dialog')]].map(([k,t])=>'<div class="between keys">'+t+'<kbd>'+k+'</kbd></div>').join(''));
}
function dataDialog(){
  modal(tr('学习记录','Study data'),'<p>'+tr('答题、收藏和手写笔迹保存在当前浏览器。换设备或清理浏览器前请导出备份。导入会按题合并，保留时间较新的记录。','Answers, bookmarks and handwriting stay in this browser. Export before changing devices or clearing storage. Import keeps the newer record for each question.')+'</p>'+
    btn('export',tr('导出全部记录与笔迹','Export all progress and ink')+' · JSON'+icon('ChevronRight'),'Download','dataItem')+
    btn('import',tr('从备份导入','Import a JSON backup')+icon('ChevronRight'),'Upload','dataItem')+
    btn('errors',tr('导出错题与解析','Export mistakes & solutions')+' · Markdown'+icon('ChevronRight'),'BookMarked','dataItem',group('wrong').length?'':'disabled')+
    btn('reset',tr('清除本机学习记录','Clear local progress')+icon('ChevronRight'),'Trash2','dataItem danger'));
}
function download(name,text,type){
  const link=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type}));
  link.download='Math4AI-'+name;link.href=url;link.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function backup(){
  download('backup-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify({app:'Math4AI',version:1,records,ink:Object.fromEntries(Ink.cache)}),'application/json');
}
function markdown(qs){
  download('review.md','# Math4AI\n\n'+qs.map((q,j)=>{
    const options=lang=>q.opts?q.opts.map((a,k)=>letters[k]+'. '+a[lang]).join('\n\n'):'';
    return ['## '+(j+1)+'. '+q.sec+' '+topic(q.sec)+' · '+homework(q),q.en,options(0),'### 中文题目',q.zh,options(1),q.opts?'**Answer: '+letters[q.key]+'**':'','### 中文解析',q.cn,'### English solution',q.eng].filter(Boolean).join('\n\n');
  }).join('\n\n---\n\n'),'text/markdown');
}
function safeRecord(q,r){
  if(!r||!Number.isSafeInteger(r.t)||r.t<1||r.t>Date.now()+86400000)return;
  const pick=q.opts&&Number.isInteger(r.pick)&&r.pick>=0&&r.pick<4?r.pick:null;
  const done=!!r.done&&(!q.opts||pick!==null);
  return {pick,done,ok:done?(q.opts?pick===q.key:typeof r.ok==='boolean'?r.ok:null):null,wrong:r.wrong===true,star:r.star===true,t:r.t,tries:Number.isSafeInteger(r.tries)?r.tries:0};
}
async function restore(file){
  try{
    const data=JSON.parse(await file.text());
    if(data?.app!=='Math4AI'||data.version!==1||!data.records||!data.ink)throw Error();
    const tasks=[];let changed=0,failed=0;
    for(const q of bank){
      const r=safeRecord(q,data.records[q.id]),v=data.ink[q.id];
      if(r&&r.t>(get(q).t||0)){records[q.id]=r;changed++}
      if(Ink.safeEntry(v)&&v.t<=Date.now()+86400000&&v.t>(Ink.cache.get(q.id)?.t||0)){
        tasks.push(Ink.put(q.id,v).then(ok=>{if(ok)changed++;else failed++}));
      }
    }
    await Promise.all(tasks);persist();const prior=curr();
    build();if(prior&&pool.includes(prior))i=pool.indexOf(prior);
    render();$('#dialog').close();
    toast(failed?tr('部分笔迹未能保存，请检查浏览器存储空间','Could not save all ink. Check available space.'):tr('合并完成，更新 '+changed+' 条记录',changed+' records updated'));
  }catch{toast(tr('无法读取，请选择本站导出的 JSON 备份。','Please select a valid Math4AI backup.'))}
}
function reset(){
  if(!confirm(tr('确定清除本站的全部作答、收藏和笔迹？建议先导出备份。','Clear all answers, bookmarks and handwriting for this site? Export a backup first.')))return;
  ink?.destroy();ink=null;
  for(const key of Object.keys(records))delete records[key];
  persist();
  for(const key of Ink.cache.keys())Ink.put(key,{h:480,lines:[],t:Date.now()});
  setTimer(true);shuffle=false;$('#dialog').close();chooseScope('all');
}
function click(e){
  const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
  const action=b.dataset.act,q=curr(),idx=+b.dataset.i,r=q&&get(q),dialog=$('#dialog');
  switch(action){
    case 'compare':compare();break;
    case 'timer':setTimer();break;
    case 'rewind':if(confirm(tr('将计时器重置为 120 分钟？答题记录会保留。','Reset to 120 minutes? Answers will be kept.')))setTimer(true);break;
    case 'lang':en=!en;render();break;
    case 'keys':keys();break;
    case 'data':dataDialog();break;
    case 'export':backup();break;
    case 'import':$('#importInput').click();break;
    case 'errors':markdown(group('wrong'));break;
    case 'markdown':markdown(pool);break;
    case 'reset':reset();break;
    case 'nav':modal(tr('选择练习范围','Choose questions'),navigation());break;
    case 'close':dialog.close();break;
    case 'scope':chooseScope(b.dataset.shelf);break;
    case 'clearFilters':chooseScope(kind||source||level?scope:'all');break;
    case 'order':case 'shuffle':shuffle=action==='shuffle';listMode=false;build();render();scrollBack();break;
    case 'restart':build();jump(0);if(!pool.length)render();break;
    case 'practice':listMode=false;if(scope==='wrong'){pool.forEach(p=>{const t=get(p);t.revising=true;t.t=Date.now()});persist()}jump(0);break;
    case 'list':listMode=true;build();render();scrollBack();break;
    case 'jump':dialog.close();jump(idx);break;
    case 'master':case 'remove':change(pool[idx],action==='master'?{wrong:false}:{star:false});build();render();break;
    case 'prev':jump(i-1);break;
    case 'next':jump(i+1);break;
    case 'grid':grid();break;
    case 'paper':$('.paper').scrollIntoView({block:'center',behavior:'smooth'});break;
    case 'star':change(q,{star:!r.star});b.outerHTML=bookmark(q);sidebar();break;
    case 'pick':pick(+b.dataset.choice);break;
    case 'submit':submit();break;
    case 'retry':retry(q);break;
    case 'miss':case 'pass':
      change(q,{ok:action==='pass',wrong:action==='miss'});
      $('.resultBar').outerHTML=grading(q);sidebar();break;
  }
}
function keydown(e){
  if($('#dialog').open||e.target.matches('input, select, textarea')||listMode||!curr()||e.altKey||e.isComposing)return;
  const k=e.key.toLowerCase(),mod=e.ctrlKey||e.metaKey;
  if(mod){
    if(ink&&['z','y','s'].includes(k)){
      e.preventDefault();ink.action(k==='s'?'save':k==='y'||e.shiftKey?'redo':'undo');
    }
    return;
  }
  if(k==='enter'&&e.target.closest('button')&&e.target.matches(':focus-visible')&&e.target.dataset.act!=='pick')return;
  if(k==='enter'){e.preventDefault();if(!e.repeat)submit()}
  else if(k==='arrowright'||k==='arrowleft'){e.preventDefault();jump(i+(k==='arrowright'?1:-1))}
  else if(/^[a-d1-4]$/.test(k)&&curr().opts){
    e.preventDefault();pick(isNaN(+k)?letters.indexOf(k.toUpperCase()):+k-1);
  }
}
Ink.ready.then(()=>{
  if(scope!=='all'&&!topics[scope]&&!['1','2','3'].includes(scope)&&!shelves()[scope])scope='all';
  build(true);listMode=!!prefs.listMode&&['wrong','stars','notes'].includes(scope);
  render();
  document.addEventListener('click',click);
  document.addEventListener('keydown',keydown);
  $('#toolbar').onchange=()=>{
    kind=$('#kind').value;source=$('#source').value;level=$('#level').value;
    build();render();scrollBack();
  };
  $('#dialog').addEventListener('click',e=>{
    if(e.target!==$('#dialog'))return;
    const r=e.target.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();
  });
  $('#importInput').onchange=e=>{
    const f=e.target.files[0];e.target.value='';if(f)restore(f);
  };
  $('.brand').onclick=e=>{e.preventDefault();shuffle=false;chooseScope('all');window.scrollTo({top:0,behavior:'smooth'})};
});
})();
