var ye=Object.defineProperty;var we=(t,e,n)=>e in t?ye(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var $t=(t,e,n)=>we(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(o){if(o.ep)return;o.ep=!0;const s=n(o);fetch(o.href,s)}})();let xe=1;class ke{constructor(e){$t(this,"iframe");$t(this,"pending",new Map);this.iframe=e,window.addEventListener("message",n=>{const a=n.data;if(!a||a.type!=="fge:demo-rd-reply")return;const o=this.pending.get(a.id);o&&(clearTimeout(o.timer),this.pending.delete(a.id),o.resolve(typeof a.text=="string"?a.text:null))})}request(e,n,a=1500){const o=this.iframe.contentWindow;if(!o)return Promise.resolve(null);const s=xe++,r=`${e} ${n}`;return new Promise(i=>{const d=window.setTimeout(()=>{this.pending.delete(s),i(null)},a);this.pending.set(s,{resolve:i,timer:d}),o.postMessage({type:"fge:demo-rd",id:s,raw:r},"*")})}async getStatus(){const e=await this.request("GET","/state?view=status",800);if(!e)return null;const n=e.indexOf("frame=");return n<0?null:e.slice(n).trim()}async getLiveObjects(){const e=await this.request("GET","/state?view=full",1e3);if(!e)return null;const n=e.indexOf("{");if(n<0)return null;try{const a=JSON.parse(e.slice(n));if(Array.isArray(a==null?void 0:a.objects))return a.objects}catch{}return null}async patchDoc(e){const n=new URLSearchParams;for(const[o,s]of Object.entries(e))s!==void 0&&n.set(o,String(s));const a=await this.request("POST",`/doc?${n.toString()}`,1200);return a!==null&&!a.startsWith("ERR")}async seek(e){const n=await this.request("POST",`/seek?frame=${Math.max(0,Math.round(e))}`,1200);return n!==null&&!n.startsWith("ERR")}async setLoopFrames(e){const n=await this.request("POST",`/loop?frames=${Math.max(30,Math.min(600,Math.round(e)))}`,1200);return n!==null&&!n.startsWith("ERR")}async loadFlow(e,n=0){const a=e.replace(/[^0-9:,]/g,""),o=await this.request("POST",`/load-flow?runs=${a}&seek=${Math.max(0,Math.round(n))}`,1800);return o!==null&&!o.startsWith("ERR")}async setMode(e){const n=await this.request("POST",`/mode?set=${e}`,1200);return n!==null&&!n.startsWith("ERR")}}const Kt={title:"ブロック崩し",designWidth:480,designHeight:640,resources:[],live:{events:{brick:{icon:"🧱",label:"破壊"},paddle:{icon:"🏓",label:"反射"},miss:{icon:"💀",label:"ミス",tone:"danger"},clear:{icon:"🏆",label:"クリア",tone:"success"}},objects:{ball:{label:"ボール",doc:"game",tab:"ball"},paddle:{label:"パドル",doc:"game",tab:"paddle"},brick:{label:"ブロック",doc:"game",tab:"stage"},stage:{label:"ステージ全体",doc:"game",tab:"stage"}}}};function Ee(t,e){var a,o;const n=(o=(a=t.live)==null?void 0:a.events)==null?void 0:o[e];return n&&n.icon?n:{icon:"⚡",label:e}}function Le(t,e){var n,a,o;return((o=(a=(n=t.live)==null?void 0:n.objects)==null?void 0:a[e])==null?void 0:o.tab)??null}const Xt={ballSpeed:340,ballRadius:8,paddleWidth:104,paddleSpeed:440,hitstopFrames:3,shakeStrength:5,brickLayout:"33333333/22222222/11111111/11111111/01100110",title:"BREAKOUT LIVE",hint:"Space / Enter / Click to Launch",quitPrompt:"Quit?  Enter: yes  /  Esc: no"},Gt=[{id:"combo_rally",name:"🔥 連撃ラリー（AI検証フロー）",description:"ボール発射から左右へ追いかけて連続反射・ブロック破壊を確認するフロー",seekFrame:45,steps:[{input:"launch",frames:2},{input:"idle",frames:38},{input:"right",frames:30},{input:"idle",frames:25},{input:"left",frames:45},{input:"idle",frames:35},{input:"right",frames:42},{input:"idle",frames:60}]},{id:"miss_check",name:"💀 ミス直前チェック（AI検証フロー）",description:"ボールを打ち返さずにミス演出と残機減少を確認するフロー",seekFrame:85,steps:[{input:"launch",frames:2},{input:"left",frames:45},{input:"idle",frames:140}]}];function Me(t){switch(t){case"left":return 1;case"right":return 2;case"launch":return 4;case"left+launch":return 5;case"right+launch":return 6;default:return 0}}function $e(t){return t.filter(e=>e.frames>0).map(e=>`${Me(e.input)}:${Math.round(e.frames)}`).join(",")}function Se(t,e){const n=[];let a=0;const o=[...t].sort((s,r)=>s.start-r.start);for(const s of o){s.start>a&&n.push({input:"idle",frames:s.start-a});const r=Math.max(1,s.end-s.start),i=s.dir==="L"?"left":s.dir==="R"?"right":"launch";n.push({input:i,frames:r}),a=Math.max(a,s.end)}return e>a&&n.push({input:"idle",frames:e-a}),n}function Ut(t){const e=new Map;for(const c of t.trim().split(/\s+/)){const u=c.indexOf("=");u>0&&e.set(c.slice(0,u),c.slice(u+1))}const n=(c,u=0)=>{const b=Number(e.get(c));return Number.isFinite(b)?b:u},a=e.get("mode")??"Live",o=a==="FreePlay"||a==="Paused"||a==="Replay"||a==="PunchIn"?a:"Live",s=[],r=e.get("events")??"";if(r)for(const c of r.split(",")){const[u,b]=c.split(":"),E=Number(u);Number.isFinite(E)&&b&&s.push({frame:E,kind:b})}const i=[],d=e.get("inputs")??"";if(d)for(const c of d.split(",")){const[u,b]=c.split(":");if(!u||b!=="L"&&b!=="R"&&b!=="F")continue;const[E,P]=u.split("-"),T=Number(E),g=Number(P);Number.isFinite(T)&&Number.isFinite(g)&&i.push({start:T,end:g,dir:b})}return{frame:n("frame"),len:n("len"),mode:o,score:n("score"),combo:n("combo"),lives:n("lives",3),screen:e.get("screen")??"Ready",canRevert:e.get("canRevert")==="true",anchor:n("anchor",-1),looping:e.get("looping")==="true",loopLen:n("loopLen",120),bx:n("bx",240),by:n("by",560),px:n("px",240),events:s,inputs:i}}function Tt(t){return t.split("/").filter(e=>e.length>0).map(e=>Array.from(e).map(n=>{const a=Number(n);return a>=1&&a<=3?a:0}))}function Pe(t){return t.map(e=>e.map(n=>String(Math.max(0,Math.min(3,Math.round(n))))).join("")).join("/")}function j(t){const e=Math.max(0,t)/60,n=Math.floor(e/60),a=e-n*60;return`${n}:${a<10?"0":""}${a.toFixed(2)}`}function Ie(t,e,n,a=480,o=640){for(const s of n)if(t>=s.x&&t<=s.x+s.w&&e>=s.y&&e<=s.y+s.h)return s;return{id:"stage",kind:"stage",label:"🎬 ステージ全体",x:10,y:44,w:a-20,h:o-54}}function Be(t,e,n,a){const o=Math.max(18,n.ballRadius+10),s=t-a.bx,r=e-a.by;if(s*s+r*r<=o*o){const g=Math.max(24,n.ballRadius*2+8);return{kind:"ball",label:"⚪ ボール",x:a.bx-g/2,y:a.by-g/2,w:g,h:g}}const i=n.paddleWidth,d=14,c=584;if(Math.abs(t-a.px)<=i/2+8&&Math.abs(e-c)<=d/2+10)return{kind:"paddle",label:"▬ パドル",x:a.px-i/2-4,y:c-d/2-4,w:i+8,h:d+8};const u=Tt(n.brickLayout),b=24,E=82,P=6,T=22;for(let g=0;g<u.length;g++){const J=u[g],_=Math.max(1,J.length),H=(480-b*2-P*(_-1))/_;for(let D=0;D<J.length;D++){const Q=J[D];if(Q<=0)continue;const Y=b+D*(H+P),ct=E+g*(T+P);if(t>=Y-2&&t<=Y+H+2&&e>=ct-2&&e<=ct+T+2)return{kind:"brick",label:`🧱 ブロック (${g+1}行${D+1}列 · HP${Q})`,x:Y-2,y:ct-2,w:H+4,h:T+4,row:g,col:D,hp:Q}}}return{kind:"stage",label:`🗺 ステージ (${Math.round(t)}, ${Math.round(e)})`,x:t-14,y:e-14,w:28,h:28}}const Dt={standard:{label:"標準",layout:"33333333/22222222/11111111/11111111/01100110"},arch:{label:"アーチ",layout:"33333333/32000023/32011023/21000012/10000001"},pyramid:{label:"ピラミッド",layout:"00033000/00322300/03211230/32111123/11111111"},fortress:{label:"高耐久の壁",layout:"33333333/33333333/22200222/11100111/00111100"}},Wt={crisp:{label:"軽快",hitstopFrames:1,shakeStrength:2},standard:{label:"標準",hitstopFrames:3,shakeStrength:5},juicy:{label:"爽快ド派手",hitstopFrames:6,shakeStrength:12}};let f={...Xt},x={...Kt},mt=!1,gt="",Ft=[],v=[],F=[],ut=[],M=[...Gt],I="live";var Jt;let K=((Jt=Gt[0])==null?void 0:Jt.id)??"",et="inbox",$="ball",pt=!1,zt=!1,l={frame:0,len:0,mode:"Live",score:0,combo:0,lives:3,screen:"Ready",canRevert:!1,anchor:-1,looping:!1,loopLen:120,bx:240,by:560,px:240,events:[],inputs:[]};const Ae=document.getElementById("app");Ae.innerHTML=`
  <div class="app">
    <header class="topbar">
      <div class="tb-left">
        <span class="conn-dot" id="conn-pill" title="WASM 起動待ち..."></span>
        <span class="tb-brand">ブロック崩し</span>
        <span class="mode-pill is-play" id="mode-pill" title="動かすと自動で記録が始まります">● 待機</span>
      </div>
      <div class="tb-right">
        <div class="source-switch" role="tablist" aria-label="入力ソース切替">
          <button type="button" class="source-tab is-live active" id="btn-src-live">🎮 リアルタイム</button>
          <button type="button" class="source-tab is-flow" id="btn-src-flow">📼 フロー再生</button>
        </div>
        <div class="tb-flow-controls" id="tb-live-actions">
          <button type="button" class="btn" id="btn-save-flow" style="padding:5px 10px;font-size:11.5px;" title="今のプレイをフローとして保存">💾 フロー保存</button>
        </div>
        <div class="tb-flow-controls" id="tb-flow-picker" hidden>
          <select class="tl-flow-select" id="sel-flow" aria-label="再生するフローを選択"></select>
        </div>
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
          <div class="canvas-tool-rail" role="toolbar" aria-label="キャンバスツール">
            <button type="button" class="canvas-tool-btn active" id="btn-tool-play" title="操作・通常ツール (Esc)">
              <span class="tool-ico">🎮</span>
              <span class="tool-lbl">操作</span>
            </button>
            <button type="button" class="canvas-tool-btn is-memo" id="btn-add-memo" title="オブジェクトを選んでAIメモを貼る (M)">
              <span class="tool-ico">✨</span>
              <span class="tool-lbl">AIメモ</span>
            </button>
          </div>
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
          <button type="button" class="doc-tab" data-tab="memos">✨ AIメモ<span class="doc-tab-badge" id="memo-count" hidden>0</span></button>
          <button type="button" class="doc-tab active" data-tab="ball">⚪ ボール</button>
          <button type="button" class="doc-tab" data-tab="paddle">▬ パドル</button>
          <button type="button" class="doc-tab" data-tab="feel">💥 手触り</button>
          <button type="button" class="doc-tab" data-tab="stage">🧱 ステージ</button>
        </div>
        <div class="inspector-body" id="inspector-body"></div>
      </aside>
    </div>

    <section class="timeline" id="timeline-section">
      <div class="tl-bar">
        <div class="tl-controls">
          <button type="button" class="btn btn-primary" id="btn-main-mode">⏸ 止めて調整<kbd class="kbd">P</kbd></button>
          <button type="button" class="btn btn-emerald" id="btn-anchor-loop" disabled>🔁 ループ区間<kbd class="kbd">L</kbd></button>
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
`;const B=document.getElementById("game-iframe"),m=new ke(B),q=document.getElementById("pick-overlay"),L=document.getElementById("pick-hover"),Te=document.getElementById("pick-hover-label"),Vt=document.getElementById("pick-hint-pill"),St=document.getElementById("world-memo-pins"),X=document.getElementById("memo-popover"),Fe=document.getElementById("memo-pop-title"),Re=document.getElementById("memo-pop-time"),xt=document.getElementById("memo-pop-text");let kt=null,O=!1,z=!1;function Zt(t,e){const n=q.getBoundingClientRect(),a=(t-n.left)/Math.max(1,n.width)*x.designWidth,o=(e-n.top)/Math.max(1,n.height)*x.designHeight;return{x:a,y:o}}function Qt(t){L.hidden=!1,L.style.left=`${t.x/x.designWidth*100}%`,L.style.top=`${t.y/x.designHeight*100}%`,L.style.width=`${t.w/x.designWidth*100}%`,L.style.height=`${t.h/x.designHeight*100}%`,Te.textContent=t.label}function Yt(t,e){return Ft.length>0?Ie(t,e,Ft,x.designWidth,x.designHeight):Be(t,e,f,l)}async function je(){const t=await m.getLiveObjects();t&&(Ft=t)}function V(){X.hidden=!0,kt=null}function Oe(t){kt=t,Qt(t),Fe.textContent=`✨ ${t.label}`,Re.textContent=j(l.frame),xt.value="",X.hidden=!1,Vt.hidden=!0;const e=q.getBoundingClientRect(),n=(t.x+t.w/2)/480*e.width,a=(t.y+t.h)/640*e.height+10,o=Math.max(10,Math.min(e.width-258,n-124)),s=a+145>e.height?Math.max(10,t.y/640*e.height-150):a;X.style.left=`${o}px`,X.style.top=`${s}px`,window.setTimeout(()=>xt.focus(),0)}async function te(){const t=l.mode==="Paused"&&!l.looping;if(t&&O){O=!1,V(),L.hidden=!0,y();return}t||(await m.setMode("pause"),await C()),await je(),O=!0,y()}function Ce(t){if(!t){St.innerHTML="";return}const e=v.filter(n=>n.target);St.innerHTML=e.map(n=>{const a=n.target,o=(a.x+a.w/2)/480*100,s=(a.y+a.h/2)/640*100;return`<button type="button" class="world-memo-pin" data-world-memo="${n.id}" style="left:${o}%;top:${s}%" title="${h(a.label)}: ${h(n.text)}">✨</button>`}).join(""),St.querySelectorAll(".world-memo-pin").forEach(n=>{n.addEventListener("click",a=>{a.stopPropagation();const o=v.find(s=>s.id===n.dataset.worldMemo);o&&(m.seek(o.frame),$="memos",vt())})})}q.addEventListener("pointermove",t=>{if(!q.classList.contains("is-active")||!X.hidden||t.target.closest(".memo-popover, .world-memo-pin"))return;const e=Zt(t.clientX,t.clientY);Qt(Yt(e.x,e.y))});q.addEventListener("pointerleave",()=>{X.hidden&&(L.hidden=!0)});q.addEventListener("click",t=>{if(!q.classList.contains("is-active")||t.target.closest(".memo-popover, .world-memo-pin"))return;const e=Zt(t.clientX,t.clientY),n=Yt(e.x,e.y),a=Le(x,n.kind);(a==="ball"||a==="paddle"||a==="feel"||a==="stage")&&($=a),vt(),Oe(n)});document.getElementById("btn-pop-cancel").addEventListener("click",t=>{t.stopPropagation(),V(),L.hidden=!0});function ee(){if(!kt)return;const t=xt.value.trim(),e=kt;V(),L.hidden=!0,O=!1,ae(e,t),y()}document.getElementById("btn-pop-save").addEventListener("click",t=>{t.stopPropagation(),ee()});xt.addEventListener("keydown",t=>{(t.metaKey||t.ctrlKey)&&t.key==="Enter"?(t.preventDefault(),ee()):t.key==="Escape"&&(t.preventDefault(),V(),L.hidden=!0)});let Pt=null,It=!1,at=null;async function ne(){if(It||!at)return;const t=at;at=null,It=!0;try{await m.patchDoc(t)}finally{It=!1,at&&ne()}}function N(t){if(f={...f,...t},at={...at??{},...t},ne(),pt){const e=document.getElementById("raw-json-pre");e&&(e.textContent=JSON.stringify(f,null,2))}Pt&&clearTimeout(Pt),mt||(Pt=window.setTimeout(()=>{fetch("/api/doc",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(f)}).catch(()=>{})},300))}function Rt(){const t=document.getElementById("memo-count");t&&(t.textContent=String(v.length),t.hidden=v.length===0)}async function yt(){Rt(),y(),$==="memos"&&R(),mt||await fetch("/api/ai-memos",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({inbox:v,archive:F})}).catch(()=>{})}function ae(t,e){const n=l.frame,a=l.events.find(r=>Math.abs(r.frame-n)<=18),o=(t==null?void 0:t.kind)==="ball"?"ボールの反射や残像をもっと気持ちよくして":(t==null?void 0:t.kind)==="paddle"?"パドルの端で打ったときの角度変化を強くして":(t==null?void 0:t.kind)==="brick"?"このブロックを壊したときに周囲へエフェクトを出して":(a==null?void 0:a.kind)==="brick"?"ブロック破壊時にパーティクルと効果音を強化して":"このタイミングの動きをもっと気持ちよく調整して",s={id:`m_${Date.now()}`,frame:n,text:(e==null?void 0:e.trim())||o,target:t,createdAt:new Date().toISOString()};v=[...v,s].sort((r,i)=>r.frame-i.frame),$="memos",vt(),yt()}function vt(){document.querySelectorAll("#doc-tabs .doc-tab").forEach(t=>{t.classList.toggle("active",t.dataset.tab===$)}),R(),y()}function R(){var n,a,o,s;const t=document.getElementById("inspector-body");if($==="ball"){const r=(f.ballSpeed-100)/620,i=Math.round(44+r*120);t.innerHTML=`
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
    `,nt("in-ballSpeed","v-ballSpeed",d=>{N({ballSpeed:d});const c=(d-100)/620,u=Math.round(44+c*120),b=document.getElementById("ball-prev-arrow");b&&(b.setAttribute("x2",String(80+u)),b.setAttribute("y2",String(Math.max(14,62-u*.45))))}),nt("in-ballRadius","v-ballRadius",d=>{var c;N({ballRadius:d}),(c=document.getElementById("ball-prev-circle"))==null||c.setAttribute("r",String(d))})}else if($==="paddle"){const r=Math.round(f.paddleWidth/220*240);t.innerHTML=`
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
    `,nt("in-paddleWidth","v-paddleWidth",i=>{N({paddleWidth:i});const d=document.getElementById("paddle-prev-bar");d&&(d.style.width=`${Math.round(i/220*240)}px`)}),nt("in-paddleSpeed","v-paddleSpeed",i=>N({paddleSpeed:i}))}else if($==="feel")t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>手触り・演出（feel）</span>
          <span class="card-tag">プリセット切替</span>
        </div>
        <div class="preset-row">
          ${Object.entries(Wt).map(([r,i])=>`<button type="button" class="btn" data-feel-preset="${r}">${i.label}</button>`).join("")}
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
    `,t.querySelectorAll("[data-feel-preset]").forEach(r=>{r.addEventListener("click",()=>{const i=Wt[r.dataset.feelPreset];i&&(N({hitstopFrames:i.hitstopFrames,shakeStrength:i.shakeStrength}),R())})}),nt("in-hitstop","v-hitstop",r=>N({hitstopFrames:Math.round(r)})),nt("in-shake","v-shake",r=>N({shakeStrength:r}));else if($==="stage"){const r=Tt(f.brickLayout);t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>ステージ配置（クリックで塗り替え）</span>
          <span class="card-tag">2D グリッドUI</span>
        </div>
        <div class="preset-row">
          ${Object.entries(Dt).map(([i,d])=>`<button type="button" class="btn" data-stage-preset="${i}">${d.label}</button>`).join("")}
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
    `,t.querySelectorAll("[data-stage-preset]").forEach(i=>{i.addEventListener("click",()=>{const d=Dt[i.dataset.stagePreset];d&&(N({brickLayout:d.layout}),R())})}),t.querySelectorAll(".brick-cell").forEach(i=>{i.addEventListener("click",()=>{const d=Number(i.dataset.r),c=Number(i.dataset.c),u=Tt(f.brickLayout);u[d][c]=(u[d][c]+1)%4,N({brickLayout:Pe(u)}),R()})})}else{t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <div class="memo-subtabs">
            <button type="button" class="memo-subtab ${et==="inbox"?"active":""}" data-memo-view="inbox">未処理（${v.length}）</button>
            <button type="button" class="memo-subtab ${et==="archive"?"active":""}" data-memo-view="archive">アーカイブ（${F.length}）</button>
          </div>
          <button type="button" class="btn btn-amber" id="btn-memo-add-inline">＋ 今（${j(l.frame)}）に追加</button>
        </div>
        ${et==="inbox"&&v.length>0?`<div class="ai-cue-box">
                <div class="ai-cue-label">「AIメモを見て」と伝えるだけで、あなたの指示に従ってAIが反映を行います。</div>
                <div class="ai-cue-row">
                  <input type="text" class="ai-cue-input" id="in-ai-cue" value="AIメモを見て" readonly aria-label="AIへの指示文" />
                  <button type="button" class="btn btn-emerald" id="btn-copy-short-cue" style="padding:5px 11px;font-size:11.5px;flex-shrink:0;">📋 コピー</button>
                </div>
                ${gt?`<p class="ai-send-feedback">${h(gt)}</p>`:""}
              </div>`:""}
        <div class="memo-list">
          ${et==="inbox"?v.length===0?'<p style="margin:0;font-size:12px;color:var(--muted);">未処理の AIメモはありません。ゲーム画面でオブジェクトを選んで「✨ AIメモ」を貼るとここに溜まります。</p>':v.map(i=>`
                    <div class="memo-item" data-memo-id="${i.id}">
                      <div class="memo-item-head">
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;">
                          <button type="button" class="btn" data-jump-frame="${i.frame}" style="padding:2px 8px;font-size:11px;">▶ ${j(i.frame)}</button>
                          ${i.target?`<span class="memo-target-chip">🎯 ${h(i.target.label)} <span class="memo-target-coords">(${Math.round(i.target.x)}, ${Math.round(i.target.y)})</span></span>`:""}
                        </div>
                        <button type="button" class="btn btn-danger btn-icon-trash" data-del-memo="${i.id}" title="削除" aria-label="削除">
                          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                        </button>
                      </div>
                      <textarea data-edit-memo="${i.id}">${h(i.text)}</textarea>
                    </div>
                  `).join(""):F.length===0?'<p style="margin:0;font-size:12px;color:var(--muted);">処理済みのアーカイブはまだありません。AI が対応を終えるとここへ記録されます。</p>':F.map(i=>`
                    <div class="memo-item" data-archive-id="${i.id}">
                      <div class="memo-item-head">
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;">
                          <button type="button" class="btn" data-jump-frame="${i.frame}" style="padding:2px 8px;font-size:11px;">▶ ${j(i.frame)}</button>
                          ${i.target?`<span class="memo-target-chip">🎯 ${h(i.target.label)} <span class="memo-target-coords">(${Math.round(i.target.x)}, ${Math.round(i.target.y)})</span></span>`:""}
                        </div>
                        <button type="button" class="btn" data-restore-memo="${i.id}" style="padding:2px 8px;font-size:11px;">↩ 未処理へ戻す</button>
                      </div>
                      <p style="margin:4px 0 0;font-size:12px;color:#e2e8f0;">${h(i.text)}</p>
                      ${i.summary?`<p class="memo-archive-summary">✓ ${h(i.summary)}</p>`:""}
                    </div>
                  `).join("")}
        </div>
        <div class="ai-activity-box">
          <div class="ai-activity-title">🤖 AI の対応ログ</div>
          ${ut.length===0?'<p style="margin:0;font-size:11px;color:var(--muted);">まだログはありません。AI に「AIメモを見て」と伝えると、確認・反映の履歴がここに出ます。</p>':`<div class="ai-activity-list">
                  ${ut.slice(0,10).map(i=>{const d=i.kind==="read"?"👀":i.kind==="applied"?"✅":"📦",c=i.at?i.at.slice(11,16):"";return`<div class="ai-activity-item"><span class="ai-activity-time">${h(c)}</span><span>${d} ${h(i.message)}</span></div>`}).join("")}
                </div>`}
        </div>
      </div>
    `,t.querySelectorAll("[data-memo-view]").forEach(i=>{i.addEventListener("click",()=>{et=i.dataset.memoView,gt="",R()})});const r=async()=>{gt=await Ne("AIメモを見て")?"✓ 「AIメモを見て」をコピーしました":"コピーに失敗しました",R()};(n=document.getElementById("btn-copy-short-cue"))==null||n.addEventListener("click",()=>void r()),(a=document.getElementById("in-ai-cue"))==null||a.addEventListener("click",i=>{i.target.select(),r()}),t.querySelectorAll("[data-restore-memo]").forEach(i=>{i.addEventListener("click",()=>{const d=i.dataset.restoreMemo,c=F.find(P=>P.id===d);if(!c)return;const{archivedAt:u,summary:b,...E}=c;F=F.filter(P=>P.id!==d),v=[E,...v],et="inbox",yt()})}),(o=document.getElementById("btn-memo-add-inline"))==null||o.addEventListener("click",()=>ae()),t.querySelectorAll("[data-jump-frame]").forEach(i=>{i.addEventListener("click",()=>void m.seek(Number(i.dataset.jumpFrame)))}),t.querySelectorAll("[data-del-memo]").forEach(i=>{i.addEventListener("click",()=>{v=v.filter(d=>d.id!==i.dataset.delMemo),yt()})}),t.querySelectorAll("[data-edit-memo]").forEach(i=>{i.addEventListener("change",()=>{const d=i.dataset.editMemo;v=v.map(c=>c.id===d?{...c,text:i.value}:c),yt()})})}const e=document.createElement("div");e.className="card",e.innerHTML=`
    <div class="card-head">
      <span style="font-size:12px;color:var(--muted);">breakout.game.json（裏側の JsonDoc）</span>
      <button type="button" class="btn" id="btn-toggle-json" style="padding:3px 9px;font-size:11px;">${pt?"閉じる":"JSONを見る"}</button>
    </div>
    ${pt?`<pre class="json-preview" id="raw-json-pre">${h(JSON.stringify(f,null,2))}</pre>`:""}
  `,t.appendChild(e),(s=document.getElementById("btn-toggle-json"))==null||s.addEventListener("click",()=>{pt=!pt,R()})}function nt(t,e,n){const a=document.getElementById(t),o=document.getElementById(e);a&&a.addEventListener("input",()=>{const s=Number(a.value);o&&(o.textContent=String(s)),n(s)})}async function Ne(t){var e;try{if((e=navigator.clipboard)!=null&&e.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{const n=document.createElement("textarea");n.value=t,n.setAttribute("readonly",""),n.style.position="fixed",n.style.left="-9999px",n.style.top="0",document.body.appendChild(n),n.focus(),n.select();const a=document.execCommand("copy");return document.body.removeChild(n),a}catch{return!1}}function h(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}let Et=100,Lt=!0;function S(){const t=document.getElementById("tl-scroll"),e=Math.max(320,t.clientWidth),n=Math.max(120,l.len,l.frame,l.anchor>=0?l.anchor+l.loopLen+30:0),a=n/60,o=Lt?e/a:Et,s=Math.max(e,Math.round(a*o));return{maxFrames:n,totalWidth:s,curPxPerSec:o}}function ft(t,e){const n=document.getElementById("tl-scroll"),a=S(),o=Math.max(30,Math.min(480,t));let s=l.frame/60,r=n.clientWidth*.5;if(e!==void 0){const i=n.getBoundingClientRect();r=Math.max(0,Math.min(i.width,e-i.left)),s=(n.scrollLeft+r)/a.curPxPerSec}Lt=!1,Et=o,y(),n.scrollLeft=Math.max(0,s*Et-r)}function y(){const{maxFrames:t,totalWidth:e,curPxPerSec:n}=S(),a=p=>p/60*n;document.getElementById("st-score").textContent=String(l.score),document.getElementById("st-combo").textContent=String(l.combo),document.getElementById("st-mode").textContent=l.mode;const o=l.mode==="Paused"||l.looping,s=document.getElementById("mode-pill");s.className=o?"mode-pill is-tune":"mode-pill is-play";const r=l.mode==="Replay"&&!l.looping,i=!o&&!r&&l.len===0;s.textContent=l.looping?"🔁 ループ":r?"▶ 再生中":o?"⏸ 調整中":i?"● 待機":"● 記録中",s.title=l.looping?"ループ区間を再生中":r?"フローを全体再生中":o?"一時停止して軌道プレビュー・パラメータ調整中":i?"録画待機中（キーを動かすと自動記録開始）":"プレイ操作をタイムラインへ自動記録中",B.classList.toggle("is-tune",o),B.classList.toggle("is-play",!o),document.getElementById("timeline-section").classList.toggle("is-tune",o);const d=l.mode==="Paused"&&!l.looping;d||(O=!1);const c=d&&O;q.classList.toggle("is-active",c),B.classList.toggle("is-pick",c),Vt.hidden=!c||!X.hidden,c||(L.hidden=!0,V());const u=document.getElementById("btn-add-memo"),b=document.getElementById("btn-tool-play");u.classList.toggle("active",c),b==null||b.classList.toggle("active",!c),Ce(d&&(O||$==="memos"));const E=document.getElementById("btn-main-mode");if(I==="flow"){const p=l.mode==="Replay"&&!l.looping;E.className=p?"btn btn-primary":"btn btn-tune",E.innerHTML=p?'⏸ 一時停止<kbd class="kbd">P</kbd>':'▶ フロー再生<kbd class="kbd">P</kbd>'}else E.className=o?"btn btn-tune":"btn btn-primary",E.innerHTML=o?'🎮 ここから遊ぶ<kbd class="kbd">P</kbd>':'⏸ 止めて調整<kbd class="kbd">P</kbd>';const P=l.anchor>=0;!o&&!l.looping&&(z=!1);const T=o&&P&&(z||l.looping),g=document.getElementById("btn-anchor-loop");g.disabled=!o||!P,g.className=T?"btn btn-emerald-active":"btn btn-emerald",g.innerHTML=T?'✕ ループ解除<kbd class="kbd">L</kbd>':'🔁 ループ区間<kbd class="kbd">L</kbd>';const J=document.getElementById("tl-anchor-frozen"),_=document.getElementById("tl-anchor-loop"),H=document.getElementById("tl-anchor-tag");if(T){const p=Z||rt?W:l.anchor,A=bt||rt?G:l.loopLen,w=a(p),tt=Math.max(16,a(p+A)-w),ht=(A/60).toFixed(1);J.hidden=!1,J.style.width=`${w}px`,_.hidden=!1,_.style.left=`${w}px`,_.style.width=`${tt}px`,H.hidden=!1,H.style.left=`${w+tt/2}px`;const Mt=document.getElementById("tl-loop-play-btn"),ge=document.getElementById("tl-anchor-tag-label");Mt.textContent=l.looping?"⏹":"▶",Mt.classList.toggle("is-playing",l.looping),Mt.title=l.looping?"ループ再生を停止 (L)":"この区間をループ再生 (L)",ge.textContent=l.looping?`ループ再生中 ${ht}s ⇄`:`ループ区間 ${ht}s ⇄`,H.title="ドラッグで区間ごと移動 ／ ▶ボタンでループ再生"}else J.hidden=!0,_.hidden=!0,H.hidden=!0;document.getElementById("tl-time").textContent=`${j(l.frame)} / ${j(l.len)}`,document.getElementById("tl-zoom-val").textContent=Lt?"全体":`${Math.round(Et/100*100)}%`;const D=document.getElementById("tl-tracks");D.style.width=`${e}px`;const Q=document.getElementById("tl-playhead");Q.style.left=`${a(l.frame)}px`,Q.classList.toggle("is-tune",o);const Y=n>=220?.5:n>=100?1:n>=55?2:5,ct=t/60,be=document.getElementById("tl-ruler"),Nt=[];for(let p=0;p<=ct+.001;p+=Y){const A=p*n,w=Y<1?`${p.toFixed(1)}s`:j(Math.round(p*60)).replace(/\.00$/,"");Nt.push(`<div class="tl-ruler-tick" style="left:${A}px">${w}</div>`)}be.innerHTML=Nt.join("");const ve=document.getElementById("tl-inputs");ve.innerHTML=l.inputs.map(p=>{const A=a(p.start),w=Math.max(10,a(p.end)-A),tt=p.dir==="L"?"←":p.dir==="R"?"→":"発射";return`<div class="${p.dir==="F"?"tl-span is-launch":"tl-span"}" style="left:${A}px;width:${w}px">${tt}</div>`}).join("");const he=document.getElementById("tl-events");he.innerHTML=l.events.map(p=>{const A=a(p.frame),w=Ee(x,p.kind),tt=w.tone==="danger"?`${w.icon} ${w.label}`:w.icon;return`<div class="${w.tone==="danger"?"tl-ev is-miss":"tl-ev"}" style="left:${A}px" title="${h(w.label)} (${h(p.kind)}) @ ${j(p.frame)}">${h(tt)}</div>`}).join("");const Ht=document.getElementById("tl-memos");Ht.innerHTML=v.map(p=>`<button type="button" class="tl-memo-pin" data-pin-frame="${p.frame}" style="left:${a(p.frame)}px" title="${h(p.text)}">✨ ${p.target?h(p.target.label.split(" ")[0])+" ":""}${h(p.text)}</button>`).join(""),Ht.querySelectorAll(".tl-memo-pin").forEach(p=>{p.addEventListener("click",A=>{A.stopPropagation(),m.seek(Number(p.dataset.pinFrame)),$="memos",vt()})})}document.querySelectorAll("#doc-tabs .doc-tab").forEach(t=>{t.addEventListener("click",()=>{$=t.dataset.tab,vt()})});document.getElementById("btn-main-mode").addEventListener("click",()=>{le()});document.getElementById("btn-rec").addEventListener("click",async()=>{if(I==="flow"){await m.seek(0),await C();return}I="live",U(),await m.setMode("rec"),await C(),B.focus()});function U(){const t=document.getElementById("btn-src-live"),e=document.getElementById("btn-src-flow"),n=document.getElementById("tb-live-actions"),a=document.getElementById("tb-flow-picker");t==null||t.classList.toggle("active",I==="live"),e==null||e.classList.toggle("active",I==="flow"),n&&(n.hidden=I!=="live"),a&&(a.hidden=I!=="flow");const o=document.getElementById("sel-flow");o&&(!M.some(s=>s.id===K)&&M.length>0&&(K=M[0].id),o.innerHTML=M.map(s=>`<option value="${h(s.id)}" ${K===s.id?"selected":""}>${h(s.name)}</option>`).join(""))}async function oe(){var t,e,n;try{const a=(t=B.contentDocument)==null?void 0:t.getElementById("fge-start");a&&window.getComputedStyle(a).display!=="none"&&(a.click(),(n=(e=B.contentDocument)==null?void 0:e.body)==null||n.click(),await new Promise(o=>window.setTimeout(o,220)))}catch{}}async function ie(){const t=M.find(n=>n.id===K)??M[0];if(!t)return;K=t.id,z=!1,await oe();const e=$e(t.steps);await m.loadFlow(e,t.seekFrame??0),await C()}document.getElementById("btn-src-live").addEventListener("click",async()=>{I="live",U(),await m.setMode("rec"),await C(),B.focus()});document.getElementById("btn-src-flow").addEventListener("click",async()=>{I="flow",U(),await ie()});document.getElementById("sel-flow").addEventListener("change",async t=>{K=t.target.value,I="flow",U(),await ie()});document.getElementById("btn-save-flow").addEventListener("click",async()=>{if(l.len<=0)return;const t=`自分のプレイ (${j(l.len)})`,e=window.prompt("このプレイをフローとして保存します。名前を入力してください：",t);if(!e||!e.trim())return;const n=Se(l.inputs,l.len),o={id:`play_${Date.now()}`,name:e.trim(),description:`エディタから保存（${j(l.len)}）`,seekFrame:Math.max(0,l.anchor>=0?l.anchor:Math.min(30,l.len)),steps:n};if(mt)M=[...M,o];else try{const s=await fetch("/api/flows",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(o)});if(s.ok){const r=await s.json();r!=null&&r.flow&&(M=[...M,r.flow])}}catch{}K=o.id,I="flow",U()});async function se(){z||l.looping?(z=!1,l.looping&&await m.setMode("pause"),await C()):(z=!0,await m.setMode("anchor_loop"),await C())}document.getElementById("btn-anchor-loop").addEventListener("click",()=>{se()});var _t;(_t=document.getElementById("btn-tool-play"))==null||_t.addEventListener("click",()=>{O=!1,V(),L.hidden=!0,y(),B.focus()});document.getElementById("btn-add-memo").addEventListener("click",()=>{te()});document.getElementById("btn-zoom-in").addEventListener("click",()=>{ft(S().curPxPerSec*1.35)});document.getElementById("btn-zoom-out").addEventListener("click",()=>{ft(S().curPxPerSec/1.35)});document.getElementById("btn-zoom-fit").addEventListener("click",()=>{Lt=!0,y()});async function C(){const t=await m.getStatus();t&&(l=Ut(t),y())}async function le(){if(I==="flow"){l.mode==="Replay"&&!l.looping?await m.setMode("pause"):(await oe(),await m.setMode("replay")),await C();return}const t=l.mode==="Paused"||l.looping;await m.setMode("toggle_pause"),t&&B.focus(),await C()}window.addEventListener("keydown",t=>{var a;const e=(a=t.target)==null?void 0:a.tagName;if(e==="TEXTAREA"||e==="INPUT"&&t.target.type!=="range"||t.metaKey||t.ctrlKey||t.altKey)return;const n=t.key.toLowerCase();if(n==="p"||t.key===" "&&t.shiftKey)t.preventDefault(),le();else if(t.key==="Enter"&&(l.mode==="Paused"||l.looping))t.preventDefault(),m.setMode("punchin"),B.focus();else if(n==="l"&&(l.mode==="Paused"||l.looping))t.preventDefault(),se();else if(n==="m")t.preventDefault(),te();else if(t.key==="Escape"&&O)t.preventDefault(),O=!1,V(),L.hidden=!0,y();else if(n==="r")t.preventDefault(),m.setMode("rec"),B.focus();else if(t.key==="="||t.key==="+")t.preventDefault(),ft(S().curPxPerSec*1.3);else if(t.key==="-")t.preventDefault(),ft(S().curPxPerSec/1.3);else if(t.key===","||t.key==="["){t.preventDefault();const o=t.shiftKey?1:10;m.seek(Math.max(0,l.frame-o))}else if(t.key==="."||t.key==="]"){t.preventDefault();const o=t.shiftKey?1:10;m.seek(Math.min(l.len,l.frame+o))}});const qt=document.getElementById("tl-scroll"),k=document.getElementById("tl-tracks");let jt=!1;function re(t){const{curPxPerSec:e}=S(),n=k.getBoundingClientRect(),a=Math.max(0,t-n.left),o=Math.round(a/e*60);m.seek(o)}const st=document.getElementById("tl-loop-handle-left");let rt=!1,wt=120;st.addEventListener("pointerdown",t=>{l.anchor<0||(t.stopPropagation(),rt=!0,wt=l.anchor+l.loopLen,W=l.anchor,G=l.loopLen,st.classList.add("is-dragging"),st.setPointerCapture(t.pointerId))});st.addEventListener("pointermove",t=>{if(!rt)return;t.stopPropagation();const{curPxPerSec:e}=S(),n=k.getBoundingClientRect(),a=Math.max(0,t.clientX-n.left),o=Math.round(a/e*60),s=Math.max(0,wt-600),r=Math.max(0,wt-30),i=Math.max(s,Math.min(r,Math.round(o/6)*6)),d=Math.max(30,Math.min(600,wt-i));W=i,G=d,l={...l,anchor:i,frame:i,loopLen:d},y(),it=i,ot=d,Ct(),Ot()});st.addEventListener("pointerup",t=>{rt&&(t.stopPropagation(),rt=!1,st.classList.remove("is-dragging"))});const lt=document.getElementById("tl-loop-handle");let bt=!1,G=120,Bt=!1,ot=null;async function Ot(){if(Bt||ot===null)return;const t=ot;ot=null,Bt=!0;try{await m.setLoopFrames(t)}finally{Bt=!1,ot!==null&&Ot()}}function He(t){if(l.anchor<0)return;const{curPxPerSec:e}=S(),n=k.getBoundingClientRect(),a=Math.max(0,t-n.left),o=Math.round(a/e*60),s=Math.max(30,Math.min(600,o-l.anchor));G=Math.round(s/6)*6,l={...l,loopLen:G},y(),ot=G,Ot()}lt.addEventListener("pointerdown",t=>{t.stopPropagation(),bt=!0,G=l.loopLen,lt.classList.add("is-dragging"),lt.setPointerCapture(t.pointerId)});lt.addEventListener("pointermove",t=>{bt&&(t.stopPropagation(),He(t.clientX))});lt.addEventListener("pointerup",t=>{bt&&(t.stopPropagation(),bt=!1,lt.classList.remove("is-dragging"))});const dt=document.getElementById("tl-anchor-tag");let Z=!1,de=0,ce=0,W=0,At=!1,it=null;async function Ct(){if(At||it===null)return;const t=it;it=null,At=!0;try{await m.seek(t)}finally{At=!1,it!==null&&Ct()}}function pe(t){l.anchor<0||(Z=!0,de=t.clientX,ce=l.anchor,W=l.anchor,dt.classList.add("is-dragging"),k.style.cursor="grabbing")}function ue(t){const{curPxPerSec:e}=S(),n=Math.round((t-de)/e*60);W=Math.max(0,Math.min(l.len,ce+n)),l={...l,anchor:W,frame:W},y(),it=W,Ct()}function me(){Z=!1,dt.classList.remove("is-dragging"),k.style.cursor=""}const fe=document.getElementById("tl-loop-play-btn");fe.addEventListener("pointerdown",t=>{t.stopPropagation()});fe.addEventListener("click",t=>{t.stopPropagation(),l.looping?m.setMode("pause"):m.setMode("anchor_loop"),C()});dt.addEventListener("pointerdown",t=>{l.anchor<0||t.target.closest(".tl-loop-play-btn")||(t.stopPropagation(),pe(t),dt.setPointerCapture(t.pointerId))});dt.addEventListener("pointermove",t=>{Z&&(t.stopPropagation(),ue(t.clientX))});dt.addEventListener("pointerup",t=>{Z&&(t.stopPropagation(),me())});k.addEventListener("pointerdown",t=>{if(t.target.closest(".tl-memo-pin, .tl-loop-handle, .tl-anchor-tag"))return;const e=l.mode==="Paused"||l.looping;if(z&&e&&l.anchor>=0){const{curPxPerSec:n}=S(),a=k.getBoundingClientRect(),o=Math.round((t.clientX-a.left)/n*60);if(o>=l.anchor&&o<=l.anchor+l.loopLen){pe(t),k.setPointerCapture(t.pointerId);return}}jt=!0,k.setPointerCapture(t.pointerId),re(t.clientX)});k.addEventListener("pointermove",t=>{if(Z){ue(t.clientX);return}if(jt){re(t.clientX);return}const e=l.mode==="Paused"||l.looping;if(z&&e&&l.anchor>=0){const{curPxPerSec:n}=S(),a=k.getBoundingClientRect(),o=Math.round((t.clientX-a.left)/n*60);k.style.cursor=o>=l.anchor&&o<=l.anchor+l.loopLen?"grab":"pointer"}else k.style.cursor="pointer"});k.addEventListener("pointerup",()=>{if(Z){me();return}jt=!1});qt.addEventListener("wheel",t=>{if(t.ctrlKey||t.metaKey){t.preventDefault();const e=Math.exp(-t.deltaY*.008);ft(S().curPxPerSec*e,t.clientX)}else Math.abs(t.deltaY)>Math.abs(t.deltaX)&&t.shiftKey&&(t.preventDefault(),qt.scrollLeft+=t.deltaY)},{passive:!1});async function De(){let t=!1;try{const o=await fetch("/api/meta"),s=o.headers.get("content-type")??"";o.ok&&s.includes("application/json")&&(t=!0,x={...Kt,...await o.json()})}catch{}mt=!t;const e=document.querySelector(".tb-brand");e&&(e.textContent=mt?`${x.title} · お試し`:x.title);const n=document.getElementById("game-frame-wrap");if(n&&(n.style.aspectRatio=`${x.designWidth} / ${x.designHeight}`),t){try{const o=await fetch("/api/doc");o.ok&&(f={...Xt,...await o.json()})}catch{}try{const o=await fetch("/api/ai-memos");if(o.ok){const s=await o.json();Array.isArray(s)?v=s:(Array.isArray(s==null?void 0:s.inbox)&&(v=s.inbox),Array.isArray(s==null?void 0:s.archive)&&(F=s.archive),Array.isArray(s==null?void 0:s.activity)&&(ut=s.activity))}}catch{}try{const o=await fetch("/api/flows");if(o.ok){const s=await o.json();Array.isArray(s)&&s.length>0&&(M=s)}}catch{}window.setInterval(async()=>{var o;if(((o=document.activeElement)==null?void 0:o.tagName)!=="TEXTAREA")try{const[s,r]=await Promise.all([fetch("/api/ai-memos"),fetch("/api/flows")]);if(s.ok){const i=await s.json(),d=Array.isArray(i==null?void 0:i.inbox)?i.inbox:[],c=Array.isArray(i==null?void 0:i.archive)?i.archive:[],u=Array.isArray(i==null?void 0:i.activity)?i.activity:[];(JSON.stringify(d)!==JSON.stringify(v)||JSON.stringify(c)!==JSON.stringify(F)||JSON.stringify(u)!==JSON.stringify(ut))&&(v=d,F=c,ut=u,Rt(),y(),$==="memos"&&R())}if(r.ok){const i=await r.json();Array.isArray(i)&&JSON.stringify(i)!==JSON.stringify(M)&&(M=i,U())}}catch{}},2500)}U(),Rt(),R(),y();const a=document.getElementById("conn-pill");window.setInterval(async()=>{const o=await m.getStatus();o&&(zt||(zt=!0,a.title="WASM 接続中 · 即時反映",a.classList.add("is-connected"),m.patchDoc(f)),l=Ut(o),y())},140)}De();
