/* Word examples shared by the lessons that have a classroom dictionary. */
window.classroomDictionaryPractice = (() => {
 'use strict';
 const lessons=new Map();
 const escape=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 function reading(text,sounds,highlight=''){
  const syllables=sounds?.split(/\s+/)||[];
  let i=0;
  function annotate(part){
   return [...part].map(ch=>{
    if(!/\p{Script=Han}/u.test(ch))return escape(ch);
    const sound=syllables[i++];
    return sound?'<ruby class="lesson-reading zhuyin-vertical">'+classroomVocabulary.annotatedTitle(ch,sound)+'</ruby>':escape(ch);
   }).join('');
  }
  if(!highlight||!text.includes(highlight))return annotate(text);
  return text.split(highlight).map((part,index)=>(index?'<strong class="dict-sentence-term">'+annotate(highlight)+'</strong>':'')+annotate(part)).join('');
 }
 function register(lesson,examples,oldInkPage){
  lessons.set('lesson'+lesson,{lesson,examples,oldInkPage});
  function button(char,term,html,css){
   const publisher=css==='dict-idiom-choice' && examples[char][term].publisher;
   const attrs=`class="${css}" data-dict-char="${escape(char)}" data-dict-term="${escape(term)}" aria-label="${escape(term)}，${publisher?'社定成語，':''}查看解釋和例句" aria-haspopup="dialog"`;
   // An inline span can split across vertical lines while a native button is an atomic box.
   if(css==='dict-quote')return `<span role="button" tabindex="0" ${attrs}>${html}</span>`;
   return `<button type="button" ${attrs}>${publisher?'<small class="dict-publisher">社定</small>':''}${html}</button>`;
  }
  function quote(char,text,annotate){
   const rows=examples[char]||{};
   // A quoted sentence may illustrate a shorter expression. Only its teaching term is interactive.
   const term=Object.hasOwn(rows,text)?text:Object.keys(rows)
    .filter(t=>!rows[t].supplemental && text.includes(t)).sort((a,b)=>b.length-a.length)[0];
   if(!term)return annotate(text);
   const i=text.indexOf(term);
   return annotate(text.slice(0,i))+button(char,term,annotate(term),'dict-quote')+annotate(text.slice(i+term.length));
  }
  function idioms(char,wordsRoute){
   const items=Object.entries(examples[char]||{}).filter(([,row])=>row.idiom);
   const body=items.length?`<div class="dict-idiom-list" aria-label="選成語">${items.map(([term,row])=>button(char,term,reading(term,row.termSounds),'dict-idiom-choice')).join('')}</div>`
    :`<div class="dict-no-idioms"><p>這個字目前沒有收錄成語。</p><a class="writing-return" href="#${escape(wordsRoute)}">看造詞和例句</a></div>`;
   return `<article class="l11-dict dict-idioms"><header class="dict-bar"><h2>${escape(char)}的成語</h2></header>${body}</article>`;
  }
  return {quote,idioms};
 }
 function bind(dialog,fit){
  const tools=dialog.querySelector('.dict-example-tools'),audio=window.classroomDictionaryAudio;
  const voice=tools.querySelector('[data-dict-voice]'),replay=tools.querySelector('[data-dict-replay]');
  const status=tools.querySelector('[data-dict-status]'),back=tools.querySelector('[data-dict-return]');
  const originalClose=dialog.querySelector('[data-close-example]');
  const originalTitleId=dialog.getAttribute('aria-labelledby');
  let opener=null;
  function refreshVoice(){
   voice.setAttribute('aria-pressed',String(audio.enabled));
   voice.textContent=audio.enabled?'女聲朗讀：開':'女聲朗讀：關';
   const retry=audio.state==='blocked'||audio.state==='error';
   replay.disabled=!audio.enabled;
   replay.textContent=retry?'點此播放':'再聽一次';
   status.textContent=audio.state==='blocked'?'請點一下播放。':audio.state==='error'?'朗讀載入失敗，請再試一次。':'';
  }
  const app=document.getElementById('app');
  app.addEventListener('keydown',event=>{
   if((event.key==='Enter'||event.key===' ') && event.target.matches('.dict-quote')){
    event.preventDefault();
    if(!event.repeat)event.target.click();
   }
  });
  app.addEventListener('click',event=>{
   const trigger=event.target.closest('[data-dict-term]');
   if(!trigger)return;
   const active=lessons.get(document.body.dataset.lesson);
   const {dictChar:char,dictTerm:term}=trigger.dataset;
   const row=active?.examples[char]?.[term];
   if(!row)return;
   opener=trigger;
   const source=trigger.closest('.dict-idioms')?'成語':trigger.closest('.dict-entry')?'字卡':'字義';
   back.textContent='返回'+source;
   lessonInk.beforeChange();
   const paper=dialog.querySelector('.writing-paper');
   paper.dataset.inkPage=active.oldInkPage?.(char,term)||'write-quote-'+char+'-'+term;
   // The original idiom sheets had two sections. Keep their saved handwriting and
   // the original single-section word sheets attached to the same text.
   const meaningBlock=row.idiom?1:3;
   const exampleBlock=row.idiom?3:1;
   paper.innerHTML=`<div class="writing-columns"><section>
    <h2 id="dict-example-term" class="dict-term-title" data-saved-ink-block="b5" aria-label="${escape(term)}">${reading(term,row.termSounds)}</h2>
    <h3 data-saved-ink-block="b${meaningBlock}">解釋</h3><p class="dict-word-meaning" data-saved-ink-block="b${meaningBlock+1}" aria-label="${escape(row.meaning)}">${reading(row.meaning,row.meaningSounds)}</p>
    <h3 data-saved-ink-block="b${exampleBlock}">例句</h3><p class="writing-example" data-saved-ink-block="b${exampleBlock+1}" aria-label="${escape(row.example)}">${reading(row.example,row.exampleSounds,term)}</p>
   </section></div>`;
   dialog.setAttribute('aria-labelledby','dict-example-term');
   tools.hidden=false;
   originalClose.hidden=true;
   dialog.classList.add('dict-example-open');
   dialog.showModal();
   back.focus({preventScroll:true});
   fit();
   lessonInk.refresh();
   audio.open({lesson:active.lesson,char,term,meaning:row.meaning,example:row.example});
   refreshVoice();
  });
  voice.addEventListener('click',()=>audio.toggle());
  replay.addEventListener('click',()=>audio.replay());
  back.addEventListener('click',()=>dialog.close());
  window.addEventListener('classroom-dictionary-audio-change',refreshVoice);
  dialog.addEventListener('close',()=>{
   if(dialog.open||!opener)return;
   audio.close();
   tools.hidden=true;
   originalClose.hidden=false;
   dialog.setAttribute('aria-labelledby',originalTitleId);
   dialog.classList.remove('dict-example-open');
   if(opener.isConnected)opener.focus({preventScroll:true});
   opener=null;
  });
 }
 return {register,bind,reading};
})();
