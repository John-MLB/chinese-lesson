window.lesson12 = (() => {
 'use strict';
 const prefix='lesson12',overview=prefix+'-write';
 const reader=lesson12Reader;
 const language=lesson12Language;
 const sections=[
  [reader.pages[0].route.slice(prefix.length+1),'課文','▤','故事便利貼與課文'],
  ['write','我會寫字','✎','本課十五個生字與筆順'],
  ['recognize','我會認字','字','比較賣和買、鐘和鍾'],
  ['sounds','認識摹聲詞','聲','聽句子裡的聲音'],
  ['sentences','認識句子','句','「不是……就是……」'],
  [null,'大意、主旨、結構','讀','準備中'],
  [null,'閱讀測驗','問','準備中'],
  [null,'習作','習','準備中']
 ];
 const {entries,publisherShapes,sounds,phrases}=lesson12WritingData;
 const practice=classroomDictionaryPractice.register(12,lesson12DictionaryExamples);
 const book=createClassroomDictionary(lesson12Dictionary,lesson12DictionaryArt,{},practice);
 const writing=createClassroomWriting({prefix,order:Object.keys(entries),writing:entries,book,practice,
  strokePaths:lesson12StrokePaths,cardPage:134,publisherShapes,shapeFile:'lesson12-shape-components.svg'});
 const sequence=[...reader.pages.map(p=>p.route),overview,...language.routes.keys()];
 function annotate(root){if(root)annotateReading(root,sounds,phrases,true);}
 function openNote(id,content,button){
  lesson9.openLessonNote(id,button,content,'l12-');
  annotate(document.querySelector('#lesson-note .note-paper'));
  lessonInk.refresh();
 }
 function bindWriting(app,view){
  const stop=writing.bind(app,view);
  function openTerm(event){
   const button=event.target.closest('[data-language-action]');
   if(!button||view?.topic!=='words')return;
   const entry=entries[view.char],i=Number(button.dataset.languageAction.slice(5));
   const [term,example]=entry.terms[i];
   lesson11Language.openPagedNote(openNote,writing.routeFor(view.char,'words')+'-term-'+i,{
    category:'造詞練習',title:[...term].map(c=>'<span>'+c+'</span>').join(''),
    chapters:[['自編例句',example],['回課文找字','「'+entry.word+'」在課本第 '+entry.at+'。']]
   },button);
  }
  app.addEventListener('click',openTerm);
  return ()=>{app.removeEventListener('click',openTerm);stop();};
 }
 function render(app,route,catalogue){
  const view=writing.lookup.get(route),position=sequence.indexOf(view?overview:reader.resolveRoute(route));
  const menu=position<0,reading=!menu&&position<reader.pages.length;
  const focus=language.routes.has(route);
  document.body.dataset.lesson=prefix;
  document.title='老鞋匠和小精靈｜國語科備課';
  document.body.classList.toggle('reading-mode',reading||focus);
  document.body.classList.toggle('teaching-page',reading||focus||Boolean(view));
  document.body.classList.remove('sentence-practice-page');
  for(const link of document.querySelectorAll('[data-menu]')){link.hidden=menu;link.href='#'+prefix}
  for(const button of document.querySelectorAll('[data-step]')){
   const step=Number(button.dataset.step);
   const target=view&&step<0?overview:sequence[position+step];
   button.hidden=menu;button.disabled=menu||!target;
   button.onclick=target&&!menu?()=>{location.hash=target}:null;
  }
  let cleanup;
  if(menu){
   app.innerHTML=catalogue('第十二課','老鞋匠和小精靈','改寫自格林童話',prefix,sections);
  }else if(reading){
   app.innerHTML=reader.render(position);
   cleanup=reader.bind(app);
  }else if(focus){
   app.innerHTML=language.render(route);
   cleanup=language.bind(app,route);
  }else{
   app.innerHTML=writing.render(route);
   if(!view)app.firstElementChild.dataset.inkPage='write';
   if(view&&!app.querySelector('.l11-dict')&&view.topic!=='strokes')annotate(app.querySelector('.writing-main'));
   cleanup=bindWriting(app,view);
  }
  app.scrollTop=0;window.scrollTo(0,0);
  lessonInk.refresh();
  return cleanup;
 }
 return {render};
})();
