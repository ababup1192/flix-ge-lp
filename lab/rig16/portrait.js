(()=>{
const localeIndex=['ja','en','zh','ko','es'].indexOf(document.documentElement.lang);
const t=line=>line.split('|')[localeIndex]||line.split('|')[1];
const q=s=>document.querySelector('main.rig '+s);
const strings={
'h1':'キャラクターを動かす|Animate your characters|让角色动起来|캐릭터 움직이기|Anima a tus personajes',
'.intro p':'「通常」で絵の上をなぞると、千夏の瞳が指先やカーソルを追います。笑顔にしたり、手を胸の前で組ませたりしてみましょう。|Choose Neutral and move your pointer or finger over the portrait. Chinatsu follows your gaze. Try a smile, then bring her hands together.|选择「自然」，在画像上移动鼠标或手指，千夏的视线会跟随。试试微笑和双手合拢。|기본 표정에서 그림 위로 커서나 손가락을 움직이면 치나츠가 시선을 따라갑니다. 웃거나 손을 모으게 해 보세요.|Elige Neutral y mueve el cursor o el dedo sobre el retrato. Chinatsu seguirá el movimiento. Prueba una sonrisa y junta sus manos.',
'.note':'Webプレビューでは、Rig2dのデモ素材をJavaScriptとCanvasで合成しています。口の動きは音声を使わない簡易再生です。|This web preview layers the Rig2d sample artwork in JavaScript and Canvas. The mouth loop is silent and simulated.|网页预览使用 JavaScript 和 Canvas 合成 Rig2d 示例素材。嘴型采用无声循环模拟。|웹 미리보기는 JavaScript와 Canvas로 Rig2d 예제 이미지를 합성합니다. 입 모양은 음성 없이 반복합니다.|Esta vista web combina las capas del ejemplo de Rig2d con JavaScript y Canvas. La boca usa una animación simulada sin audio.',
'.details h2':'エンジンで、髪の揺れまで。|See the hair sway in-engine.|在引擎里体验发丝摆动。|엔진으로 머리카락의 움직임까지.|El pelo también se mueve en el motor.',
'.details p':'付属のRig2dデモでは、顔の向きに合わせて髪が少し遅れて揺れます。エンジンのリポジトリで以下を実行し、マウスで顔の向きを、1〜5で表情を、Aで腕のポーズを変えてみてください。|In the Rig2d sample, the hair trails the turning head. Run these commands from the engine repository. Move the mouse to turn, press 1–5 for expressions and A for arm poses.|在 Rig2d 示例中，头发会随转头稍后摆动。在引擎仓库运行以下命令，移动鼠标转头，按 1–5 切换表情，按 A 切换手势。|Rig2d 데모에서는 머리카락이 고개를 돌린 뒤 살짝 늦게 흔들립니다. 엔진 저장소에서 아래 명령을 실행하고 마우스로 방향, 1~5로 표정, A로 팔 자세를 바꿔 보세요.|En Rig2d, el pelo sigue el giro de la cabeza con un ligero retraso. Ejecuta estos comandos en el repositorio del motor. Usa el ratón para girar la cabeza, 1–5 para las expresiones y A para la postura.',
'.details a':'ノベルエディタを試す →|Try the novel editor →|试用小说编辑器 →|노벨 에디터 체험 →|Probar el editor de novelas →',
'.stamp':'Webプレビュー|Web preview|网页预览|웹 미리보기|Vista web'
};
for(const [selector,text] of Object.entries(strings))q(selector).textContent=t(text);
const canvas=q('canvas'),ctx=canvas.getContext('2d'),stage=q('.stage');
canvas.setAttribute('aria-label',t('千夏の立ち絵|Chinatsu portrait|千夏的立绘|치나츠 일러스트|Retrato de Chinatsu'));
const sprites={};
const files='layer_hair_back layer_arm_l layer_arm_r layer_torso layer_arms_chest layer_ponytail layer_face_skin eyes_open_sclera eyes_open_pupils eyes_open_frame eyes_half eyes_closed eyes_smile eyes_wide eyes_think mouth_closed mouth_talk mouth_smile mouth_surprise mouth_think layer_hair_front'.split(' ');
const expressions=['closed','smile','surprise','think'];
const flags=['blink','talk','hands'];
const s={face:0,blink:!matchMedia('(prefers-reduced-motion: reduce)').matches,talk:false,hands:false,full:false,x:0,y:0};
const controls=['通常|Neutral|自然|기본|Neutral','笑顔|Smile|微笑|미소|Sonrisa','驚き|Surprise|惊讶|놀람|Sorpresa','考え中|Thinking|思考|생각|Pensar','自動まばたき|Auto blink|自动眨眼|자동 눈 깜박임|Parpadeo','口パク|Talk|说话|말하기|Hablar','手を組む|Clasp hands|双手合拢|손 모으기|Juntar manos','全身|Full view|全身|전체 보기|Cuerpo entero'];
const buttons=controls.map((title,i)=>{
 const b=document.createElement('button');b.type='button';if(i>=4&&i<7)b.append(document.createElement('i'));b.append(t(title));
 b.onclick=()=>{if(i<4)s.face=i;else{const key=i===7?'full':flags[i-4];s[key]=!s[key]}sync();draw()};
 (i===7?stage:i<4?q('.faces'):q('.poses')).append(b);return b;
});
function sync(){buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i<4?s.face===i:s[i===7?'full':flags[i-4]]))}
sync();
let ready=false,blink='',talk=false,raf=0;
function draw(){
 if(!ready)return;
 const eye=(s.blink&&blink)||['open','smile','wide','think'][s.face];
 const mouth=s.talk?(talk?'talk':'closed'):expressions[s.face];
 ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();
 const h=s.full?1152:664;
 const scale=canvas.height/h;
 ctx.translate(canvas.width/2,0);ctx.scale(scale,scale);ctx.translate(-432,s.full?0:-34);
 for(const name of files){
  if(name.startsWith('layer_arm')&&s.hands!==(name==='layer_arms_chest'))continue;
  const img=sprites[name];
  if(name.startsWith('eyes_')){
   if(!name.startsWith('eyes_'+eye))continue;
   const pupil=name==='eyes_open_pupils';
   ctx.drawImage(img,864*(.37+(pupil?s.x*.0052:0)),1152*(.165+(pupil?s.y*.0028:0)),864*.26,1152*.127)
  }else if(name.startsWith('mouth_')){
   if(name==='mouth_'+mouth)ctx.drawImage(img,864*.43,1152*.268,864*.14,1152*.062)
  }else ctx.drawImage(img,0,0,864,1152)
 }
 ctx.restore();
}
new ResizeObserver(()=>{canvas.width=Math.round(stage.clientWidth*2);canvas.height=Math.round(stage.clientHeight*2);draw()}).observe(stage);
function gaze(e){const r=canvas.getBoundingClientRect();s.x=2*(e.clientX-r.left)/r.width-1;s.y=2*(e.clientY-r.top)/r.height-1;if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw()})}
canvas.addEventListener('pointermove',gaze);canvas.addEventListener('pointerdown',gaze);canvas.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse'){s.x=s.y=0;draw()}});
setInterval(()=>{if(!s.blink||document.hidden)return;['half','closed','half',''].forEach((x,i)=>setTimeout(()=>{blink=x;draw()},i*60))},3500);
setInterval(()=>{if(!s.talk||document.hidden)return;talk=!talk;draw()},170);
Promise.all(files.map(async name=>{const img=sprites[name]=new Image();img.src='/lab/rig16/'+name+'.png';await img.decode()})).then(()=>{ready=true;draw()}).catch(()=>{q('.stamp').textContent=t('読み込みエラー|Load failed|加载失败|로드 실패|Error de carga')});
})();
