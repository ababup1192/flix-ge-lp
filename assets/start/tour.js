(() => {
  const lang = document.documentElement.lang.split('-')[0];
  const index = ['ja','en','zh','ko','es'].indexOf(lang);
  const t = s => s.split('|')[index] || s.split('|')[1];
  const slides = [
    ['form', '依頼文|Prompt|提示词|요청문|Instrucción',
      '依頼文をAIに貼り付ける|Send the prompt to your AI|将提示词发给 AI|AI에 요청문 보내기|Envía la instrucción a tu IA',
      'アイデアは空欄でもOK。依頼文をコピーし、PCのターミナルを操作できるAIのチャットに貼り付けて送信してください。|Enter an idea or pick an example. Copy the prompt. Paste it into a chat with an AI agent that can run terminal commands and send it. Your idea can be blank.|点击复制按钮，将提示词粘贴到能操作终端的 AI 聊天中并发送。创意可以留空。|요청문을 복사해 터미널을 사용할 수 있는 AI 채팅에 붙여 넣고 보내세요. 아이디어는 비워도 됩니다.|Copia la instrucción y envíala en el chat de un agente con acceso a la terminal. Puedes dejar la idea en blanco.'],
    ['wait','初回設定|Setup|初始设置|초기 설정|Configuración',
      '設定が終わったらAIに戻る|Return to the chat after setup|设置完成后返回 AI|설정 후 AI로 돌아가기|Vuelve al chat tras la instalación',
      'ダッシュボードが開いたら「セットアップが完了しました」と出るまで待ちます。開いたまま元のチャットに戻り、AIに聞かれたらゲームの内容を伝えます。|Wait for “Setup complete” in the dashboard. Leave it open and return to the same chat. Describe your game if the agent asks.|等到控制面板显示“Setup complete”。保持页面打开，返回原来的聊天，如果 AI 询问就描述游戏。|대시보드에 “Setup complete”가 표시되면 창을 열어 둔 채 원래 채팅으로 돌아가세요. AI가 물으면 게임을 설명하세요.|Espera a que aparezca «Setup complete». Deja el panel abierto, vuelve al chat y describe tu juego si la IA te pregunta.'],
    ['game','ゲーム起動|Play|启动游戏|게임 실행|Jugar',
      '一覧からゲームを起動する|Launch your game|从列表启动游戏|목록에서 게임 실행하기|Abre el juego desde la lista',
      'AIが作成したゲームは「マイゲーム」に自動で追加されます。サムネイルの横にある「ゲームを起動」を押して遊んでみましょう。|Your game appears automatically under My games. Click Play game next to its thumbnail to try it.|游戏会自动出现在“My games”中。点击缩略图旁的“Play game”试玩。|게임이 My games에 자동으로 추가됩니다. 썸네일 옆 Play game을 눌러 보세요.|El juego aparece en «My games». Pulsa «Play game» junto a la miniatura para probarlo.'],
    ['editor','調整|Refine|调整|조정|Ajustes',
      '遊びながらAIに相談する|Try a change with your AI|边玩边调整|플레이하며 수정하기|Prueba un cambio con tu IA',
      '「ライブエディタを開く」を押すと、Webビルド後にブラウザで遊べます。元のチャットで「主人公を少し速くして」と頼み、動きの違いを確かめましょう。|Choose Open live editor and wait for the web build. Play in your browser, then ask the same agent to make the character a little faster and try again.|点击“Open live editor”，等待 Web 构建完成后在浏览器试玩。请 AI 加快角色速度，再试一次。|Open live editor를 눌러 웹 빌드 후 브라우저에서 플레이하세요. AI에 캐릭터를 조금 빠르게 해 달라고 요청하고 다시 해 보세요.|Pulsa «Open live editor» y espera a que termine la compilación web. Juega en el navegador y pide a la IA que acelere un poco al personaje.']
  ];
  const title = t('画面で見る、ゲームの始め方|From prompt to play|图解入门|화면으로 보는 시작 가이드|De la idea al juego');
  const form = document.querySelector('.idea-grid');
  const agents = document.querySelector('.agents');
  const heading = document.querySelector('main h1');
  heading.textContent = title;
  heading.id = 'tour-title';
  const header = document.createElement('div');
  header.className = 'tour-heading';
  heading.before(header);
  header.append(heading,document.querySelector('.platforms'));
  document.querySelector('.start-intro').remove();
  document.querySelector('main small').remove();
  const tour = document.createElement('section');
  tour.id = 'tour';
  tour.setAttribute('aria-labelledby','tour-title');
  tour.innerHTML = `
    <div class="steps"></div>
    <div class="tour-panel">
      <button class="screen" aria-label="${t('画面を拡大|Enlarge screenshot|放大截图|화면 확대|Ampliar imagen')}">
        <img loading="lazy" alt=""><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M6 10h8M10 6v8"/></svg>
      </button>
      <div class="tour-info">
        <div aria-live="polite" aria-atomic="true"><output></output><h3></h3><p></p></div>
        <div class="tour-controls"><button aria-label="${t('前へ|Previous|上一页|이전|Anterior')}">←</button><button></button></div>
      </div>
    </div>
    <dialog aria-labelledby="tour-title"><button aria-label="${t('閉じる|Close|关闭|닫기|Cerrar')}">×</button><div><img alt=""></div></dialog>`;
  form.before(tour);
  const find = s => tour.querySelector(s);
  const [prev,next] = tour.querySelectorAll('.tour-controls button');
  const screen = find('.screen img'), dialog = find('dialog');
  const actions = document.createElement('div');
  actions.append(agents,form.querySelector('#copy'),form.querySelector('#copy-status'));
  find('.tour-controls').before(actions);
  find('.screen').before(form);
  const preview = document.createElement('details');
  const label = document.createElement('summary');
  label.textContent = form.querySelector('b').textContent.replace(/^02\s*/, '');
  form.querySelector('label').textContent = form.querySelector('label').textContent.replace(/^01\s*/, '');
  preview.append(label,form.querySelector('pre'));
  preview.open = matchMedia('(min-width:801px)').matches;
  form.lastElementChild.replaceChildren(preview);
  const steps = slides.map((slide,n) => {
    const btn = document.createElement('button');
    btn.innerHTML = '<span>0'+(n+1)+'</span>'+t(slide[1]);
    btn.onclick = () => show(n);
    find('.steps').append(btn);
    return btn;
  });
  let current = 0;
  function show(n) {
    if (!slides[n]) return;
    current = n;
    const [file,,heading,body] = slides[n];
    steps.forEach((btn,j) => j===n ? btn.setAttribute('aria-current','step') : btn.removeAttribute('aria-current'));
    actions.hidden = form.hidden = n !== 0;
    find('.screen').hidden = !n;
    if(n) screen.src = '/assets/start/'+file+'-'+(lang==='ja'?'ja':'en')+'.png';
    screen.alt = find('h3').textContent = t(heading);
    find('.tour-info p').textContent = t(body);
    find('output').textContent = 'STEP 0'+(n+1)+' / 04';
    prev.disabled = n===0;
    next.textContent = n===3 ? t('依頼文に戻る|Back to prompt|返回提示词|요청문으로|Volver al inicio')+' ↺' : t('次へ|Next|下一页|다음|Siguiente')+' →';
  }
  prev.onclick = () => show(current-1);
  next.onclick = () => {
    if(current<3) return show(current+1);
    show(0);
    document.querySelector('#idea').focus({preventScroll:true});

  };
  tour.onkeydown = e => {
    if(dialog.open || e.target.closest('.idea-grid')) return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      show(current+(e.key==='ArrowRight'?1:-1));
      steps[current].focus({preventScroll:true});
    }
  };
  find('.screen').onclick = () => {
    const img = find('dialog img');
    img.src=screen.src;
    img.alt=screen.alt;
    dialog.showModal();
    find('dialog div').scrollTo(0,0);
  };
  dialog.onclick = e => { if(e.target===dialog || e.target.closest('button')) dialog.close(); };
  show(0);
})();
