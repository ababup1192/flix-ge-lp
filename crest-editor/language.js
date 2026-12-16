const translations={
'店先のランタンに、ゆっくり揺れる光を追加して。':'Give the lanterns outside the shop a gentle flicker.',
'水面に映る街灯の光を、波に合わせて揺らして。':'Make the reflected lights ripple with the water.',
'この街灯の周りに、淡い光の粒を漂わせて。':'Add a few soft, drifting sparks around this streetlight.',
'「AIメモを見て」と伝えるだけで、あなたの指示に従ってAIが反映を行います。':'Ask your assistant to review the AI notes and apply your changes.',
'まだログはありません。AI に「AIメモを見て」と伝えると、確認・反映の履歴がここに出ます。':'No activity yet. Reviews and updates will appear here.',
'お試し':'Demo','調整中':'Paused','記録中':'Recording','リアルタイム':'Live','フロー再生':'Flow','操作':'Play','AIメモ':'AI Notes','ペンで囲った範囲':'Pen selection','ペン':'Pen','キャンセル':'Cancel','保存':'Save','未処理':'Inbox','アーカイブ':'Archive','＋ 今（':'+ Add at (','）に追加':')','（':' (','）':')','コピー':'Copy','AI の対応ログ':'AI activity','裏側の JsonDoc':'JsonDoc','JSONを見る':'View JSON','ここから遊ぶ':'Play from here','止めて調整':'Pause','ループ区間':'Loop range','最初から':'Restart','全体':'Fit','時間':'Time','インプット':'Input','イベント':'Events','移動開始':'Walk','停止':'Stop','AI Notesを見て':'Review AI notes'
};
function english(){
 document.documentElement.lang="en";
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 const tr=s=>Object.entries(translations).reduce((v,[a,b])=>v.replaceAll(a,b),s);
 while(walker.nextNode()){let n=walker.currentNode;if(n.parentElement.closest('script,style'))continue;let s=tr(n.data);if(n.data!==s)n.data=s}
 document.querySelectorAll('textarea,input').forEach(el=>{if(el.value!==tr(el.value))el.value=tr(el.value)});
}
if(new URLSearchParams(location.search).get('lang')==='en'){
 Object.assign(translations,{'未処理の AIメモはありません。ゲーム画面でオブジェクトを選んで「✨ AIメモ」を貼るとここに溜まります。':'No notes yet. Choose Pen and draw around an area in the game to add a note.','待機':'Ready','ドラッグで囲ってAIメモ':'Draw around an area to add a note','オブジェクトをクリックして選択＆AIメモ':'Select an object to add a note'});
 const translateView=()=>{
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
 const n=walker.currentNode;
 if(n.parentElement.closest('script,style,textarea,input,[contenteditable=true]')||!/[ぁ-龠]/.test(n.data))continue;
 let s=Object.entries(translations).reduce((v,[a,b])=>v.replaceAll(a,b),n.data);
 if(n.data!==s)n.data=s;
 }
 const box=document.getElementById('memo-pop-text');
 if(box && box.placeholder!=='Describe the change…')box.placeholder='Describe the change…';
 };
 document.documentElement.lang='en';translateView();
 new MutationObserver(translateView).observe(document.body,{subtree:true,childList:true,characterData:true});
}
