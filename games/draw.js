// 45 Play ゲーム：draw（お絵描き）。開いたときだけ読み込まれる。共通の関数は index.html にある
BRAIN.def("draw",`
<section data-pane="draw" data-v="setup">
  <div class="vw" data-v="setup">
    <div class="panel">
      <h2 data-i="drTitle"></h2>
      <p class="lead" data-i="drLead"></p>
      <div class="opt"><span class="ol" data-i="drPaper"></span><div class="chips" id="drPpSel">
        <button class="chip" data-val="white" data-i="drWhite"></button><button class="chip" data-val="black" data-i="drBlack"></button><button class="chip" data-val="grid" data-i="drGrid"></button></div></div>
      <div class="opt"><span class="ol" data-i="drMirror"></span><div class="chips" id="drMrSel">
        <button class="chip" data-val="0" data-i="drMr0"></button><button class="chip" data-val="2" data-i="drMr2"></button><button class="chip" data-val="6" data-i="drMr6"></button><button class="chip" data-val="12" data-i="drMr12"></button></div></div>
      <p class="lead" style="margin-top:0" id="drMrNote"></p>
    </div>
    <div class="panel">
      <h2 data-i="drGallery"></h2>
      <div class="drgal" id="drGal"></div>
    </div>
  </div>
  <div class="vw" data-v="play">
    <div class="drstage" id="drStage">
      <canvas id="drCv"></canvas>
      <div class="drtop">
        <button class="drb" id="drExit" type="button" aria-label="quit"><i class="ic" data-ic="x"></i></button>
        <div class="sp"></div>
        <button class="drb" id="drUndo" type="button" aria-label="undo"><i class="ic" data-ic="undo"></i></button>
        <button class="drb" id="drRedo" type="button" aria-label="redo"><i class="ic" data-ic="redo"></i></button>
        <button class="drb" id="drClear" type="button" aria-label="clear"><i class="ic" data-ic="trash"></i></button>
        <button class="drb" id="drMr" type="button" aria-label="mirror"></button>
        <button class="drb" id="drPlay" type="button" aria-label="replay">▶</button>
        <button class="drb" id="drSave" type="button" aria-label="save"><i class="ic" data-ic="dl"></i></button>
      </div>
      <div class="drbar">
        <div class="drtools" id="drTools"></div>
        <div class="drcols" id="drCols"></div>
        <div class="drsizes" id="drSizes"></div>
      </div>
    </div>
  </div>
  <div class="drsh" id="drSh" hidden><div class="drshin">
    <img id="drShImg" alt="">
    <p id="drShMsg"></p>
    <div class="drshbtn">
      <button class="btn primary" id="drShNow" type="button"></button>
      <button class="btn" id="drShWp" type="button"></button>
      <button class="btn" id="drShCont" type="button"></button>
    </div>
    <small id="drShNote"></small>
    <button class="btn ghost" id="drShX" type="button"></button>
  </div></div>
</section>
<style>
html.drlock,html.drlock body{overscroll-behavior:none;overflow:hidden;touch-action:none}
.drstage{position:fixed;inset:0;z-index:90;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;overflow:hidden;background:#E9EDF5;display:flex;flex-direction:column}
.drstage canvas{display:block;flex:1;min-height:0;width:100%;touch-action:none}
.drtop{position:absolute;left:0;right:0;top:0;display:flex;gap:6px;align-items:center;padding:calc(env(safe-area-inset-top,0px) + 8px) 10px 0;pointer-events:none}
.drtop .sp{flex:1}
.drb{pointer-events:auto;width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.92);color:#14213D;box-shadow:0 1px 4px rgba(0,0,0,.18);font:700 20px Fredoka,"M PLUS Rounded 1c",sans-serif;display:flex;align-items:center;justify-content:center;padding:0;touch-action:manipulation}
.drb:disabled{opacity:.35}
.drb.on{background:var(--accent);color:#fff}
.drbar{flex:none;background:#fff;border-top:1px solid #D9DEE8;padding:8px 8px calc(env(safe-area-inset-bottom,0px) + 8px);display:flex;flex-direction:column;gap:7px}
.drtools,.drcols,.drsizes{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;align-items:center}
.drtools::-webkit-scrollbar,.drcols::-webkit-scrollbar{display:none}
.drtools button{flex:1 1 0;min-width:0;height:48px;border-radius:14px;border:2px solid transparent;background:#F1F4FA;color:#14213D;font:700 11px "M PLUS Rounded 1c",sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;padding:0 1px;touch-action:manipulation}
.drtools button b{display:block;width:100%;height:22px;font-size:19px;line-height:22px;text-align:center;font-weight:400}
.drtools button span{display:block;width:100%;font-size:10px;line-height:13px;text-align:center;white-space:nowrap;overflow:hidden;letter-spacing:-.02em}
.drtools button.on{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 14%,#fff)}
.drcols button{flex:none;width:34px;height:34px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 1px #C9D0DD;padding:0;touch-action:manipulation}
.drcols button.on{box-shadow:0 0 0 3px var(--accent)}
.drsizes button{flex:none;width:40px;height:34px;border-radius:12px;border:2px solid transparent;background:#F1F4FA;display:flex;align-items:center;justify-content:center;padding:0;touch-action:manipulation}
.drsizes button i{display:block;border-radius:50%;background:#14213D}
.drsizes button.on{border-color:var(--accent)}
.drsizes .drhint{font-size:11px;color:#6B7486;margin-left:4px;white-space:nowrap}
.drb .ic{display:block;width:22px;height:22px;margin:0}
.drsh{position:fixed;inset:0;z-index:95;background:rgba(20,33,61,.55);display:flex;align-items:center;justify-content:center;padding:16px}
.drsh[hidden]{display:none}
.drshin{background:#fff;border-radius:20px;padding:14px;width:min(420px,100%);max-height:100%;overflow:auto;display:flex;flex-direction:column;gap:10px;align-items:stretch}
.drshin img{max-height:50vh;object-fit:contain;border-radius:12px;box-shadow:0 0 0 1px #D9DEE8;align-self:center;max-width:100%;-webkit-touch-callout:default;user-select:auto;-webkit-user-select:auto}
.drshin p{margin:0;font-size:14px;font-weight:700;text-align:center;color:#14213D}
.drshin p:empty{display:none}
.drshbtn{display:flex;flex-direction:column;gap:8px}
.drshbtn button[hidden]{display:none}
.drshin small{font-size:12px;color:#6B7486;text-align:center}
.drgal{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.drgal figure{margin:0;position:relative}
.drgal img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:12px;background:#fff;box-shadow:0 0 0 1px var(--line);display:block}
.drgal button{position:absolute;right:4px;top:4px;width:26px;height:26px;border-radius:50%;border:0;background:rgba(20,33,61,.7);color:#fff;font-size:14px;line-height:1;padding:0}
.drgal p{grid-column:1/-1;margin:0;font-size:13px;color:var(--muted)}
</style>`,function(){
/* =========================================================
   お絵描き：ペン・きらきら・にじ・スタンプ・ぬりつぶし。
   鏡（左右・6方向・12方向）で模様が作れる。描いた順に再生できる
   ========================================================= */
const COLS=["#14213D","#FFFFFF","#E5484D","#FF8A1F","#FFD23F","#2DBE6C","#1FB5C9","#2E6BFF","#8A5CF6","#FF6FB1","#8B5A2B","#9AA3B5"];
const TOOLS=[["pen","✏️"],["mark","🖍️"],["star","✨"],["rain","🌈"],["stamp","⭐"],["fill","🪣"],["erase","🧽"]];
const STAMPS=["star","heart","flower","circle","note"];
const SIZES=[4,10,22,44];
const DR={
  s:Object.assign({pp:"white",mr:"0",tool:"pen",col:2,sz:1,stp:0},store.get("p_draw",{})),
  rf:[],st:null,
  save(){ store.set("p_draw",this.s); },
  init(){
    this.pane=$('[data-pane="draw"]'); this.cv=$("#drCv");
    this.rf.push(chips($("#drPpSel"),()=>this.s.pp,v=>{this.s.pp=v;this.save()}));
    this.rf.push(chips($("#drMrSel"),()=>this.s.mr,v=>{this.s.mr=v;this.save()},()=>this.refresh()));
    $("#drExit").onclick=()=>this.quit();
    $("#drUndo").onclick=()=>this.undo(); $("#drRedo").onclick=()=>this.redo();
    $("#drMr").onclick=()=>{ const o=["0","2","6","12"]; this.s.mr=o[(o.indexOf(this.s.mr)+1)%o.length]; this.save(); this.paintBar(); toast(t("drMr"+this.s.mr)); };
    $("#drPlay").onclick=()=>this.replay(); $("#drSave").onclick=()=>this.openSave();
    $("#drClear").onclick=()=>this.clearAll();
    $("#drShX").onclick=()=>this.closeSheet(); $("#drSh").onclick=e=>{ if(e.target.id==="drSh") this.closeSheet(); };
    $("#drShNow").onclick=()=>this.saveAs("now"); $("#drShWp").onclick=()=>this.saveAs("wp");
    $("#drShCont").onclick=()=>{ const g=this.sh&&this.sh.gal; this.closeSheet(); if(g) this.start(g.img,g.id,g); };
    const cv=this.cv;
    cv.addEventListener("pointerdown",e=>this.down(e)); cv.addEventListener("pointermove",e=>this.move(e));
    ["pointerup","pointercancel","pointerleave"].forEach(n=>cv.addEventListener(n,e=>this.up(e)));
    this.onMove=e=>{ if(this.st) e.preventDefault(); };
    this.onPop=()=>{ if(this.st){ try{ history.pushState({dr:1},"",location.href); }catch(e){} } };
    this.onResize=()=>{ if(this.st) this.fit(); };
    this.refresh();
  },
  refresh(){ this.rf.forEach(f=>f()); $("#drMrNote").innerHTML=t("drMrN"+this.s.mr); this.gallery(); },
  view(v){ this.pane.dataset.v=v; if(mode==="draw") this.dock(); },
  dock(){ if(mode!=="draw") return; if(this.pane.dataset.v==="setup") return setDock(`<button class="btn primary big" data-act="start"><i class="ic" data-ic="play"></i>${esc(t("drStart"))}</button>`); setDock(""); },
  act(a){ if(a==="start") this.start(); },
  lock(on){ const de=document.documentElement; de.classList.toggle("drlock",on);
    if(on&&!this.locked){ this.locked=true; try{ history.pushState({dr:1},"",location.href); }catch(e){} addEventListener("popstate",this.onPop); document.addEventListener("touchmove",this.onMove,{passive:false}); addEventListener("resize",this.onResize); }
    else if(!on&&this.locked){ this.locked=false; removeEventListener("popstate",this.onPop); document.removeEventListener("touchmove",this.onMove); removeEventListener("resize",this.onResize); try{ if(history.state&&history.state.dr) history.back(); }catch(e){} } },

  /* ---------- 描く ---------- */
  start(bg,galId,g){ const ops=g&&Array.isArray(g.ops)?JSON.parse(JSON.stringify(g.ops)):null;
    this.st={ops:ops||[],redo:[],cur:null,pp:ops&&g.pp?g.pp:this.s.pp,bg:null,dirty:false,galId:galId==null?null:galId}; if(ops) bg=null;
    this.view("play"); this.lock(true); this.paintBar();
    const st=this.st; requestAnimationFrame(()=>{ this.fit(); this.redraw();
      if(bg){ const im=new Image(); im.onload=()=>{ if(this.st!==st) return; st.bg=im; this.redraw(); }; im.src=bg; } }); },
  fit(){ const cv=this.cv,r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);
    const w=Math.round(r.width*d),h=Math.round(r.height*d); if(cv.width===w&&cv.height===h&&this.ctx) return;
    cv.width=w; cv.height=h; this.ctx=cv.getContext("2d",{willReadFrequently:true}); this.d=d; this.redraw(); },
  // 座標は0〜1で持つ（画面の大きさが変わっても同じ絵になる）
  pos(e){ const r=this.cv.getBoundingClientRect(); return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]; },
  down(e){ const st=this.st; if(!st||st.play) return; e.preventDefault(); try{ this.cv.setPointerCapture(e.pointerId); }catch(er){}
    const p=this.pos(e),s=this.s,tool=s.tool;
    if(tool==="fill"){ this.push({k:"fill",p,c:COLS[s.col]}); sfx.tap(); return; }
    if(tool==="stamp"){ this.push({k:"stamp",p,c:COLS[s.col],z:SIZES[s.sz],sh:STAMPS[s.stp],mr:+s.mr,r:Math.random()}); sfx.tap(); return; }
    st.cur={k:tool,c:COLS[s.col],z:SIZES[s.sz],mr:+s.mr,pts:[p],seed:(Math.random()*1e6)|0,id:e.pointerId};
    if(tool==="mark"){ const c=this.ctx; st.snap=c.getImageData(0,0,c.canvas.width,c.canvas.height); this.drawMark(c,st.cur); } else this.drawSeg(this.ctx,st.cur,0); },
  move(e){ const st=this.st; if(!st||!st.cur||st.cur.id!==e.pointerId) return; e.preventDefault();
    let evs=e.getCoalescedEvents?e.getCoalescedEvents():null; if(!evs||!evs.length) evs=[e];
    for(const ev of evs){ const p=this.pos(ev),q=st.cur.pts[st.cur.pts.length-1]; if(Math.hypot((p[0]-q[0])*this.cv.width,(p[1]-q[1])*this.cv.height)<1.5*this.d) continue;
      st.cur.pts.push(p); if(st.cur.k!=="mark") this.drawSeg(this.ctx,st.cur,st.cur.pts.length-1); }
    if(st.cur.k==="mark"&&st.snap){ this.ctx.putImageData(st.snap,0,0); this.drawMark(this.ctx,st.cur); } },
  up(e){ const st=this.st; if(!st||!st.cur||st.cur.id!==e.pointerId) return; const op=st.cur; st.cur=null; st.snap=null; delete op.id;
    op.pts=op.pts.map(p=>[Math.round(p[0]*1e4)/1e4,Math.round(p[1]*1e4)/1e4]); st.ops.push(op); st.redo=[]; st.dirty=true; this.paintBar();
    if(op.k==="erase") this.redraw(); },
  clearAll(){ const st=this.st; if(!st||st.play||!st.ops.length&&!st.bg) return; if(!confirm(t("drClearQ"))) return; this.push({k:"clear"}); this.redraw(); },
  push(op){ const st=this.st; st.ops.push(op); st.redo=[]; st.dirty=true; this.drawOp(this.ctx,op); this.paintBar(); },
  undo(){ const st=this.st; if(!st||!st.ops.length||st.play) return; st.redo.push(st.ops.pop()); this.redraw(); this.paintBar(); },
  redo(){ const st=this.st; if(!st||!st.redo.length||st.play) return; st.ops.push(st.redo.pop()); this.redraw(); this.paintBar(); },

  /* ---------- 絵にする ---------- */
  paper(c,noBg){ const W=c.canvas.width,H=c.canvas.height,pp=this.st.pp; c.globalCompositeOperation="source-over"; c.globalAlpha=1;
    c.fillStyle=pp==="black"?"#141A2E":"#FFFFFF"; c.fillRect(0,0,W,H);
    if(pp==="grid"){ const g=24*this.d; c.strokeStyle="#DCE6F5"; c.lineWidth=1*this.d; c.beginPath(); for(let x=g;x<W;x+=g){ c.moveTo(x,0); c.lineTo(x,H); } for(let y=g;y<H;y+=g){ c.moveTo(0,y); c.lineTo(W,y); } c.stroke(); }
    const bg=noBg?null:this.st.bg; if(bg){ const k=Math.min(W/bg.width,H/bg.height),w=bg.width*k,h=bg.height*k; c.drawImage(bg,(W-w)/2,(H-h)/2,w,h); } },
  redraw(n){ const c=this.ctx; if(!c) return; this.paper(c); const ops=this.st.ops,m=n==null?ops.length:n; for(let i=0;i<m;i++) this.drawOp(c,ops[i]); },
  // 鏡：中心のまわりに回す・ひっくり返す
  mirrors(n){ if(!n) return [[1,0]]; if(n===2) return [[1,0],[-1,0]]; const a=[]; for(let k=0;k<n/2;k++){ a.push([1,k*4*Math.PI/n],[-1,k*4*Math.PI/n]); } return a; },
  tx(c,m,f){ const W=c.canvas.width,H=c.canvas.height; c.save(); c.translate(W/2,H/2); c.rotate(m[1]); c.scale(m[0],1); c.translate(-W/2,-H/2); f(); c.restore(); },
  drawOp(c,op){ if(op.k==="fill") return this.fill(c,op); if(op.k==="clear") return this.paper(c,true); if(op.k==="mark") return this.drawMark(c,op);
    if(op.k==="stamp"){ for(const m of this.mirrors(op.mr)) this.tx(c,m,()=>this.stamp(c,op)); return; }
    for(let i=0;i<op.pts.length;i++) this.drawSeg(c,op,i); },
  // マーカー：線全体を1回で塗る（重なりで濃い玉ができない）
  drawMark(c,op,n){ const W=c.canvas.width,H=c.canvas.height,P=n==null?op.pts:op.pts.slice(0,Math.max(1,n)),z=op.z*this.d*(W/this.d/400>1.6?1.3:1);
    for(const m of this.mirrors(op.mr)) this.tx(c,m,()=>{ c.globalCompositeOperation="source-over"; c.globalAlpha=.4; c.strokeStyle=op.c; c.lineWidth=z*1.8; c.lineCap="round"; c.lineJoin="round";
      c.beginPath(); c.moveTo(P[0][0]*W,P[0][1]*H); if(P.length===1) c.lineTo(P[0][0]*W+.01,P[0][1]*H); for(let i=1;i<P.length;i++){ const a=P[i-1],b=P[i]; if(i<P.length-1) c.quadraticCurveTo(a[0]*W,a[1]*H,(a[0]+b[0])/2*W,(a[1]+b[1])/2*H); else c.quadraticCurveTo(a[0]*W,a[1]*H,b[0]*W,b[1]*H); } c.stroke(); }); },
  rnd(seed){ let x=seed||1; return ()=>{ x=(x*16807)%2147483647; return x/2147483647; }; },
  drawSeg(c,op,i){ const W=c.canvas.width,H=c.canvas.height,P=op.pts,a=P[Math.max(0,i-1)],b=P[i],z=op.z*this.d*(W/this.d/400>1.6?1.3:1);
    for(const m of this.mirrors(op.mr)) this.tx(c,m,()=>{
      c.lineCap="round"; c.lineJoin="round"; c.globalAlpha=1; c.globalCompositeOperation="source-over";
      const x1=a[0]*W,y1=a[1]*H,x2=b[0]*W,y2=b[1]*H;
      if(op.k==="pen"||op.k==="erase"||op.k==="rain"){
        c.strokeStyle=op.k==="erase"?(this.st.pp==="black"?"#141A2E":"#FFFFFF"):op.k==="rain"?`hsl(${(i*6+(op.seed%360))%360},90%,58%)`:op.c;
        c.lineWidth=op.k==="erase"?z*1.6:z; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); }
      else if(op.k==="star"){ const r=this.rnd(op.seed+i*7);
        if(i%2===0){ const k=1+Math.floor(r()*2); for(let j=0;j<k;j++){ const ang=r()*6.28,dd=z*(0.8+r()*1.6),sr=z*(0.35+r()*.5);
          c.fillStyle=r()<.5?op.c:`hsl(${(r()*360)|0},95%,65%)`; this.starPath(c,x2+Math.cos(ang)*dd,y2+Math.sin(ang)*dd,sr+2*this.d); c.fill(); } } }
    }); },
  starPath(c,x,y,r){ c.beginPath(); for(let k=0;k<10;k++){ const rr=k%2?r*.45:r,a=-Math.PI/2+k*Math.PI/5; c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.closePath(); },
  stamp(c,op){ const W=c.canvas.width,H=c.canvas.height,x=op.p[0]*W,y=op.p[1]*H,r=(op.z*1.4+14)*this.d; c.globalAlpha=1; c.globalCompositeOperation="source-over"; c.fillStyle=op.c;
    c.strokeStyle=op.c==="#FFFFFF"?"#9AA3B5":"rgba(0,0,0,.12)"; c.lineWidth=2*this.d;
    if(op.sh==="star"){ this.starPath(c,x,y,r); c.fill(); c.stroke(); }
    else if(op.sh==="circle"){ c.beginPath(); c.arc(x,y,r*.8,0,7); c.fill(); c.stroke(); }
    else if(op.sh==="heart"){ c.beginPath(); c.moveTo(x,y+r*.8); c.bezierCurveTo(x-r*1.3,y-r*.1,x-r*.6,y-r*1.1,x,y-r*.35); c.bezierCurveTo(x+r*.6,y-r*1.1,x+r*1.3,y-r*.1,x,y+r*.8); c.fill(); c.stroke(); }
    else if(op.sh==="flower"){ for(let k=0;k<5;k++){ const a=k*1.2566+op.r; c.beginPath(); c.arc(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5,r*.42,0,7); c.fill(); } c.fillStyle="#FFD23F"; c.beginPath(); c.arc(x,y,r*.3,0,7); c.fill(); }
    else if(op.sh==="note"){ c.beginPath(); c.ellipse(x-r*.25,y+r*.45,r*.38,r*.28,-.4,0,7); c.fill(); c.fillRect(x+r*.05,y-r*.9,r*.16,r*1.35); c.beginPath(); c.moveTo(x+r*.2,y-r*.9); c.quadraticCurveTo(x+r*.85,y-r*.6,x+r*.6,y-r*.1); c.lineWidth=r*.16; c.strokeStyle=op.c; c.stroke(); } },
  // ぬりつぶし（同じような色がつながっている所を塗る）
  fill(c,op){ const W=c.canvas.width,H=c.canvas.height,x0=Math.floor(op.p[0]*W),y0=Math.floor(op.p[1]*H); if(x0<0||y0<0||x0>=W||y0>=H) return;
    const im=c.getImageData(0,0,W,H),d=im.data,i0=(y0*W+x0)*4,R=d[i0],G=d[i0+1],B=d[i0+2];
    const tc=parseInt(op.c.slice(1),16),tr=tc>>16,tg=(tc>>8)&255,tb=tc&255; if(Math.abs(R-tr)+Math.abs(G-tg)+Math.abs(B-tb)<8) return;
    const tol=96,same=i=>Math.abs(d[i]-R)+Math.abs(d[i+1]-G)+Math.abs(d[i+2]-B)<=tol,seen=new Uint8Array(W*H),stack=[x0,y0];
    while(stack.length){ const y=stack.pop(); let x=stack.pop(),p=y*W+x; while(x>=0&&!seen[p]&&same(p*4)){ x--; p--; } x++; p++; let up=false,dn=false;
      while(x<W&&!seen[p]&&same(p*4)){ seen[p]=1; const q=p*4; d[q]=tr; d[q+1]=tg; d[q+2]=tb; d[q+3]=255;
        if(y>0){ const u=p-W; if(!seen[u]&&same(u*4)){ if(!up){ stack.push(x,y-1); up=true; } } else up=false; }
        if(y<H-1){ const v=p+W; if(!seen[v]&&same(v*4)){ if(!dn){ stack.push(x,y+1); dn=true; } } else dn=false; }
        x++; p++; } }
    // ふちのにじみ（線の内側1ピクセル）も塗る
    for(let p=0;p<W*H;p++){ if(seen[p]) continue; const x=p%W; if((x>0&&seen[p-1])||(x<W-1&&seen[p+1])||(p>=W&&seen[p-W])||(p<W*H-W&&seen[p+W])){ const q=p*4,k=.5; d[q]=d[q]*(1-k)+tr*k; d[q+1]=d[q+1]*(1-k)+tg*k; d[q+2]=d[q+2]*(1-k)+tb*k; } }
    c.putImageData(im,0,0); },

  /* ---------- 道具のバー ---------- */
  paintBar(){ const s=this.s,st=this.st;
    $("#drTools").innerHTML=TOOLS.map(([k,e])=>`<button data-t="${k}" class="${s.tool===k?"on":""}"><b>${k==="stamp"?this.stEmoji(s.stp):e}</b><span>${esc(t("drT_"+k))}</span></button>`).join("");
    $$("#drTools button").forEach(b=>b.onclick=()=>{ const k=b.dataset.t; if(k==="stamp"&&s.tool==="stamp"){ s.stp=(s.stp+1)%STAMPS.length; toast(t("drS_"+STAMPS[s.stp])); } s.tool=k; this.save(); this.paintBar(); });
    $("#drCols").innerHTML=COLS.map((c,i)=>`<button data-c="${i}" class="${s.col===i?"on":""}" style="background:${c}" aria-label="${c}"></button>`).join("");
    $$("#drCols button").forEach(b=>b.onclick=()=>{ s.col=+b.dataset.c; if(s.tool==="erase") s.tool="pen"; this.save(); this.paintBar(); });
    $("#drSizes").innerHTML=SIZES.map((z,i)=>`<button data-z="${i}" class="${s.sz===i?"on":""}"><i style="width:${[5,9,15,22][i]}px;height:${[5,9,15,22][i]}px"></i></button>`).join("")+
      `<span class="drhint">${esc(s.tool==="stamp"?t("drStampHint"):s.mr!=="0"?t("drMr"+s.mr):"")}</span>`;
    $$("#drSizes button").forEach(b=>b.onclick=()=>{ s.sz=+b.dataset.z; this.save(); this.paintBar(); });
    $("#drMr").textContent={"0":"◐","2":"⇋","6":"✻","12":"❋"}[s.mr]; $("#drMr").classList.toggle("on",s.mr!=="0");
    if(st){ $("#drUndo").disabled=!st.ops.length; $("#drRedo").disabled=!st.redo.length; $("#drPlay").disabled=!st.ops.length; } },
  stEmoji(i){ return {star:"⭐",heart:"❤️",flower:"🌸",circle:"🔵",note:"🎵"}[STAMPS[i]]; },

  /* ---------- 描いた順に再生 ---------- */
  replay(){ const st=this.st; if(!st||!st.ops.length||st.play) return; st.play=true; const ops=st.ops;
    let total=0; ops.forEach(o=>total+=o.pts?o.pts.length:3); const dur=Math.min(9000,Math.max(2500,total*12)),t0=performance.now();
    const step=()=>{ if(!this.st||!st.play) return; const p=Math.min(1,(performance.now()-t0)/dur); let n=Math.floor(total*p);
      this.paper(this.ctx); for(const o of ops){ const len=o.pts?o.pts.length:3; if(n>=len){ this.drawOp(this.ctx,o); n-=len; } else { if(o.pts&&n>0){ if(o.k==="mark") this.drawMark(this.ctx,o,n); else for(let i=0;i<n;i++) this.drawSeg(this.ctx,o,i); } break; } }
      if(p<1) this.raf=requestAnimationFrame(step); else { st.play=false; this.redraw(); sfx.win(); } };
    step(); },

  /* ---------- 保存 ---------- */
  // 保存：シートを出して「写真に保存」「待ち受けサイズ」を選ぶ（ボタンを押したその場で共有を開く。iPhoneは待つと共有が開かない）
  openSave(){ const st=this.st; if(!st||!st.ops.length||st.play) return; this.redraw(); this.keep(); this.sheet({img:this.cv.toDataURL("image/png")}); },
  sheet(o){ this.sh=o; $("#drShImg").src=o.img; $("#drShMsg").textContent=o.msg||"";
    $("#drShNow").textContent=t("drSaveNow"); $("#drShWp").textContent=t("drSaveWp"); $("#drShCont").textContent=t("drCont"); $("#drShX").textContent=t("drClose");
    $("#drShCont").hidden=!o.gal; $("#drShNote").textContent=t("drSaveWpN"); $("#drSh").hidden=false; },
  closeSheet(){ $("#drSh").hidden=true; this.sh=null; },
  // 今の絵を、大きさを変えて描き直す（k倍）
  render(k){ const cv=this.cv,o=document.createElement("canvas"); o.width=Math.round(cv.width*k); o.height=Math.round(cv.height*k);
    const c=o.getContext("2d",{willReadFrequently:true}),d0=this.d; this.d=d0*k; try{ this.paper(c); for(const op of this.st.ops) this.drawOp(c,op); } finally{ this.d=d0; } return o; },
  wallpaper(src,bgCol){ const WW=1179,HH=2556,o=document.createElement("canvas"); o.width=WW; o.height=HH; const c=o.getContext("2d");
    c.fillStyle=bgCol; c.fillRect(0,0,WW,HH); const k=Math.min(WW/src.width,HH/src.height),w=src.width*k,h=src.height*k; c.drawImage(src,(WW-w)/2,(HH-h)/2,w,h); return o; },
  saveAs(kind){ const sh=this.sh; if(!sh) return; let url,name;
    try{
      if(sh.gal){ const im=$("#drShImg"); const t0=document.createElement("canvas"); t0.width=im.naturalWidth; t0.height=im.naturalHeight; const c0=t0.getContext("2d"); c0.drawImage(im,0,0);
        if(kind==="wp"){ const px=c0.getImageData(2,2,1,1).data; url=this.wallpaper(t0,`rgb(${px[0]},${px[1]},${px[2]})`).toDataURL("image/jpeg",.92); } else url=t0.toDataURL("image/png"); }
      else if(this.st){ if(kind==="wp"){ const cv=this.cv,k=Math.min(1179/cv.width,2556/cv.height); url=this.wallpaper(this.render(Math.max(1,k)),this.st.pp==="black"?"#141A2E":"#FFFFFF").toDataURL("image/jpeg",.92); } else url=this.cv.toDataURL("image/png"); }
    }catch(e){ return; }
    if(!url) return; name=kind==="wp"?"45play-draw-wallpaper.jpg":"45play-draw.png";
    const b=atob(url.split(",")[1]),u=new Uint8Array(b.length); for(let i=0;i<b.length;i++) u[i]=b.charCodeAt(i);
    const type=url.slice(5,url.indexOf(";")),file=new File([u],name,{type});
    const fallback=()=>{ this.sheet(Object.assign({},sh,{img:url,msg:t("drLong")})); };
    try{ if(navigator.canShare&&navigator.canShare({files:[file]})){ navigator.share({files:[file]}).then(()=>toast(t("drSaved").split("。")[0])).catch(e=>{ if(!e||e.name!=="AbortError") fallback(); }); return; } }catch(e){}
    fallback(); },
  // ギャラリー（このスマホの中に、新しい順に6枚まで）
  keep(){ const st=this.st; if(!st||!st.ops.length) return; const cv=this.cv,k=Math.min(1,640/cv.width),o=document.createElement("canvas"); o.width=Math.round(cv.width*k); o.height=Math.round(cv.height*k);
    o.getContext("2d").drawImage(cv,0,0,o.width,o.height); let url; try{ url=o.toDataURL("image/jpeg",.82); }catch(e){ return; }
    const g=store.get("p_draw_gal",[]); if(st.galId!=null){ const i=g.findIndex(x=>x.id===st.galId); if(i>=0) g.splice(i,1); } st.galId=Date.now(); const it={id:st.galId,img:url};
    if(!st.bg){ const js=JSON.stringify(st.ops); if(js.length<400000){ it.ops=st.ops; it.pp=st.pp; } } g.unshift(it);
    while(g.length>6) g.pop(); const put=v=>{ try{ localStorage.setItem("p_draw_gal",JSON.stringify(v)); return true; }catch(e){ return false; } };
    let ok=put(g); while(!ok&&g.some((x,i)=>i>0&&x.ops)){ const i=g.map(x=>!!x.ops).lastIndexOf(true); delete g[i].ops; ok=put(g); }
    while(!ok&&g.length>1){ g.pop(); ok=put(g); } if(!ok&&g[0].ops){ delete g[0].ops; put(g); } st.dirty=false; },
  gallery(){ const g=store.get("p_draw_gal",[]),el=$("#drGal"); if(!el) return;
    el.innerHTML=g.length?g.map(x=>`<figure><img src="${x.img}" data-id="${x.id}" alt=""><button data-del="${x.id}" aria-label="delete">×</button></figure>`).join("")+`<p>${esc(t("drGalNote"))}</p>`:`<p>${esc(t("drGalEmpty"))}</p>`;
    $$("img",el).forEach(im=>im.onclick=()=>{ const g=store.get("p_draw_gal",[]).find(x=>String(x.id)===im.dataset.id); if(g) this.sheet({img:g.img,gal:g}); });
    $$("[data-del]",el).forEach(b=>b.onclick=()=>{ if(!confirm(t("drDelQ"))) return; store.set("p_draw_gal",store.get("p_draw_gal",[]).filter(x=>String(x.id)!==b.dataset.del)); this.gallery(); }); },
  quit(){ this.closeSheet(); const st=this.st; if(st&&st.dirty) this.keep(); cancelAnimationFrame(this.raf); this.st=null; this.lock(false); this.view("setup"); this.refresh(); }
};
return DR;
});
