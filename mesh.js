// Draw the loss surface in screen space from back to front; no external images.
(() => {
  const canvas=document.getElementById('mesh'), c=canvas.getContext('2d');
  function draw(){
    const w=canvas.clientWidth,h=canvas.clientHeight, d=Math.min(2,window.devicePixelRatio||1);
    if(!w||!h)return;
    canvas.width=w*d;canvas.height=h*d;
    c.setTransform(w*d/820,0,0,h*d/220,0,0);
    for(let x=8;x<820;x+=22) for(let y=7;y<220;y+=22) {
      c.fillStyle='rgba(168,205,255,.21)'; c.fillRect(x,y,1.1,1.1);
    }
    function point(u,v){
      const g=(a,b,s,t)=>Math.exp(-(((u-a)/s)**2+((v-b)/t)**2));
      const z=134*g(.18,-.15,.26,.55)+71*g(-.50,.31,.34,.70)+66*g(.98,.39,.45,.60)-34*g(.56,.08,.22,.7)+12*Math.cos(6*u-2*v);
      return [453+370*u+124*v,151+v*78-.89*z-13*u];
    }
    const line=c.createLinearGradient(105,160,812,102);
    for(const [pos,col] of [[0,'#4e80fb'],[.25,'#50bbff'],[.54,'#90fff8'],[.75,'#4eafff'],[1,'#9298ff']])line.addColorStop(pos,col);
    function row(p){
      c.beginPath();for(let i=0;i<p.length;i++)c.lineTo(...p[i]);
    }
    let prev;
    for(let j=0;j<=42;j++){
      const v=(j-21)/21, p=Array.from({length:161},(_,i)=>point((i-80)/52,v));
      if(prev){
        row(prev.concat(p.slice().reverse()));c.closePath();
        c.fillStyle='rgba(14,47,132,.53)';c.fill();
        c.strokeStyle=line;c.globalAlpha=.42;
        c.lineWidth=.67;c.beginPath();
        for(let k=0;k<p.length;k+=2){c.moveTo(...prev[k]);c.lineTo(...p[k])}
        c.stroke();
      }
      row(p);c.strokeStyle=line;c.lineWidth=j%6===0?1.1:.78;
      c.globalAlpha=(.55+.33*Math.sin(j/42*Math.PI))*(j%6===0?1:.83);c.stroke();c.globalAlpha=1;prev=p;
    }
    for(const [u,v,r] of [[-.47,.20,2.8],[.16,-.08,3.5],[.31,.33,2.2],[.83,.27,2.5]]){
      const [x,y]=point(u,v);
      c.beginPath();c.moveTo(x,y);c.lineTo(x,199+v*30);c.setLineDash([2,5]);c.strokeStyle='#acdaff7a';c.stroke();c.setLineDash([]);
      const glow=c.createRadialGradient(x,y,0,x,y,17);
      glow.addColorStop(0,'#d9ffff');glow.addColorStop(.14,'#7bffffd4');glow.addColorStop(1,'#27ebff00');
      c.fillStyle=glow;c.fillRect(x-17,y-17,34,34);
      c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle='white';c.fill();
    }
  }
  new ResizeObserver(draw).observe(canvas);draw();
})();
