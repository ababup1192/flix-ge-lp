(()=>{
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const film=document.querySelector('#film');
if(film){
 document.querySelector('#try-text').textContent={ja:'エディタを試す',en:'Try the editor',zh:'试用编辑器',ko:'에디터 체험',es:'Probar el editor'}[document.documentElement.lang];
 const scenes=[[0,'CREST Harbor','3D'],[4.5,'Harbor','HD-2D'],[8.5,'Rune Spring','2D RPG'],[12.5,'After School','VISUAL NOVEL'],[16.5,'Low Poly','HORROR'],[19,'ASTRAL','3D BENCHMARK']];
 const track=document.querySelector('.track');let last=-1;
 film.addEventListener('timeupdate',()=>{
 const t=film.currentTime;const i=t>23.5?0:scenes.findLastIndex(s=>s[0]<=t);
 if(last!==i){document.querySelector('#scene').textContent='0'+(i+1)+' / 06　'+scenes[i][1];document.querySelector('#genre').textContent=scenes[i][2];last=i}
 track.style.transform='scaleX('+t/24+')';
 });
}
if(!reduced.matches&&'IntersectionObserver' in window){
 const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){if(e.boundingClientRect.top>0)e.target.classList.add('enter');io.unobserve(e.target)}});
 document.querySelectorAll('main section h2,main section .cards,main section .feature,#stratos .grid').forEach(el=>{if(el.getBoundingClientRect().top>=innerHeight)io.observe(el)});
}
})();
document.querySelectorAll('.edition').forEach(el=>el.textContent=({ja:'原版の計測値',en:'Original build metrics',zh:'原版数据',ko:'원본 측정값',es:'Datos originales'})[document.documentElement.lang]);
;(()=>{
const lang=document.documentElement.lang,idx=['ja','en','zh','ko','es'].indexOf(lang),word=s=>s.split('|')[idx];
const pages=[
['why','Flix_GEとは|Why Flix_GE|为什么选择 Flix_GE|Flix_GE 소개|Por qué Flix_GE'],
['features','機能一覧|Features|功能|기능|Funciones'],
['live','ライブエディタ|Live Editor|实时编辑器|라이브 에디터|Editor en vivo'],
['multiplayer','マルチプレイ|Multiplayer|多人游戏|멀티플레이|Multijugador'],
['testing','AIテストとリプレイ|Testing & replay|测试与回放|테스트와 리플레이|Pruebas y repetición'],
['animation','キャラクターを動かす|Character animation|角色动画|캐릭터 애니메이션|Animación 2D'],
['docs','ドキュメント|Docs|文档|문서|Documentación'],
['gallery','ギャラリー|Gallery|作品集|갤러리|Galería'],
['faq','よくある質問|FAQ|常见问题|자주 묻는 질문|Preguntas frecuentes']];
function link(i){const a=document.createElement('a');a.href='/'+pages[i][0]+'.html?lang='+lang;a.textContent=word(pages[i][1]);return a}
const cols=document.querySelectorAll('.foot-cols>div');
if(cols.length===6){
 const novel=cols[2].querySelector('a[href*="/novel-editor/"]');
 if(novel){novel.href='/novel-editor/?lang='+lang;novel.textContent=word('ノベルエディタ|Novel Editor|视觉小说编辑器|노벨 에디터|Editor de novelas')}
 cols[0].querySelector('a').replaceWith(link(0));cols[0].append(link(1),link(3));
 cols[1].append(link(7));cols[3].querySelector('a').before(link(6));cols[2].querySelector('a').replaceWith(link(2));cols[2].append(link(5));cols[3].append(link(4),link(8));
}
const menus=document.querySelectorAll('header details>div');
if(menus.length===2){menus[0].firstElementChild.replaceWith(link(2));menus[0].prepend(link(0),link(1),link(3));menus[0].append(link(4),link(8));menus[0].prepend(link(6));menus[1].prepend(link(7),link(5))}
const nav=document.querySelector('header nav');if(nav){const item=nav.querySelector(':scope > a[href*="rendering"]');if(item)item.replaceWith(link(3));const show=nav.querySelector(':scope > a[href*="#games"]');if(show)show.replaceWith(link(7))}
})();
if(matchMedia('(max-width:900px)').matches){
 const fly=document.querySelector('nav details>div');
 if(fly)for(const url of ['gallery','animation']){
 const item=document.querySelector('.foot-cols a[href^="/'+url+'.html"]');
 if(item)fly.append(item.cloneNode(true))
 }
}

;(()=>{
 const header=document.querySelector('header .globe'),footer=document.querySelector('.foot-cols')
 const language=document.documentElement.lang
 const title=({ja:'コミュニティ',en:'Community',zh:'社区',ko:'커뮤니티',es:'Comunidad'})[language]||'Community'
 const link=document.createElement('a')
 link.className='discord-link'
 link.href='https://discord.gg/CZfV2r9BPR'
 link.target='_blank'
 link.rel='noopener noreferrer'
 link.title='Discord · '+title
 link.setAttribute('aria-label',link.title)
 link.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="currentColor"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.211.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.028C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.042-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.095.252-.193.372-.292a.074.074 0 0 1 .078-.01c3.928 1.794 8.18 1.794 12.06 0a.074.074 0 0 1 .079.01c.12.1.246.198.373.293a.077.077 0 0 1-.008.127c-.597.35-1.22.647-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.029 19.84 19.84 0 0 0 6.002-3.031.078.078 0 0 0 .032-.055c.5-5.177-.838-9.674-3.549-13.659a.061.061 0 0 0-.03-.03ZM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419s.955-2.42 2.157-2.42c1.21 0 2.176 1.095 2.157 2.42 0 1.334-.955 2.419-2.157 2.419Zm7.975 0c-1.182 0-2.156-1.085-2.156-2.419s.954-2.42 2.156-2.42c1.211 0 2.176 1.095 2.157 2.42 0 1.334-.946 2.419-2.157 2.419Z"/></svg>'
 if(header)header.before(link)
 if(footer){
 const group=document.createElement('div'),item=link.cloneNode(true)
 item.append('Discord')
 group.className='community'
 group.append(title,item)
 footer.lastElementChild.before(group)
 const feedback=footer.querySelector('a[href$="/discussions"]')
 if(feedback)group.append(feedback)
 }
})()
