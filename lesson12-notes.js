// Supplementary cards use the same paper, folding animation and Taiwan voice as the vocabulary.
window.lesson12Notes = (() => {
 'use strict';
 let current=null;
 const chartCard={word:'字音字形',sound:'ㄗˋ ㄧㄣ ㄗˋ ㄒㄧㄥˊ',pages:[{label:'',text:''}]};
 const charts={
  'wife-shapes':{src:'lesson12-art/wife-character-chart.png',width:2342,height:1118,label:'妻、淒、棲的字音字形辨析',
   alt:'字音字形辨析。上方括線連起三個同音字，從右向左都是讀作ㄑㄧ的字。妻：妻子、夫妻。淒：淒涼、淒慘。棲：棲息、棲身。'},
  'sell-shapes':{src:'lesson12-art/sell-character-chart.png',width:1262,height:1132,label:'賣、買的字音字形辨析',
   alt:'上方括線連起賣和買。右欄，賣，ㄇㄞˋ：義賣、拍賣。左欄，買，ㄇㄞˇ：購買、買賣。'},
  'double-shapes':{src:'lesson12-art/double-character-chart.png',width:1964,height:1148,label:'倍、陪、賠的字音字形辨析',
   alt:'上方括線連起三個字。由右至左，倍，ㄅㄟˋ：雙倍、倍增。陪，ㄆㄟˊ：陪伴、陪同。賠，ㄆㄟˊ：賠償、賠錢。'},
  'mystery-shapes':{src:'lesson12-art/mystery-character-chart.png',width:1294,height:1090,label:'謎、迷的字音字形辨析',
   alt:'上方括線連起兩個字。右欄，謎，ㄇㄧˊ：謎團、猜謎。左欄，迷，ㄇㄧˊ：迷失、迷路。'}
 };

 // Fit the wide publisher chart in the largest space beside the button and its circled word.
 function placePicture(layer,panel,button,picture){
  const paper=layer.getBoundingClientRect(),tab=button.getBoundingClientRect();
  const word=button.closest('.study-term').getBoundingClientRect();
  const gap=Math.min(16,paper.width*.02,paper.height*.025);
  const left=Math.min(tab.left,word.left)-paper.left, right=Math.max(tab.right,word.right)-paper.left;
  const top=Math.min(tab.top,word.top)-paper.top, bottom=Math.max(tab.bottom,word.bottom)-paper.top;
  const rooms=[
   [0,0,left,paper.height],[right,0,paper.width,paper.height],
   [0,0,paper.width,top],[0,bottom,paper.width,paper.height]
  ];
  const ratio=picture.width/picture.height;
  const best=rooms.map(([x1,y1,x2,y2])=>{
   const w=Math.max(1,Math.min(x2-x1-gap*2,(y2-y1-gap*2)*ratio,paper.width*.84));
   const h=w/ratio;
   return {x:(x1+x2-w)/2,y:(y1+y2-h)/2,w,h};
  }).sort((a,b)=>b.w-a.w)[0];
  for(const [name,value] of Object.entries(best))panel.style.setProperty('--l12-chart-'+name,value+'px');
 }

 function open(button,key){
  const data=charts[key]?{...chartCard,picture:charts[key]}:window.lesson12NotesData[key];
  const host=button.closest('dialog,.l12-reader');
  if(!data||!host)return;

  if(current?.button===button&&!current.closing){close();return;}
  close(true);

  const layer=document.createElement('div');
  layer.className='l11-reader l12-note-layer';
  host.append(layer);
  const audio=document.createElement('audio');
  audio.className='l12-note-audio';
  audio.hidden=true;
  layer.append(audio);
  const panel=window.lesson11WordPanel.create(layer,{
   id:'l12-note-panel',triggers:'[data-l12-note-trigger]',
   onPage:showPage,onClose:()=>close(),onStop:finishReading,onReplay:play,
   onArtOpen:()=>{if(card.pages[index].guided)play(0,true);},
   onArtClose:()=>{if(card.pages[index].guided)finishReading();}
  });
  panel.element.classList.add('l12-note-panel');
  panel.element.classList.toggle('l12-summary-panel',Boolean(data.reveal));
  panel.element.classList.toggle('l12-projection-panel',Boolean(data.reveal)||/^(choice|contrast|cause|exclamation)/.test(key));
  let chartSize;
  if(data.picture){
   panel.element.classList.add('l12-chart-panel');
   panel.element.removeAttribute('aria-labelledby');
   panel.element.setAttribute('aria-label',data.picture.label);
   chartSize=new ResizeObserver(()=>placePicture(layer,panel.element,button,data.picture));
   chartSize.observe(layer);
   placePicture(layer,panel.element,button,data.picture);
  }
  const card={...data,id:key,note:'l12-note-'+key,
   source:data.source?{url:data.source,label:'地理資料'}:null};
  button.dataset.l12NoteTrigger='';
  const state={button,closing:false,remove};
  current=state;
  let index=0,request=0,answerTimer;
  const advance=data.reveal?panel.element.querySelector('[data-word-action="next"]'):null;

  function stop(){
   clearTimeout(answerTimer);
   panel.stopArtCaption();
   request++;
   audio.onended=audio.onerror=null;
   audio.pause();
   panel.setPlayback('idle');
  }
  function finishReading(){
   stop();
   if(advance&&index===0)advance.disabled=false;
  }
  function play(delay=0,enlarged=false){
   stop();
   if(advance&&index===0)advance.disabled=true;
   const page=card.pages[index];
   const clip=enlarged?page.guided.fullAudio:page.guided?.promptAudio||key+'-'+(index+1);
   const completeCaption=enlarged?panel.startArtCaption(page,audio):null;
   const version=request;
   const failed=()=>{
    if(version!==request)return;
    completeCaption?.();
    finishReading();
    panel.setPlayback('error');
   };
   audio.src='lesson12-reader-audio/hsiaochen/'+clip+'.mp3';
   audio.onerror=failed;
   audio.onended=()=>{
    if(version!==request||!audio.ended)return;
    completeCaption?.();
    if(!data.reveal&&index+1<card.pages.length)showPage(index+1);
    else finishReading();
   };
   panel.setPlayback('playing');
   if(delay)answerTimer=setTimeout(()=>audio.play().catch(failed),delay);
   else audio.play().catch(failed);
  }
  function showPage(page){
   if(!card.pages[page]||state.closing)return;
   if(advance&&index===0&&page>0&&advance.disabled)return;
   index=page;
   window.lessonInk?.beforeChange();
   panel.show(button,card,index,data.picture||card.pages[index].art);
   panel.element.classList.toggle('l12-note-single',card.pages.length===1);
   if(advance){
    advance.textContent=index===0?'💡 顯示參考答案':'下一頁';
    advance.classList.toggle('l12-summary-reveal',index===0);
    advance.hidden=index===card.pages.length-1;
   }
   window.lessonInk?.refresh();
   if(!data.picture)play(advance&&index===1?300:0);
  }
  function stopForInk(event){
   if(event.target.closest('.ink-active'))finishReading();
  }
  function remove(immediate){
   state.closing=true;
   stop();
   audio.removeAttribute('src');
   audio.load();
   chartSize?.disconnect();
   layer.removeEventListener('pointerdown',stopForInk,true);
   window.removeEventListener('hashchange',leave);
   window.removeEventListener('pagehide',leave);
   panel.hide(immediate,()=>{
    panel.destroy();
    layer.remove();
    if(current===state)current=null;
   });
   window.lessonInk?.refresh();
  }
  function leave(){close(true);}
  layer.addEventListener('pointerdown',stopForInk,true);
  window.addEventListener('hashchange',leave);
  window.addEventListener('pagehide',leave);
  showPage(0);
 }
 function close(immediate=false){
  if(current&&(!current.closing||immediate))current.remove(immediate);
 }
 return {open,close};
})();
