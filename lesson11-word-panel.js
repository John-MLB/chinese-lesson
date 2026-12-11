/* An in-page vocabulary card keeps its printed word visible while the class reads. */
(() => {
'use strict';

function create(board,{onPage,onClose,onReplay,onStop,onArtOpen,onArtClose,id='l11-word-panel',triggers='[data-l11-word],[data-l11-extra]'}) {
 const panel=document.createElement('section');
 panel.id=id;
 panel.className='l11-word-panel';
 panel.hidden=true;
 panel.tabIndex=-1;
 panel.setAttribute('role','dialog');
 const titleId=id==='l11-word-panel'?'l11-word-title':id+'-title';
 const kindId=id==='l11-word-panel'?'l11-word-kind':id+'-kind';
 panel.setAttribute('aria-labelledby',titleId+' '+kindId);
 panel.innerHTML=`
  <button type="button" class="l11-word-close" data-word-action="close" aria-label="關閉小卡">×</button>
  <div class="l11-word-reading">
   <h2 data-ink-block="b1" class="l11-word-title" id="${titleId}"></h2>
   <h3 data-ink-block="b2" class="l11-word-kind" id="${kindId}"></h3>
   <figure class="l11-card-art" data-ink-block="b4" hidden><img alt=""><figcaption hidden></figcaption></figure>
   <p data-ink-block="b3" class="l11-word-text"></p>
  </div>
  <div class="l11-word-footer">
   <nav class="l11-word-pages" aria-label="小卡翻頁">
    <button type="button" data-word-action="previous">上一頁</button>
    <span class="l11-word-count" aria-live="polite"></span>
    <button type="button" data-word-action="next">下一頁</button>
   </nav>
   <div class="l11-word-tools">
    <button type="button" data-word-action="audio">重聽</button>
    <a class="l11-word-source" target="_blank" rel="noopener noreferrer">萌典</a>
   </div>
   <span class="l11-word-error" role="status" hidden>朗讀未能播放</span>
  </div>`;
 board.append(panel);
 const motion=window.lesson11WordMotion?.create(board,panel);
 const find=selector=>panel.querySelector(selector);
 const action=name=>find('[data-word-action="'+name+'"]');
 const heading=find('.l11-word-title'),kind=find('.l11-word-kind'),text=find('.l11-word-text');
 const figure=find('.l11-card-art'),picture=figure.querySelector('img'),source=find('.l11-word-source');
 const previous=action('previous'),next=action('next'),audio=action('audio');
 const artButton=document.createElement('button');
 artButton.type='button';
 artButton.className='l11-art-open';
 artButton.setAttribute('aria-label','全螢幕檢視插圖');
 const viewer=document.createElement('dialog');
 viewer.className='l11-art-viewer';
 viewer.setAttribute('aria-label','例句插圖');
 viewer.innerHTML='<div class="l11-art-stage"><img alt=""><button type="button" aria-label="關閉全螢幕插圖">×</button></div>';
 const stage=viewer.firstElementChild,largeImage=stage.querySelector('img'),closeArt=stage.querySelector('button');
 panel.append(viewer);
 let captionFrame;
 function stopArtCaption(){cancelAnimationFrame(captionFrame);}
 function startArtCaption(page,narration){
  const caption=document.createElement('p');
  caption.className='l11-art-caption';
  caption.setAttribute('aria-label',page.text);
  const columns=page.text.match(/[^，。！？]*[，。！？]|[^，。！？]+$/gu).map(text=>{
   const element=document.createElement('span');
   element.setAttribute('aria-hidden','true');
   caption.append(element);
   return {element,characters:[...text]};
  });
  const longestColumn=Math.max(...columns.map(({characters})=>characters.length));
  caption.style.setProperty('--caption-size-divisor',Math.max(15,longestColumn+2.8));
  stage.classList.add('l11-guided-art');
  stage.classList.toggle('l11-caption-beside',Boolean(page.guided.captionBeside));
  stage.append(caption);
  const times=page.guided.cueMs;
  let shown=0;
  function update(complete=false){
   let end=shown;
   while(end<times.length&&(complete||times[end]<=narration.currentTime*1000))end++;
   if(end!==shown){
    let remaining=end;
    for(const {element,characters} of columns){
     const count=Math.min(remaining,characters.length);
     element.textContent=characters.slice(0,count).join('');
     remaining-=count;
    }
    shown=end;
   }
   if(shown<times.length)captionFrame=requestAnimationFrame(()=>update());
  }
  captionFrame=requestAnimationFrame(()=>update());
  return ()=>update(true);
 }
 function hideArt(){
  if(document.fullscreenElement===stage)document.exitFullscreen().catch(()=>{});
  if(viewer.open){
   viewer.close();
   stopArtCaption();
   stage.querySelector('.l11-art-caption')?.remove();
   stage.classList.remove('l11-guided-art','l11-caption-beside');
   onArtClose?.();
  }
 }
 function fullscreenChanged(){
  if(document.fullscreenElement===stage)stage.dataset.fullscreen='';
  else if(stage.hasAttribute('data-fullscreen')){
   delete stage.dataset.fullscreen;
   hideArt();
  }
 }
 artButton.onclick=()=>{
  largeImage.src=picture.src;
  largeImage.alt=picture.alt;
  viewer.showModal();
  closeArt.focus();
  stage.requestFullscreen?.().catch(()=>{});
  onArtOpen?.();
 };
 closeArt.onclick=hideArt;
 largeImage.onclick=()=>{
  if(panel.classList.contains('l11-guided-example'))hideArt();
 };
 viewer.oncancel=event=>{event.preventDefault();hideArt();};
 document.addEventListener('fullscreenchange',fullscreenChanged);
 let opener=null;
 let pageIndex=0;

 for(const button of board.querySelectorAll(triggers)){
  button.setAttribute('aria-controls',panel.id);
  button.setAttribute('aria-expanded','false');
 }
 function place() {
  if(!opener)return;
  const paper=board.getBoundingClientRect(),column=(opener.closest('.l11-column')||opener).getBoundingClientRect();
  const outline=opener.getBoundingClientRect(),number=opener.parentElement.querySelector('.study-number')?.getBoundingClientRect()||outline;
  const margin=Math.min(20,paper.width*.03,paper.height*.025);
  const left=Math.min(column.left,outline.left,number.left)-paper.left-2*margin;
  const right=paper.right-Math.max(column.right,outline.right,number.right)-2*margin;
  const room=Math.max(left,right);
  const widthLimit=panel.classList.contains('l12-projection-panel') ? .59 : .42;
  let width=Math.min(paper.width*widthLimit,room);
  let height=paper.height*.89;
  let x=left>right?margin:paper.width-margin-width;
  let y=(paper.height-height)/2;
  // A directly opened narrow lesson can have more room above or below the word.
  if(width<Math.min(paper.width*.64,275)){
   const above=Math.min(number.top,outline.top)-paper.top-2*margin;
   const below=paper.bottom-outline.bottom-2*margin;
   const verticalRoom=Math.max(above,below);
   if(verticalRoom>Math.min(230,paper.height*.38)){
    width=paper.width-2*margin;
    height=Math.min(verticalRoom,paper.height*.74);
    x=margin;
    y=above>below?margin:paper.height-margin-height;
   }
  }
  panel.style.left=x+'px';
  panel.style.top=y+'px';
  panel.style.width=width+'px';
  panel.style.height=height+'px';
 }
 const observer=new ResizeObserver(place);
 observer.observe(board);

 function printReading(element,copy,syllables) {
  if(!syllables){
   element.textContent=copy;
   window.annotateLesson11(element);
   return;
  }
  const sounds=syllables.trim().split(/\s+/);
  let index=0;
  element.replaceChildren();
  // Keep a comma or full stop with its character when the vertical text wraps.
  for(const [unit,char,punctuation] of copy.matchAll(/(\p{Script=Han})([、，。！？]*)|./gu)){
   if(!char){element.append(unit);continue;}
   const ruby=document.createElement('ruby');
   ruby.className='lesson-reading zhuyin-vertical';
   ruby.innerHTML=window.classroomVocabulary.annotatedTitle(char,sounds[index++]);
   if(punctuation){
    const pair=document.createElement('span');
    pair.className='l11-word-pair';
    pair.append(ruby,punctuation);
    element.append(pair);
   }else element.append(ruby);
  }
 }

 function show(button,card,index,art) {
  const changed=button!==opener;
  const page=card.pages[index];
  pageIndex=index;
  if(!changed)motion?.cancel(); // A page turn should show the new text immediately.
  opener?.setAttribute('aria-expanded','false');
  opener=button;
  opener.setAttribute('aria-controls',panel.id);
  opener.setAttribute('aria-expanded','true');
  panel.inert=false;
  panel.hidden=false;
  panel.dataset.page=String(index);
  panel.classList.toggle('l11-illustrated',Boolean(art));
  panel.classList.toggle('l11-reading-extra',Boolean(card.id));
  panel.classList.toggle('l11-guided-example',Boolean(page.guided));
  find('.l11-word-reading').dataset.inkNote=card.note+(index?'-'+(index+1):'');
  if(card.reveal){
   heading.textContent=card.word;
   kind.textContent=page.label;
   text.textContent=page.text;
  }else{
   printReading(heading,card.word,card.sound);
   printReading(kind,page.label,page.headingSound);
   printReading(text,page.guided?.preview||page.text,page.reading);
  }
  figure.hidden=!art;
  if(art){
   if(!art.width){
    figure.prepend(artButton);
    artButton.append(picture);
   }else if(artButton.contains(picture)){
    figure.prepend(picture);
    artButton.remove();
   }
   picture.alt=art.alt;
   picture.src=art.src||'lesson11-reader-art/'+art.file+'.webp';
   const credit=figure.querySelector('figcaption');
   credit.textContent=art.credit||'';
   credit.hidden=!art.credit;
  }else{
   picture.removeAttribute('src');
   picture.alt='';
  }
  const link=art?.source||page.source||card.source;
  source.hidden=!link;
  if(link){
   source.href=link.url;
   source.textContent=link.label;
   source.title=link.title||link.label;
  }else source.removeAttribute('href');
  find('.l11-word-count').textContent=(index+1)+' / '+card.pages.length;
  const hadPageFocus=document.activeElement===previous||document.activeElement===next;
  previous.disabled=index===0;
  next.disabled=(card.reveal&&index===0)||index===card.pages.length-1;
  place();
  if(changed){
   panel.focus({preventScroll:true});
   motion?.open(button);
  }else if(hadPageFocus&&document.activeElement!==previous&&document.activeElement!==next){
   (next.disabled?previous:next).focus({preventScroll:true});
  }
 }
 function setPlayback(state){
  panel.dataset.playback=state;
  audio.textContent=state==='playing'?'停止':'重聽';
  audio.setAttribute('aria-label',state==='playing'?'停止朗讀':'重新朗讀這一頁');
  find('.l11-word-error').hidden=state!=='error';
 }
 function hide(immediate=false,onHidden){
  hideArt();
  const returning=panel.contains(document.activeElement);
  const button=opener;
  opener=null;
  button?.setAttribute('aria-expanded','false');
  if(returning)button?.focus({preventScroll:true});
  panel.inert=true;
  // Release the drawing surface as soon as the teacher returns to the text.
  delete find('.l11-word-reading').dataset.inkNote;
  const finish=()=>{panel.hidden=true;onHidden?.();};
  if(immediate||!motion||!button){
   motion?.cancel();
   finish();
  }else{
   motion.close(button,finish);
  }
 }
 action('close').onclick=()=>onClose();
 previous.onclick=()=>onPage(pageIndex-1);
 next.onclick=()=>onPage(pageIndex+1);
 audio.onclick=()=>panel.dataset.playback==='playing'?onStop():onReplay();
 function outside(event){
  if(!opener||panel.contains(event.target)||opener.contains(event.target))return;
  if(event.target.closest(triggers+',.nav-rail,.ink-panel,.ink-mode-banner,[data-ink-action]'))return;
  onClose();
 }
 function keyboard(event){
  if(viewer.open)return;
  if(!opener||event.altKey||event.ctrlKey||event.metaKey)return;
  if(event.key==='Escape'){
   event.preventDefault();
   event.stopPropagation();
   onClose();
  }else if(panel.contains(event.target)&&['ArrowRight','ArrowLeft'].includes(event.key)){
   event.preventDefault();
   event.stopPropagation();
   const button=event.key==='ArrowRight'?previous:next;
   if(!button.disabled)button.click();
  }
 }
 document.addEventListener('pointerdown',outside);
 document.addEventListener('keydown',keyboard,true);
 function destroy(){
  hideArt();
  document.removeEventListener('fullscreenchange',fullscreenChanged);
  motion?.destroy();
  observer.disconnect();
  document.removeEventListener('pointerdown',outside);
  document.removeEventListener('keydown',keyboard,true);
  panel.remove();
 }
 return {show,setPlayback,hide,destroy,startArtCaption,stopArtCaption,element:panel};
}

window.lesson11WordPanel={create};
})();
