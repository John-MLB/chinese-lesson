(() => {
'use strict';
const prefix='lesson11-';
const cards=[
 ['text-1','課文','▤','故事便利貼與分角色朗讀'],
 ['write','我會寫字','✎','本課生字與筆順'],
 ['recognize','我會認字','字','認識皿部的字'],
 ['words','認識詞語','詞','怎麼說，畫面更清楚？'],
 ['listen','我會聆聽','聽','聽角色說話，找出線索'],
 ['sentences','造句練習','句','短語、句型與詞語造句'],
 ['understand','讀懂課文','讀','課文結構、大意與主旨、閱讀測驗']
];
const go=route=>{location.hash=route};
const pageRoutes=(stem,count)=>Array.from({length:count},(_,i)=>prefix+stem+'-'+(i+1));
const returnState={};
function open(id,content,button){
 lesson9.openLessonNote(id,button,content,'l11-');
 annotateLesson11(document.querySelector('#lesson-note .note-paper'));
 lessonInk.refresh();
}
function render(app,route,catalogue){
 const evidence=/^lesson11-text-(\d+)(-at-(\d+)-(\d+)-(\d+)-from-quiz-([1-4]))$/.exec(route);
 const canonical=evidence?'lesson11-text-'+evidence[1]:route;
 const suffix=canonical.slice(prefix.length);
 const readers=pageRoutes('text',lesson11Reader.pages.length);
 let readerIndex=readers.indexOf(canonical);
 // Keep bookmarks made during the local review usable.
 if(canonical==='lesson11-script')readerIndex=readers.indexOf(lesson11Reader.routeForLine(123,1));
 const language=lesson11Language.routes.includes(canonical);
 const study=window.lesson11Study;
 const sentenceRoutes=[prefix+'sentences',...pageRoutes('sentences',6)];
 const practiceNumber=sentenceRoutes.indexOf(canonical);
 const quiz=Number(/^quiz-([1-4])$/.exec(suffix)?.[1]||0);
 const menu=canonical==='lesson11';
 const order=[...readers,...['write','recognize','words','listen'].map(id=>prefix+id),
  ...sentenceRoutes,prefix+'understand',prefix+'structure',prefix+'summary',...pageRoutes('quiz',4)];
 const sequenceRoute=readerIndex>=0?readers[readerIndex]:practiceNumber>=0?sentenceRoutes[practiceNumber]:canonical;
 const writingDetail=language&&suffix.startsWith('write-');
 const position=order.indexOf(writingDetail?prefix+'write':sequenceRoute);
 document.body.dataset.lesson='lesson11';
 document.body.classList.toggle('reading-mode',readerIndex>=0);
 document.body.classList.toggle('teaching-page',readerIndex>=0||writingDetail);
 document.body.classList.toggle('sentence-practice-page',Boolean(practiceNumber>=0||quiz||['understand','structure','summary'].includes(suffix)));
 document.title='兔子先生等等我｜國語科備課';
 for(const link of document.querySelectorAll('[data-menu]')){link.hidden=menu;link.href='#lesson11'}
 for(const button of document.querySelectorAll('[data-step]')){
  const delta=Number(button.dataset.step);
  let target=writingDetail&&delta<0?prefix+'write':order[position+delta];
  if(evidence&&target&&readers.includes(target)){
   const neighbor=lesson11Reader.pages[readerIndex+delta];
   if(neighbor?.page===Number(evidence[3])&&neighbor.lastLine>=Number(evidence[4])&&neighbor.firstLine<=Number(evidence[5]))target+=evidence[2];
  }
  button.hidden=position<0;
  button.disabled=!target||position<0;
  button.onclick=target?()=>go(target):null;
 }
 let cleanup;
 if(readerIndex>=0){
  app.innerHTML=lesson11Reader.render(readerIndex);
  cleanup=lesson11Reader.bind(app,{open,go});
  if(evidence){
   const [, , ,p,start,end,q]=evidence;
   app.querySelectorAll('[data-token]').forEach(el=>{
    const [page,line]=el.dataset.token.split('-');
    if(page==='p'+p&&Number(line.slice(1))>=Number(start)&&Number(line.slice(1))<=Number(end))el.classList.add('l11-clue');
   });
   const other=[...new Set([lesson11Reader.routeForLine(p,start),lesson11Reader.routeForLine(p,end)])]
    .filter(h=>h&&h!==readers[readerIndex]).map(h=>`<a href="#${h+evidence[2]}">看另一行線索</a>`).join('');
   app.querySelector('.reading-pager').insertAdjacentHTML('beforeend',`<span class="l11-clue-nav">${other}<a href="#lesson11-quiz-${q}">返回第 ${q} 題</a></span>`);
  }
 }else if(language){
  app.innerHTML=lesson11Language.render(canonical);
  const paper=app.querySelector('[data-ink-page]')||app.firstElementChild;
  paper.dataset.inkPage=suffix;
  if(!writingDetail)annotateLesson11(app);
  else if(!suffix.endsWith('-strokes'))annotateLesson11(app.querySelector('.writing-main'));
  cleanup=lesson11Language.bind(app,canonical,{open,go});
 }else if(practiceNumber>=0||quiz||['structure','summary','understand'].includes(suffix)){
  app.innerHTML=practiceNumber>=0?study.practicePage(practiceNumber):quiz?study.quizPage(quiz):
   suffix==='structure'?study.structurePage():suffix==='summary'?study.summaryPage():study.understandPage();
  study.bind(app);
  annotateLesson11(app);
  if(quiz){
   const selection=returnState[quiz];
   if(selection!=null)app.querySelector(`[data-choice="${selection}"]`)?.click();
   delete returnState[quiz];
   const clue=app.querySelector('a[href*="-from-quiz-"]');
   clue.addEventListener('click',()=>{
    returnState[quiz]=app.querySelector('[data-choice][aria-pressed="true"]')?.dataset.choice;
   });
  }
 }else{
  app.innerHTML=catalogue('第十一課','兔子先生等等我','改寫自路易斯．卡洛爾《愛麗絲夢遊仙境》','lesson11',cards);
  annotateLesson11(app);
 }
 app.scrollTop=0;
 window.scrollTo(0,0);
 lessonInk.refresh();
 return typeof cleanup==='function'?cleanup:undefined;
}
window.lesson11={render};
})();
