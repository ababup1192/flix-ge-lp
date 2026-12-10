var le=Object.defineProperty;var re=(t,n,e)=>n in t?le(t,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[n]=e;var Lt=(t,n,e)=>re(t,typeof n!="symbol"?n+"":n,e);(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();let de=1;class ce{constructor(n){Lt(this,"iframe");Lt(this,"pending",new Map);this.iframe=n,window.addEventListener("message",e=>{const a=e.data;if(!a||a.type!=="fge:demo-rd-reply")return;const o=this.pending.get(a.id);o&&(clearTimeout(o.timer),this.pending.delete(a.id),o.resolve(typeof a.text=="string"?a.text:null))})}request(n,e,a=1500){const o=this.iframe.contentWindow;if(!o)return Promise.resolve(null);const s=de++,r=`${n} ${e}`;return new Promise(i=>{const d=window.setTimeout(()=>{this.pending.delete(s),i(null)},a);this.pending.set(s,{resolve:i,timer:d}),o.postMessage({type:"fge:demo-rd",id:s,raw:r},"*")})}async getStatus(){const n=await this.request("GET","/state?view=status",800);if(!n)return null;const e=n.indexOf("frame=");return e<0?null:n.slice(e).trim()}async getLiveObjects(){const n=await this.request("GET","/state?view=full",1e3);if(!n)return null;const e=n.indexOf("{");if(e<0)return null;try{const a=JSON.parse(n.slice(e));if(Array.isArray(a==null?void 0:a.objects))return a.objects}catch{}return null}async patchDoc(n){const e=new URLSearchParams;for(const[o,s]of Object.entries(n))s!==void 0&&e.set(o,String(s));const a=await this.request("POST",`/doc?${e.toString()}`,1200);return a!==null&&!a.startsWith("ERR")}async seek(n){const e=await this.request("POST",`/seek?frame=${Math.max(0,Math.round(n))}`,1200);return e!==null&&!e.startsWith("ERR")}async setLoopFrames(n){const e=await this.request("POST",`/loop?frames=${Math.max(30,Math.min(600,Math.round(n)))}`,1200);return e!==null&&!e.startsWith("ERR")}async loadFlow(n,e=0){const a=new URLSearchParams({runs:n,seek:String(Math.max(0,Math.round(e)))}),o=await this.request("POST",`/flow?${a.toString()}`,1800);return o!==null&&!o.startsWith("ERR")}async setMode(n){const e=await this.request("POST",`/mode?set=${n}`,1200);return e!==null&&!e.startsWith("ERR")}}const Ht={title:"ブロック崩し",designWidth:480,designHeight:640,resources:[],live:{events:{brick:{icon:"🧱",label:"破壊"},paddle:{icon:"🏓",label:"反射"},miss:{icon:"💀",label:"ミス",tone:"danger"},clear:{icon:"🏆",label:"クリア",tone:"success"}},objects:{ball:{label:"ボール",doc:"game",tab:"ball"},paddle:{label:"パドル",doc:"game",tab:"paddle"},brick:{label:"ブロック",doc:"game",tab:"stage"},stage:{label:"ステージ全体",doc:"game",tab:"stage"}}}};function pe(t,n){var a,o;const e=(o=(a=t.live)==null?void 0:a.events)==null?void 0:o[n];return e&&e.icon?e:{icon:"⚡",label:n}}function ue(t,n){var e,a,o;return((o=(a=(e=t.live)==null?void 0:e.objects)==null?void 0:a[n])==null?void 0:o.tab)??null}const Wt={ballSpeed:340,ballRadius:8,paddleWidth:104,paddleSpeed:440,hitstopFrames:3,shakeStrength:5,brickLayout:"33333333/22222222/11111111/11111111/01100110",title:"BREAKOUT LIVE",hint:"Space / Enter / Click to Launch",quitPrompt:"Quit?  Enter: yes  /  Esc: no"},me=[{id:"combo_rally",name:"🔥 連撃ラリー（AI検証フロー）",description:"ボール発射から左右へ追いかけて連続反射・ブロック破壊を確認するフロー",seekFrame:45,steps:[{input:"launch",frames:2},{input:"idle",frames:38},{input:"right",frames:30},{input:"idle",frames:25},{input:"left",frames:45},{input:"idle",frames:35},{input:"right",frames:42},{input:"idle",frames:60}]},{id:"miss_check",name:"💀 ミス直前チェック（AI検証フロー）",description:"ボールを打ち返さずにミス演出と残機減少を確認するフロー",seekFrame:85,steps:[{input:"launch",frames:2},{input:"left",frames:45},{input:"idle",frames:140}]}];function fe(t){switch(t){case"left":return 1;case"right":return 2;case"launch":return 4;case"left+launch":return 5;case"right+launch":return 6;default:return 0}}function be(t){return t.filter(n=>n.frames>0).map(n=>`${fe(n.input)}:${Math.round(n.frames)}`).join(",")}function ve(t,n){const e=[];let a=0;const o=[...t].sort((s,r)=>s.start-r.start);for(const s of o){s.start>a&&e.push({input:"idle",frames:s.start-a});const r=Math.max(1,s.end-s.start),i=s.dir==="L"?"left":s.dir==="R"?"right":"launch";e.push({input:i,frames:r}),a=Math.max(a,s.end)}return n>a&&e.push({input:"idle",frames:n-a}),e}function Dt(t){const n=new Map;for(const c of t.trim().split(/\s+/)){const u=c.indexOf("=");u>0&&n.set(c.slice(0,u),c.slice(u+1))}const e=(c,u=0)=>{const v=Number(n.get(c));return Number.isFinite(v)?v:u},a=n.get("mode")??"Live",o=a==="FreePlay"||a==="Paused"||a==="Replay"||a==="PunchIn"?a:"Live",s=[],r=n.get("events")??"";if(r)for(const c of r.split(",")){const[u,v]=c.split(":"),$=Number(u);Number.isFinite($)&&v&&s.push({frame:$,kind:v})}const i=[],d=n.get("inputs")??"";if(d)for(const c of d.split(",")){const[u,v]=c.split(":");if(!u||v!=="L"&&v!=="R"&&v!=="F")continue;const[$,E]=u.split("-"),P=Number($),h=Number(E);Number.isFinite(P)&&Number.isFinite(h)&&i.push({start:P,end:h,dir:v})}return{frame:e("frame"),len:e("len"),mode:o,score:e("score"),combo:e("combo"),lives:e("lives",3),screen:n.get("screen")??"Ready",canRevert:n.get("canRevert")==="true",anchor:e("anchor",-1),looping:n.get("looping")==="true",loopLen:e("loopLen",120),bx:e("bx",240),by:e("by",560),px:e("px",240),events:s,inputs:i}}function Bt(t){return t.split("/").filter(n=>n.length>0).map(n=>Array.from(n).map(e=>{const a=Number(e);return a>=1&&a<=3?a:0}))}function he(t){return t.map(n=>n.map(e=>String(Math.max(0,Math.min(3,Math.round(e))))).join("")).join("/")}function T(t){const n=Math.max(0,t)/60,e=Math.floor(n/60),a=n-e*60;return`${e}:${a<10?"0":""}${a.toFixed(2)}`}function ge(t,n,e,a=480,o=640){for(const s of e)if(t>=s.x&&t<=s.x+s.w&&n>=s.y&&n<=s.y+s.h)return s;return{id:"stage",kind:"stage",label:"🎬 ステージ全体",x:10,y:44,w:a-20,h:o-54}}function ye(t,n,e,a){const o=Math.max(18,e.ballRadius+10),s=t-a.bx,r=n-a.by;if(s*s+r*r<=o*o){const h=Math.max(24,e.ballRadius*2+8);return{kind:"ball",label:"⚪ ボール",x:a.bx-h/2,y:a.by-h/2,w:h,h}}const i=e.paddleWidth,d=14,c=584;if(Math.abs(t-a.px)<=i/2+8&&Math.abs(n-c)<=d/2+10)return{kind:"paddle",label:"▬ パドル",x:a.px-i/2-4,y:c-d/2-4,w:i+8,h:d+8};const u=Bt(e.brickLayout),v=24,$=82,E=6,P=22;for(let h=0;h<u.length;h++){const ot=u[h],it=Math.max(1,ot.length),z=(480-v*2-E*(it-1))/it;for(let O=0;O<ot.length;O++){const st=ot[O];if(st<=0)continue;const q=v+O*(z+E),lt=$+h*(P+E);if(t>=q-2&&t<=q+z+2&&n>=lt-2&&n<=lt+P+2)return{kind:"brick",label:`🧱 ブロック (${h+1}行${O+1}列 · HP${st})`,x:q-2,y:lt-2,w:z+4,h:P+4,row:h,col:O,hp:st}}}return{kind:"stage",label:`🗺 ステージ (${Math.round(t)}, ${Math.round(n)})`,x:t-14,y:n-14,w:28,h:28}}const Ot={standard:{label:"標準",layout:"33333333/22222222/11111111/11111111/01100110"},arch:{label:"アーチ",layout:"33333333/32000023/32011023/21000012/10000001"},pyramid:{label:"ピラミッド",layout:"00033000/00322300/03211230/32111123/11111111"},fortress:{label:"高耐久の壁",layout:"33333333/33333333/22200222/11100111/00111100"}},Ct={crisp:{label:"軽快",hitstopFrames:1,shakeStrength:2},standard:{label:"標準",hitstopFrames:3,shakeStrength:5},juicy:{label:"爽快ド派手",hitstopFrames:6,shakeStrength:12}};let f={...Wt},x={...Ht},ct=!1,bt="",At=[],b=[],B=[],dt=[],R=[...me],pt="__live__",G="inbox",L="ball",rt=!1,Nt=!1,l={frame:0,len:0,mode:"Live",score:0,combo:0,lives:3,screen:"Ready",canRevert:!1,anchor:-1,looping:!1,loopLen:120,bx:240,by:560,px:240,events:[],inputs:[]};const xe=document.getElementById("app");xe.innerHTML=`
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
          <div class="tl-flow-group" title="リアルタイム録画と AI 生成/保存済みフローを差し替え">
            <select class="tl-flow-select" id="sel-flow" aria-label="フロー差し替え">
              <option value="__live__">🎮 自分のプレイ（リアルタイム）</option>
            </select>
            <button type="button" class="btn" id="btn-save-flow" style="padding:5px 9px;font-size:11px;" title="今のプレイをフローとして保存">💾 保存</button>
          </div>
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
`;const j=document.getElementById("game-iframe"),m=new ce(j),_=document.getElementById("pick-overlay"),S=document.getElementById("pick-hover"),ke=document.getElementById("pick-hover-label"),zt=document.getElementById("pick-hint-pill"),Mt=document.getElementById("world-memo-pins"),H=document.getElementById("memo-popover"),we=document.getElementById("memo-pop-title"),Ee=document.getElementById("memo-pop-time"),gt=document.getElementById("memo-pop-text");let yt=null,N=!1;function qt(t,n){const e=_.getBoundingClientRect(),a=(t-e.left)/Math.max(1,e.width)*x.designWidth,o=(n-e.top)/Math.max(1,e.height)*x.designHeight;return{x:a,y:o}}function Jt(t){S.hidden=!1,S.style.left=`${t.x/x.designWidth*100}%`,S.style.top=`${t.y/x.designHeight*100}%`,S.style.width=`${t.w/x.designWidth*100}%`,S.style.height=`${t.h/x.designHeight*100}%`,ke.textContent=t.label}function Gt(t,n){return At.length>0?ge(t,n,At,x.designWidth,x.designHeight):ye(t,n,f,l)}async function Le(){const t=await m.getLiveObjects();t&&(At=t)}function nt(){H.hidden=!0,yt=null}function Me(t){yt=t,Jt(t),we.textContent=`✨ ${t.label}`,Ee.textContent=T(l.frame),gt.value="",H.hidden=!1,zt.hidden=!0;const n=_.getBoundingClientRect(),e=(t.x+t.w/2)/480*n.width,a=(t.y+t.h)/640*n.height+10,o=Math.max(10,Math.min(n.width-258,e-124)),s=a+145>n.height?Math.max(10,t.y/640*n.height-150):a;H.style.left=`${o}px`,H.style.top=`${s}px`,window.setTimeout(()=>gt.focus(),0)}async function Kt(){const t=l.mode==="Paused"&&!l.looping;if(t&&N){N=!1,nt(),S.hidden=!0,w();return}t||(await m.setMode("pause"),await Y()),await Le(),N=!0,w()}function $e(t){if(!t){Mt.innerHTML="";return}const n=b.filter(e=>e.target);Mt.innerHTML=n.map(e=>{const a=e.target,o=(a.x+a.w/2)/480*100,s=(a.y+a.h/2)/640*100;return`<button type="button" class="world-memo-pin" data-world-memo="${e.id}" style="left:${o}%;top:${s}%" title="${g(a.label)}: ${g(e.text)}">✨</button>`}).join(""),Mt.querySelectorAll(".world-memo-pin").forEach(e=>{e.addEventListener("click",a=>{a.stopPropagation();const o=b.find(s=>s.id===e.dataset.worldMemo);o&&(m.seek(o.frame),L="memos",at())})})}_.addEventListener("pointermove",t=>{if(!_.classList.contains("is-active")||!H.hidden||t.target.closest(".memo-popover, .world-memo-pin"))return;const n=qt(t.clientX,t.clientY);Jt(Gt(n.x,n.y))});_.addEventListener("pointerleave",()=>{H.hidden&&(S.hidden=!0)});_.addEventListener("click",t=>{if(!_.classList.contains("is-active")||t.target.closest(".memo-popover, .world-memo-pin"))return;const n=qt(t.clientX,t.clientY),e=Gt(n.x,n.y),a=ue(x,e.kind);(a==="ball"||a==="paddle"||a==="feel"||a==="stage")&&(L=a),at(),Me(e)});document.getElementById("btn-pop-cancel").addEventListener("click",t=>{t.stopPropagation(),nt(),S.hidden=!0});function Ut(){if(!yt)return;const t=gt.value.trim(),n=yt;nt(),S.hidden=!0,N=!1,Vt(n,t),w()}document.getElementById("btn-pop-save").addEventListener("click",t=>{t.stopPropagation(),Ut()});gt.addEventListener("keydown",t=>{(t.metaKey||t.ctrlKey)&&t.key==="Enter"?(t.preventDefault(),Ut()):t.key==="Escape"&&(t.preventDefault(),nt(),S.hidden=!0)});let $t=null,St=!1,U=null;async function Xt(){if(St||!U)return;const t=U;U=null,St=!0;try{await m.patchDoc(t)}finally{St=!1,U&&Xt()}}function F(t){if(f={...f,...t},U={...U??{},...t},Xt(),rt){const n=document.getElementById("raw-json-pre");n&&(n.textContent=JSON.stringify(f,null,2))}$t&&clearTimeout($t),ct||($t=window.setTimeout(()=>{fetch("/api/doc",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)}).catch(()=>{})},300))}async function vt(){document.getElementById("memo-count").textContent=String(b.length),w(),L==="memos"&&A(),ct||await fetch("/api/ai-memos",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({inbox:b,archive:B})}).catch(()=>{})}function Vt(t,n){const e=l.frame,a=l.events.find(r=>Math.abs(r.frame-e)<=18),o=(t==null?void 0:t.kind)==="ball"?"ボールの反射や残像をもっと気持ちよくして":(t==null?void 0:t.kind)==="paddle"?"パドルの端で打ったときの角度変化を強くして":(t==null?void 0:t.kind)==="brick"?"このブロックを壊したときに周囲へエフェクトを出して":(a==null?void 0:a.kind)==="brick"?"ブロック破壊時にパーティクルと効果音を強化して":"このタイミングの動きをもっと気持ちよく調整して",s={id:`m_${Date.now()}`,frame:e,text:(n==null?void 0:n.trim())||o,target:t,createdAt:new Date().toISOString()};b=[...b,s].sort((r,i)=>r.frame-i.frame),L="memos",at(),vt()}function at(){document.querySelectorAll("#doc-tabs .doc-tab").forEach(t=>{t.classList.toggle("active",t.dataset.tab===L)}),A()}function A(){var e,a,o,s;const t=document.getElementById("inspector-body");if(L==="ball"){const r=(f.ballSpeed-100)/620,i=Math.round(44+r*120);t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>ボール設定（ball）</span>
          <span class="card-tag">即時再シミュ対応</span>
        </div>
        <div class="preview-box">
          <svg viewBox="0 0 320 96" width="100%" height="96">
            <line x1="40" y1="76" x2="280" y2="76" stroke="#25304d" stroke-width="2"/>
            <line id="ball-prev-arrow" x1="80" y1="62" x2="${80+i}" y2="${Math.max(14,62-i*.45)}" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>
            <circle id="ball-prev-circle" cx="80" cy="62" r="${f.ballRadius}" fill="#f8fafc" stroke="#38bdf8" stroke-width="2.5"/>
          </svg>
        </div>
        <div class="slider-row">
          <span>ボールの速さ</span>
          <input type="range" id="in-ballSpeed" min="100" max="720" step="10" value="${f.ballSpeed}" />
          <span class="num-val" id="v-ballSpeed">${f.ballSpeed}</span>
        </div>
        <div class="slider-row">
          <span>ボールの大きさ</span>
          <input type="range" id="in-ballRadius" min="4" max="18" step="1" value="${f.ballRadius}" />
          <span class="num-val" id="v-ballRadius">${f.ballRadius}</span>
        </div>
      </div>
    `,K("in-ballSpeed","v-ballSpeed",d=>{F({ballSpeed:d});const c=(d-100)/620,u=Math.round(44+c*120),v=document.getElementById("ball-prev-arrow");v&&(v.setAttribute("x2",String(80+u)),v.setAttribute("y2",String(Math.max(14,62-u*.45))))}),K("in-ballRadius","v-ballRadius",d=>{var c;F({ballRadius:d}),(c=document.getElementById("ball-prev-circle"))==null||c.setAttribute("r",String(d))})}else if(L==="paddle"){const r=Math.round(f.paddleWidth/220*240);t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>パドル設定（paddle）</span>
          <span class="card-tag">実寸プレビュー</span>
        </div>
        <div class="preview-box">
          <div id="paddle-prev-bar" style="width:${r}px;height:16px;border-radius:8px;background:linear-gradient(180deg,#bae6fd,#38bdf8);box-shadow:0 0 18px rgba(56,189,248,0.45);"></div>
        </div>
        <div class="slider-row">
          <span>パドルの幅</span>
          <input type="range" id="in-paddleWidth" min="44" max="220" step="4" value="${f.paddleWidth}" />
          <span class="num-val" id="v-paddleWidth">${f.paddleWidth}</span>
        </div>
        <div class="slider-row">
          <span>パドルの速さ</span>
          <input type="range" id="in-paddleSpeed" min="140" max="840" step="10" value="${f.paddleSpeed}" />
          <span class="num-val" id="v-paddleSpeed">${f.paddleSpeed}</span>
        </div>
      </div>
    `,K("in-paddleWidth","v-paddleWidth",i=>{F({paddleWidth:i});const d=document.getElementById("paddle-prev-bar");d&&(d.style.width=`${Math.round(i/220*240)}px`)}),K("in-paddleSpeed","v-paddleSpeed",i=>F({paddleSpeed:i}))}else if(L==="feel")t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>手触り・演出（feel）</span>
          <span class="card-tag">プリセット切替</span>
        </div>
        <div class="preset-row">
          ${Object.entries(Ct).map(([r,i])=>`<button type="button" class="btn" data-feel-preset="${r}">${i.label}</button>`).join("")}
        </div>
        <div class="slider-row">
          <span>ヒットストップ(F)</span>
          <input type="range" id="in-hitstop" min="0" max="15" step="1" value="${f.hitstopFrames}" />
          <span class="num-val" id="v-hitstop">${f.hitstopFrames}</span>
        </div>
        <div class="slider-row">
          <span>画面揺れの強さ</span>
          <input type="range" id="in-shake" min="0" max="20" step="0.5" value="${f.shakeStrength}" />
          <span class="num-val" id="v-shake">${f.shakeStrength}</span>
        </div>
      </div>
    `,t.querySelectorAll("[data-feel-preset]").forEach(r=>{r.addEventListener("click",()=>{const i=Ct[r.dataset.feelPreset];i&&(F({hitstopFrames:i.hitstopFrames,shakeStrength:i.shakeStrength}),A())})}),K("in-hitstop","v-hitstop",r=>F({hitstopFrames:Math.round(r)})),K("in-shake","v-shake",r=>F({shakeStrength:r}));else if(L==="stage"){const r=Bt(f.brickLayout);t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>ステージ配置（クリックで塗り替え）</span>
          <span class="card-tag">2D グリッドUI</span>
        </div>
        <div class="preset-row">
          ${Object.entries(Ot).map(([i,d])=>`<button type="button" class="btn" data-stage-preset="${i}">${d.label}</button>`).join("")}
        </div>
        <div class="brick-grid" id="brick-grid">
          ${r.map((i,d)=>`<div class="brick-row">${i.map((c,u)=>`<button type="button" class="brick-cell hp-${c}" data-r="${d}" data-c="${u}" title="クリックで耐久値変更 (${c})"></button>`).join("")}</div>`).join("")}
        </div>
        <div class="legend">
          <span><i style="background:#141a2b;border:1px solid #334155"></i>空</span>
          <span><i style="background:#38bdf8"></i>1 HP</span>
          <span><i style="background:#8b5cf6"></i>2 HP</span>
          <span><i style="background:#f59e0b"></i>3 HP</span>
        </div>
      </div>
    `,t.querySelectorAll("[data-stage-preset]").forEach(i=>{i.addEventListener("click",()=>{const d=Ot[i.dataset.stagePreset];d&&(F({brickLayout:d.layout}),A())})}),t.querySelectorAll(".brick-cell").forEach(i=>{i.addEventListener("click",()=>{const d=Number(i.dataset.r),c=Number(i.dataset.c),u=Bt(f.brickLayout);u[d][c]=(u[d][c]+1)%4,F({brickLayout:he(u)}),A()})})}else{t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <div class="memo-subtabs">
            <button type="button" class="memo-subtab ${G==="inbox"?"active":""}" data-memo-view="inbox">未処理（${b.length}）</button>
            <button type="button" class="memo-subtab ${G==="archive"?"active":""}" data-memo-view="archive">アーカイブ（${B.length}）</button>
          </div>
          <button type="button" class="btn btn-amber" id="btn-memo-add-inline">＋ 今（${T(l.frame)}）に追加</button>
        </div>
        ${G==="inbox"&&b.length>0?`<div class="ai-cue-box">
                <div class="ai-cue-label">「AIメモを見て」と伝えるだけで、あなたの指示に従ってAIが反映を行います。</div>
                <div class="ai-cue-row">
                  <input type="text" class="ai-cue-input" id="in-ai-cue" value="AIメモを見て" readonly aria-label="AIへの指示文" />
                  <button type="button" class="btn btn-emerald" id="btn-copy-short-cue" style="padding:5px 11px;font-size:11.5px;flex-shrink:0;">📋 コピー</button>
                </div>
                ${bt?`<p class="ai-send-feedback">${g(bt)}</p>`:""}
              </div>`:""}
        <div class="memo-list">
          ${G==="inbox"?b.length===0?'<p style="margin:0;font-size:12px;color:var(--muted);">未処理の AIメモはありません。ゲーム画面でオブジェクトを選んで「✨ AIメモ」を貼るとここに溜まります。</p>':b.map(i=>`
                    <div class="memo-item" data-memo-id="${i.id}">
                      <div class="memo-item-head">
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;">
                          <button type="button" class="btn" data-jump-frame="${i.frame}" style="padding:2px 8px;font-size:11px;">▶ ${T(i.frame)}</button>
                          ${i.target?`<span class="memo-target-chip">🎯 ${g(i.target.label)} <span class="memo-target-coords">(${Math.round(i.target.x)}, ${Math.round(i.target.y)})</span></span>`:""}
                        </div>
                        <button type="button" class="btn btn-danger btn-icon-trash" data-del-memo="${i.id}" title="削除" aria-label="削除">
                          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                        </button>
                      </div>
                      <textarea data-edit-memo="${i.id}">${g(i.text)}</textarea>
                    </div>
                  `).join(""):B.length===0?'<p style="margin:0;font-size:12px;color:var(--muted);">処理済みのアーカイブはまだありません。AI が対応を終えるとここへ記録されます。</p>':B.map(i=>`
                    <div class="memo-item" data-archive-id="${i.id}">
                      <div class="memo-item-head">
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;">
                          <button type="button" class="btn" data-jump-frame="${i.frame}" style="padding:2px 8px;font-size:11px;">▶ ${T(i.frame)}</button>
                          ${i.target?`<span class="memo-target-chip">🎯 ${g(i.target.label)} <span class="memo-target-coords">(${Math.round(i.target.x)}, ${Math.round(i.target.y)})</span></span>`:""}
                        </div>
                        <button type="button" class="btn" data-restore-memo="${i.id}" style="padding:2px 8px;font-size:11px;">↩ 未処理へ戻す</button>
                      </div>
                      <p style="margin:4px 0 0;font-size:12px;color:#e2e8f0;">${g(i.text)}</p>
                      ${i.summary?`<p class="memo-archive-summary">✓ ${g(i.summary)}</p>`:""}
                    </div>
                  `).join("")}
        </div>
        <div class="ai-activity-box">
          <div class="ai-activity-title">🤖 AI の対応ログ</div>
          ${dt.length===0?'<p style="margin:0;font-size:11px;color:var(--muted);">まだログはありません。AI に「AIメモを見て」と伝えると、確認・反映の履歴がここに出ます。</p>':`<div class="ai-activity-list">
                  ${dt.slice(0,10).map(i=>{const d=i.kind==="read"?"👀":i.kind==="applied"?"✅":"📦",c=i.at?i.at.slice(11,16):"";return`<div class="ai-activity-item"><span class="ai-activity-time">${g(c)}</span><span>${d} ${g(i.message)}</span></div>`}).join("")}
                </div>`}
        </div>
      </div>
    `,t.querySelectorAll("[data-memo-view]").forEach(i=>{i.addEventListener("click",()=>{G=i.dataset.memoView,bt="",A()})});const r=async()=>{bt=await Se("AIメモを見て")?"✓ 「AIメモを見て」をコピーしました":"コピーに失敗しました",A()};(e=document.getElementById("btn-copy-short-cue"))==null||e.addEventListener("click",()=>void r()),(a=document.getElementById("in-ai-cue"))==null||a.addEventListener("click",i=>{i.target.select(),r()}),t.querySelectorAll("[data-restore-memo]").forEach(i=>{i.addEventListener("click",()=>{const d=i.dataset.restoreMemo,c=B.find(E=>E.id===d);if(!c)return;const{archivedAt:u,summary:v,...$}=c;B=B.filter(E=>E.id!==d),b=[$,...b],G="inbox",vt()})}),(o=document.getElementById("btn-memo-add-inline"))==null||o.addEventListener("click",()=>Vt()),t.querySelectorAll("[data-jump-frame]").forEach(i=>{i.addEventListener("click",()=>void m.seek(Number(i.dataset.jumpFrame)))}),t.querySelectorAll("[data-del-memo]").forEach(i=>{i.addEventListener("click",()=>{b=b.filter(d=>d.id!==i.dataset.delMemo),vt()})}),t.querySelectorAll("[data-edit-memo]").forEach(i=>{i.addEventListener("change",()=>{const d=i.dataset.editMemo;b=b.map(c=>c.id===d?{...c,text:i.value}:c),vt()})})}const n=document.createElement("div");n.className="card",n.innerHTML=`
    <div class="card-head">
      <span style="font-size:12px;color:var(--muted);">breakout.game.json（裏側の JsonDoc）</span>
      <button type="button" class="btn" id="btn-toggle-json" style="padding:3px 9px;font-size:11px;">${rt?"閉じる":"JSONを見る"}</button>
    </div>
    ${rt?`<pre class="json-preview" id="raw-json-pre">${g(JSON.stringify(f,null,2))}</pre>`:""}
  `,t.appendChild(n),(s=document.getElementById("btn-toggle-json"))==null||s.addEventListener("click",()=>{rt=!rt,A()})}function K(t,n,e){const a=document.getElementById(t),o=document.getElementById(n);a&&a.addEventListener("input",()=>{const s=Number(a.value);o&&(o.textContent=String(s)),e(s)})}async function Se(t){var n;try{if((n=navigator.clipboard)!=null&&n.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{const e=document.createElement("textarea");e.value=t,e.setAttribute("readonly",""),e.style.position="fixed",e.style.left="-9999px",e.style.top="0",document.body.appendChild(e),e.focus(),e.select();const a=document.execCommand("copy");return document.body.removeChild(e),a}catch{return!1}}function g(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}let xt=100,wt=!0;function M(){const t=document.getElementById("tl-scroll"),n=Math.max(320,t.clientWidth),e=Math.max(120,l.len,l.frame,l.anchor>=0?l.anchor+l.loopLen+30:0),a=e/60,o=wt?n/a:xt,s=Math.max(n,Math.round(a*o));return{maxFrames:e,totalWidth:s,curPxPerSec:o}}function ut(t,n){const e=document.getElementById("tl-scroll"),a=M(),o=Math.max(30,Math.min(480,t));let s=l.frame/60,r=e.clientWidth*.5;if(n!==void 0){const i=e.getBoundingClientRect();r=Math.max(0,Math.min(i.width,n-i.left)),s=(e.scrollLeft+r)/a.curPxPerSec}wt=!1,xt=o,w(),e.scrollLeft=Math.max(0,s*xt-r)}function w(){const{maxFrames:t,totalWidth:n,curPxPerSec:e}=M(),a=p=>p/60*e;document.getElementById("st-score").textContent=String(l.score),document.getElementById("st-combo").textContent=String(l.combo),document.getElementById("st-mode").textContent=l.mode;const o=l.mode==="Paused"||l.looping,s=document.getElementById("mode-pill");s.className=o?"mode-pill is-tune":"mode-pill is-play";const r=!o&&l.len===0;s.textContent=l.looping?"🔁 ループ再生中":o?"⏸ 調整中（軌跡プレビュー）":r?"🎮 録画待機（動かすと録画開始）":"🎮 プレイ中（自動記録）",j.classList.toggle("is-tune",o),j.classList.toggle("is-play",!o),document.getElementById("timeline-section").classList.toggle("is-tune",o);const i=l.mode==="Paused"&&!l.looping;i||(N=!1);const d=i&&N;_.classList.toggle("is-active",d),j.classList.toggle("is-pick",d),zt.hidden=!d||!H.hidden,d||(S.hidden=!0,nt());const c=document.getElementById("btn-add-memo");c.className=d?"btn btn-amber-active":"btn btn-amber",c.innerHTML=d?'🎯 選択中<kbd class="kbd">M</kbd>':'✨ AIメモ<kbd class="kbd">M</kbd>',$e(i);const u=document.getElementById("btn-main-mode");u.className=o?"btn btn-tune":"btn btn-primary",u.innerHTML=o?'🎮 ここから遊ぶ<kbd class="kbd">P</kbd>':'⏸ 止めて調整<kbd class="kbd">P</kbd>';const v=l.anchor>=0,$=document.getElementById("btn-anchor-loop");$.disabled=!o||!v,$.className=l.looping?"btn btn-emerald-active":"btn btn-emerald",$.innerHTML=l.looping?'⏹ ループ停止<kbd class="kbd">L</kbd>':'🔁 ループ再生<kbd class="kbd">L</kbd>';const E=document.getElementById("tl-anchor-frozen"),P=document.getElementById("tl-anchor-loop"),h=document.getElementById("tl-anchor-tag");if(o&&v){const p=D||tt?C:l.anchor,I=mt||tt?W:l.loopLen,y=a(p),J=Math.max(16,a(p+I)-y),ft=(I/60).toFixed(1);E.hidden=!1,E.style.width=`${y}px`,P.hidden=!1,P.style.left=`${y}px`,P.style.width=`${J}px`,h.hidden=!1,h.style.left=`${y+J/2}px`;const Et=document.getElementById("tl-loop-play-btn"),se=document.getElementById("tl-anchor-tag-label");Et.textContent=l.looping?"⏹":"▶",Et.classList.toggle("is-playing",l.looping),Et.title=l.looping?"ループ再生を停止 (L)":"この区間をループ再生 (L)",se.textContent=l.looping?`ループ再生中 ${ft}s ⇄`:`ループ区間 ${ft}s ⇄`,h.title="ドラッグで区間ごと移動 ／ ▶ボタンでループ再生"}else E.hidden=!0,P.hidden=!0,h.hidden=!0;document.getElementById("tl-time").textContent=`${T(l.frame)} / ${T(l.len)}`,document.getElementById("tl-zoom-val").textContent=wt?"全体":`${Math.round(xt/100*100)}%`;const ot=document.getElementById("tl-tracks");ot.style.width=`${n}px`;const it=document.getElementById("tl-playhead");it.style.left=`${a(l.frame)}px`,it.classList.toggle("is-tune",o);const z=e>=220?.5:e>=100?1:e>=55?2:5,O=t/60,st=document.getElementById("tl-ruler"),q=[];for(let p=0;p<=O+.001;p+=z){const I=p*e,y=z<1?`${p.toFixed(1)}s`:T(Math.round(p*60)).replace(/\.00$/,"");q.push(`<div class="tl-ruler-tick" style="left:${I}px">${y}</div>`)}st.innerHTML=q.join("");const lt=document.getElementById("tl-inputs");lt.innerHTML=l.inputs.map(p=>{const I=a(p.start),y=Math.max(10,a(p.end)-I),J=p.dir==="L"?"←":p.dir==="R"?"→":"発射";return`<div class="${p.dir==="F"?"tl-span is-launch":"tl-span"}" style="left:${I}px;width:${y}px">${J}</div>`}).join("");const ie=document.getElementById("tl-events");ie.innerHTML=l.events.map(p=>{const I=a(p.frame),y=pe(x,p.kind),J=y.tone==="danger"?`${y.icon} ${y.label}`:y.icon;return`<div class="${y.tone==="danger"?"tl-ev is-miss":"tl-ev"}" style="left:${I}px" title="${g(y.label)} (${g(p.kind)}) @ ${T(p.frame)}">${g(J)}</div>`}).join("");const jt=document.getElementById("tl-memos");jt.innerHTML=b.map(p=>`<button type="button" class="tl-memo-pin" data-pin-frame="${p.frame}" style="left:${a(p.frame)}px" title="${g(p.text)}">✨ ${p.target?g(p.target.label.split(" ")[0])+" ":""}${g(p.text)}</button>`).join(""),jt.querySelectorAll(".tl-memo-pin").forEach(p=>{p.addEventListener("click",I=>{I.stopPropagation(),m.seek(Number(p.dataset.pinFrame)),L="memos",at()})})}document.querySelectorAll("#doc-tabs .doc-tab").forEach(t=>{t.addEventListener("click",()=>{L=t.dataset.tab,at()})});document.getElementById("btn-top-memos").addEventListener("click",()=>{L="memos",at()});document.getElementById("btn-reset").addEventListener("click",()=>void m.setMode("reset"));document.getElementById("btn-main-mode").addEventListener("click",()=>{Qt()});document.getElementById("btn-rec").addEventListener("click",()=>{pt="__live__",kt(),m.setMode("rec").then(()=>Y()),j.focus()});function kt(){const t=document.getElementById("sel-flow");if(!t)return;const n=[`<option value="__live__" ${pt==="__live__"?"selected":""}>🎮 自分のプレイ（リアルタイム）</option>`,...R.map(e=>`<option value="${g(e.id)}" ${pt===e.id?"selected":""}>📼 ${g(e.name)}</option>`)];t.innerHTML=n.join("")}document.getElementById("sel-flow").addEventListener("change",async t=>{const n=t.target.value;if(pt=n,n==="__live__"){await m.setMode("rec"),await Y(),j.focus();return}const e=R.find(o=>o.id===n);if(!e)return;const a=be(e.steps);await m.loadFlow(a,e.seekFrame??0),await Y()});document.getElementById("btn-save-flow").addEventListener("click",async()=>{if(l.len<=0)return;const t=`自分のプレイ (${T(l.len)})`,n=window.prompt("このプレイをフローとして保存します。名前を入力してください：",t);if(!n||!n.trim())return;const e=ve(l.inputs,l.len),o={id:`play_${Date.now()}`,name:n.trim(),description:`エディタから保存（${T(l.len)}）`,seekFrame:Math.max(0,l.anchor>=0?l.anchor:Math.min(30,l.len)),steps:e};if(ct)R=[...R,o];else try{const s=await fetch("/api/flows",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)});if(s.ok){const r=await s.json();r!=null&&r.flow&&(R=[...R,r.flow])}}catch{}pt=o.id,kt()});document.getElementById("btn-anchor-loop").addEventListener("click",()=>{l.looping?m.setMode("pause"):m.setMode("anchor_loop")});document.getElementById("btn-add-memo").addEventListener("click",()=>{Kt()});document.getElementById("btn-zoom-in").addEventListener("click",()=>{ut(M().curPxPerSec*1.35)});document.getElementById("btn-zoom-out").addEventListener("click",()=>{ut(M().curPxPerSec/1.35)});document.getElementById("btn-zoom-fit").addEventListener("click",()=>{wt=!0,w()});async function Y(){const t=await m.getStatus();t&&(l=Dt(t),w())}async function Qt(){const t=l.mode==="Paused"||l.looping;await m.setMode("toggle_pause"),t&&j.focus(),await Y()}window.addEventListener("keydown",t=>{var a;const n=(a=t.target)==null?void 0:a.tagName;if(n==="TEXTAREA"||n==="INPUT"&&t.target.type!=="range"||t.metaKey||t.ctrlKey||t.altKey)return;const e=t.key.toLowerCase();if(e==="p"||t.key===" "&&t.shiftKey)t.preventDefault(),Qt();else if(t.key==="Enter"&&(l.mode==="Paused"||l.looping))t.preventDefault(),m.setMode("punchin"),j.focus();else if(e==="l"&&(l.mode==="Paused"||l.looping))t.preventDefault(),l.looping?m.setMode("pause"):m.setMode("anchor_loop");else if(e==="m")t.preventDefault(),Kt();else if(t.key==="Escape"&&N)t.preventDefault(),N=!1,nt(),S.hidden=!0,w();else if(e==="r")t.preventDefault(),m.setMode("rec"),j.focus();else if(t.key==="="||t.key==="+")t.preventDefault(),ut(M().curPxPerSec*1.3);else if(t.key==="-")t.preventDefault(),ut(M().curPxPerSec/1.3);else if(t.key===","||t.key==="["){t.preventDefault();const o=t.shiftKey?1:10;m.seek(Math.max(0,l.frame-o))}else if(t.key==="."||t.key==="]"){t.preventDefault();const o=t.shiftKey?1:10;m.seek(Math.min(l.len,l.frame+o))}});const _t=document.getElementById("tl-scroll"),k=document.getElementById("tl-tracks");let Tt=!1;function Zt(t){const{curPxPerSec:n}=M(),e=k.getBoundingClientRect(),a=Math.max(0,t-e.left),o=Math.round(a/n*60);m.seek(o)}const Q=document.getElementById("tl-loop-handle-left");let tt=!1,ht=120;Q.addEventListener("pointerdown",t=>{l.anchor<0||(t.stopPropagation(),tt=!0,ht=l.anchor+l.loopLen,C=l.anchor,W=l.loopLen,Q.classList.add("is-dragging"),Q.setPointerCapture(t.pointerId))});Q.addEventListener("pointermove",t=>{if(!tt)return;t.stopPropagation();const{curPxPerSec:n}=M(),e=k.getBoundingClientRect(),a=Math.max(0,t.clientX-e.left),o=Math.round(a/n*60),s=Math.max(0,ht-600),r=Math.max(0,ht-30),i=Math.max(s,Math.min(r,Math.round(o/6)*6)),d=Math.max(30,Math.min(600,ht-i));C=i,W=d,l={...l,anchor:i,frame:i,loopLen:d},w(),V=i,X=d,Rt(),Ft()});Q.addEventListener("pointerup",t=>{tt&&(t.stopPropagation(),tt=!1,Q.classList.remove("is-dragging"))});const Z=document.getElementById("tl-loop-handle");let mt=!1,W=120,Pt=!1,X=null;async function Ft(){if(Pt||X===null)return;const t=X;X=null,Pt=!0;try{await m.setLoopFrames(t)}finally{Pt=!1,X!==null&&Ft()}}function Pe(t){if(l.anchor<0)return;const{curPxPerSec:n}=M(),e=k.getBoundingClientRect(),a=Math.max(0,t-e.left),o=Math.round(a/n*60),s=Math.max(30,Math.min(600,o-l.anchor));W=Math.round(s/6)*6,l={...l,loopLen:W},w(),X=W,Ft()}Z.addEventListener("pointerdown",t=>{t.stopPropagation(),mt=!0,W=l.loopLen,Z.classList.add("is-dragging"),Z.setPointerCapture(t.pointerId)});Z.addEventListener("pointermove",t=>{mt&&(t.stopPropagation(),Pe(t.clientX))});Z.addEventListener("pointerup",t=>{mt&&(t.stopPropagation(),mt=!1,Z.classList.remove("is-dragging"))});const et=document.getElementById("tl-anchor-tag");let D=!1,Yt=0,te=0,C=0,It=!1,V=null;async function Rt(){if(It||V===null)return;const t=V;V=null,It=!0;try{await m.seek(t)}finally{It=!1,V!==null&&Rt()}}function ee(t){l.anchor<0||(D=!0,Yt=t.clientX,te=l.anchor,C=l.anchor,et.classList.add("is-dragging"),k.style.cursor="grabbing")}function ne(t){const{curPxPerSec:n}=M(),e=Math.round((t-Yt)/n*60);C=Math.max(0,Math.min(l.len,te+e)),l={...l,anchor:C,frame:C},w(),V=C,Rt()}function ae(){D=!1,et.classList.remove("is-dragging"),k.style.cursor=""}const oe=document.getElementById("tl-loop-play-btn");oe.addEventListener("pointerdown",t=>{t.stopPropagation()});oe.addEventListener("click",t=>{t.stopPropagation(),l.looping?m.setMode("pause"):m.setMode("anchor_loop"),Y()});et.addEventListener("pointerdown",t=>{l.anchor<0||t.target.closest(".tl-loop-play-btn")||(t.stopPropagation(),ee(t),et.setPointerCapture(t.pointerId))});et.addEventListener("pointermove",t=>{D&&(t.stopPropagation(),ne(t.clientX))});et.addEventListener("pointerup",t=>{D&&(t.stopPropagation(),ae())});k.addEventListener("pointerdown",t=>{if(t.target.closest(".tl-memo-pin, .tl-loop-handle, .tl-anchor-tag"))return;if((l.mode==="Paused"||l.looping)&&l.anchor>=0){const{curPxPerSec:e}=M(),a=k.getBoundingClientRect(),o=Math.round((t.clientX-a.left)/e*60);if(o>=l.anchor&&o<=l.anchor+l.loopLen){ee(t),k.setPointerCapture(t.pointerId);return}}Tt=!0,k.setPointerCapture(t.pointerId),Zt(t.clientX)});k.addEventListener("pointermove",t=>{if(D){ne(t.clientX);return}if(Tt){Zt(t.clientX);return}if((l.mode==="Paused"||l.looping)&&l.anchor>=0){const{curPxPerSec:e}=M(),a=k.getBoundingClientRect(),o=Math.round((t.clientX-a.left)/e*60);k.style.cursor=o>=l.anchor&&o<=l.anchor+l.loopLen?"grab":"pointer"}else k.style.cursor="pointer"});k.addEventListener("pointerup",()=>{if(D){ae();return}Tt=!1});_t.addEventListener("wheel",t=>{if(t.ctrlKey||t.metaKey){t.preventDefault();const n=Math.exp(-t.deltaY*.008);ut(M().curPxPerSec*n,t.clientX)}else Math.abs(t.deltaY)>Math.abs(t.deltaX)&&t.shiftKey&&(t.preventDefault(),_t.scrollLeft+=t.deltaY)},{passive:!1});async function Ie(){let t=!1;try{const o=await fetch("/api/meta"),s=o.headers.get("content-type")??"";o.ok&&s.includes("application/json")&&(t=!0,x={...Ht,...await o.json()})}catch{}ct=!t;const n=document.querySelector(".tb-brand");n&&(n.textContent=ct?`Flix_GE Game Live Editor — ${x.title}（お試しモード）`:`Flix_GE Game Live Editor — ${x.title}`);const e=document.getElementById("game-frame-wrap");if(e&&(e.style.aspectRatio=`${x.designWidth} / ${x.designHeight}`),t){try{const o=await fetch("/api/doc");o.ok&&(f={...Wt,...await o.json()})}catch{}try{const o=await fetch("/api/ai-memos");if(o.ok){const s=await o.json();Array.isArray(s)?b=s:(Array.isArray(s==null?void 0:s.inbox)&&(b=s.inbox),Array.isArray(s==null?void 0:s.archive)&&(B=s.archive),Array.isArray(s==null?void 0:s.activity)&&(dt=s.activity))}}catch{}try{const o=await fetch("/api/flows");if(o.ok){const s=await o.json();Array.isArray(s)&&s.length>0&&(R=s)}}catch{}window.setInterval(async()=>{var o;if(((o=document.activeElement)==null?void 0:o.tagName)!=="TEXTAREA")try{const[s,r]=await Promise.all([fetch("/api/ai-memos"),fetch("/api/flows")]);if(s.ok){const i=await s.json(),d=Array.isArray(i==null?void 0:i.inbox)?i.inbox:[],c=Array.isArray(i==null?void 0:i.archive)?i.archive:[],u=Array.isArray(i==null?void 0:i.activity)?i.activity:[];(JSON.stringify(d)!==JSON.stringify(b)||JSON.stringify(c)!==JSON.stringify(B)||JSON.stringify(u)!==JSON.stringify(dt))&&(b=d,B=c,dt=u,document.getElementById("memo-count").textContent=String(b.length),w(),L==="memos"&&A())}if(r.ok){const i=await r.json();Array.isArray(i)&&JSON.stringify(i)!==JSON.stringify(R)&&(R=i,kt())}}catch{}},2500)}kt(),document.getElementById("memo-count").textContent=String(b.length),A(),w();const a=document.getElementById("conn-pill");window.setInterval(async()=>{const o=await m.getStatus();o&&(Nt||(Nt=!0,a.textContent="WASM 接続中 · 即時反映",a.classList.add("is-connected"),m.patchDoc(f)),l=Dt(o),w())},140)}Ie();
