var ke=Object.defineProperty;var Ee=(t,e,n)=>e in t?ke(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var Mt=(t,e,n)=>Ee(t,typeof e!="symbol"?e+"":e,n);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function s(a){if(a.ep)return;a.ep=!0;const o=n(a);fetch(a.href,o)}})();let Le=1;class $e{constructor(e){Mt(this,"iframe");Mt(this,"pending",new Map);this.iframe=e,window.addEventListener("message",n=>{const s=n.data;if(!s||s.type!=="fge:demo-rd-reply")return;const a=this.pending.get(s.id);a&&(clearTimeout(a.timer),this.pending.delete(s.id),a.resolve(typeof s.text=="string"?s.text:null))})}request(e,n,s=1500){const a=this.iframe.contentWindow;if(!a)return Promise.resolve(null);const o=Le++,r=`${e} ${n}`;return new Promise(i=>{const c=window.setTimeout(()=>{this.pending.delete(o),i(null)},s);this.pending.set(o,{resolve:i,timer:c}),a.postMessage({type:"fge:demo-rd",id:o,raw:r},"*")})}async getStatus(){const e=await this.request("GET","/state?view=status",800);if(!e)return null;const n=e.indexOf("frame=");return n<0?null:e.slice(n).trim()}parseObjectsReply(e){if(!e)return[];const n=e.indexOf("{");if(n<0)return[];try{const s=JSON.parse(e.slice(n));if(Array.isArray(s==null?void 0:s.objects))return s.objects}catch{}return[]}async getLiveObjects(){const[e,n]=await Promise.all([this.request("GET","/state?view=objects",1e3),this.request("GET","/state?view=full",1e3)]),s=this.parseObjectsReply(e),a=this.parseObjectsReply(n);return a.length>0?[...s.filter(r=>r.kind==="text"||r.kind==="sprite").map(r=>({...r,label:r.kind==="text"?`HUD: ${r.label}`:r.label})),...a]:s.length>0?s:null}async patchDoc(e){const n=new URLSearchParams;for(const[a,o]of Object.entries(e))o!==void 0&&n.set(a,String(o));const s=await this.request("POST",`/doc?${n.toString()}`,1200);return s!==null&&!s.startsWith("ERR")}async seek(e){const n=await this.request("POST",`/seek?frame=${Math.max(0,Math.round(e))}`,1200);return n!==null&&!n.startsWith("ERR")}async setLoopFrames(e){const n=await this.request("POST",`/loop?frames=${Math.max(30,Math.min(600,Math.round(e)))}`,1200);return n!==null&&!n.startsWith("ERR")}async loadFlow(e,n=0){const s=e.replace(/[^0-9:,]/g,""),a=await this.request("POST",`/load-flow?runs=${s}&seek=${Math.max(0,Math.round(n))}`,1800);return a!==null&&!a.startsWith("ERR")}async setMode(e){const n=await this.request("POST",`/mode?set=${e}`,1200);return n!==null&&!n.startsWith("ERR")}}const Gt={title:"ブロック崩し",designWidth:480,designHeight:640,resources:[],live:{events:{brick:{icon:"🧱",label:"破壊"},paddle:{icon:"🏓",label:"反射"},miss:{icon:"💀",label:"ミス",tone:"danger"},clear:{icon:"🏆",label:"クリア",tone:"success"}},objects:{ball:{label:"ボール",doc:"game",tab:"ball"},paddle:{label:"パドル",doc:"game",tab:"paddle"},brick:{label:"ブロック",doc:"game",tab:"stage"},stage:{label:"ステージ全体",doc:"game",tab:"stage"}}}};function Me(t,e){var s,a;const n=(a=(s=t.live)==null?void 0:s.events)==null?void 0:a[e];return n&&n.icon?n:{icon:"⚡",label:e}}function Se(t,e){var n,s,a;return((a=(s=(n=t.live)==null?void 0:n.objects)==null?void 0:s[e])==null?void 0:a.tab)??null}const Pe={ball:"⚪ ボール",paddle:"▬ パドル",feel:"💥 手触り",stage:"🧱 ステージ",text:"📝 テキスト",game:"🎮 ゲーム",player:"🏃 プレイヤー",camera:"🎥 カメラ"};function Ie(t){if(!t||typeof t!="object")return[];const e=t.sections??t.fields;if(!e||typeof e!="object")return[];const n=[];for(const[a,o]of Object.entries(e)){if(!o||typeof o!="object")continue;const r=o.type;let i="text",c;r==="float"||r==="int"||r==="bool"||r==="text"?i=r:r&&typeof r=="object"&&Array.isArray(r.enum)&&(i="enum",c=r.enum.map(String)),n.push({key:a,label:typeof o.label=="string"&&o.label.trim()?o.label:a,type:i,group:typeof o.group=="string"&&o.group.trim()?o.group:"game",order:typeof o.order=="number"?o.order:999,min:typeof o.min=="number"?o.min:void 0,max:typeof o.max=="number"?o.max:void 0,enumValues:c,defaultValue:o.default})}n.sort((a,o)=>a.order-o.order||a.key.localeCompare(o.key));const s=new Map;for(const a of n){const o=s.get(a.group)??[];o.push(a),s.set(a.group,o)}return Array.from(s.entries()).map(([a,o])=>({id:a,label:Pe[a]??a,fields:o}))}function Be(t,e){if(!t||t.length===0)return{status:"none",label:""};const n=new Set(e.map(a=>a.kind)),s=t.filter(a=>!n.has(a));return s.length===0?{status:"ok",label:"🟢 再現OK"}:{status:"broken",label:`🔴 ズレ (${s.join(",")})`}}const Ut={ballSpeed:340,ballRadius:8,paddleWidth:104,paddleSpeed:440,hitstopFrames:3,shakeStrength:5,brickLayout:"33333333/22222222/11111111/11111111/01100110",title:"BREAKOUT LIVE",hint:"Space / Enter / Click to Launch",quitPrompt:"Quit?  Enter: yes  /  Esc: no"},Xt=[{id:"combo_rally",name:"🔥 連撃ラリー",description:"ボール発射から左右へ追いかけて連続反射・ブロック破壊を確認するフロー",seekFrame:45,expect:{events:["brick"]},steps:[{input:"launch",frames:2},{input:"idle",frames:38},{input:"right",frames:30},{input:"idle",frames:25},{input:"left",frames:45},{input:"idle",frames:35},{input:"right",frames:42},{input:"idle",frames:60}]},{id:"miss_check",name:"💀 ミス直前チェック",description:"ボールを打ち返さずにミス演出と残機減少を確認するフロー",seekFrame:85,expect:{events:["miss"]},steps:[{input:"launch",frames:2},{input:"left",frames:45},{input:"idle",frames:140}]}];function Ae(t){switch(t){case"left":return 1;case"right":return 2;case"launch":return 4;case"left+launch":return 5;case"right+launch":return 6;default:return 0}}function Te(t){return t.filter(e=>e.frames>0).map(e=>`${Ae(e.input)}:${Math.round(e.frames)}`).join(",")}function je(t,e){const n=[];let s=0;const a=[...t].sort((o,r)=>o.start-r.start);for(const o of a){o.start>s&&n.push({input:"idle",frames:o.start-s});const r=Math.max(1,o.end-o.start),i=o.dir==="L"?"left":o.dir==="R"?"right":"launch";n.push({input:i,frames:r}),s=Math.max(s,o.end)}return e>s&&n.push({input:"idle",frames:e-s}),n}function Vt(t){const e=new Map;for(const d of t.trim().split(/\s+/)){const u=d.indexOf("=");u>0&&e.set(d.slice(0,u),d.slice(u+1))}const n=(d,u=0)=>{const m=Number(e.get(d));return Number.isFinite(m)?m:u},s=e.get("mode")??"Live",a=s==="FreePlay"||s==="Paused"||s==="Replay"||s==="PunchIn"?s:"Live",o=[],r=e.get("events")??"";if(r)for(const d of r.split(",")){const[u,m]=d.split(":"),x=Number(u);Number.isFinite(x)&&m&&o.push({frame:x,kind:m})}const i=[],c=e.get("inputs")??"";if(c)for(const d of c.split(",")){const[u,m]=d.split(":");if(!u||m!=="L"&&m!=="R"&&m!=="F")continue;const[x,B]=u.split("-"),F=Number(x),y=Number(B);Number.isFinite(F)&&Number.isFinite(y)&&i.push({start:F,end:y,dir:m})}return{frame:n("frame"),len:n("len"),mode:a,score:n("score"),combo:n("combo"),lives:n("lives",3),screen:e.get("screen")??"Ready",canRevert:e.get("canRevert")==="true",anchor:n("anchor",-1),looping:e.get("looping")==="true",loopLen:n("loopLen",120),bx:n("bx",240),by:n("by",560),px:n("px",240),events:o,inputs:i}}function Tt(t){return t.split("/").filter(e=>e.length>0).map(e=>Array.from(e).map(n=>{const s=Number(n);return s>=1&&s<=3?s:0}))}function Fe(t){return t.map(e=>e.map(n=>String(Math.max(0,Math.min(3,Math.round(n))))).join("")).join("/")}function N(t){const e=Math.max(0,t)/60,n=Math.floor(e/60),s=e-n*60;return`${n}:${s<10?"0":""}${s.toFixed(2)}`}function Re(t,e,n,s=480,a=640){for(const o of n)if(t>=o.x&&t<=o.x+o.w&&e>=o.y&&e<=o.y+o.h)return o;return{id:"stage",kind:"stage",label:"🎬 ステージ全体",x:10,y:44,w:s-20,h:a-54}}function Oe(t,e,n,s){const a=Math.max(18,n.ballRadius+10),o=t-s.bx,r=e-s.by;if(o*o+r*r<=a*a){const y=Math.max(24,n.ballRadius*2+8);return{kind:"ball",label:"⚪ ボール",x:s.bx-y/2,y:s.by-y/2,w:y,h:y}}const i=n.paddleWidth,c=14,d=584;if(Math.abs(t-s.px)<=i/2+8&&Math.abs(e-d)<=c/2+10)return{kind:"paddle",label:"▬ パドル",x:s.px-i/2-4,y:d-c/2-4,w:i+8,h:c+8};const u=Tt(n.brickLayout),m=24,x=82,B=6,F=22;for(let y=0;y<u.length;y++){const D=u[y],Z=Math.max(1,D.length),W=(480-m*2-B*(Z-1))/Z;for(let T=0;T<D.length;T++){const dt=D[T];if(dt<=0)continue;const Q=m+T*(W+B),Y=x+y*(F+B);if(t>=Q-2&&t<=Q+W+2&&e>=Y-2&&e<=Y+F+2)return{kind:"brick",label:`🧱 ブロック (${y+1}行${T+1}列 · HP${dt})`,x:Q-2,y:Y-2,w:W+4,h:F+4,row:y,col:T,hp:dt}}}return{kind:"stage",label:`🗺 ステージ (${Math.round(t)}, ${Math.round(e)})`,x:t-14,y:e-14,w:28,h:28}}const Wt={standard:{label:"標準",layout:"33333333/22222222/11111111/11111111/01100110"},arch:{label:"アーチ",layout:"33333333/32000023/32011023/21000012/10000001"},pyramid:{label:"ピラミッド",layout:"00033000/00322300/03211230/32111123/11111111"},fortress:{label:"高耐久の壁",layout:"33333333/33333333/22200222/11100111/00111100"}},zt={crisp:{label:"軽快",hitstopFrames:1,shakeStrength:2},standard:{label:"標準",hitstopFrames:3,shakeStrength:5},juicy:{label:"爽快ド派手",hitstopFrames:6,shakeStrength:12}};let v={...Ut},L={...Gt},Zt=[],mt=!1,yt="",jt=[],h=[],R=[],ut=[],$=[...Xt],P="live";var _t;let q=((_t=Xt[0])==null?void 0:_t.id)??"",et="inbox",E="ball",pt=!1,qt=!1,l={frame:0,len:0,mode:"Live",score:0,combo:0,lives:3,screen:"Ready",canRevert:!1,anchor:-1,looping:!1,loopLen:120,bx:240,by:560,px:240,events:[],inputs:[]};const Ne=document.getElementById("app");Ne.innerHTML=`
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
          <span class="flow-expect-badge" id="flow-expect-badge" hidden></span>
        </div>
      </div>
    </header>

    <div class="main">
      <section class="game-pane">
        <div class="game-subbar" style="justify-content:flex-end;">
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
`;const A=document.getElementById("game-iframe"),b=new $e(A),_=document.getElementById("pick-overlay"),S=document.getElementById("pick-hover"),Ce=document.getElementById("pick-hover-label"),Qt=document.getElementById("pick-hint-pill"),St=document.getElementById("world-memo-pins"),K=document.getElementById("memo-popover"),He=document.getElementById("memo-pop-title"),De=document.getElementById("memo-pop-time"),xt=document.getElementById("memo-pop-text");let kt=null,C=!1,J=!1;function Yt(t,e){const n=_.getBoundingClientRect(),s=(t-n.left)/Math.max(1,n.width)*L.designWidth,a=(e-n.top)/Math.max(1,n.height)*L.designHeight;return{x:s,y:a}}function te(t){S.hidden=!1,S.style.left=`${t.x/L.designWidth*100}%`,S.style.top=`${t.y/L.designHeight*100}%`,S.style.width=`${t.w/L.designWidth*100}%`,S.style.height=`${t.h/L.designHeight*100}%`,Ce.textContent=t.label}function ee(t,e){return jt.length>0?Re(t,e,jt,L.designWidth,L.designHeight):Oe(t,e,v,l)}async function We(){const t=await b.getLiveObjects();t&&(jt=t)}function X(){K.hidden=!0,kt=null}function ze(t){kt=t,te(t),He.textContent=`✨ ${t.label}`,De.textContent=N(l.frame),xt.value="",K.hidden=!1,Qt.hidden=!0;const e=_.getBoundingClientRect(),n=(t.x+t.w/2)/480*e.width,s=(t.y+t.h)/640*e.height+10,a=Math.max(10,Math.min(e.width-258,n-124)),o=s+145>e.height?Math.max(10,t.y/640*e.height-150):s;K.style.left=`${a}px`,K.style.top=`${o}px`,window.setTimeout(()=>xt.focus(),0)}async function ne(){const t=l.mode==="Paused"&&!l.looping;if(t&&C){C=!1,X(),S.hidden=!0,w();return}t||(await b.setMode("pause"),await H()),await We(),C=!0,w()}function qe(t){if(!t){St.innerHTML="";return}const e=h.filter(n=>n.target);St.innerHTML=e.map(n=>{const s=n.target,a=(s.x+s.w/2)/480*100,o=(s.y+s.h/2)/640*100;return`<button type="button" class="world-memo-pin" data-world-memo="${n.id}" style="left:${a}%;top:${o}%" title="${f(s.label)}: ${f(n.text)}">✨</button>`}).join(""),St.querySelectorAll(".world-memo-pin").forEach(n=>{n.addEventListener("click",s=>{s.stopPropagation();const a=h.find(o=>o.id===n.dataset.worldMemo);a&&(b.seek(a.frame),E="memos",vt())})})}_.addEventListener("pointermove",t=>{if(!_.classList.contains("is-active")||!K.hidden||t.target.closest(".memo-popover, .world-memo-pin"))return;const e=Yt(t.clientX,t.clientY);te(ee(e.x,e.y))});_.addEventListener("pointerleave",()=>{K.hidden&&(S.hidden=!0)});_.addEventListener("click",t=>{if(!_.classList.contains("is-active")||t.target.closest(".memo-popover, .world-memo-pin"))return;const e=Yt(t.clientX,t.clientY),n=ee(e.x,e.y),s=Se(L,n.kind);(s==="ball"||s==="paddle"||s==="feel"||s==="stage")&&(E=s),vt(),ze(n)});document.getElementById("btn-pop-cancel").addEventListener("click",t=>{t.stopPropagation(),X(),S.hidden=!0});function ae(){if(!kt)return;const t=xt.value.trim(),e=kt;X(),S.hidden=!0,C=!1,oe(e,t),w()}document.getElementById("btn-pop-save").addEventListener("click",t=>{t.stopPropagation(),ae()});xt.addEventListener("keydown",t=>{(t.metaKey||t.ctrlKey)&&t.key==="Enter"?(t.preventDefault(),ae()):t.key==="Escape"&&(t.preventDefault(),X(),S.hidden=!0)});let Pt=null,It=!1,at=null;async function se(){if(It||!at)return;const t=at;at=null,It=!0;try{await b.patchDoc(t)}finally{It=!1,at&&se()}}function j(t){if(v={...v,...t},at={...at??{},...t},se(),pt){const e=document.getElementById("raw-json-pre");e&&(e.textContent=JSON.stringify(v,null,2))}Pt&&clearTimeout(Pt),mt||(Pt=window.setTimeout(()=>{fetch("/api/doc",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(v)}).catch(()=>{})},300))}function Ft(){const t=document.getElementById("memo-count");t&&(t.textContent=String(h.length),t.hidden=h.length===0)}async function gt(){Ft(),w(),E==="memos"&&O(),mt||await fetch("/api/ai-memos",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({inbox:h,archive:R})}).catch(()=>{})}function oe(t,e){const n=l.frame,s=l.events.find(r=>Math.abs(r.frame-n)<=18),a=(t==null?void 0:t.kind)==="ball"?"ボールの反射や残像をもっと気持ちよくして":(t==null?void 0:t.kind)==="paddle"?"パドルの端で打ったときの角度変化を強くして":(t==null?void 0:t.kind)==="brick"?"このブロックを壊したときに周囲へエフェクトを出して":(s==null?void 0:s.kind)==="brick"?"ブロック破壊時にパーティクルと効果音を強化して":"このタイミングの動きをもっと気持ちよく調整して",o={id:`m_${Date.now()}`,frame:n,text:(e==null?void 0:e.trim())||a,target:t,createdAt:new Date().toISOString()};h=[...h,o].sort((r,i)=>r.frame-i.frame),E="memos",vt(),gt()}function vt(){document.querySelectorAll("#doc-tabs .doc-tab").forEach(t=>{t.classList.toggle("active",t.dataset.tab===E)}),O(),w()}function O(){var n,s,a,o;const t=document.getElementById("inspector-body");if(E==="ball"){const r=(v.ballSpeed-100)/620,i=Math.round(44+r*120);t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>ボール設定（ball）</span>
          <span class="card-tag">即時再シミュ対応</span>
        </div>
        <div class="preview-box">
          <svg viewBox="0 0 320 96" width="100%" height="96">
            <line x1="40" y1="76" x2="280" y2="76" stroke="#25304d" stroke-width="2"/>
            <line id="ball-prev-arrow" x1="80" y1="62" x2="${80+i}" y2="${Math.max(14,62-i*.45)}" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/>
            <circle id="ball-prev-circle" cx="80" cy="62" r="${v.ballRadius}" fill="#f8fafc" stroke="#38bdf8" stroke-width="2.5"/>
          </svg>
        </div>
        <div class="slider-row">
          <span>ボールの速さ</span>
          <input type="range" id="in-ballSpeed" min="100" max="720" step="10" value="${v.ballSpeed}" />
          <span class="num-val" id="v-ballSpeed">${v.ballSpeed}</span>
        </div>
        <div class="slider-row">
          <span>ボールの大きさ</span>
          <input type="range" id="in-ballRadius" min="4" max="18" step="1" value="${v.ballRadius}" />
          <span class="num-val" id="v-ballRadius">${v.ballRadius}</span>
        </div>
      </div>
    `,nt("in-ballSpeed","v-ballSpeed",c=>{j({ballSpeed:c});const d=(c-100)/620,u=Math.round(44+d*120),m=document.getElementById("ball-prev-arrow");m&&(m.setAttribute("x2",String(80+u)),m.setAttribute("y2",String(Math.max(14,62-u*.45))))}),nt("in-ballRadius","v-ballRadius",c=>{var d;j({ballRadius:c}),(d=document.getElementById("ball-prev-circle"))==null||d.setAttribute("r",String(c))})}else if(E==="paddle"){const r=Math.round(v.paddleWidth/220*240);t.innerHTML=`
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
          <input type="range" id="in-paddleWidth" min="44" max="220" step="4" value="${v.paddleWidth}" />
          <span class="num-val" id="v-paddleWidth">${v.paddleWidth}</span>
        </div>
        <div class="slider-row">
          <span>パドルの速さ</span>
          <input type="range" id="in-paddleSpeed" min="140" max="840" step="10" value="${v.paddleSpeed}" />
          <span class="num-val" id="v-paddleSpeed">${v.paddleSpeed}</span>
        </div>
      </div>
    `,nt("in-paddleWidth","v-paddleWidth",i=>{j({paddleWidth:i});const c=document.getElementById("paddle-prev-bar");c&&(c.style.width=`${Math.round(i/220*240)}px`)}),nt("in-paddleSpeed","v-paddleSpeed",i=>j({paddleSpeed:i}))}else if(E==="feel")t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>手触り・演出（feel）</span>
          <span class="card-tag">プリセット切替</span>
        </div>
        <div class="preset-row">
          ${Object.entries(zt).map(([r,i])=>`<button type="button" class="btn" data-feel-preset="${r}">${i.label}</button>`).join("")}
        </div>
        <div class="slider-row">
          <span>ヒットストップ(F)</span>
          <input type="range" id="in-hitstop" min="0" max="15" step="1" value="${v.hitstopFrames}" />
          <span class="num-val" id="v-hitstop">${v.hitstopFrames}</span>
        </div>
        <div class="slider-row">
          <span>画面揺れの強さ</span>
          <input type="range" id="in-shake" min="0" max="20" step="0.5" value="${v.shakeStrength}" />
          <span class="num-val" id="v-shake">${v.shakeStrength}</span>
        </div>
      </div>
    `,t.querySelectorAll("[data-feel-preset]").forEach(r=>{r.addEventListener("click",()=>{const i=zt[r.dataset.feelPreset];i&&(j({hitstopFrames:i.hitstopFrames,shakeStrength:i.shakeStrength}),O())})}),nt("in-hitstop","v-hitstop",r=>j({hitstopFrames:Math.round(r)})),nt("in-shake","v-shake",r=>j({shakeStrength:r}));else if(E==="stage"){const r=Tt(v.brickLayout);t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <span>ステージ配置（クリックで塗り替え）</span>
          <span class="card-tag">2D グリッドUI</span>
        </div>
        <div class="preset-row">
          ${Object.entries(Wt).map(([i,c])=>`<button type="button" class="btn" data-stage-preset="${i}">${c.label}</button>`).join("")}
        </div>
        <div class="brick-grid" id="brick-grid">
          ${r.map((i,c)=>`<div class="brick-row">${i.map((d,u)=>`<button type="button" class="brick-cell hp-${d}" data-r="${c}" data-c="${u}" title="クリックで耐久値変更 (${d})"></button>`).join("")}</div>`).join("")}
        </div>
        <div class="legend">
          <span><i style="background:#141a2b;border:1px solid #334155"></i>空</span>
          <span><i style="background:#38bdf8"></i>1 HP</span>
          <span><i style="background:#8b5cf6"></i>2 HP</span>
          <span><i style="background:#f59e0b"></i>3 HP</span>
        </div>
      </div>
    `,t.querySelectorAll("[data-stage-preset]").forEach(i=>{i.addEventListener("click",()=>{const c=Wt[i.dataset.stagePreset];c&&(j({brickLayout:c.layout}),O())})}),t.querySelectorAll(".brick-cell").forEach(i=>{i.addEventListener("click",()=>{const c=Number(i.dataset.r),d=Number(i.dataset.c),u=Tt(v.brickLayout);u[c][d]=(u[c][d]+1)%4,j({brickLayout:Fe(u)}),O()})})}else if(E==="memos"){t.innerHTML=`
      <div class="card">
        <div class="card-head">
          <div class="memo-subtabs">
            <button type="button" class="memo-subtab ${et==="inbox"?"active":""}" data-memo-view="inbox">未処理（${h.length}）</button>
            <button type="button" class="memo-subtab ${et==="archive"?"active":""}" data-memo-view="archive">アーカイブ（${R.length}）</button>
          </div>
          <button type="button" class="btn btn-amber" id="btn-memo-add-inline">＋ 今（${N(l.frame)}）に追加</button>
        </div>
        ${et==="inbox"&&h.length>0?`<div class="ai-cue-box">
                <div class="ai-cue-label">「AIメモを見て」と伝えるだけで、あなたの指示に従ってAIが反映を行います。</div>
                <div class="ai-cue-row">
                  <input type="text" class="ai-cue-input" id="in-ai-cue" value="AIメモを見て" readonly aria-label="AIへの指示文" />
                  <button type="button" class="btn btn-emerald" id="btn-copy-short-cue" style="padding:5px 11px;font-size:11.5px;flex-shrink:0;">📋 コピー</button>
                </div>
                ${yt?`<p class="ai-send-feedback">${f(yt)}</p>`:""}
              </div>`:""}
        <div class="memo-list">
          ${et==="inbox"?h.length===0?'<p style="margin:0;font-size:12px;color:var(--muted);">未処理の AIメモはありません。ゲーム画面でオブジェクトを選んで「✨ AIメモ」を貼るとここに溜まります。</p>':h.map(i=>`
                    <div class="memo-item" data-memo-id="${i.id}">
                      <div class="memo-item-head">
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;">
                          <button type="button" class="btn" data-jump-frame="${i.frame}" style="padding:2px 8px;font-size:11px;">▶ ${N(i.frame)}</button>
                          ${i.target?`<span class="memo-target-chip">🎯 ${f(i.target.label)} <span class="memo-target-coords">(${Math.round(i.target.x)}, ${Math.round(i.target.y)})</span></span>`:""}
                        </div>
                        <button type="button" class="btn btn-danger btn-icon-trash" data-del-memo="${i.id}" title="削除" aria-label="削除">
                          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                        </button>
                      </div>
                      <textarea data-edit-memo="${i.id}">${f(i.text)}</textarea>
                    </div>
                  `).join(""):R.length===0?'<p style="margin:0;font-size:12px;color:var(--muted);">処理済みのアーカイブはまだありません。AI が対応を終えるとここへ記録されます。</p>':R.map(i=>`
                    <div class="memo-item" data-archive-id="${i.id}">
                      <div class="memo-item-head">
                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0;">
                          <button type="button" class="btn" data-jump-frame="${i.frame}" style="padding:2px 8px;font-size:11px;">▶ ${N(i.frame)}</button>
                          ${i.target?`<span class="memo-target-chip">🎯 ${f(i.target.label)} <span class="memo-target-coords">(${Math.round(i.target.x)}, ${Math.round(i.target.y)})</span></span>`:""}
                        </div>
                        <button type="button" class="btn" data-restore-memo="${i.id}" style="padding:2px 8px;font-size:11px;">↩ 未処理へ戻す</button>
                      </div>
                      <p style="margin:4px 0 0;font-size:12px;color:#e2e8f0;">${f(i.text)}</p>
                      ${i.summary?`<p class="memo-archive-summary">✓ ${f(i.summary)}</p>`:""}
                    </div>
                  `).join("")}
        </div>
        <div class="ai-activity-box">
          <div class="ai-activity-title">🤖 AI の対応ログ</div>
          ${ut.length===0?'<p style="margin:0;font-size:11px;color:var(--muted);">まだログはありません。AI に「AIメモを見て」と伝えると、確認・反映の履歴がここに出ます。</p>':`<div class="ai-activity-list">
                  ${ut.slice(0,10).map(i=>{const c=i.kind==="read"?"👀":i.kind==="applied"?"✅":"📦",d=i.at?i.at.slice(11,16):"";return`<div class="ai-activity-item"><span class="ai-activity-time">${f(d)}</span><span>${c} ${f(i.message)}</span></div>`}).join("")}
                </div>`}
        </div>
      </div>
    `,t.querySelectorAll("[data-memo-view]").forEach(i=>{i.addEventListener("click",()=>{et=i.dataset.memoView,yt="",O()})});const r=async()=>{yt=await Je("AIメモを見て")?"✓ 「AIメモを見て」をコピーしました":"コピーに失敗しました",O()};(n=document.getElementById("btn-copy-short-cue"))==null||n.addEventListener("click",()=>void r()),(s=document.getElementById("in-ai-cue"))==null||s.addEventListener("click",i=>{i.target.select(),r()}),t.querySelectorAll("[data-restore-memo]").forEach(i=>{i.addEventListener("click",()=>{const c=i.dataset.restoreMemo,d=R.find(B=>B.id===c);if(!d)return;const{archivedAt:u,summary:m,...x}=d;R=R.filter(B=>B.id!==c),h=[x,...h],et="inbox",gt()})}),(a=document.getElementById("btn-memo-add-inline"))==null||a.addEventListener("click",()=>oe()),t.querySelectorAll("[data-jump-frame]").forEach(i=>{i.addEventListener("click",()=>void b.seek(Number(i.dataset.jumpFrame)))}),t.querySelectorAll("[data-del-memo]").forEach(i=>{i.addEventListener("click",()=>{h=h.filter(c=>c.id!==i.dataset.delMemo),gt()})}),t.querySelectorAll("[data-edit-memo]").forEach(i=>{i.addEventListener("change",()=>{const c=i.dataset.editMemo;h=h.map(d=>d.id===c?{...d,text:i.value}:d),gt()})})}else{const r=Zt.find(i=>i.id===E);if(r){const i=v;t.innerHTML=`
        <div class="card">
          <div class="card-head"><span>${f(r.label)}（schema 自動フォーム）</span></div>
          ${r.fields.map(c=>{const d=i[c.key]??c.defaultValue??"";if(c.type==="float"||c.type==="int"){const u=c.min??0,m=c.max??500,x=c.type==="int"?1:Math.max(.5,Math.round((m-u)/100*2)/2);return`<div class="field"><div class="field-row"><label>${f(c.label)}</label><span class="field-val" data-val-for="${f(c.key)}">${f(String(d))}</span></div><input type="range" data-schema-num="${f(c.key)}" min="${u}" max="${m}" step="${x}" value="${f(String(d))}" /></div>`}return`<div class="field"><div class="field-row"><label>${f(c.label)}</label></div><input type="text" class="ai-cue-input" data-schema-txt="${f(c.key)}" value="${f(String(d))}" /></div>`}).join("")}
        </div>
      `,t.querySelectorAll("[data-schema-num]").forEach(c=>{c.addEventListener("input",()=>{const d=c.dataset.schemaNum,u=Number(c.value),m=t.querySelector(`[data-val-for="${d}"]`);m&&(m.textContent=String(u)),j({[d]:u})})}),t.querySelectorAll("[data-schema-txt]").forEach(c=>{c.addEventListener("change",()=>{const d=c.dataset.schemaTxt;j({[d]:c.value})})})}}const e=document.createElement("div");e.className="card",e.innerHTML=`
    <div class="card-head">
      <span style="font-size:12px;color:var(--muted);">breakout.game.json（裏側の JsonDoc）</span>
      <button type="button" class="btn" id="btn-toggle-json" style="padding:3px 9px;font-size:11px;">${pt?"閉じる":"JSONを見る"}</button>
    </div>
    ${pt?`<pre class="json-preview" id="raw-json-pre">${f(JSON.stringify(v,null,2))}</pre>`:""}
  `,t.appendChild(e),(o=document.getElementById("btn-toggle-json"))==null||o.addEventListener("click",()=>{pt=!pt,O()})}function nt(t,e,n){const s=document.getElementById(t),a=document.getElementById(e);s&&s.addEventListener("input",()=>{const o=Number(s.value);a&&(a.textContent=String(o)),n(o)})}async function Je(t){var e;try{if((e=navigator.clipboard)!=null&&e.writeText)return await navigator.clipboard.writeText(t),!0}catch{}try{const n=document.createElement("textarea");n.value=t,n.setAttribute("readonly",""),n.style.position="fixed",n.style.left="-9999px",n.style.top="0",document.body.appendChild(n),n.focus(),n.select();const s=document.execCommand("copy");return document.body.removeChild(n),s}catch{return!1}}function f(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}let Et=100,Lt=!0;function I(){const t=document.getElementById("tl-scroll"),e=Math.max(320,t.clientWidth),n=Math.max(120,l.len,l.frame,l.anchor>=0?l.anchor+l.loopLen+30:0),s=n/60,a=Lt?e/s:Et,o=Math.max(e,Math.round(s*a));return{maxFrames:n,totalWidth:o,curPxPerSec:a}}function ft(t,e){const n=document.getElementById("tl-scroll"),s=I(),a=Math.max(30,Math.min(480,t));let o=l.frame/60,r=n.clientWidth*.5;if(e!==void 0){const i=n.getBoundingClientRect();r=Math.max(0,Math.min(i.width,e-i.left)),o=(n.scrollLeft+r)/s.curPxPerSec}Lt=!1,Et=a,w(),n.scrollLeft=Math.max(0,o*Et-r)}function w(){var Dt;const{maxFrames:t,totalWidth:e,curPxPerSec:n}=I(),s=p=>p/60*n,a=l.mode==="Paused"||l.looping,o=document.getElementById("mode-pill");o.className=a?"mode-pill is-tune":"mode-pill is-play";const r=l.mode==="Replay"&&!l.looping,i=!a&&!r&&l.len===0;o.textContent=l.looping?"🔁 ループ":r?"▶ 再生中":a?"⏸ 調整中":i?"● 待機":"● 記録中",o.title=l.looping?"ループ区間を再生中":r?"フローを全体再生中":a?"一時停止して軌道プレビュー・パラメータ調整中":i?"録画待機中（キーを動かすと自動記録開始）":"プレイ操作をタイムラインへ自動記録中",A.classList.toggle("is-tune",a),A.classList.toggle("is-play",!a),document.getElementById("timeline-section").classList.toggle("is-tune",a);const c=l.mode==="Paused"&&!l.looping;c||(C=!1);const d=c&&C;_.classList.toggle("is-active",d),A.classList.toggle("is-pick",d),Qt.hidden=!d||!K.hidden,d||(S.hidden=!0,X());const u=document.getElementById("btn-add-memo"),m=document.getElementById("btn-tool-play");u.classList.toggle("active",d),m==null||m.classList.toggle("active",!d),qe(c&&(C||E==="memos"));const x=document.getElementById("btn-main-mode");if(P==="flow"){const p=l.mode==="Replay"&&!l.looping;x.className=p?"btn btn-primary":"btn btn-tune",x.innerHTML=p?'⏸ 一時停止<kbd class="kbd">P</kbd>':'▶ フロー再生<kbd class="kbd">P</kbd>'}else x.className=a?"btn btn-tune":"btn btn-primary",x.innerHTML=a?'🎮 ここから遊ぶ<kbd class="kbd">P</kbd>':'⏸ 止めて調整<kbd class="kbd">P</kbd>';const B=l.anchor>=0;!a&&!l.looping&&(J=!1);const F=a&&B&&(J||l.looping),y=document.getElementById("btn-anchor-loop");y.disabled=!a||!B,y.className=F?"btn btn-emerald-active":"btn btn-emerald",y.innerHTML=F?'✕ ループ解除<kbd class="kbd">L</kbd>':'🔁 ループ区間<kbd class="kbd">L</kbd>';const D=document.getElementById("flow-expect-badge");if(D)if(P==="flow"&&l.len>0){const p=$.find(g=>g.id===q),k=Be((Dt=p==null?void 0:p.expect)==null?void 0:Dt.events,l.events);D.hidden=k.status==="none",D.className=`flow-expect-badge ${k.status==="ok"?"is-ok":"is-broken"}`,D.textContent=k.label}else D.hidden=!0;const Z=document.getElementById("tl-anchor-frozen"),W=document.getElementById("tl-anchor-loop"),T=document.getElementById("tl-anchor-tag");if(F){const p=V||rt?z:l.anchor,k=bt||rt?G:l.loopLen,g=s(p),tt=Math.max(16,s(p+k)-g),ht=(k/60).toFixed(1);Z.hidden=!1,Z.style.width=`${g}px`,W.hidden=!1,W.style.left=`${g}px`,W.style.width=`${tt}px`,T.hidden=!1,T.style.left=`${g+tt/2}px`;const $t=document.getElementById("tl-loop-play-btn"),xe=document.getElementById("tl-anchor-tag-label");$t.textContent=l.looping?"⏹":"▶",$t.classList.toggle("is-playing",l.looping),$t.title=l.looping?"ループ再生を停止 (L)":"この区間をループ再生 (L)",xe.textContent=l.looping?`ループ再生中 ${ht}s ⇄`:`ループ区間 ${ht}s ⇄`,T.title="ドラッグで区間ごと移動 ／ ▶ボタンでループ再生"}else Z.hidden=!0,W.hidden=!0,T.hidden=!0;document.getElementById("tl-time").textContent=`${N(l.frame)} / ${N(l.len)}`,document.getElementById("tl-zoom-val").textContent=Lt?"全体":`${Math.round(Et/100*100)}%`;const dt=document.getElementById("tl-tracks");dt.style.width=`${e}px`;const Q=document.getElementById("tl-playhead");Q.style.left=`${s(l.frame)}px`,Q.classList.toggle("is-tune",a);const Y=n>=220?.5:n>=100?1:n>=55?2:5,he=t/60,ye=document.getElementById("tl-ruler"),Ct=[];for(let p=0;p<=he+.001;p+=Y){const k=p*n,g=Y<1?`${p.toFixed(1)}s`:N(Math.round(p*60)).replace(/\.00$/,"");Ct.push(`<div class="tl-ruler-tick" style="left:${k}px">${g}</div>`)}ye.innerHTML=Ct.join("");const ge=document.getElementById("tl-inputs");ge.innerHTML=l.inputs.map(p=>{const k=s(p.start),g=Math.max(10,s(p.end)-k),tt=p.dir==="L"?"←":p.dir==="R"?"→":"発射";return`<div class="${p.dir==="F"?"tl-span is-launch":"tl-span"}" style="left:${k}px;width:${g}px">${tt}</div>`}).join("");const we=document.getElementById("tl-events");we.innerHTML=l.events.map(p=>{const k=s(p.frame),g=Me(L,p.kind),tt=g.tone==="danger"?`${g.icon} ${g.label}`:g.icon;return`<div class="${g.tone==="danger"?"tl-ev is-miss":"tl-ev"}" style="left:${k}px" title="${f(g.label)} (${f(p.kind)}) @ ${N(p.frame)}">${f(tt)}</div>`}).join("");const Ht=document.getElementById("tl-memos");Ht.innerHTML=h.map(p=>`<button type="button" class="tl-memo-pin" data-pin-frame="${p.frame}" style="left:${s(p.frame)}px" title="${f(p.text)}">✨ ${p.target?f(p.target.label.split(" ")[0])+" ":""}${f(p.text)}</button>`).join(""),Ht.querySelectorAll(".tl-memo-pin").forEach(p=>{p.addEventListener("click",k=>{k.stopPropagation(),b.seek(Number(p.dataset.pinFrame)),E="memos",vt()})})}document.querySelectorAll("#doc-tabs .doc-tab").forEach(t=>{t.addEventListener("click",()=>{E=t.dataset.tab,vt()})});document.getElementById("btn-main-mode").addEventListener("click",()=>{ce()});document.getElementById("btn-rec").addEventListener("click",async()=>{if(P==="flow"){await b.seek(0),await H();return}P="live",U(),await b.setMode("rec"),await H(),A.focus()});function U(){const t=document.getElementById("btn-src-live"),e=document.getElementById("btn-src-flow"),n=document.getElementById("tb-live-actions"),s=document.getElementById("tb-flow-picker");t==null||t.classList.toggle("active",P==="live"),e==null||e.classList.toggle("active",P==="flow"),n&&(n.hidden=P!=="live"),s&&(s.hidden=P!=="flow");const a=document.getElementById("sel-flow");a&&(!$.some(o=>o.id===q)&&$.length>0&&(q=$[0].id),a.innerHTML=$.map(o=>`<option value="${f(o.id)}" ${q===o.id?"selected":""}>${f(o.name)}</option>`).join(""))}async function ie(){var t,e,n;try{const s=(t=A.contentDocument)==null?void 0:t.getElementById("fge-start");s&&window.getComputedStyle(s).display!=="none"&&(s.click(),(n=(e=A.contentDocument)==null?void 0:e.body)==null||n.click(),await new Promise(a=>window.setTimeout(a,220)))}catch{}}async function le(){const t=$.find(n=>n.id===q)??$[0];if(!t)return;q=t.id,J=!1,await ie();const e=Te(t.steps);await b.loadFlow(e,t.seekFrame??0),await H()}document.getElementById("btn-src-live").addEventListener("click",async()=>{P="live",U(),await b.setMode("rec"),await H(),A.focus()});document.getElementById("btn-src-flow").addEventListener("click",async()=>{P="flow",U(),await le()});document.getElementById("sel-flow").addEventListener("change",async t=>{q=t.target.value,P="flow",U(),await le()});document.getElementById("btn-save-flow").addEventListener("click",async()=>{if(l.len<=0)return;const t=`自分のプレイ (${N(l.len)})`,e=window.prompt("このプレイをフローとして保存します。名前を入力してください：",t);if(!e||!e.trim())return;const n=je(l.inputs,l.len),a={id:`play_${Date.now()}`,name:e.trim(),description:`エディタから保存（${N(l.len)}）`,seekFrame:Math.max(0,l.anchor>=0?l.anchor:Math.min(30,l.len)),steps:n};if(mt)$=[...$,a];else try{const o=await fetch("/api/flows",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(a)});if(o.ok){const r=await o.json();r!=null&&r.flow&&($=[...$,r.flow])}}catch{}q=a.id,P="flow",U()});async function re(){J||l.looping?(J=!1,l.looping&&await b.setMode("pause"),await H()):(J=!0,await b.setMode("anchor_loop"),await H())}document.getElementById("btn-anchor-loop").addEventListener("click",()=>{re()});var Kt;(Kt=document.getElementById("btn-tool-play"))==null||Kt.addEventListener("click",()=>{C=!1,X(),S.hidden=!0,w(),A.focus()});document.getElementById("btn-add-memo").addEventListener("click",()=>{ne()});document.getElementById("btn-zoom-in").addEventListener("click",()=>{ft(I().curPxPerSec*1.35)});document.getElementById("btn-zoom-out").addEventListener("click",()=>{ft(I().curPxPerSec/1.35)});document.getElementById("btn-zoom-fit").addEventListener("click",()=>{Lt=!0,w()});async function H(){const t=await b.getStatus();t&&(l=Vt(t),w())}async function ce(){if(P==="flow"){l.mode==="Replay"&&!l.looping?await b.setMode("pause"):(await ie(),await b.setMode("replay")),await H();return}const t=l.mode==="Paused"||l.looping;await b.setMode("toggle_pause"),t&&A.focus(),await H()}window.addEventListener("keydown",t=>{var s;const e=(s=t.target)==null?void 0:s.tagName;if(e==="TEXTAREA"||e==="INPUT"&&t.target.type!=="range"||t.metaKey||t.ctrlKey||t.altKey)return;const n=t.key.toLowerCase();if(n==="p"||t.key===" "&&t.shiftKey)t.preventDefault(),ce();else if(t.key==="Enter"&&(l.mode==="Paused"||l.looping))t.preventDefault(),b.setMode("punchin"),A.focus();else if(n==="l"&&(l.mode==="Paused"||l.looping))t.preventDefault(),re();else if(n==="m")t.preventDefault(),ne();else if(t.key==="Escape"&&C)t.preventDefault(),C=!1,X(),S.hidden=!0,w();else if(n==="r")t.preventDefault(),b.setMode("rec"),A.focus();else if(t.key==="="||t.key==="+")t.preventDefault(),ft(I().curPxPerSec*1.3);else if(t.key==="-")t.preventDefault(),ft(I().curPxPerSec/1.3);else if(t.key===","||t.key==="["){t.preventDefault();const a=t.shiftKey?1:10;b.seek(Math.max(0,l.frame-a))}else if(t.key==="."||t.key==="]"){t.preventDefault();const a=t.shiftKey?1:10;b.seek(Math.min(l.len,l.frame+a))}});const Jt=document.getElementById("tl-scroll"),M=document.getElementById("tl-tracks");let Rt=!1;function de(t){const{curPxPerSec:e}=I(),n=M.getBoundingClientRect(),s=Math.max(0,t-n.left),a=Math.round(s/e*60);b.seek(a)}const it=document.getElementById("tl-loop-handle-left");let rt=!1,wt=120;it.addEventListener("pointerdown",t=>{l.anchor<0||(t.stopPropagation(),rt=!0,wt=l.anchor+l.loopLen,z=l.anchor,G=l.loopLen,it.classList.add("is-dragging"),it.setPointerCapture(t.pointerId))});it.addEventListener("pointermove",t=>{if(!rt)return;t.stopPropagation();const{curPxPerSec:e}=I(),n=M.getBoundingClientRect(),s=Math.max(0,t.clientX-n.left),a=Math.round(s/e*60),o=Math.max(0,wt-600),r=Math.max(0,wt-30),i=Math.max(o,Math.min(r,Math.round(a/6)*6)),c=Math.max(30,Math.min(600,wt-i));z=i,G=c,l={...l,anchor:i,frame:i,loopLen:c},w(),ot=i,st=c,Nt(),Ot()});it.addEventListener("pointerup",t=>{rt&&(t.stopPropagation(),rt=!1,it.classList.remove("is-dragging"))});const lt=document.getElementById("tl-loop-handle");let bt=!1,G=120,Bt=!1,st=null;async function Ot(){if(Bt||st===null)return;const t=st;st=null,Bt=!0;try{await b.setLoopFrames(t)}finally{Bt=!1,st!==null&&Ot()}}function _e(t){if(l.anchor<0)return;const{curPxPerSec:e}=I(),n=M.getBoundingClientRect(),s=Math.max(0,t-n.left),a=Math.round(s/e*60),o=Math.max(30,Math.min(600,a-l.anchor));G=Math.round(o/6)*6,l={...l,loopLen:G},w(),st=G,Ot()}lt.addEventListener("pointerdown",t=>{t.stopPropagation(),bt=!0,G=l.loopLen,lt.classList.add("is-dragging"),lt.setPointerCapture(t.pointerId)});lt.addEventListener("pointermove",t=>{bt&&(t.stopPropagation(),_e(t.clientX))});lt.addEventListener("pointerup",t=>{bt&&(t.stopPropagation(),bt=!1,lt.classList.remove("is-dragging"))});const ct=document.getElementById("tl-anchor-tag");let V=!1,pe=0,ue=0,z=0,At=!1,ot=null;async function Nt(){if(At||ot===null)return;const t=ot;ot=null,At=!0;try{await b.seek(t)}finally{At=!1,ot!==null&&Nt()}}function me(t){l.anchor<0||(V=!0,pe=t.clientX,ue=l.anchor,z=l.anchor,ct.classList.add("is-dragging"),M.style.cursor="grabbing")}function fe(t){const{curPxPerSec:e}=I(),n=Math.round((t-pe)/e*60);z=Math.max(0,Math.min(l.len,ue+n)),l={...l,anchor:z,frame:z},w(),ot=z,Nt()}function be(){V=!1,ct.classList.remove("is-dragging"),M.style.cursor=""}const ve=document.getElementById("tl-loop-play-btn");ve.addEventListener("pointerdown",t=>{t.stopPropagation()});ve.addEventListener("click",t=>{t.stopPropagation(),l.looping?b.setMode("pause"):b.setMode("anchor_loop"),H()});ct.addEventListener("pointerdown",t=>{l.anchor<0||t.target.closest(".tl-loop-play-btn")||(t.stopPropagation(),me(t),ct.setPointerCapture(t.pointerId))});ct.addEventListener("pointermove",t=>{V&&(t.stopPropagation(),fe(t.clientX))});ct.addEventListener("pointerup",t=>{V&&(t.stopPropagation(),be())});M.addEventListener("pointerdown",t=>{if(t.target.closest(".tl-memo-pin, .tl-loop-handle, .tl-anchor-tag"))return;const e=l.mode==="Paused"||l.looping;if(J&&e&&l.anchor>=0){const{curPxPerSec:n}=I(),s=M.getBoundingClientRect(),a=Math.round((t.clientX-s.left)/n*60);if(a>=l.anchor&&a<=l.anchor+l.loopLen){me(t),M.setPointerCapture(t.pointerId);return}}Rt=!0,M.setPointerCapture(t.pointerId),de(t.clientX)});M.addEventListener("pointermove",t=>{if(V){fe(t.clientX);return}if(Rt){de(t.clientX);return}const e=l.mode==="Paused"||l.looping;if(J&&e&&l.anchor>=0){const{curPxPerSec:n}=I(),s=M.getBoundingClientRect(),a=Math.round((t.clientX-s.left)/n*60);M.style.cursor=a>=l.anchor&&a<=l.anchor+l.loopLen?"grab":"pointer"}else M.style.cursor="pointer"});M.addEventListener("pointerup",()=>{if(V){be();return}Rt=!1});Jt.addEventListener("wheel",t=>{if(t.ctrlKey||t.metaKey){t.preventDefault();const e=Math.exp(-t.deltaY*.008);ft(I().curPxPerSec*e,t.clientX)}else Math.abs(t.deltaY)>Math.abs(t.deltaX)&&t.shiftKey&&(t.preventDefault(),Jt.scrollLeft+=t.deltaY)},{passive:!1});async function Ke(){let t=!1;try{const a=await fetch("/api/meta"),o=a.headers.get("content-type")??"";a.ok&&o.includes("application/json")&&(t=!0,L={...Gt,...await a.json()})}catch{}mt=!t;const e=document.querySelector(".tb-brand");e&&(e.textContent=mt?`${L.title} · お試し`:L.title);const n=document.getElementById("game-frame-wrap");if(n&&(n.style.aspectRatio=`${L.designWidth} / ${L.designHeight}`),t){try{const a=await fetch("/api/schema");if(a.ok){const o=await a.json();Zt=Ie(o)}}catch{}try{const a=await fetch("/api/doc");a.ok&&(v={...Ut,...await a.json()})}catch{}try{const a=await fetch("/api/ai-memos");if(a.ok){const o=await a.json();Array.isArray(o)?h=o:(Array.isArray(o==null?void 0:o.inbox)&&(h=o.inbox),Array.isArray(o==null?void 0:o.archive)&&(R=o.archive),Array.isArray(o==null?void 0:o.activity)&&(ut=o.activity))}}catch{}try{const a=await fetch("/api/flows");if(a.ok){const o=await a.json();Array.isArray(o)&&o.length>0&&($=o)}}catch{}window.setInterval(async()=>{var a;if(((a=document.activeElement)==null?void 0:a.tagName)!=="TEXTAREA")try{const[o,r]=await Promise.all([fetch("/api/ai-memos"),fetch("/api/flows")]);if(o.ok){const i=await o.json(),c=Array.isArray(i==null?void 0:i.inbox)?i.inbox:[],d=Array.isArray(i==null?void 0:i.archive)?i.archive:[],u=Array.isArray(i==null?void 0:i.activity)?i.activity:[];(JSON.stringify(c)!==JSON.stringify(h)||JSON.stringify(d)!==JSON.stringify(R)||JSON.stringify(u)!==JSON.stringify(ut))&&(h=c,R=d,ut=u,Ft(),w(),E==="memos"&&O())}if(r.ok){const i=await r.json();Array.isArray(i)&&JSON.stringify(i)!==JSON.stringify($)&&($=i,U())}}catch{}},2500)}U(),Ft(),O(),w();const s=document.getElementById("conn-pill");window.setInterval(async()=>{const a=await b.getStatus();a&&(qt||(qt=!0,s.title="WASM 接続中 · 即時反映",s.classList.add("is-connected"),b.patchDoc(v)),l=Vt(a),w())},140)}Ke();
