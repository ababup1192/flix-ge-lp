var se=Object.defineProperty;var ie=(t,n,e)=>n in t?se(t,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[n]=e;var kt=(t,n,e)=>ie(t,typeof n!="symbol"?n+"":n,e);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const c of i.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function e(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(o){if(o.ep)return;o.ep=!0;const i=e(o);fetch(o.href,i)}})();const Wt={ballSpeed:340,ballRadius:8,paddleWidth:104,paddleSpeed:440,hitstopFrames:3,shakeStrength:5,brickLayout:"33333333/22222222/11111111/11111111/01100110",title:"BREAKOUT LIVE",hint:"Space / Enter / Click to Launch",quitPrompt:"Quit?  Enter: yes  /  Esc: no"};function Nt(t){const n=new Map;for(const r of t.trim().split(/\s+/)){const p=r.indexOf("=");p>0&&n.set(r.slice(0,p),r.slice(p+1))}const e=(r,p=0)=>{const m=Number(n.get(r));return Number.isFinite(m)?m:p},a=n.get("mode")??"Live",o=a==="FreePlay"||a==="Paused"||a==="Replay"||a==="PunchIn"?a:"Live",i=[],c=n.get("events")??"";if(c)for(const r of c.split(",")){const[p,m]=r.split(":"),y=Number(p);Number.isFinite(y)&&m&&i.push({frame:y,kind:m})}const d=[],s=n.get("inputs")??"";if(s)for(const r of s.split(",")){const[p,m]=r.split(":");if(!p||m!=="L"&&m!=="R"&&m!=="F")continue;const[y,B]=p.split("-"),x=Number(y),v=Number(B);Number.isFinite(x)&&Number.isFinite(v)&&d.push({start:x,end:v,dir:m})}return{frame:e("frame"),len:e("len"),mode:o,score:e("score"),combo:e("combo"),lives:e("lives",3),screen:n.get("screen")??"Ready",canRevert:n.get("canRevert")==="true",anchor:e("anchor",-1),looping:n.get("looping")==="true",loopLen:e("loopLen",120),bx:e("bx",240),by:e("by",560),px:e("px",240),events:i,inputs:d}}function Pt(t){return t.split("/").filter(n=>n.length>0).map(n=>Array.from(n).map(e=>{const a=Number(e);return a>=1&&a<=3?a:0}))}function le(t){return t.map(n=>n.map(e=>String(Math.max(0,Math.min(3,Math.round(e))))).join("")).join("/")}function R(t){const n=Math.max(0,t)/60,e=Math.floor(n/60),a=n-e*60;return`${e}:${a<10?"0":""}${a.toFixed(2)}`}function de(t,n,e,a=480,o=640){for(const i of e)if(t>=i.x&&t<=i.x+i.w&&n>=i.y&&n<=i.y+i.h)return i;return{id:"stage",kind:"stage",label:"🎬 ステージ全体",x:10,y:44,w:a-20,h:o-54}}function re(t,n,e,a){const o=Math.max(18,e.ballRadius+10),i=t-a.bx,c=n-a.by;if(i*i+c*c<=o*o){const v=Math.max(24,e.ballRadius*2+8);return{kind:"ball",label:"⚪ ボール",x:a.bx-v/2,y:a.by-v/2,w:v,h:v}}const d=e.paddleWidth,s=14,r=584;if(Math.abs(t-a.px)<=d/2+8&&Math.abs(n-r)<=s/2+10)return{kind:"paddle",label:"▬ パドル",x:a.px-d/2-4,y:r-s/2-4,w:d+8,h:s+8};const p=Pt(e.brickLayout),m=24,y=82,B=6,x=22;for(let v=0;v<p.length;v++){const st=p[v],it=Math.max(1,st.length),_=(480-m*2-B*(it-1))/it;for(let j=0;j<st.length;j++){const lt=st[j];if(lt<=0)continue;const J=m+j*(_+B),dt=y+v*(x+B);if(t>=J-2&&t<=J+_+2&&n>=dt-2&&n<=dt+x+2)return{kind:"brick",label:`🧱 ブロック (${v+1}行${j+1}列 · HP${lt})`,x:J-2,y:dt-2,w:_+4,h:x+4,row:v,col:j,hp:lt}}}return{kind:"stage",label:`🗺 ステージ (${Math.round(t)}, ${Math.round(n)})`,x:t-14,y:n-14,w:28,h:28}}function ce(t,n,e){const a=[`Flix_GE ゲーム「${e.title}」（${e.designWidth}x${e.designHeight}）のライブエディタからの修正依頼です。`,`現在のパラメータ: ballSpeed=${n.ballSpeed}, ballRadius=${n.ballRadius}, paddleWidth=${n.paddleWidth}, paddleSpeed=${n.paddleSpeed}, hitstopFrames=${n.hitstopFrames}, shakeStrength=${n.shakeStrength}`,"","以下の AI メモを反映してください："],o=t.map((i,c)=>{const d=R(i.frame),s=i.target?` [対象: ${i.target.label} (${Math.round(i.target.x)},${Math.round(i.target.y)} ${Math.round(i.target.w)}x${Math.round(i.target.h)})]`:"";return`${c+1}. (${d})${s} ${i.text}`});return[...a,...o].join(`
`)}function pe(t,n){const e=encodeURIComponent(n);return t==="claude-web"?`https://claude.ai/new?q=${e}`:`https://chatgpt.com/?q=${e}`}let ue=1;class me{constructor(n){kt(this,"iframe");kt(this,"pending",new Map);this.iframe=n,window.addEventListener("message",e=>{const a=e.data;if(!a||a.type!=="fge:demo-rd-reply")return;const o=this.pending.get(a.id);o&&(clearTimeout(o.timer),this.pending.delete(a.id),o.resolve(typeof a.text=="string"?a.text:null))})}request(n,e,a=1500){const o=this.iframe.contentWindow;if(!o)return Promise.resolve(null);const i=ue++,c=`${n} ${e}`;return new Promise(d=>{const s=window.setTimeout(()=>{this.pending.delete(i),d(null)},a);this.pending.set(i,{resolve:d,timer:s}),o.postMessage({type:"fge:demo-rd",id:i,raw:c},"*")})}async getStatus(){const n=await this.request("GET","/state?view=status",800);if(!n)return null;const e=n.indexOf("frame=");return e<0?null:n.slice(e).trim()}async getLiveObjects(){const n=await this.request("GET","/state?view=full",1e3);if(!n)return null;const e=n.indexOf("{");if(e<0)return null;try{const a=JSON.parse(n.slice(e));if(Array.isArray(a==null?void 0:a.objects))return a.objects}catch{}return null}async patchDoc(n){const e=new URLSearchParams;for(const[o,i]of Object.entries(n))i!==void 0&&e.set(o,String(i));const a=await this.request("POST",`/doc?${e.toString()}`,1200);return a!==null&&!a.startsWith("ERR")}async seek(n){const e=await this.request("POST",`/seek?frame=${Math.max(0,Math.round(n))}`,1200);return e!==null&&!e.startsWith("ERR")}async setLoopFrames(n){const e=await this.request("POST",`/loop?frames=${Math.max(30,Math.min(600,Math.round(n)))}`,1200);return e!==null&&!e.startsWith("ERR")}async setMode(n){const e=await this.request("POST",`/mode?set=${n}`,1200);return e!==null&&!e.startsWith("ERR")}}const Ht={title:"ブロック崩し",designWidth:480,designHeight:640,resources:[],live:{events:{brick:{icon:"🧱",label:"破壊"},paddle:{icon:"🏓",label:"反射"},miss:{icon:"💀",label:"ミス",tone:"danger"},clear:{icon:"🏆",label:"クリア",tone:"success"}},objects:{ball:{label:"ボール",doc:"game",tab:"ball"},paddle:{label:"パドル",doc:"game",tab:"paddle"},brick:{label:"ブロック",doc:"game",tab:"stage"},stage:{label:"ステージ全体",doc:"game",tab:"stage"}}}};function be(t,n){var a,o;const e=(o=(a=t.live)==null?void 0:a.events)==null?void 0:o[n];return e&&e.icon?e:{icon:"⚡",label:n}}function fe(t,n){var e,a,o;return((o=(a=(e=t.live)==null?void 0:e.objects)==null?void 0:a[n])==null?void 0:o.tab)??null}const Rt={standard:{label:"標準",layout:"33333333/22222222/11111111/11111111/01100110"},arch:{label:"アーチ",layout:"33333333/32000023/32011023/21000012/10000001"},pyramid:{label:"ピラミッド",layout:"00033000/00322300/03211230/32111123/11111111"},fortress:{label:"高耐久の壁",layout:"33333333/33333333/22200222/11100111/00111100"}},jt={crisp:{label:"軽快",hitstopFrames:1,shakeStrength:2},standard:{label:"標準",hitstopFrames:3,shakeStrength:5},juicy:{label:"爽快ド派手",hitstopFrames:6,shakeStrength:12}};let b={...Wt},g={...Ht},tt=!1,P=typeof localStorage<"u"&&localStorage.getItem("fge-ai-dest")||"copy",F="",It=[],f=[],T=[],D="inbox",M="ball",rt=!1,Ft=!1,l={frame:0,len:0,mode:"Live",score:0,combo:0,lives:3,screen:"Ready",canRevert:!1,anchor:-1,looping:!1,loopLen:120,bx:240,by:560,px:240,events:[],inputs:[]};const he=document.getElementById("app");he.innerHTML=`
  <div class="app">
    <header class="topbar">
      <div class="tb-left">
        <span class="tb-brand">Flix_GE Game Live Editor — ブロック崩し</span>
        <span class="tb-pill" id="conn-pill">WASM 起動待ち...</span>
        <span class="mode-pill is-play" id="mode-pill">🎮 プレイ中（自動記録）</span>
      </div>
      <div class="tb-right">
        <button type="button" class="btn btn-amber" id="btn-top-memos">✨ AIメモ (<span id="memo-count">0</span>)</button>
        <button type="button" class="btn" id="btn-reset">↺ リセット</button>
      </div>
    </header>

    <div class="main">
      <section class="game-pane">
        <div class="game-subbar">
          <div class="game-stats">
            <span>SCORE <strong id="st-score">0</strong></span>
            <span>COMBO <strong id="st-combo">0</strong></span>
            <span>MODE <strong id="st-mode">Live</strong></span>
          </div>
          <div class="shortcut-strip">
            <span><kbd class="kbd">←/→</kbd>移動</span>
            <span><kbd class="kbd">Space</kbd>発射</span>
            <span><kbd class="kbd">P</kbd>停止/再開</span>
            <span><kbd class="kbd">,</kbd><kbd class="kbd">.</kbd>コマ送り</span>
          </div>
        </div>
        <div class="game-stage">
          <div class="game-frame-wrap" id="game-frame-wrap">
            <iframe id="game-iframe" class="game-frame" src="./game/?fge=autoplay" title="Breakout Live"></iframe>
            <div class="pick-overlay" id="pick-overlay">
              <div class="pick-hover" id="pick-hover" hidden><span class="pick-hover-label" id="pick-hover-label"></span></div>
              <div id="world-memo-pins"></div>
              <div class="memo-popover" id="memo-popover" hidden>
                <div class="memo-pop-head">
                  <span id="memo-pop-title">✨ AIメモ</span>
                  <span id="memo-pop-time" style="font-family:monospace;font-size:10.5px;color:#94a3b8;">0:00.00</span>
                </div>
                <textarea id="memo-pop-text" placeholder="このオブジェクトへの要望を入力（例：当たった時に爆発させて）"></textarea>
                <div class="memo-pop-actions">
                  <button type="button" class="btn" id="btn-pop-cancel" style="padding:4px 10px;font-size:11px;">キャンセル</button>
                  <button type="button" class="btn btn-amber" id="btn-pop-save" style="padding:4px 12px;font-size:11px;">✨ 保存 (⌘Enter)</button>
                </div>
              </div>
              <div class="pick-hint-pill" id="pick-hint-pill" hidden>🎯 ボール・パドル・ブロックをクリックして選択＆AIメモ</div>
            </div>
          </div>
        </div>
      </section>

      <aside class="inspector">
        <div class="doc-tabs" id="doc-tabs">
          <button type="button" class="doc-tab active" data-tab="ball">⚪ ボール</button>
          <button type="button" class="doc-tab" data-tab="paddle">▬ パドル</button>
          <button type="button" class="doc-tab" data-tab="feel">💥 手触り</button>
          <button type="button" class="doc-tab" data-tab="stage">🧱 ステージ</button>
          <button type="button" class="doc-tab" data-tab="memos">✨ AIメモ</button>
        </div>
        <div class="inspector-body" id="inspector-body"></div>
      </aside>
    </div>

    <section class="timeline" id="timeline-section">
      <div class="tl-bar">
        <div class="tl-controls">
          <button type="button" class="btn btn-primary" id="btn-main-mode">⏸ 止めて調整<kbd class="kbd">P</kbd></button>
          <button type="button" class="btn btn-emerald" id="btn-anchor-loop" disabled>🔁 ループ再生<kbd class="kbd">L</kbd></button>
          <button type="button" class="btn btn-amber" id="btn-add-memo">✨ AIメモ<kbd class="kbd">M</kbd></button>
          <button type="button" class="btn" id="btn-rec">↺ 最初から<kbd class="kbd">R</kbd></button>
          <span class="tl-time" id="tl-time">0:00.00 / 0:00.00</span>
        </div>
        <div class="tl-zoom" title="トラックパッドのピンチ操作でも拡大・縮小できます">
          <button type="button" class="btn" id="btn-zoom-out">−</button>
          <span class="tl-zoom-val" id="tl-zoom-val">全体</span>
          <button type="button" class="btn" id="btn-zoom-in">＋</button>
          <button type="button" class="btn" id="btn-zoom-fit">全体</button>
        </div>
      </div>
      <div class="tl-body">
        <div class="tl-labels">
          <div class="tl-lbl">時間</div>
          <div class="tl-lbl">🎮 インプット</div>
          <div class="tl-lbl">⚡ イベント</div>
          <div class="tl-lbl is-ai">✨ AIメモ</div>
        </div>
        <div class="tl-scroll" id="tl-scroll">
          <div class="tl-tracks" id="tl-tracks">
            <div class="tl-ruler" id="tl-ruler"></div>
            <div class="tl-row" id="tl-inputs"></div>
            <div class="tl-row" id="tl-events"></div>
            <div class="tl-row" id="tl-memos"></div>
            <div class="tl-anchor-frozen" id="tl-anchor-frozen" hidden></div>
            <div class="tl-anchor-loop" id="tl-anchor-loop" hidden>
              <div class="tl-loop-handle is-left" id="tl-loop-handle-left" title="ドラッグでループ開始位置を変更"></div>
              <div class="tl-loop-handle is-right" id="tl-loop-handle" title="ドラッグでループ終了位置を変更"></div>
            </div>
            <div class="tl-anchor-tag" id="tl-anchor-tag" hidden>
              <button type="button" class="tl-loop-play-btn" id="tl-loop-play-btn" title="この区間をループ再生 / 停止 (L)">▶</button>
              <span id="tl-anchor-tag-label">ループ区間 2.0s ⇄</span>
            </div>
            <div class="tl-playhead" id="tl-playhead" style="left:0px"></div>
          </div>
        </div>
      </div>
    </section>
  </div>
`;const W=document.getElementById("game-iframe"),h=new me(W),H=document.getElementById("pick-overlay"),I=document.getElementById("pick-hover"),ve=document.getElementById("pick-hover-label"),Dt=document.getElementById("pick-hint-pill"),Et=document.getElementById("world-memo-pins"),z=document.getElementById("memo-popover"),ge=document.getElementById("memo-pop-title"),ye=document.getElementById("memo-pop-time"),ft=document.getElementById("memo-pop-text");let ht=null,N=!1;function zt(t,n){const e=H.getBoundingClientRect(),a=(t-e.left)/Math.max(1,e.width)*g.designWidth,o=(n-e.top)/Math.max(1,e.height)*g.designHeight;return{x:a,y:o}}function qt(t){I.hidden=!1,I.style.left=`${t.x/g.designWidth*100}%`,I.style.top=`${t.y/g.designHeight*100}%`,I.style.width=`${t.w/g.designWidth*100}%`,I.style.height=`${t.h/g.designHeight*100}%`,ve.textContent=t.label}function Gt(t,n){return It.length>0?de(t,n,It,g.designWidth,g.designHeight):re(t,n,b,l)}async function xe(){const t=await h.getLiveObjects();t&&(It=t)}function at(){z.hidden=!0,ht=null}function ke(t){ht=t,qt(t),ge.textContent=`✨ ${t.label}`,ye.textContent=R(l.frame),ft.value="",z.hidden=!1,Dt.hidden=!0;const n=H.getBoundingClientRect(),e=(t.x+t.w/2)/480*n.width,a=(t.y+t.h)/640*n.height+10,o=Math.max(10,Math.min(n.width-258,e-124)),i=a+145>n.height?Math.max(10,t.y/640*n.height-150):a;z.style.left=`${o}px`,z.style.top=`${i}px`,window.setTimeout(()=>ft.focus(),0)}async function _t(){const t=l.mode==="Paused"&&!l.looping;if(t&&N){N=!1,at(),I.hidden=!0,L();return}t||(await h.setMode("pause"),await yt()),await xe(),N=!0,L()}function Ee(t){if(!t){Et.innerHTML="";return}const n=f.filter(e=>e.target);Et.innerHTML=n.map(e=>{const a=e.target,o=(a.x+a.w/2)/480*100,i=(a.y+a.h/2)/640*100;return`<button type="button" class="world-memo-pin" data-world-memo="${e.id}" style="left:${o}%;top:${i}%" title="${E(a.label)}: ${E(e.text)}">✨</button>`}).join(""),Et.querySelectorAll(".world-memo-pin").forEach(e=>{e.addEventListener("click",a=>{a.stopPropagation();const o=f.find(i=>i.id===e.dataset.worldMemo);o&&(h.seek(o.frame),M="memos",ot())})})}H.addEventListener("pointermove",t=>{if(!H.classList.contains("is-active")||!z.hidden||t.target.closest(".memo-popover, .world-memo-pin"))return;const n=zt(t.clientX,t.clientY);qt(Gt(n.x,n.y))});H.addEventListener("pointerleave",()=>{z.hidden&&(I.hidden=!0)});H.addEventListener("click",t=>{if(!H.classList.contains("is-active")||t.target.closest(".memo-popover, .world-memo-pin"))return;const n=zt(t.clientX,t.clientY),e=Gt(n.x,n.y),a=fe(g,e.kind);(a==="ball"||a==="paddle"||a==="feel"||a==="stage")&&(M=a),ot(),ke(e)});document.getElementById("btn-pop-cancel").addEventListener("click",t=>{t.stopPropagation(),at(),I.hidden=!0});function Jt(){if(!ht)return;const t=ft.value.trim(),n=ht;at(),I.hidden=!0,N=!1,Ut(n,t),L()}document.getElementById("btn-pop-save").addEventListener("click",t=>{t.stopPropagation(),Jt()});ft.addEventListener("keydown",t=>{(t.metaKey||t.ctrlKey)&&t.key==="Enter"?(t.preventDefault(),Jt()):t.key==="Escape"&&(t.preventDefault(),at(),I.hidden=!0)});let wt=null,Lt=!1,X=null;async function Kt(){if(Lt||!X)return;const t=X;X=null,Lt=!0;try{await h.patchDoc(t)}finally{Lt=!1,X&&Kt()}}function C(t){if(b={...b,...t},X={...X??{},...t},Kt(),rt){const n=document.getElementById("raw-json-pre");n&&(n.textContent=JSON.stringify(b,null,2))}wt&&clearTimeout(wt),tt||(wt=window.setTimeout(()=>{fetch("/api/doc",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(b)}).catch(()=>{})},300))}async function mt(){document.getElementById("memo-count").textContent=String(f.length),L(),M==="memos"&&$(),tt||await fetch("/api/ai-memos",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({inbox:f,archive:T})}).catch(()=>{})}function Ut(t,n){const e=l.frame,a=l.events.find(c=>Math.abs(c.frame-e)<=18),o=(t==null?void 0:t.kind)==="ball"?"ボールの反射や残像をもっと気持ちよくして":(t==null?void 0:t.kind)==="paddle"?"パドルの端で打ったときの角度変化を強くして":(t==null?void 0:t.kind)==="brick"?"このブロックを壊したときに周囲へエフェクトを出して":(a==null?void 0:a.kind)==="brick"?"ブロック破壊時にパーティクルと効果音を強化して":"このタイミングの動きをもっと気持ちよく調整して",i={id:`m_${Date.now()}`,frame:e,text:(n==null?void 0:n.trim())||o,target:t,createdAt:new Date().toISOString()};f=[...f,i].sort((c,d)=>c.frame-d.frame),M="memos",ot(),mt()}function ot(){document.querySelectorAll("#doc-tabs .doc-tab").forEach(t=>{t.classList.toggle("active",t.dataset.tab===M)}),$()}function $(){var e,a,o,i,c;const t=document.getElementById("inspector-body");if(M==="ball"){const d=(b.ballSpeed-100)/620,s=Math.round(44+d*120);t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>ボール設定（ball）</span>
          <span class="card-tag">即時再シミュ対応</span>
        </div>
        <div class="preview-box">
          <svg viewBox="0 0 320 96" width="100%" height="96">
            <line x1="40" y1="76" x2="280" y2="76" stroke="#25304d" stroke-width="2"/>
            <line id="ball-prev-arrow" x1="80" y1="62" x2="${80+s}" y2="${Math.max(14,62-s*.45)}" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>
            <circle id="ball-prev-circle" cx="80" cy="62" r="${b.ballRadius}" fill="#f8fafc" stroke="#38bdf8" stroke-width="2.5"/>
          </svg>
        </div>
        <div class="slider-row">
          <span>ボールの速さ</span>
          <input type="range" id="in-ballSpeed" min="100" max="720" step="10" value="${b.ballSpeed}" />
          <span class="num-val" id="v-ballSpeed">${b.ballSpeed}</span>
        </div>
        <div class="slider-row">
          <span>ボールの大きさ</span>
          <input type="range" id="in-ballRadius" min="4" max="18" step="1" value="${b.ballRadius}" />
          <span class="num-val" id="v-ballRadius">${b.ballRadius}</span>
        </div>
      </div>
    `,U("in-ballSpeed","v-ballSpeed",r=>{C({ballSpeed:r});const p=(r-100)/620,m=Math.round(44+p*120),y=document.getElementById("ball-prev-arrow");y&&(y.setAttribute("x2",String(80+m)),y.setAttribute("y2",String(Math.max(14,62-m*.45))))}),U("in-ballRadius","v-ballRadius",r=>{var p;C({ballRadius:r}),(p=document.getElementById("ball-prev-circle"))==null||p.setAttribute("r",String(r))})}else if(M==="paddle"){const d=Math.round(b.paddleWidth/220*240);t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>パドル設定（paddle）</span>
          <span class="card-tag">実寸プレビュー</span>
        </div>
        <div class="preview-box">
          <div id="paddle-prev-bar" style="width:${d}px;height:16px;border-radius:8px;background:linear-gradient(180deg,#bae6fd,#38bdf8);box-shadow:0 0 18px rgba(56,189,248,0.45);"></div>
        </div>
        <div class="slider-row">
          <span>パドルの幅</span>
          <input type="range" id="in-paddleWidth" min="44" max="220" step="4" value="${b.paddleWidth}" />
          <span class="num-val" id="v-paddleWidth">${b.paddleWidth}</span>
        </div>
        <div class="slider-row">
          <span>パドルの速さ</span>
          <input type="range" id="in-paddleSpeed" min="140" max="840" step="10" value="${b.paddleSpeed}" />
          <span class="num-val" id="v-paddleSpeed">${b.paddleSpeed}</span>
        </div>
      </div>
    `,U("in-paddleWidth","v-paddleWidth",s=>{C({paddleWidth:s});const r=document.getElementById("paddle-prev-bar");r&&(r.style.width=`${Math.round(s/220*240)}px`)}),U("in-paddleSpeed","v-paddleSpeed",s=>C({paddleSpeed:s}))}else if(M==="feel")t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>手触り・演出（feel）</span>
          <span class="card-tag">プリセット切替</span>
        </div>
        <div class="preset-row">
          ${Object.entries(jt).map(([d,s])=>`<button type="button" class="btn" data-feel-preset="${d}">${s.label}</button>`).join("")}
        </div>
        <div class="slider-row">
          <span>ヒットストップ(F)</span>
          <input type="range" id="in-hitstop" min="0" max="15" step="1" value="${b.hitstopFrames}" />
          <span class="num-val" id="v-hitstop">${b.hitstopFrames}</span>
        </div>
        <div class="slider-row">
          <span>画面揺れの強さ</span>
          <input type="range" id="in-shake" min="0" max="20" step="0.5" value="${b.shakeStrength}" />
          <span class="num-val" id="v-shake">${b.shakeStrength}</span>
        </div>
      </div>
    `,t.querySelectorAll("[data-feel-preset]").forEach(d=>{d.addEventListener("click",()=>{const s=jt[d.dataset.feelPreset];s&&(C({hitstopFrames:s.hitstopFrames,shakeStrength:s.shakeStrength}),$())})}),U("in-hitstop","v-hitstop",d=>C({hitstopFrames:Math.round(d)})),U("in-shake","v-shake",d=>C({shakeStrength:d}));else if(M==="stage"){const d=Pt(b.brickLayout);t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>ステージ配置（クリックで塗り替え）</span>
          <span class="card-tag">2D グリッドUI</span>
        </div>
        <div class="preset-row">
          ${Object.entries(Rt).map(([s,r])=>`<button type="button" class="btn" data-stage-preset="${s}">${r.label}</button>`).join("")}
        </div>
        <div class="brick-grid" id="brick-grid">
          ${d.map((s,r)=>`<div class="brick-row">${s.map((p,m)=>`<button type="button" class="brick-cell hp-${p}" data-r="${r}" data-c="${m}" title="クリックで耐久値変更 (${p})"></button>`).join("")}</div>`).join("")}
        </div>
        <div class="legend">
          <span><i style="background:#141a2b;border:1px solid #334155"></i>空</span>
          <span><i style="background:#38bdf8"></i>1 HP</span>
          <span><i style="background:#8b5cf6"></i>2 HP</span>
          <span><i style="background:#f59e0b"></i>3 HP</span>
        </div>
      </div>
    `,t.querySelectorAll("[data-stage-preset]").forEach(s=>{s.addEventListener("click",()=>{const r=Rt[s.dataset.stagePreset];r&&(C({brickLayout:r.layout}),$())})}),t.querySelectorAll(".brick-cell").forEach(s=>{s.addEventListener("click",()=>{const r=Number(s.dataset.r),p=Number(s.dataset.c),m=Pt(b.brickLayout);m[r][p]=(m[r][p]+1)%4,C({brickLayout:le(m)}),$()})})}else{const d=[{value:"copy",label:"📋 プロンプトをコピー"},{value:"claude-web",label:"🌐 Claude（Web）で開く"},{value:"chatgpt-web",label:"🌐 ChatGPT（Web）で開く"},...tt?[]:[{value:"app:Claude",label:"💻 Claude アプリを起動（コピー済）"},{value:"app:ChatGPT",label:"💻 ChatGPT アプリを起動（コピー済）"},{value:"app:Antigravity",label:"💻 Antigravity を起動（コピー済）"},{value:"app:Cursor",label:"💻 Cursor を起動（コピー済）"}]];d.some(s=>s.value===P)||(P="copy"),t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <div class="memo-subtabs">
            <button type="button" class="memo-subtab ${D==="inbox"?"active":""}" data-memo-view="inbox">未処理（${f.length}）</button>
            <button type="button" class="memo-subtab ${D==="archive"?"active":""}" data-memo-view="archive">アーカイブ（${T.length}）</button>
          </div>
          <button type="button" class="btn btn-amber" id="btn-memo-add-inline">＋ 今（${R(l.frame)}）に追加</button>
        </div>
        ${D==="inbox"&&!tt&&f.length>0?`<div class="ai-inbox-guide">
                <span>💬 AI に <code>AIメモを見て</code> と伝えるだけで、<code>debug/ai-memos/inbox.json</code> を読んで対応＆アーカイブします。</span>
                <button type="button" class="btn btn-emerald" id="btn-copy-short-cue" style="padding:4px 9px;font-size:11px;flex-shrink:0;">📋 一言コピー</button>
              </div>`:""}
        ${D==="inbox"?`<div class="ai-send-bar">
                <select class="ai-dest-select" id="sel-ai-dest" aria-label="AI 送信先">
                  ${d.map(s=>`<option value="${s.value}" ${s.value===P?"selected":""}>${s.label}</option>`).join("")}
                </select>
                <button type="button" class="btn btn-amber" id="btn-ai-send" ${f.length===0?"disabled":""}>🚀 送信</button>
              </div>`:""}
        ${F?`<p class="ai-send-feedback">${E(F)}</p>`:""}
        <div class="memo-list">
          ${D==="inbox"?f.length===0?'<p style="margin:0;font-size:12px;color:var(--muted);">未処理の AIメモはありません。ゲーム画面でオブジェクトを選んで「✨ AIメモ」を貼るとここに溜まります。</p>':f.map(s=>`
                    <div class="memo-item" data-memo-id="${s.id}">
                      <div class="memo-item-head">
                        <button type="button" class="btn" data-jump-frame="${s.frame}" style="padding:2px 8px;font-size:11px;">▶ ${R(s.frame)} ${s.target?E(s.target.label):""}</button>
                        <button type="button" class="btn btn-danger" data-del-memo="${s.id}" style="padding:2px 8px;font-size:11px;">削除</button>
                      </div>
                      <textarea data-edit-memo="${s.id}">${E(s.text)}</textarea>
                    </div>
                  `).join(""):T.length===0?'<p style="margin:0;font-size:12px;color:var(--muted);">処理済みのアーカイブはまだありません。AI が対応を終えるとここへ記録されます。</p>':T.map(s=>`
                    <div class="memo-item" data-archive-id="${s.id}">
                      <div class="memo-item-head">
                        <button type="button" class="btn" data-jump-frame="${s.frame}" style="padding:2px 8px;font-size:11px;">▶ ${R(s.frame)} ${s.target?E(s.target.label):""}</button>
                        <button type="button" class="btn" data-restore-memo="${s.id}" style="padding:2px 8px;font-size:11px;">↩ 未処理へ戻す</button>
                      </div>
                      <p style="margin:4px 0 0;font-size:12px;color:#e2e8f0;">${E(s.text)}</p>
                      ${s.summary?`<p class="memo-archive-summary">✓ ${E(s.summary)}</p>`:""}
                    </div>
                  `).join("")}
        </div>
      </div>
    `,t.querySelectorAll("[data-memo-view]").forEach(s=>{s.addEventListener("click",()=>{D=s.dataset.memoView,F="",$()})}),(e=document.getElementById("btn-copy-short-cue"))==null||e.addEventListener("click",async()=>{F=await $t("AIメモを見て")?"✓ 「AIメモを見て」をコピーしました":"コピーに失敗しました",$()}),t.querySelectorAll("[data-restore-memo]").forEach(s=>{s.addEventListener("click",()=>{const r=s.dataset.restoreMemo,p=T.find(x=>x.id===r);if(!p)return;const{archivedAt:m,summary:y,...B}=p;T=T.filter(x=>x.id!==r),f=[B,...f],D="inbox",mt()})}),(a=document.getElementById("sel-ai-dest"))==null||a.addEventListener("change",s=>{P=s.target.value;try{localStorage.setItem("fge-ai-dest",P)}catch{}}),(o=document.getElementById("btn-ai-send"))==null||o.addEventListener("click",async()=>{if(f.length===0)return;const s=ce(f,b,g);if(P==="copy")F=await $t(s)?"✓ プロンプトをコピーしました（好きな AI に ⌘V で貼り付け）":"コピーに失敗しました",$();else if(P==="claude-web"||P==="chatgpt-web")window.open(pe(P,s),"_blank","noopener,noreferrer"),F=`✓ ${P==="claude-web"?"Claude":"ChatGPT"}（Web）を新しいタブで開きました`,$();else if(P.startsWith("app:")){const r=P.slice(4),p=await $t(s);try{F=(await fetch("/api/open-ai-app",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({app:r,prompt:s})})).ok?`✓ ${r} を起動しました（${p?"コピー済み":"pbcopy 実行済み"} → ⌘V で貼付）`:`アプリ起動に失敗しました (${r})`}catch{F=`アプリ起動に失敗しました (${r})`}$()}}),(i=document.getElementById("btn-memo-add-inline"))==null||i.addEventListener("click",()=>Ut()),t.querySelectorAll("[data-jump-frame]").forEach(s=>{s.addEventListener("click",()=>void h.seek(Number(s.dataset.jumpFrame)))}),t.querySelectorAll("[data-del-memo]").forEach(s=>{s.addEventListener("click",()=>{f=f.filter(r=>r.id!==s.dataset.delMemo),mt()})}),t.querySelectorAll("[data-edit-memo]").forEach(s=>{s.addEventListener("change",()=>{const r=s.dataset.editMemo;f=f.map(p=>p.id===r?{...p,text:s.value}:p),mt()})})}const n=document.createElement("div");n.className="card",n.innerHTML=`
    <div class="card-head">
      <span style="font-size:12px;color:var(--muted);">breakout.game.json（裏側の JsonDoc）</span>
      <button type="button" class="btn" id="btn-toggle-json" style="padding:3px 9px;font-size:11px;">${rt?"閉じる":"JSONを見る"}</button>
    </div>
    ${rt?`<pre class="json-preview" id="raw-json-pre">${E(JSON.stringify(b,null,2))}</pre>`:""}
  `,t.appendChild(n),(c=document.getElementById("btn-toggle-json"))==null||c.addEventListener("click",()=>{rt=!rt,$()})}function U(t,n,e){const a=document.getElementById(t),o=document.getElementById(n);a&&a.addEventListener("input",()=>{const i=Number(a.value);o&&(o.textContent=String(i)),e(i)})}async function $t(t){var n;try{if((n=navigator.clipboard)!=null&&n.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{const e=document.createElement("textarea");e.value=t,e.setAttribute("readonly",""),e.style.position="fixed",e.style.left="-9999px",e.style.top="0",document.body.appendChild(e),e.focus(),e.select();const a=document.execCommand("copy");return document.body.removeChild(e),a}catch{return!1}}function E(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}let vt=100,gt=!0;function S(){const t=document.getElementById("tl-scroll"),n=Math.max(320,t.clientWidth),e=Math.max(120,l.len,l.frame,l.anchor>=0?l.anchor+l.loopLen+30:0),a=e/60,o=gt?n/a:vt,i=Math.max(n,Math.round(a*o));return{maxFrames:e,totalWidth:i,curPxPerSec:o}}function ct(t,n){const e=document.getElementById("tl-scroll"),a=S(),o=Math.max(30,Math.min(480,t));let i=l.frame/60,c=e.clientWidth*.5;if(n!==void 0){const d=e.getBoundingClientRect();c=Math.max(0,Math.min(d.width,n-d.left)),i=(e.scrollLeft+c)/a.curPxPerSec}gt=!1,vt=o,L(),e.scrollLeft=Math.max(0,i*vt-c)}function L(){const{maxFrames:t,totalWidth:n,curPxPerSec:e}=S(),a=u=>u/60*e;document.getElementById("st-score").textContent=String(l.score),document.getElementById("st-combo").textContent=String(l.combo),document.getElementById("st-mode").textContent=l.mode;const o=l.mode==="Paused"||l.looping,i=document.getElementById("mode-pill");i.className=o?"mode-pill is-tune":"mode-pill is-play";const c=!o&&l.len===0;i.textContent=l.looping?"🔁 ループ再生中":o?"⏸ 調整中（軌跡プレビュー）":c?"🎮 録画待機（動かすと録画開始）":"🎮 プレイ中（自動記録）",W.classList.toggle("is-tune",o),W.classList.toggle("is-play",!o),document.getElementById("timeline-section").classList.toggle("is-tune",o);const d=l.mode==="Paused"&&!l.looping;d||(N=!1);const s=d&&N;H.classList.toggle("is-active",s),W.classList.toggle("is-pick",s),Dt.hidden=!s||!z.hidden,s||(I.hidden=!0,at());const r=document.getElementById("btn-add-memo");r.className=s?"btn btn-amber-active":"btn btn-amber",r.innerHTML=s?'🎯 選択中<kbd class="kbd">M</kbd>':'✨ AIメモ<kbd class="kbd">M</kbd>',Ee(d);const p=document.getElementById("btn-main-mode");p.className=o?"btn btn-tune":"btn btn-primary",p.innerHTML=o?'🎮 ここから遊ぶ<kbd class="kbd">P</kbd>':'⏸ 止めて調整<kbd class="kbd">P</kbd>';const m=l.anchor>=0,y=document.getElementById("btn-anchor-loop");y.disabled=!o||!m,y.className=l.looping?"btn btn-emerald-active":"btn btn-emerald",y.innerHTML=l.looping?'⏹ ループ停止<kbd class="kbd">L</kbd>':'🔁 ループ再生<kbd class="kbd">L</kbd>';const B=document.getElementById("tl-anchor-frozen"),x=document.getElementById("tl-anchor-loop"),v=document.getElementById("tl-anchor-tag");if(o&&m){const u=G||et?O:l.anchor,A=pt||et?q:l.loopLen,k=a(u),K=Math.max(16,a(u+A)-k),ut=(A/60).toFixed(1);B.hidden=!1,B.style.width=`${k}px`,x.hidden=!1,x.style.left=`${k}px`,x.style.width=`${K}px`,v.hidden=!1,v.style.left=`${k+K/2}px`;const xt=document.getElementById("tl-loop-play-btn"),oe=document.getElementById("tl-anchor-tag-label");xt.textContent=l.looping?"⏹":"▶",xt.classList.toggle("is-playing",l.looping),xt.title=l.looping?"ループ再生を停止 (L)":"この区間をループ再生 (L)",oe.textContent=l.looping?`ループ再生中 ${ut}s ⇄`:`ループ区間 ${ut}s ⇄`,v.title="ドラッグで区間ごと移動 ／ ▶ボタンでループ再生"}else B.hidden=!0,x.hidden=!0,v.hidden=!0;document.getElementById("tl-time").textContent=`${R(l.frame)} / ${R(l.len)}`,document.getElementById("tl-zoom-val").textContent=gt?"全体":`${Math.round(vt/100*100)}%`;const st=document.getElementById("tl-tracks");st.style.width=`${n}px`;const it=document.getElementById("tl-playhead");it.style.left=`${a(l.frame)}px`,it.classList.toggle("is-tune",o);const _=e>=220?.5:e>=100?1:e>=55?2:5,j=t/60,lt=document.getElementById("tl-ruler"),J=[];for(let u=0;u<=j+.001;u+=_){const A=u*e,k=_<1?`${u.toFixed(1)}s`:R(Math.round(u*60)).replace(/\.00$/,"");J.push(`<div class="tl-ruler-tick" style="left:${A}px">${k}</div>`)}lt.innerHTML=J.join("");const dt=document.getElementById("tl-inputs");dt.innerHTML=l.inputs.map(u=>{const A=a(u.start),k=Math.max(10,a(u.end)-A),K=u.dir==="L"?"←":u.dir==="R"?"→":"発射";return`<div class="${u.dir==="F"?"tl-span is-launch":"tl-span"}" style="left:${A}px;width:${k}px">${K}</div>`}).join("");const ae=document.getElementById("tl-events");ae.innerHTML=l.events.map(u=>{const A=a(u.frame),k=be(g,u.kind),K=k.tone==="danger"?`${k.icon} ${k.label}`:k.icon;return`<div class="${k.tone==="danger"?"tl-ev is-miss":"tl-ev"}" style="left:${A}px" title="${E(k.label)} (${E(u.kind)}) @ ${R(u.frame)}">${E(K)}</div>`}).join("");const Ct=document.getElementById("tl-memos");Ct.innerHTML=f.map(u=>`<button type="button" class="tl-memo-pin" data-pin-frame="${u.frame}" style="left:${a(u.frame)}px" title="${E(u.text)}">✨ ${u.target?E(u.target.label.split(" ")[0])+" ":""}${E(u.text)}</button>`).join(""),Ct.querySelectorAll(".tl-memo-pin").forEach(u=>{u.addEventListener("click",A=>{A.stopPropagation(),h.seek(Number(u.dataset.pinFrame)),M="memos",ot()})})}document.querySelectorAll("#doc-tabs .doc-tab").forEach(t=>{t.addEventListener("click",()=>{M=t.dataset.tab,ot()})});document.getElementById("btn-top-memos").addEventListener("click",()=>{M="memos",ot()});document.getElementById("btn-reset").addEventListener("click",()=>void h.setMode("reset"));document.getElementById("btn-main-mode").addEventListener("click",()=>{Xt()});document.getElementById("btn-rec").addEventListener("click",()=>{h.setMode("rec").then(()=>yt()),W.focus()});document.getElementById("btn-anchor-loop").addEventListener("click",()=>{l.looping?h.setMode("pause"):h.setMode("anchor_loop")});document.getElementById("btn-add-memo").addEventListener("click",()=>{_t()});document.getElementById("btn-zoom-in").addEventListener("click",()=>{ct(S().curPxPerSec*1.35)});document.getElementById("btn-zoom-out").addEventListener("click",()=>{ct(S().curPxPerSec/1.35)});document.getElementById("btn-zoom-fit").addEventListener("click",()=>{gt=!0,L()});async function yt(){const t=await h.getStatus();t&&(l=Nt(t),L())}async function Xt(){const t=l.mode==="Paused"||l.looping;await h.setMode("toggle_pause"),t&&W.focus(),await yt()}window.addEventListener("keydown",t=>{var a;const n=(a=t.target)==null?void 0:a.tagName;if(n==="TEXTAREA"||n==="INPUT"&&t.target.type!=="range"||t.metaKey||t.ctrlKey||t.altKey)return;const e=t.key.toLowerCase();if(e==="p"||t.key===" "&&t.shiftKey)t.preventDefault(),Xt();else if(t.key==="Enter"&&(l.mode==="Paused"||l.looping))t.preventDefault(),h.setMode("punchin"),W.focus();else if(e==="l"&&(l.mode==="Paused"||l.looping))t.preventDefault(),l.looping?h.setMode("pause"):h.setMode("anchor_loop");else if(e==="m")t.preventDefault(),_t();else if(t.key==="Escape"&&N)t.preventDefault(),N=!1,at(),I.hidden=!0,L();else if(e==="r")t.preventDefault(),h.setMode("rec"),W.focus();else if(t.key==="="||t.key==="+")t.preventDefault(),ct(S().curPxPerSec*1.3);else if(t.key==="-")t.preventDefault(),ct(S().curPxPerSec/1.3);else if(t.key===","||t.key==="["){t.preventDefault();const o=t.shiftKey?1:10;h.seek(Math.max(0,l.frame-o))}else if(t.key==="."||t.key==="]"){t.preventDefault();const o=t.shiftKey?1:10;h.seek(Math.min(l.len,l.frame+o))}});const Ot=document.getElementById("tl-scroll"),w=document.getElementById("tl-tracks");let Bt=!1;function Vt(t){const{curPxPerSec:n}=S(),e=w.getBoundingClientRect(),a=Math.max(0,t-e.left),o=Math.round(a/n*60);h.seek(o)}const Z=document.getElementById("tl-loop-handle-left");let et=!1,bt=120;Z.addEventListener("pointerdown",t=>{l.anchor<0||(t.stopPropagation(),et=!0,bt=l.anchor+l.loopLen,O=l.anchor,q=l.loopLen,Z.classList.add("is-dragging"),Z.setPointerCapture(t.pointerId))});Z.addEventListener("pointermove",t=>{if(!et)return;t.stopPropagation();const{curPxPerSec:n}=S(),e=w.getBoundingClientRect(),a=Math.max(0,t.clientX-e.left),o=Math.round(a/n*60),i=Math.max(0,bt-600),c=Math.max(0,bt-30),d=Math.max(i,Math.min(c,Math.round(o/6)*6)),s=Math.max(30,Math.min(600,bt-d));O=d,q=s,l={...l,anchor:d,frame:d,loopLen:s},L(),Q=d,V=s,Tt(),At()});Z.addEventListener("pointerup",t=>{et&&(t.stopPropagation(),et=!1,Z.classList.remove("is-dragging"))});const Y=document.getElementById("tl-loop-handle");let pt=!1,q=120,Mt=!1,V=null;async function At(){if(Mt||V===null)return;const t=V;V=null,Mt=!0;try{await h.setLoopFrames(t)}finally{Mt=!1,V!==null&&At()}}function we(t){if(l.anchor<0)return;const{curPxPerSec:n}=S(),e=w.getBoundingClientRect(),a=Math.max(0,t-e.left),o=Math.round(a/n*60),i=Math.max(30,Math.min(600,o-l.anchor));q=Math.round(i/6)*6,l={...l,loopLen:q},L(),V=q,At()}Y.addEventListener("pointerdown",t=>{t.stopPropagation(),pt=!0,q=l.loopLen,Y.classList.add("is-dragging"),Y.setPointerCapture(t.pointerId)});Y.addEventListener("pointermove",t=>{pt&&(t.stopPropagation(),we(t.clientX))});Y.addEventListener("pointerup",t=>{pt&&(t.stopPropagation(),pt=!1,Y.classList.remove("is-dragging"))});const nt=document.getElementById("tl-anchor-tag");let G=!1,Qt=0,Zt=0,O=0,St=!1,Q=null;async function Tt(){if(St||Q===null)return;const t=Q;Q=null,St=!0;try{await h.seek(t)}finally{St=!1,Q!==null&&Tt()}}function Yt(t){l.anchor<0||(G=!0,Qt=t.clientX,Zt=l.anchor,O=l.anchor,nt.classList.add("is-dragging"),w.style.cursor="grabbing")}function te(t){const{curPxPerSec:n}=S(),e=Math.round((t-Qt)/n*60);O=Math.max(0,Math.min(l.len,Zt+e)),l={...l,anchor:O,frame:O},L(),Q=O,Tt()}function ee(){G=!1,nt.classList.remove("is-dragging"),w.style.cursor=""}const ne=document.getElementById("tl-loop-play-btn");ne.addEventListener("pointerdown",t=>{t.stopPropagation()});ne.addEventListener("click",t=>{t.stopPropagation(),l.looping?h.setMode("pause"):h.setMode("anchor_loop"),yt()});nt.addEventListener("pointerdown",t=>{l.anchor<0||t.target.closest(".tl-loop-play-btn")||(t.stopPropagation(),Yt(t),nt.setPointerCapture(t.pointerId))});nt.addEventListener("pointermove",t=>{G&&(t.stopPropagation(),te(t.clientX))});nt.addEventListener("pointerup",t=>{G&&(t.stopPropagation(),ee())});w.addEventListener("pointerdown",t=>{if(t.target.closest(".tl-memo-pin, .tl-loop-handle, .tl-anchor-tag"))return;if((l.mode==="Paused"||l.looping)&&l.anchor>=0){const{curPxPerSec:e}=S(),a=w.getBoundingClientRect(),o=Math.round((t.clientX-a.left)/e*60);if(o>=l.anchor&&o<=l.anchor+l.loopLen){Yt(t),w.setPointerCapture(t.pointerId);return}}Bt=!0,w.setPointerCapture(t.pointerId),Vt(t.clientX)});w.addEventListener("pointermove",t=>{if(G){te(t.clientX);return}if(Bt){Vt(t.clientX);return}if((l.mode==="Paused"||l.looping)&&l.anchor>=0){const{curPxPerSec:e}=S(),a=w.getBoundingClientRect(),o=Math.round((t.clientX-a.left)/e*60);w.style.cursor=o>=l.anchor&&o<=l.anchor+l.loopLen?"grab":"pointer"}else w.style.cursor="pointer"});w.addEventListener("pointerup",()=>{if(G){ee();return}Bt=!1});Ot.addEventListener("wheel",t=>{if(t.ctrlKey||t.metaKey){t.preventDefault();const n=Math.exp(-t.deltaY*.008);ct(S().curPxPerSec*n,t.clientX)}else Math.abs(t.deltaY)>Math.abs(t.deltaX)&&t.shiftKey&&(t.preventDefault(),Ot.scrollLeft+=t.deltaY)},{passive:!1});async function Le(){let t=!1;try{const o=await fetch("/api/meta"),i=o.headers.get("content-type")??"";o.ok&&i.includes("application/json")&&(t=!0,g={...Ht,...await o.json()})}catch{}tt=!t;const n=document.querySelector(".tb-brand");n&&(n.textContent=tt?`Flix_GE Game Live Editor — ${g.title}（お試しモード）`:`Flix_GE Game Live Editor — ${g.title}`);const e=document.getElementById("game-frame-wrap");if(e&&(e.style.aspectRatio=`${g.designWidth} / ${g.designHeight}`),t){try{const o=await fetch("/api/doc");o.ok&&(b={...Wt,...await o.json()})}catch{}try{const o=await fetch("/api/ai-memos");if(o.ok){const i=await o.json();Array.isArray(i)?f=i:(Array.isArray(i==null?void 0:i.inbox)&&(f=i.inbox),Array.isArray(i==null?void 0:i.archive)&&(T=i.archive))}}catch{}window.setInterval(async()=>{var o;if(((o=document.activeElement)==null?void 0:o.tagName)!=="TEXTAREA")try{const i=await fetch("/api/ai-memos");if(!i.ok)return;const c=await i.json(),d=Array.isArray(c==null?void 0:c.inbox)?c.inbox:[],s=Array.isArray(c==null?void 0:c.archive)?c.archive:[];(JSON.stringify(d)!==JSON.stringify(f)||JSON.stringify(s)!==JSON.stringify(T))&&(f=d,T=s,document.getElementById("memo-count").textContent=String(f.length),L(),M==="memos"&&$())}catch{}},2500)}document.getElementById("memo-count").textContent=String(f.length),$(),L();const a=document.getElementById("conn-pill");window.setInterval(async()=>{const o=await h.getStatus();o&&(Ft||(Ft=!0,a.textContent="WASM 接続中 · 即時反映",a.classList.add("is-connected"),h.patchDoc(b)),l=Nt(o),L())},140)}Le();
