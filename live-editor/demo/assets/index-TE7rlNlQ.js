var te=Object.defineProperty;var ee=(t,n,o)=>n in t?te(t,n,{enumerable:!0,configurable:!0,writable:!0,value:o}):t[n]=o;var ht=(t,n,o)=>ee(t,typeof n!="symbol"?n+"":n,o);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const s of e)if(s.type==="childList")for(const l of s.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function o(e){const s={};return e.integrity&&(s.integrity=e.integrity),e.referrerPolicy&&(s.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?s.credentials="include":e.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(e){if(e.ep)return;e.ep=!0;const s=o(e);fetch(e.href,s)}})();let ne=1;class oe{constructor(n){ht(this,"iframe");ht(this,"pending",new Map);this.iframe=n,window.addEventListener("message",o=>{const a=o.data;if(!a||a.type!=="fge:demo-rd-reply")return;const e=this.pending.get(a.id);e&&(clearTimeout(e.timer),this.pending.delete(a.id),e.resolve(typeof a.text=="string"?a.text:null))})}request(n,o,a=1500){const e=this.iframe.contentWindow;if(!e)return Promise.resolve(null);const s=ne++,l=`${n} ${o}`;return new Promise(d=>{const c=window.setTimeout(()=>{this.pending.delete(s),d(null)},a);this.pending.set(s,{resolve:d,timer:c}),e.postMessage({type:"fge:demo-rd",id:s,raw:l},"*")})}async getStatus(){const n=await this.request("GET","/state?view=status",800);if(!n)return null;const o=n.indexOf("frame=");return o<0?null:n.slice(o).trim()}async getLiveObjects(){const n=await this.request("GET","/state?view=full",1e3);if(!n)return null;const o=n.indexOf("{");if(o<0)return null;try{const a=JSON.parse(n.slice(o));if(Array.isArray(a==null?void 0:a.objects))return a.objects}catch{}return null}async patchDoc(n){const o=new URLSearchParams;for(const[e,s]of Object.entries(n))s!==void 0&&o.set(e,String(s));const a=await this.request("POST",`/doc?${o.toString()}`,1200);return a!==null&&!a.startsWith("ERR")}async seek(n){const o=await this.request("POST",`/seek?frame=${Math.max(0,Math.round(n))}`,1200);return o!==null&&!o.startsWith("ERR")}async setLoopFrames(n){const o=await this.request("POST",`/loop?frames=${Math.max(30,Math.min(600,Math.round(n)))}`,1200);return o!==null&&!o.startsWith("ERR")}async setMode(n){const o=await this.request("POST",`/mode?set=${n}`,1200);return o!==null&&!o.startsWith("ERR")}}const Ft={title:"ブロック崩し",designWidth:480,designHeight:640,resources:[],live:{events:{brick:{icon:"🧱",label:"破壊"},paddle:{icon:"🏓",label:"反射"},miss:{icon:"💀",label:"ミス",tone:"danger"},clear:{icon:"🏆",label:"クリア",tone:"success"}},objects:{ball:{label:"ボール",doc:"game",tab:"ball"},paddle:{label:"パドル",doc:"game",tab:"paddle"},brick:{label:"ブロック",doc:"game",tab:"stage"},stage:{label:"ステージ全体",doc:"game",tab:"stage"}}}};function ae(t,n){var a,e;const o=(e=(a=t.live)==null?void 0:a.events)==null?void 0:e[n];return o&&o.icon?o:{icon:"⚡",label:n}}function se(t,n){var o,a,e;return((e=(a=(o=t.live)==null?void 0:o.objects)==null?void 0:a[n])==null?void 0:e.tab)??null}const At={ballSpeed:340,ballRadius:8,paddleWidth:104,paddleSpeed:440,hitstopFrames:3,shakeStrength:5,brickLayout:"33333333/22222222/11111111/11111111/01100110",title:"BREAKOUT LIVE",hint:"Space / Enter / Click to Launch",quitPrompt:"Quit?  Enter: yes  /  Esc: no"};function jt(t){const n=new Map;for(const m of t.trim().split(/\s+/)){const f=m.indexOf("=");f>0&&n.set(m.slice(0,f),m.slice(f+1))}const o=(m,f=0)=>{const h=Number(n.get(m));return Number.isFinite(h)?h:f},a=n.get("mode")??"Live",e=a==="FreePlay"||a==="Paused"||a==="Replay"||a==="PunchIn"?a:"Live",s=[],l=n.get("events")??"";if(l)for(const m of l.split(",")){const[f,h]=m.split(":"),$=Number(f);Number.isFinite($)&&h&&s.push({frame:$,kind:h})}const d=[],c=n.get("inputs")??"";if(c)for(const m of c.split(",")){const[f,h]=m.split(":");if(!f||h!=="L"&&h!=="R"&&h!=="F")continue;const[$,I]=f.split("-"),M=Number($),b=Number(I);Number.isFinite(M)&&Number.isFinite(b)&&d.push({start:M,end:b,dir:h})}return{frame:o("frame"),len:o("len"),mode:e,score:o("score"),combo:o("combo"),lives:o("lives",3),screen:n.get("screen")??"Ready",canRevert:n.get("canRevert")==="true",anchor:o("anchor",-1),looping:n.get("looping")==="true",loopLen:o("loopLen",120),bx:o("bx",240),by:o("by",560),px:o("px",240),events:s,inputs:d}}function Et(t){return t.split("/").filter(n=>n.length>0).map(n=>Array.from(n).map(o=>{const a=Number(o);return a>=1&&a<=3?a:0}))}function ie(t){return t.map(n=>n.map(o=>String(Math.max(0,Math.min(3,Math.round(o))))).join("")).join("/")}function O(t){const n=Math.max(0,t)/60,o=Math.floor(n/60),a=n-o*60;return`${o}:${a<10?"0":""}${a.toFixed(2)}`}function le(t,n,o,a=480,e=640){for(const s of o)if(t>=s.x&&t<=s.x+s.w&&n>=s.y&&n<=s.y+s.h)return s;return{id:"stage",kind:"stage",label:"🎬 ステージ全体",x:10,y:44,w:a-20,h:e-54}}function de(t,n,o,a){const e=Math.max(18,o.ballRadius+10),s=t-a.bx,l=n-a.by;if(s*s+l*l<=e*e){const b=Math.max(24,o.ballRadius*2+8);return{kind:"ball",label:"⚪ ボール",x:a.bx-b/2,y:a.by-b/2,w:b,h:b}}const d=o.paddleWidth,c=14,m=584;if(Math.abs(t-a.px)<=d/2+8&&Math.abs(n-m)<=c/2+10)return{kind:"paddle",label:"▬ パドル",x:a.px-d/2-4,y:m-c/2-4,w:d+8,h:c+8};const f=Et(o.brickLayout),h=24,$=82,I=6,M=22;for(let b=0;b<f.length;b++){const tt=f[b],et=Math.max(1,tt.length),N=(480-h*2-I*(et-1))/et;for(let T=0;T<tt.length;T++){const nt=tt[T];if(nt<=0)continue;const z=h+T*(N+I),ot=$+b*(M+I);if(t>=z-2&&t<=z+N+2&&n>=ot-2&&n<=ot+M+2)return{kind:"brick",label:`🧱 ブロック (${b+1}行${T+1}列 · HP${nt})`,x:z-2,y:ot-2,w:N+4,h:M+4,row:b,col:T,hp:nt}}}return{kind:"stage",label:`🗺 ステージ (${Math.round(t)}, ${Math.round(n)})`,x:t-14,y:n-14,w:28,h:28}}const It={standard:{label:"標準",layout:"33333333/22222222/11111111/11111111/01100110"},arch:{label:"アーチ",layout:"33333333/32000023/32011023/21000012/10000001"},pyramid:{label:"ピラミッド",layout:"00033000/00322300/03211230/32111123/11111111"},fortress:{label:"高耐久の壁",layout:"33333333/33333333/22200222/11100111/00111100"}},Bt={crisp:{label:"軽快",hitstopFrames:1,shakeStrength:2},standard:{label:"標準",hitstopFrames:3,shakeStrength:5},juicy:{label:"爽快ド派手",hitstopFrames:6,shakeStrength:12}};let p={...At},y={...Ft},rt=!1,Lt=[],v=[],w="ball",at=!1,Tt=!1,i={frame:0,len:0,mode:"Live",score:0,combo:0,lives:3,screen:"Ready",canRevert:!1,anchor:-1,looping:!1,loopLen:120,bx:240,by:560,px:240,events:[],inputs:[]};const re=document.getElementById("app");re.innerHTML=`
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
`;const F=document.getElementById("game-iframe"),u=new oe(F),j=document.getElementById("pick-overlay"),L=document.getElementById("pick-hover"),ce=document.getElementById("pick-hover-label"),Ot=document.getElementById("pick-hint-pill"),vt=document.getElementById("world-memo-pins"),H=document.getElementById("memo-popover"),pe=document.getElementById("memo-pop-title"),ue=document.getElementById("memo-pop-time"),ct=document.getElementById("memo-pop-text");let pt=null,A=!1;function Ct(t,n){const o=j.getBoundingClientRect(),a=(t-o.left)/Math.max(1,o.width)*y.designWidth,e=(n-o.top)/Math.max(1,o.height)*y.designHeight;return{x:a,y:e}}function Ht(t){L.hidden=!1,L.style.left=`${t.x/y.designWidth*100}%`,L.style.top=`${t.y/y.designHeight*100}%`,L.style.width=`${t.w/y.designWidth*100}%`,L.style.height=`${t.h/y.designHeight*100}%`,ce.textContent=t.label}function Dt(t,n){return Lt.length>0?le(t,n,Lt,y.designWidth,y.designHeight):de(t,n,p,i)}async function me(){const t=await u.getLiveObjects();t&&(Lt=t)}function Z(){H.hidden=!0,pt=null}function be(t){pt=t,Ht(t),pe.textContent=`✨ ${t.label}`,ue.textContent=O(i.frame),ct.value="",H.hidden=!1,Ot.hidden=!0;const n=j.getBoundingClientRect(),o=(t.x+t.w/2)/480*n.width,a=(t.y+t.h)/640*n.height+10,e=Math.max(10,Math.min(n.width-258,o-124)),s=a+145>n.height?Math.max(10,t.y/640*n.height-150):a;H.style.left=`${e}px`,H.style.top=`${s}px`,window.setTimeout(()=>ct.focus(),0)}async function Wt(){const t=i.mode==="Paused"&&!i.looping;if(t&&A){A=!1,Z(),L.hidden=!0,E();return}t||(await u.setMode("pause"),await bt()),await me(),A=!0,E()}function fe(t){if(!t){vt.innerHTML="";return}const n=v.filter(o=>o.target);vt.innerHTML=n.map(o=>{const a=o.target,e=(a.x+a.w/2)/480*100,s=(a.y+a.h/2)/640*100;return`<button type="button" class="world-memo-pin" data-world-memo="${o.id}" style="left:${e}%;top:${s}%" title="${S(a.label)}: ${S(o.text)}">✨</button>`}).join(""),vt.querySelectorAll(".world-memo-pin").forEach(o=>{o.addEventListener("click",a=>{a.stopPropagation();const e=v.find(s=>s.id===o.dataset.worldMemo);e&&(u.seek(e.frame),w="memos",Y())})})}j.addEventListener("pointermove",t=>{if(!j.classList.contains("is-active")||!H.hidden||t.target.closest(".memo-popover, .world-memo-pin"))return;const n=Ct(t.clientX,t.clientY);Ht(Dt(n.x,n.y))});j.addEventListener("pointerleave",()=>{H.hidden&&(L.hidden=!0)});j.addEventListener("click",t=>{if(!j.classList.contains("is-active")||t.target.closest(".memo-popover, .world-memo-pin"))return;const n=Ct(t.clientX,t.clientY),o=Dt(n.x,n.y),a=se(y,o.kind);(a==="ball"||a==="paddle"||a==="feel"||a==="stage")&&(w=a),Y(),be(o)});document.getElementById("btn-pop-cancel").addEventListener("click",t=>{t.stopPropagation(),Z(),L.hidden=!0});function Nt(){if(!pt)return;const t=ct.value.trim(),n=pt;Z(),L.hidden=!0,A=!1,qt(n,t),E()}document.getElementById("btn-pop-save").addEventListener("click",t=>{t.stopPropagation(),Nt()});ct.addEventListener("keydown",t=>{(t.metaKey||t.ctrlKey)&&t.key==="Enter"?(t.preventDefault(),Nt()):t.key==="Escape"&&(t.preventDefault(),Z(),L.hidden=!0)});let gt=null,yt=!1,K=null;async function zt(){if(yt||!K)return;const t=K;K=null,yt=!0;try{await u.patchDoc(t)}finally{yt=!1,K&&zt()}}function B(t){if(p={...p,...t},K={...K??{},...t},zt(),at){const n=document.getElementById("raw-json-pre");n&&(n.textContent=JSON.stringify(p,null,2))}gt&&clearTimeout(gt),rt||(gt=window.setTimeout(()=>{fetch("/api/doc",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)}).catch(()=>{})},300))}async function wt(){document.getElementById("memo-count").textContent=String(v.length),E(),w==="memos"&&C(),rt||await fetch("/api/ai-memos",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(v)}).catch(()=>{})}function qt(t,n){const o=i.frame,a=i.events.find(l=>Math.abs(l.frame-o)<=18),e=(t==null?void 0:t.kind)==="ball"?"ボールの反射や残像をもっと気持ちよくして":(t==null?void 0:t.kind)==="paddle"?"パドルの端で打ったときの角度変化を強くして":(t==null?void 0:t.kind)==="brick"?"このブロックを壊したときに周囲へエフェクトを出して":(a==null?void 0:a.kind)==="brick"?"ブロック破壊時にパーティクルと効果音を強化して":"このタイミングの動きをもっと気持ちよく調整して",s={id:`m_${Date.now()}`,frame:o,text:(n==null?void 0:n.trim())||e,target:t,createdAt:new Date().toISOString()};v=[...v,s].sort((l,d)=>l.frame-d.frame),w="memos",Y(),wt()}function Y(){document.querySelectorAll("#doc-tabs .doc-tab").forEach(t=>{t.classList.toggle("active",t.dataset.tab===w)}),C()}function C(){var o,a;const t=document.getElementById("inspector-body");if(w==="ball"){const e=(p.ballSpeed-100)/620,s=Math.round(44+e*120);t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>ボール設定（ball）</span>
          <span class="card-tag">即時再シミュ対応</span>
        </div>
        <div class="preview-box">
          <svg viewBox="0 0 320 96" width="100%" height="96">
            <line x1="40" y1="76" x2="280" y2="76" stroke="#25304d" stroke-width="2"/>
            <line id="ball-prev-arrow" x1="80" y1="62" x2="${80+s}" y2="${Math.max(14,62-s*.45)}" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>
            <circle id="ball-prev-circle" cx="80" cy="62" r="${p.ballRadius}" fill="#f8fafc" stroke="#38bdf8" stroke-width="2.5"/>
          </svg>
        </div>
        <div class="slider-row">
          <span>ボールの速さ</span>
          <input type="range" id="in-ballSpeed" min="100" max="720" step="10" value="${p.ballSpeed}" />
          <span class="num-val" id="v-ballSpeed">${p.ballSpeed}</span>
        </div>
        <div class="slider-row">
          <span>ボールの大きさ</span>
          <input type="range" id="in-ballRadius" min="4" max="18" step="1" value="${p.ballRadius}" />
          <span class="num-val" id="v-ballRadius">${p.ballRadius}</span>
        </div>
      </div>
    `,G("in-ballSpeed","v-ballSpeed",l=>{B({ballSpeed:l});const d=(l-100)/620,c=Math.round(44+d*120),m=document.getElementById("ball-prev-arrow");m&&(m.setAttribute("x2",String(80+c)),m.setAttribute("y2",String(Math.max(14,62-c*.45))))}),G("in-ballRadius","v-ballRadius",l=>{var d;B({ballRadius:l}),(d=document.getElementById("ball-prev-circle"))==null||d.setAttribute("r",String(l))})}else if(w==="paddle"){const e=Math.round(p.paddleWidth/220*240);t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>パドル設定（paddle）</span>
          <span class="card-tag">実寸プレビュー</span>
        </div>
        <div class="preview-box">
          <div id="paddle-prev-bar" style="width:${e}px;height:16px;border-radius:8px;background:linear-gradient(180deg,#bae6fd,#38bdf8);box-shadow:0 0 18px rgba(56,189,248,0.45);"></div>
        </div>
        <div class="slider-row">
          <span>パドルの幅</span>
          <input type="range" id="in-paddleWidth" min="44" max="220" step="4" value="${p.paddleWidth}" />
          <span class="num-val" id="v-paddleWidth">${p.paddleWidth}</span>
        </div>
        <div class="slider-row">
          <span>パドルの速さ</span>
          <input type="range" id="in-paddleSpeed" min="140" max="840" step="10" value="${p.paddleSpeed}" />
          <span class="num-val" id="v-paddleSpeed">${p.paddleSpeed}</span>
        </div>
      </div>
    `,G("in-paddleWidth","v-paddleWidth",s=>{B({paddleWidth:s});const l=document.getElementById("paddle-prev-bar");l&&(l.style.width=`${Math.round(s/220*240)}px`)}),G("in-paddleSpeed","v-paddleSpeed",s=>B({paddleSpeed:s}))}else if(w==="feel")t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>手触り・演出（feel）</span>
          <span class="card-tag">プリセット切替</span>
        </div>
        <div class="preset-row">
          ${Object.entries(Bt).map(([e,s])=>`<button type="button" class="btn" data-feel-preset="${e}">${s.label}</button>`).join("")}
        </div>
        <div class="slider-row">
          <span>ヒットストップ(F)</span>
          <input type="range" id="in-hitstop" min="0" max="15" step="1" value="${p.hitstopFrames}" />
          <span class="num-val" id="v-hitstop">${p.hitstopFrames}</span>
        </div>
        <div class="slider-row">
          <span>画面揺れの強さ</span>
          <input type="range" id="in-shake" min="0" max="20" step="0.5" value="${p.shakeStrength}" />
          <span class="num-val" id="v-shake">${p.shakeStrength}</span>
        </div>
      </div>
    `,t.querySelectorAll("[data-feel-preset]").forEach(e=>{e.addEventListener("click",()=>{const s=Bt[e.dataset.feelPreset];s&&(B({hitstopFrames:s.hitstopFrames,shakeStrength:s.shakeStrength}),C())})}),G("in-hitstop","v-hitstop",e=>B({hitstopFrames:Math.round(e)})),G("in-shake","v-shake",e=>B({shakeStrength:e}));else if(w==="stage"){const e=Et(p.brickLayout);t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>ステージ配置（クリックで塗り替え）</span>
          <span class="card-tag">2D グリッドUI</span>
        </div>
        <div class="preset-row">
          ${Object.entries(It).map(([s,l])=>`<button type="button" class="btn" data-stage-preset="${s}">${l.label}</button>`).join("")}
        </div>
        <div class="brick-grid" id="brick-grid">
          ${e.map((s,l)=>`<div class="brick-row">${s.map((d,c)=>`<button type="button" class="brick-cell hp-${d}" data-r="${l}" data-c="${c}" title="クリックで耐久値変更 (${d})"></button>`).join("")}</div>`).join("")}
        </div>
        <div class="legend">
          <span><i style="background:#141a2b;border:1px solid #334155"></i>空</span>
          <span><i style="background:#38bdf8"></i>1 HP</span>
          <span><i style="background:#8b5cf6"></i>2 HP</span>
          <span><i style="background:#f59e0b"></i>3 HP</span>
        </div>
      </div>
    `,t.querySelectorAll("[data-stage-preset]").forEach(s=>{s.addEventListener("click",()=>{const l=It[s.dataset.stagePreset];l&&(B({brickLayout:l.layout}),C())})}),t.querySelectorAll(".brick-cell").forEach(s=>{s.addEventListener("click",()=>{const l=Number(s.dataset.r),d=Number(s.dataset.c),c=Et(p.brickLayout);c[l][d]=(c[l][d]+1)%4,B({brickLayout:ie(c)}),C()})})}else t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>タイムライン AIメモ（${v.length}件）</span>
          <button type="button" class="btn btn-amber" id="btn-memo-add-inline">＋ 今（${O(i.frame)}）に追加</button>
        </div>
        <div class="memo-list">
          ${v.length===0?'<p style="margin:0;font-size:12px;color:var(--muted);">タイムラインの好きな位置で「✨ この瞬間にAIメモ」を押すと、フレームに紐づいた改善依頼をここに残せます。</p>':v.map(e=>`
                  <div class="memo-item" data-memo-id="${e.id}">
                    <div class="memo-item-head">
                      <button type="button" class="btn" data-jump-frame="${e.frame}" style="padding:2px 8px;font-size:11px;">▶ ${O(e.frame)} ${e.target?S(e.target.label):""}</button>
                      <button type="button" class="btn btn-danger" data-del-memo="${e.id}" style="padding:2px 8px;font-size:11px;">削除</button>
                    </div>
                    <textarea data-edit-memo="${e.id}">${S(e.text)}</textarea>
                  </div>
                `).join("")}
        </div>
      </div>
    `,(o=document.getElementById("btn-memo-add-inline"))==null||o.addEventListener("click",()=>qt()),t.querySelectorAll("[data-jump-frame]").forEach(e=>{e.addEventListener("click",()=>void u.seek(Number(e.dataset.jumpFrame)))}),t.querySelectorAll("[data-del-memo]").forEach(e=>{e.addEventListener("click",()=>{v=v.filter(s=>s.id!==e.dataset.delMemo),wt()})}),t.querySelectorAll("[data-edit-memo]").forEach(e=>{e.addEventListener("change",()=>{const s=e.dataset.editMemo;v=v.map(l=>l.id===s?{...l,text:e.value}:l),wt()})});const n=document.createElement("div");n.className="card",n.innerHTML=`
    <div class="card-head">
      <span style="font-size:12px;color:var(--muted);">breakout.game.json（裏側の JsonDoc）</span>
      <button type="button" class="btn" id="btn-toggle-json" style="padding:3px 9px;font-size:11px;">${at?"閉じる":"JSONを見る"}</button>
    </div>
    ${at?`<pre class="json-preview" id="raw-json-pre">${S(JSON.stringify(p,null,2))}</pre>`:""}
  `,t.appendChild(n),(a=document.getElementById("btn-toggle-json"))==null||a.addEventListener("click",()=>{at=!at,C()})}function G(t,n,o){const a=document.getElementById(t),e=document.getElementById(n);a&&a.addEventListener("input",()=>{const s=Number(a.value);e&&(e.textContent=String(s)),o(s)})}function S(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}let ut=100,mt=!0;function x(){const t=document.getElementById("tl-scroll"),n=Math.max(320,t.clientWidth),o=Math.max(120,i.len,i.frame,i.anchor>=0?i.anchor+i.loopLen+30:0),a=o/60,e=mt?n/a:ut,s=Math.max(n,Math.round(a*e));return{maxFrames:o,totalWidth:s,curPxPerSec:e}}function st(t,n){const o=document.getElementById("tl-scroll"),a=x(),e=Math.max(30,Math.min(480,t));let s=i.frame/60,l=o.clientWidth*.5;if(n!==void 0){const d=o.getBoundingClientRect();l=Math.max(0,Math.min(d.width,n-d.left)),s=(o.scrollLeft+l)/a.curPxPerSec}mt=!1,ut=e,E(),o.scrollLeft=Math.max(0,s*ut-l)}function E(){const{maxFrames:t,totalWidth:n,curPxPerSec:o}=x(),a=r=>r/60*o;document.getElementById("st-score").textContent=String(i.score),document.getElementById("st-combo").textContent=String(i.combo),document.getElementById("st-mode").textContent=i.mode;const e=i.mode==="Paused"||i.looping,s=document.getElementById("mode-pill");s.className=e?"mode-pill is-tune":"mode-pill is-play";const l=!e&&i.len===0;s.textContent=i.looping?"🔁 ループ再生中":e?"⏸ 調整中（軌跡プレビュー）":l?"🎮 録画待機（動かすと録画開始）":"🎮 プレイ中（自動記録）",F.classList.toggle("is-tune",e),F.classList.toggle("is-play",!e),document.getElementById("timeline-section").classList.toggle("is-tune",e);const d=i.mode==="Paused"&&!i.looping;d||(A=!1);const c=d&&A;j.classList.toggle("is-active",c),F.classList.toggle("is-pick",c),Ot.hidden=!c||!H.hidden,c||(L.hidden=!0,Z());const m=document.getElementById("btn-add-memo");m.className=c?"btn btn-amber-active":"btn btn-amber",m.innerHTML=c?'🎯 選択中<kbd class="kbd">M</kbd>':'✨ AIメモ<kbd class="kbd">M</kbd>',fe(d);const f=document.getElementById("btn-main-mode");f.className=e?"btn btn-tune":"btn btn-primary",f.innerHTML=e?'🎮 ここから遊ぶ<kbd class="kbd">P</kbd>':'⏸ 止めて調整<kbd class="kbd">P</kbd>';const h=i.anchor>=0,$=document.getElementById("btn-anchor-loop");$.disabled=!e||!h,$.className=i.looping?"btn btn-emerald-active":"btn btn-emerald",$.innerHTML=i.looping?'⏹ ループ停止<kbd class="kbd">L</kbd>':'🔁 ループ再生<kbd class="kbd">L</kbd>';const I=document.getElementById("tl-anchor-frozen"),M=document.getElementById("tl-anchor-loop"),b=document.getElementById("tl-anchor-tag");if(e&&h){const r=W||V?R:i.anchor,P=it||V?D:i.loopLen,g=a(r),q=Math.max(16,a(r+P)-g),lt=(P/60).toFixed(1);I.hidden=!1,I.style.width=`${g}px`,M.hidden=!1,M.style.left=`${g}px`,M.style.width=`${q}px`,b.hidden=!1,b.style.left=`${g+q/2}px`;const ft=document.getElementById("tl-loop-play-btn"),Yt=document.getElementById("tl-anchor-tag-label");ft.textContent=i.looping?"⏹":"▶",ft.classList.toggle("is-playing",i.looping),ft.title=i.looping?"ループ再生を停止 (L)":"この区間をループ再生 (L)",Yt.textContent=i.looping?`ループ再生中 ${lt}s ⇄`:`ループ区間 ${lt}s ⇄`,b.title="ドラッグで区間ごと移動 ／ ▶ボタンでループ再生"}else I.hidden=!0,M.hidden=!0,b.hidden=!0;document.getElementById("tl-time").textContent=`${O(i.frame)} / ${O(i.len)}`,document.getElementById("tl-zoom-val").textContent=mt?"全体":`${Math.round(ut/100*100)}%`;const tt=document.getElementById("tl-tracks");tt.style.width=`${n}px`;const et=document.getElementById("tl-playhead");et.style.left=`${a(i.frame)}px`,et.classList.toggle("is-tune",e);const N=o>=220?.5:o>=100?1:o>=55?2:5,T=t/60,nt=document.getElementById("tl-ruler"),z=[];for(let r=0;r<=T+.001;r+=N){const P=r*o,g=N<1?`${r.toFixed(1)}s`:O(Math.round(r*60)).replace(/\.00$/,"");z.push(`<div class="tl-ruler-tick" style="left:${P}px">${g}</div>`)}nt.innerHTML=z.join("");const ot=document.getElementById("tl-inputs");ot.innerHTML=i.inputs.map(r=>{const P=a(r.start),g=Math.max(10,a(r.end)-P),q=r.dir==="L"?"←":r.dir==="R"?"→":"発射";return`<div class="${r.dir==="F"?"tl-span is-launch":"tl-span"}" style="left:${P}px;width:${g}px">${q}</div>`}).join("");const Zt=document.getElementById("tl-events");Zt.innerHTML=i.events.map(r=>{const P=a(r.frame),g=ae(y,r.kind),q=g.tone==="danger"?`${g.icon} ${g.label}`:g.icon;return`<div class="${g.tone==="danger"?"tl-ev is-miss":"tl-ev"}" style="left:${P}px" title="${S(g.label)} (${S(r.kind)}) @ ${O(r.frame)}">${S(q)}</div>`}).join("");const $t=document.getElementById("tl-memos");$t.innerHTML=v.map(r=>`<button type="button" class="tl-memo-pin" data-pin-frame="${r.frame}" style="left:${a(r.frame)}px" title="${S(r.text)}">✨ ${r.target?S(r.target.label.split(" ")[0])+" ":""}${S(r.text)}</button>`).join(""),$t.querySelectorAll(".tl-memo-pin").forEach(r=>{r.addEventListener("click",P=>{P.stopPropagation(),u.seek(Number(r.dataset.pinFrame)),w="memos",Y()})})}document.querySelectorAll("#doc-tabs .doc-tab").forEach(t=>{t.addEventListener("click",()=>{w=t.dataset.tab,Y()})});document.getElementById("btn-top-memos").addEventListener("click",()=>{w="memos",Y()});document.getElementById("btn-reset").addEventListener("click",()=>void u.setMode("reset"));document.getElementById("btn-main-mode").addEventListener("click",()=>{Gt()});document.getElementById("btn-rec").addEventListener("click",()=>{u.setMode("rec").then(()=>bt()),F.focus()});document.getElementById("btn-anchor-loop").addEventListener("click",()=>{i.looping?u.setMode("pause"):u.setMode("anchor_loop")});document.getElementById("btn-add-memo").addEventListener("click",()=>{Wt()});document.getElementById("btn-zoom-in").addEventListener("click",()=>{st(x().curPxPerSec*1.35)});document.getElementById("btn-zoom-out").addEventListener("click",()=>{st(x().curPxPerSec/1.35)});document.getElementById("btn-zoom-fit").addEventListener("click",()=>{mt=!0,E()});async function bt(){const t=await u.getStatus();t&&(i=jt(t),E())}async function Gt(){const t=i.mode==="Paused"||i.looping;await u.setMode("toggle_pause"),t&&F.focus(),await bt()}window.addEventListener("keydown",t=>{var a;const n=(a=t.target)==null?void 0:a.tagName;if(n==="TEXTAREA"||n==="INPUT"&&t.target.type!=="range"||t.metaKey||t.ctrlKey||t.altKey)return;const o=t.key.toLowerCase();if(o==="p"||t.key===" "&&t.shiftKey)t.preventDefault(),Gt();else if(t.key==="Enter"&&(i.mode==="Paused"||i.looping))t.preventDefault(),u.setMode("punchin"),F.focus();else if(o==="l"&&(i.mode==="Paused"||i.looping))t.preventDefault(),i.looping?u.setMode("pause"):u.setMode("anchor_loop");else if(o==="m")t.preventDefault(),Wt();else if(t.key==="Escape"&&A)t.preventDefault(),A=!1,Z(),L.hidden=!0,E();else if(o==="r")t.preventDefault(),u.setMode("rec"),F.focus();else if(t.key==="="||t.key==="+")t.preventDefault(),st(x().curPxPerSec*1.3);else if(t.key==="-")t.preventDefault(),st(x().curPxPerSec/1.3);else if(t.key===","||t.key==="["){t.preventDefault();const e=t.shiftKey?1:10;u.seek(Math.max(0,i.frame-e))}else if(t.key==="."||t.key==="]"){t.preventDefault();const e=t.shiftKey?1:10;u.seek(Math.min(i.len,i.frame+e))}});const Rt=document.getElementById("tl-scroll"),k=document.getElementById("tl-tracks");let Mt=!1;function Kt(t){const{curPxPerSec:n}=x(),o=k.getBoundingClientRect(),a=Math.max(0,t-o.left),e=Math.round(a/n*60);u.seek(e)}const X=document.getElementById("tl-loop-handle-left");let V=!1,dt=120;X.addEventListener("pointerdown",t=>{i.anchor<0||(t.stopPropagation(),V=!0,dt=i.anchor+i.loopLen,R=i.anchor,D=i.loopLen,X.classList.add("is-dragging"),X.setPointerCapture(t.pointerId))});X.addEventListener("pointermove",t=>{if(!V)return;t.stopPropagation();const{curPxPerSec:n}=x(),o=k.getBoundingClientRect(),a=Math.max(0,t.clientX-o.left),e=Math.round(a/n*60),s=Math.max(0,dt-600),l=Math.max(0,dt-30),d=Math.max(s,Math.min(l,Math.round(e/6)*6)),c=Math.max(30,Math.min(600,dt-d));R=d,D=c,i={...i,anchor:d,frame:d,loopLen:c},E(),J=d,_=c,St(),Pt()});X.addEventListener("pointerup",t=>{V&&(t.stopPropagation(),V=!1,X.classList.remove("is-dragging"))});const U=document.getElementById("tl-loop-handle");let it=!1,D=120,kt=!1,_=null;async function Pt(){if(kt||_===null)return;const t=_;_=null,kt=!0;try{await u.setLoopFrames(t)}finally{kt=!1,_!==null&&Pt()}}function he(t){if(i.anchor<0)return;const{curPxPerSec:n}=x(),o=k.getBoundingClientRect(),a=Math.max(0,t-o.left),e=Math.round(a/n*60),s=Math.max(30,Math.min(600,e-i.anchor));D=Math.round(s/6)*6,i={...i,loopLen:D},E(),_=D,Pt()}U.addEventListener("pointerdown",t=>{t.stopPropagation(),it=!0,D=i.loopLen,U.classList.add("is-dragging"),U.setPointerCapture(t.pointerId)});U.addEventListener("pointermove",t=>{it&&(t.stopPropagation(),he(t.clientX))});U.addEventListener("pointerup",t=>{it&&(t.stopPropagation(),it=!1,U.classList.remove("is-dragging"))});const Q=document.getElementById("tl-anchor-tag");let W=!1,_t=0,Jt=0,R=0,xt=!1,J=null;async function St(){if(xt||J===null)return;const t=J;J=null,xt=!0;try{await u.seek(t)}finally{xt=!1,J!==null&&St()}}function Xt(t){i.anchor<0||(W=!0,_t=t.clientX,Jt=i.anchor,R=i.anchor,Q.classList.add("is-dragging"),k.style.cursor="grabbing")}function Ut(t){const{curPxPerSec:n}=x(),o=Math.round((t-_t)/n*60);R=Math.max(0,Math.min(i.len,Jt+o)),i={...i,anchor:R,frame:R},E(),J=R,St()}function Vt(){W=!1,Q.classList.remove("is-dragging"),k.style.cursor=""}const Qt=document.getElementById("tl-loop-play-btn");Qt.addEventListener("pointerdown",t=>{t.stopPropagation()});Qt.addEventListener("click",t=>{t.stopPropagation(),i.looping?u.setMode("pause"):u.setMode("anchor_loop"),bt()});Q.addEventListener("pointerdown",t=>{i.anchor<0||t.target.closest(".tl-loop-play-btn")||(t.stopPropagation(),Xt(t),Q.setPointerCapture(t.pointerId))});Q.addEventListener("pointermove",t=>{W&&(t.stopPropagation(),Ut(t.clientX))});Q.addEventListener("pointerup",t=>{W&&(t.stopPropagation(),Vt())});k.addEventListener("pointerdown",t=>{if(t.target.closest(".tl-memo-pin, .tl-loop-handle, .tl-anchor-tag"))return;if((i.mode==="Paused"||i.looping)&&i.anchor>=0){const{curPxPerSec:o}=x(),a=k.getBoundingClientRect(),e=Math.round((t.clientX-a.left)/o*60);if(e>=i.anchor&&e<=i.anchor+i.loopLen){Xt(t),k.setPointerCapture(t.pointerId);return}}Mt=!0,k.setPointerCapture(t.pointerId),Kt(t.clientX)});k.addEventListener("pointermove",t=>{if(W){Ut(t.clientX);return}if(Mt){Kt(t.clientX);return}if((i.mode==="Paused"||i.looping)&&i.anchor>=0){const{curPxPerSec:o}=x(),a=k.getBoundingClientRect(),e=Math.round((t.clientX-a.left)/o*60);k.style.cursor=e>=i.anchor&&e<=i.anchor+i.loopLen?"grab":"pointer"}else k.style.cursor="pointer"});k.addEventListener("pointerup",()=>{if(W){Vt();return}Mt=!1});Rt.addEventListener("wheel",t=>{if(t.ctrlKey||t.metaKey){t.preventDefault();const n=Math.exp(-t.deltaY*.008);st(x().curPxPerSec*n,t.clientX)}else Math.abs(t.deltaY)>Math.abs(t.deltaX)&&t.shiftKey&&(t.preventDefault(),Rt.scrollLeft+=t.deltaY)},{passive:!1});async function ve(){let t=!1;try{const e=await fetch("/api/meta"),s=e.headers.get("content-type")??"";e.ok&&s.includes("application/json")&&(t=!0,y={...Ft,...await e.json()})}catch{}rt=!t;const n=document.querySelector(".tb-brand");n&&(n.textContent=rt?`Flix_GE Game Live Editor — ${y.title}（お試しモード）`:`Flix_GE Game Live Editor — ${y.title}`);const o=document.getElementById("game-frame-wrap");if(o&&(o.style.aspectRatio=`${y.designWidth} / ${y.designHeight}`),t){try{const e=await fetch("/api/doc");e.ok&&(p={...At,...await e.json()})}catch{}try{const e=await fetch("/api/ai-memos");if(e.ok){const s=await e.json();Array.isArray(s)&&(v=s)}}catch{}}document.getElementById("memo-count").textContent=String(v.length),C(),E();const a=document.getElementById("conn-pill");window.setInterval(async()=>{const e=await u.getStatus();e&&(Tt||(Tt=!0,a.textContent="WASM 接続中 · 即時反映",a.classList.add("is-connected"),u.patchDoc(p)),i=jt(e),E())},140)}ve();
