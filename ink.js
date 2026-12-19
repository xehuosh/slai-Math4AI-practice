// Handwriting uses a 1000-unit coordinate system independent of the screen size.
(() => {
  const colors=['#192e50','#235edc','#ce4051'], cache=new Map();
  let db, persistent=true;
  const prefix='math4ai.ink.';
  const ready=new Promise(resolve=>{
    function fallback(){
      try{
        for(let i=0;i<localStorage.length;i++){
          const k=localStorage.key(i);
          if(k?.startsWith(prefix))cache.set(k.slice(prefix.length),JSON.parse(localStorage.getItem(k)));
        }
      }catch{persistent=false}
      resolve();
    }
    try{
      const req=indexedDB.open('math4ai-notebooks',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('ink');
      req.onerror=fallback;
      req.onblocked=fallback;
      req.onsuccess=()=>{
        db=req.result;
        const tx=db.transaction('ink'), cur=tx.objectStore('ink').openCursor();
        cur.onsuccess=()=>{const p=cur.result;if(p){cache.set(p.key,p.value);p.continue()}};
        tx.oncomplete=()=>{fallback()};
        tx.onabort=()=>{db=null;fallback()};
      };
    }catch{fallback()}
  });
  const safeEntry=entry=>entry && Number.isSafeInteger(entry.t) && entry.t>0 &&
    Number.isInteger(entry.h) && entry.h>=480 && entry.h<=4800 &&
    Array.isArray(entry.lines) && entry.lines.every(s=>Array.isArray(s) && s.length>=3 &&
      s.length%2===1 && Number.isInteger(s[0]) && s[0]>=-1 && s[0]<colors.length &&
      s.slice(1).every(v=>Number.isFinite(v) && Math.abs(v)<1e5));
  async function put(key,entry){
    cache.set(key,entry);
    if(db){
      try{
        await new Promise((resolve,reject)=>{
          const tx=db.transaction('ink','readwrite');
          tx.objectStore('ink').put(entry,key);
          tx.oncomplete=resolve;tx.onabort=tx.onerror=reject;
        });
        try{localStorage.removeItem(prefix+key)}catch{}
        return true;
      }catch{}
    }
    try{localStorage.setItem(prefix+key,JSON.stringify(entry));return true}
    catch{return false}
  }
  function paint(c,s,from=1){
    const erase=s[0]===-1;
    c.globalCompositeOperation=erase?'destination-out':'source-over';
    c.strokeStyle=c.fillStyle=erase?'#000':colors[s[0]];
    c.lineCap=c.lineJoin='round';c.lineWidth=erase?30:2.7;
    c.beginPath();
    if(s.length===3){c.arc(s[1],s[2],c.lineWidth/2,0,2*Math.PI);c.fill();return}
    c.moveTo(s[from],s[from+1]);
    for(let j=from+2;j<s.length;j+=2)c.lineTo(s[j],s[j+1]);
    c.stroke();
  }

  function attach(el,key,{icon,tr,toast,changed}){
    const prev=cache.get(key);
    let lines=prev?.lines.slice()||[],h=prev?.h||Math.max(480,Math.ceil(255000/Math.max(el.clientWidth-2,280))),
      color=0,erasing=false,undo=[],down=null,line,rev=0;
    const tool=(action,glyph,title,cls='')=>'<button class="'+cls+'" data-ink="'+action+'" aria-label="'+title+'" title="'+title+'">'+icon(glyph)+'</button>';
    el.innerHTML='<div class="paperTools"><div class="toolset">'+
      tool('pen','PenLine',tr('画笔','Pen'),'active')+tool('erase','Eraser',tr('橡皮擦','Eraser'))+
      '<i class="vrule"></i>'+colors.map((co,i)=>{
        let nm=tr(['墨蓝','蓝色','红色'][i],['Navy','Blue','Red'][i]);
        return '<button class="swatch" data-ink="'+i+'" title="'+nm+'" aria-label="'+nm+'"><i style="--pen:'+co+'"></i></button>'
      }).join('')+'</div><div class="toolset">'+tool('undo','Undo2',tr('撤销','Undo'))+
      tool('redo','Redo2',tr('重做','Redo'))+tool('clear','Trash2',tr('清空本题画布','Clear this canvas'))+
      '<i class="vrule"></i>'+tool('png','ImageDown',tr('下载笔迹图片','Save as PNG'))+
      '</div></div><div class="paperFrame"><canvas aria-label="'+tr('证明题手写区','Handwritten proof')+'"></canvas></div>'+
      '<div class="boardFooter"><span role="status"></span><div class="row"><button data-ink="more" class="plain">'+icon('Plus')+tr('加长画布','Add space')+
      '</button><button data-ink="save" class="btn small">'+icon('Save')+tr('保存笔迹','Save ink')+'</button></div></div>';
    const get=s=>el.querySelector(s),canvas=get('canvas'),ctx=canvas.getContext('2d'),frame=get('.paperFrame'),status=get('[role=status]');
    const button=name=>get('[data-ink="'+name+'"]');
    const statusText=saved=>lines.length?(saved?tr('笔迹已保存','Saved'):tr('正在保存…','Saving…')):tr('空白画布','Blank canvas');
    function update(){
      button('undo').disabled=button('clear').disabled=button('png').disabled=!lines.length;
      button('redo').disabled=!undo.length;
      button('more').disabled=h>=4800;
      button('pen').classList.toggle('active',!erasing);
      button('erase').classList.toggle('active',erasing);
      colors.forEach((_,i)=>button(i).classList.toggle('current',!erasing&&color===i));
      canvas.classList.toggle('eraser',erasing);
      frame.dataset.placeholder=lines.length?'':tr('在这里用鼠标、手指或触控笔写下推导…','Write your proof here with a mouse, stylus or finger…');
    }
    function draw(){
      const dpi=Math.min(devicePixelRatio||1,2),w=Math.min(1800,Math.max(950,Math.round(canvas.clientWidth*dpi)));
      canvas.style.aspectRatio='1000 / '+h;
      canvas.width=w;canvas.height=Math.round(w*h/1000);
      ctx.scale(w/1000,canvas.height/h);
      lines.forEach(s=>paint(ctx,s));
      update();
    }
    function stat(ok){
      status.textContent=ok?statusText(true):tr('未能写入本机，请下载图片','Storage full. Download a PNG.');
      status.className=ok&&lines.length?'saved':'';
    }
    async function save(manual=false){
      const n=++rev;
      status.textContent=statusText(false);
      const ok=await put(key,{lines:lines.slice(),h,t:Date.now()});
      if(n===rev)stat(ok);
      changed();
      if(!ok)toast(tr('浏览器存储不可用，请下载备份','Storage unavailable. Download a backup.'));
      else if(manual)toast(tr('已保存到当前浏览器','Saved to this browser'));
      return ok;
    }
    function point(e){
      const r=canvas.getBoundingClientRect();
      const x=Math.round(10000*(e.clientX-r.left)/r.width)/10,y=Math.round(h*10*(e.clientY-r.top)/r.height)/10;
      if(line.length>1&&line.at(-2)===x&&line.at(-1)===y)return;
      const a=Math.max(1,line.length-2);
      line.push(x,y);paint(ctx,line,a);
    }
    function finish(e){
      if(down===null||e&&e.pointerId!==down)return;
      if(e?.type==='pointerup')point(e);
      down=null;line=null;update();save();
    }
    canvas.onpointerdown=e=>{
      if(down!==null||e.button!==0)return;
      e.preventDefault();canvas.setPointerCapture(e.pointerId);down=e.pointerId;
      line=[erasing?-1:color];lines.push(line);undo=[];
      frame.dataset.placeholder='';point(e);
    };
    canvas.onpointermove=e=>{
      if(e.pointerId!==down)return;
      const events=e.getCoalescedEvents?.();
      if(events?.length)events.forEach(point);
      else point(e);
    };
    canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=finish;
    function action(a){
      if(down!==null)return;
      if(a==='save')return save(true);
      if(a==='png'){
        const out=document.createElement('canvas');
        out.width=canvas.width;out.height=canvas.height;
        const c=out.getContext('2d');c.fillStyle='white';c.fillRect(0,0,out.width,out.height);c.drawImage(canvas,0,0);
        const link=document.createElement('a');
        link.download='Math4AI-'+key+'.png';link.href=out.toDataURL();link.click();return;
      }
      if(a==='undo'&&lines.length)undo.push(lines.pop());
      else if(a==='redo'&&undo.length)lines.push(undo.pop());
      else if(a==='clear'&&lines.length){
        if(!confirm(tr('清空本题的全部笔迹？','Clear all handwriting for this question?')))return;
        undo=lines.slice().reverse();lines=[];
      }else if(a==='more'&&h<4800){
        h=Math.min(4800,h+480);
        const old=frame.scrollHeight;
        requestAnimationFrame(()=>frame.scrollTo({top:Math.max(0,old-90),behavior:'smooth'}));
      }else{
        erasing=a==='erase';
        if(['0','1','2'].includes(a))color=+a;
        update();return;
      }
      draw();save();
    }
    el.onclick=e=>{const t=e.target.closest('[data-ink]');if(t)action(t.dataset.ink)};
    draw();stat(persistent);
    let last=canvas.clientWidth;
    const ro=new ResizeObserver(()=>{
      if(canvas.clientWidth!==last){last=canvas.clientWidth;draw()}
    });
    ro.observe(canvas);
    return {save,action,destroy(){finish();ro.disconnect()}};
  }
  window.Ink={ready,attach,put,safeEntry,cache};
})();
