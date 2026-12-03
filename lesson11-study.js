/* 句型與詞語依課本原行。結構與四道測驗依教學走廊，口說引導及例句自編。 */
(() => {
'use strict';
const practice = [
 {title:'如果……就……', reference:'課本第120頁第2至3行', original:'如果你想打開門，就得使用我頭上的這把金鑰匙。',
  prompt:'下課時忽然下雨了。如果大家還想一起玩，可以怎麼做？', example:'如果操場積水了，我們就到走廊玩猜拳。'},
 {title:'……以免……', reference:'課本第123頁第6行', original:'我得走快點，以免夫人等太久。',
  prompt:'要把水壺放進書包了。你會先做什麼？想避免什麼事？', example:'我把水壺蓋轉緊，以免水漏出來，把聯絡簿弄溼。'},
 {title:'東張西望', reference:'課本第119頁第10行', original:'（東張西望）是誰在說話？',
  prompt:'放學了，校門口擠滿了人。你在找誰？你怎麼找？', example:'我站在校門口東張西望，總算在人群裡看見爸爸那頂紅帽子。'},
 {title:'半信半疑', reference:'課本第120頁第10行', original:'（半信半疑）真的嗎？我看看！',
  prompt:'同學說一片葉子底下躲了三隻蝸牛。你聽了會怎麼做？', example:'弟弟說陽臺上有一隻會學狗叫的鳥，我半信半疑地推開窗戶。'},
 {title:'迫不及待', reference:'課本第121頁第3至4行', original:'變成二十五公分高的愛麗絲迫不及待的想跨出門，想不到門已經鎖上，而那把鑰匙居然沒放在她身邊。',
  prompt:'等了好久，烤箱終於叮了一聲。你最想立刻做什麼？', example:'烤箱一響，我就迫不及待地跑去看那盤星星餅乾。'},
 {title:'不由自主', reference:'課本第121頁第8至9行', original:'難過的愛麗絲不由自主的哭了起來。',
  prompt:'隔壁傳來鼓聲，你有沒有還沒想好，身體就跟著動了起來？', example:'遊行的鼓聲越來越近，我的腳也不由自主地跟著打拍子。'}
];
const phrase={
 title:'短語練習',reference:'課本第119頁第5行',original:'深不見底的兔子洞',
 prompt:'到了午餐時間，阿姨揭開鍋蓋。你看到什麼樣的湯？用「怎麼樣的＋事物」試說。',
 example:'熱氣騰騰的玉米湯'
};
const plot = [
 ['門鎖著。用鑰匙開了門，身體卻太大。','聽三腳桌的提醒，喝果汁變小。'],
 ['門又鎖上。她太矮了，拿不到桌上的鑰匙。','想靠蛋糕改變身高，便吃下蛋糕。'],
 ['身體越長越高，停不下來。','拾起兔子掉落的扇子，搖了幾下。']
];
const summary='為了追兔子先生，愛麗絲掉進兔子洞。她想拿鑰匙開門，卻經歷了身體變小、變大的狀況。在三腳桌的提醒，以及自己的大膽假設與嘗試下，她一一解決問題，最後變回了原形，再度踏上奇幻之旅。';
const idea='遇到困難時，須尋找方法，解決問題。';
const questions=[
 ['愛麗絲為了追什麼而掉進洞裡？',['小狗','小貓','兔子','松鼠'],2,119,3,5],
 ['愛麗絲拿鑰匙將門打開後，遇到了什麼問題？',['被小門的主人發現','身體太大進不了門','門裡面太暗看不到路','三腳桌阻止她進去'],1,120,6,8],
 ['愛麗絲喝了果汁後身體出現怎樣的變化？',['長高','縮小','變色','變胖'],1,121,1,3],
 ['愛麗絲吃完蛋糕不斷長高後，用了什麼東西才變回原形？',['鑰匙','懷錶','果汁','扇子'],3,123,9,11]
];
const marks=['①','②','③','④'];
function routeLink(route,title,active) {
 return `<a href="#lesson11-${route}" ${active?'aria-current="page"':''}>${title}</a>`;
}
function folio(links,label) {
 return `<nav class="practice-folio" aria-label="${label}">${links.join('')}</nav>`;
}
function bookRef(reference) {
 return reference.replace(/\d+/g,n=>`<span class="l11-numeral">${n}</span>`);
}
function controls(id,steps,forward,back){
 return `<div class="l11-actions"><button type="button" data-pattern-move="-1" aria-controls="${id}" disabled>${back}</button><button type="button" data-pattern-move="1" aria-controls="${id}">${forward}</button>${steps||''}</div>`;
}
function practicePage(n) {
 const {title,reference,original,prompt,example}=n===0?phrase:practice[n-1];
 const links=practice.map((p,i)=>routeLink('sentences-'+(i+1),p.title,n===i+1));
 links.unshift(routeLink('sentences','短語',n===0));
 const sourceLabel=n===0?'課本短語':n===5?'課本原句節錄':'課本原句';
 const exampleLabel=n===0?'自編短語':'自編例句';
 const quote=n===5?original.slice(0,original.indexOf('，')+1):original;
 const full=n===5?routeLink('sentences-5-source','讀完整原句'):null;
 return `<section class="l11-study-page l11-practice" data-ink-page="sentences${n?'-'+n:''}">
 <div class="l11-columns"><h1>${title}</h1>
 <div class="l11-study-column l11-ref-column" id="practice-steps" aria-live="polite">
 <div class="l11-before"><h2>${sourceLabel}</h2><p>${quote}</p><small>${bookRef(n===5?'課本第121頁第3行':reference)}</small></div>
 <div data-reveal-step hidden><h2>${exampleLabel}</h2><p>${example}</p></div></div>
 <div class="l11-study-column"><h2>先試說</h2><p>${prompt}</p></div></div>
 ${controls('practice-steps',full,'揭示'+exampleLabel,'回看課本')}</section>${folio(links,'選擇短語、句型或詞語')}`;
}
function practiceSourcePage(){
 const {title,reference,original}=practice[4];
 return `<section class="l11-study-page" data-ink-page="sentences-5-source"><div class="l11-columns l11-single"><h1>${title}</h1>
 <div class="l11-study-column"><h2>課本原句</h2><p>${original}</p><small>${bookRef(reference)}</small></div></div>
 <div class="l11-actions">${routeLink('sentences-5','試說自己的句子')}</div></section>`;
}
const textLink=(route,heading,copy)=>`<a class="l11-section-link" href="#lesson11-${route}"><h2>${heading}</h2><p>${copy}</p></a>`;
function understandPage(){
 return `<section class="l11-study-page" data-ink-page="understand"><div class="l11-columns l11-understand"><h1>讀懂課文</h1>
 ${textLink('structure','課文結構、大意與主旨','看圖說說愛麗絲的奇遇。')}${textLink('quiz-1','閱讀測驗','讀一題，回課文找一個線索。')}</div></section>`;
}
const episodes=['開門','拿鑰匙','變回原形'];
const prompts=[
 ['門開了，愛麗絲能走過去嗎？','三腳桌建議她試試什麼？'],
 ['她變小以後，為什麼又出不去？','小盒子裡的東西能幫她嗎？'],
 ['吃完蛋糕，她最希望什麼事停下來？','兔子先生掉下了什麼？她怎麼用？']
];
const plotTabs=active=>folio([routeLink('structure','結構總圖',active===0),...episodes.map((s,i)=>routeLink('structure-'+(i+1),s,active===i+1)),routeLink('summary','看圖說大意')],'課文結構分頁');
function structurePage(n=0) {
 if(n===0)return `<section class="l11-study-page" data-ink-page="structure"><div class="l11-columns l11-map"><h1>課文結構</h1>
 <section class="l11-study-column"><h2>起因</h2><p>愛麗絲追著兔子先生，掉進兔子洞。</p></section>
 <section class="l11-study-column"><h2>經過</h2><div class="l11-trail">${episodes.map((e,i)=>routeLink('structure-'+(i+1),e)).join('')}</div></section>
 <section class="l11-study-column"><h2>結果</h2><p>愛麗絲變回原形，又踏上奇幻之旅。</p></section></div>
 <div class="l11-actions">${routeLink('structure-1','展開經過')}${routeLink('summary','看圖說大意')}</div></section>${plotTabs(0)}`;
 const event=plot[n-1];
 return `<section class="l11-study-page" data-ink-page="structure-${n}"><div class="l11-columns l11-event-page" id="plot-steps" aria-live="polite">
 <h1>經過・${episodes[n-1]}</h1>
 ${['難題','辦法'].map((name,i)=>`<section class="l11-study-column"><h2>${name}</h2><p class="l11-before">${prompts[n-1][i]}</p><p data-reveal-step hidden>${event[i]}</p></section>`).join('')}</div>
 ${controls('plot-steps',null,'揭示下一步','退回一步')}</section>${plotTabs(n)}`;
}
function summaryPage(n=1){
 const main=n===2;
 return `<section class="l11-study-page" data-ink-page="summary${main?'-2':''}"><div class="l11-columns l11-single"><h1>${main?'課文主旨':'課文大意'}</h1>
 <section class="l11-study-column" id="summary-steps" aria-live="polite">
 <div class="l11-before">${main?'<h2>想一想</h2><p>愛麗絲一次又一次遇到困難，她的做法給了你什麼提醒？</p>':'<h2>看圖試說</h2><div class="l11-story-trail"><p>追兔入洞</p><i aria-hidden="true">←</i><p>開門遇阻</p><i aria-hidden="true">←</i><p>喝果汁變小</p><i aria-hidden="true">←</i><p>吃蛋糕長高</p><i aria-hidden="true">←</i><p>搖扇復原</p></div>'}</div>
 <div data-reveal-step hidden><h2>${main?'主旨':'大意參考'}</h2><p>${main?idea:summary}</p></div></section></div>
 ${controls('summary-steps',routeLink('structure','回看結構圖'),main?'揭示主旨':'揭示大意參考',main?'回到提問':'回到圖示')}</section>${folio([routeLink('structure','課文結構'),routeLink('summary','課文大意',!main),routeLink('summary-2','課文主旨',main),routeLink('quiz-1','閱讀測驗')],'大意與主旨分頁')}`;
}
function clueRoute(n){
 const [, , ,page,start,end]=questions[n-1];
 const keyLine=n===3?end:start;
 return lesson11Reader.routeForLine(page,keyLine)+'-at-'+page+'-'+start+'-'+end+'-from-quiz-'+n;
}
function quizPage(n) {
 const [stem,options,answer,page,start,end]=questions[n-1];
 const links=questions.map((_,i)=>routeLink('quiz-'+(i+1),'第'+(i+1)+'題',i+1===n));
 return `<section class="l11-study-page l11-quiz" data-ink-page="quiz-${n}"><div class="l11-columns"><h1>閱讀測驗</h1>
 <div class="l11-study-column l11-question"><h2>第${'一二三四'[n-1]}題</h2><p>〈兔子先生等等我〉一文中，${stem}</p></div>
 <div class="l11-choices" role="group" aria-label="選擇答案">${options.map((o,i)=>`<button type="button" data-choice="${i}" ${i===answer?'data-correct':''} aria-pressed="false"><span>${marks[i]}</span>${o}</button>`).join('')}</div>
 </div>
 <div class="l11-actions"><a href="#${clueRoute(n)}" aria-label="回課文找線索，第${page}頁第${start}至${end}行">回課文找線索</a><button type="button" data-example="1" aria-controls="quiz-answer" aria-pressed="false">顯示／收起答案</button><output id="quiz-answer" class="l11-answer" aria-live="polite" data-reveal-step hidden>參考答案　${marks[answer]}</output></div></section>${folio([routeLink('structure','課文結構'),...links],'閱讀測驗題號')}`;
}
function bind(root) {
 const group=root.querySelector('.l11-choices');
 root.querySelectorAll('[data-pattern-move],[data-example]').forEach(button=>button.addEventListener('click',()=>queueMicrotask(()=>lessonInk.refresh())));
 if(group)group.onclick=e=>{
  const button=e.target.closest('[data-choice]');
  if(button)for(const choice of group.children)choice.setAttribute('aria-pressed',String(button===choice));
 };
}
window.lesson11Study={practicePage,practiceSourcePage,understandPage,structurePage,summaryPage,quizPage,bind};
})();
