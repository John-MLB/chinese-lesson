'use strict';
/* Both lessons use the same textbook card, dictionary, stroke player and page controls. */
window.createClassroomWriting = function({prefix, order, writing, book, practice, strokePaths,
                                          cardPage, publisherShapes, shapeFile}) {
 const labels = {card:'字卡',meanings:'字義',strokes:'筆順',idioms:'成語',shape:'字音字形'};
 const glyph=(char,sound)=>classroomVocabulary.annotatedTitle(char,sound);
 const routeFor=(char,topic='card')=>prefix+'-write-'+(order.indexOf(char)+1)+(topic==='card'?'':'-'+topic);
 const lookup=new Map();
 for(const char of order){
  for(const topic of [...Object.keys(labels),'model','words'])lookup.set(routeFor(char,topic),{char,topic});
  if(publisherShapes[char])lookup.set(routeFor(char,'shape-extra'),{char,topic:'shape',extra:true});
  for(const {r,s} of book.positions(char))lookup.set(routeFor(char,book.senseKey(r,s)),{char,topic:'meanings',r,s});
  book.art(char).forEach((item,i)=>{if(item.src)lookup.set(routeFor(char,'art-'+(i+1)),{char,topic:'art',i});});
 }
 // The textbook's three columns run top-to-bottom in right-to-left order.
 function strokeCard(char){
  const index=order.indexOf(char);
  const position=`${100-50*Math.floor(index/5)}% ${25*(index%5)}%`;
  return `<span class="writing-stroke language-stroke" role="img" aria-label="${char}，${writing[char].sound}，課本第${cardPage}頁筆順字卡" style="background-position:${position}"></span>`;
 }
 function action(id,text){
  return `<button type="button" class="language-action" data-language-action="${id}" aria-haspopup="dialog">${text}</button>`;
 }
 function termPractice(entry){
  return `<div class="writing-columns"><section><h3>自編造詞練習</h3><div class="writing-terms">${entry.terms.map(([term],i)=>action('term-'+i,term)).join('')}</div></section></div>`;
 }
 function shapeComparison({char,extra}){
  const group=publisherShapes[char];
  let cards,wordHeight='';
  if(group && !extra){
   // Align comparison heads even when one example has four characters.
   const longest=Math.max(...group.cards.map(card=>[...card.word].length));
   wordHeight=` style="--shape-example-height:${longest}em"`;
   cards=group.cards.map(({char:c,sound,word,wordSound})=>{
    const component=group.type==='形近字'
     ?`<svg class="shape-component" viewBox="0 0 1 1" aria-hidden="true"><use href="${shapeFile}#u${c.codePointAt(0).toString(16)}" width="1" height="1"/></svg>`:'';
    const reading=classroomDictionaryPractice.reading(word,wordSound);
    return `<section><h3>${glyph(c,sound)}${component}</h3><p>${reading}</p></section>`;
   });
  }else{
   cards=writing[char].shapes.map(([c,s,...words])=>`<section><h3>${glyph(c,s)}</h3>${words.map(w=>`<p>${w}</p>`).join('')}</section>`);
  }
  return `<div class="shape-comparison"><div class="shape-grid"${wordHeight}>${cards.join('')}</div></div>`;
 }
 function shapeNavigation({char,extra}){
  const group=publisherShapes[char];
  if(!group)return '<small>教學補充</small>';
  const link=(topic,text,active)=>`<a href="#${routeFor(char,topic)}"${active?' aria-current="page"':''}>${text}</a>`;
  return `<nav class="dict-nav" aria-label="字音字形教材">${link('shape','社定'+group.type,!extra)}${link('shape-extra','教學補充',extra)}</nav>`;
 }
 function writingBody(view){
  const {char,topic}=view,entry=writing[char],route=key=>routeFor(char,key);
  if(topic==='card'||topic==='meanings')return book.render(char,entry,view,route);
  if(topic==='art')return book.renderArt(char,view.i,route);
  if(topic==='model')return strokeCard(char);
  if(topic==='strokes')return lesson10StrokePlayer.board(char,strokePaths[char],entry.radical);
  if(topic==='shape')return shapeComparison(view);
  if(topic==='idioms')return practice.idioms(char,routeFor(char,'words'));
  return termPractice(entry);
 }
 function writingPage(view,route){
  const {char,topic}=view,animated=topic==='strokes',model=topic==='model',index=order.indexOf(char);
  const dictionary=['card','meanings','art','idioms'].includes(topic);
  const label=({model:'課本筆順卡',art:'字典插圖',words:'造詞練習',shape:'字音字形比較',idioms:'成語'})[topic]||labels[topic];
  const links=Object.entries(labels).map(([key,text])=>`<a href="#${routeFor(char,key)}" ${topic===key?'aria-current="page"':''}>${text}</a>`).join('');
  function turn(step){
   const target=order[index+step],label=step>0?'下一字':'上一字';
   const icon=`<span class="turn-arrow" aria-hidden="true">${step>0?'◀':'▶'}</span>`;
   return target?`<a href="#${routeFor(target,animated||model?topic:'card')}" aria-label="${label}，${target}">${step>0?target+icon:icon+target}</a>`:`<button disabled aria-label="沒有${label}">${icon}</button>`;
  }
  let surface=route;
  // Existing handwriting belongs to the original supplemental comparison cards.
  if(topic==='shape' && publisherShapes[char])surface=routeFor(char,view.extra?'shape':'shape-publisher');
  if(topic==='card')surface=route+'-dictionary';
  if(model)surface=routeFor(char);
  if(topic==='words')surface=routeFor(char,'meanings');
  if(topic==='meanings'&&view.r===undefined){
   const {r,s}=book.courseSense(char,writing[char]);
   surface=routeFor(char,book.senseKey(r,s));
  }
  const teaching=topic==='shape'?shapeNavigation(view):'';
  const subtitle=model||animated?`<a class="writing-return" href="#${routeFor(char,model?'strokes':'model')}">${model?'播放筆順':'課本筆順卡'}</a>`:'';
  return `<section class="writing-page language-writing" aria-label="${char}，${label}">
  <a class="writing-home" href="#${prefix}-write" aria-label="回到生字總覽"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9"/></svg><span>生字總覽</span></a>
  <nav class="writing-topics" aria-label="左側生字教學">${links}</nav><div class="writing-main">
  ${dictionary?'':`<div class="writing-heading"><h1>${char}｜${label}</h1>${teaching}${subtitle}</div>`}
  <div class="writing-content ${animated?'stroke-stage animated-stage':model?'stroke-stage':dictionary?'dict-stage':''}" tabindex="-1"><div class="writing-paper" data-ink-page="${surface.slice(prefix.length+1)}" data-ink-base="b0">${writingBody(view)}</div></div>
  ${animated?lesson10StrokePlayer.controls():''}</div><nav class="writing-topics" aria-label="右側生字教學">${links}</nav>
  <nav class="writing-turns" aria-label="生字換頁">${turn(1)}${turn(-1)}</nav></section>`;
 }
 function render(route){
  const view=lookup.get(route);
  if(view)return writingPage(view,route);
  if(route===prefix+'-write'){
   const grid=order.map(char=>`<a href="#${routeFor(char)}" data-writing-card="${char}" aria-label="${char}，開啟生字與字典">${strokeCard(char)}</a>`);
   return `<section class="lesson10-practice writing-overview language-overview" data-ink-page="${route}"><h1 class="visually-hidden">我會寫字</h1><div class="writing-grid">${grid.join('')}</div></section>`;
  }
  return '';
 }
 function bind(root,view){
  const area=root.querySelector('.language-writing .writing-content:has(.writing-columns)');
  let resize;
  if(area){
   const columns=area.querySelector('.writing-columns');
   function fit(){
    let lo=76,hi=102;
    while(lo<hi){
     const size=Math.ceil((lo+hi)/2);
     columns.style.setProperty('--writing-font',size+'px');
     if(columns.offsetWidth<=area.clientWidth-3 && area.scrollHeight<=area.clientHeight)lo=size;
     else hi=size-1;
    }
    columns.style.setProperty('--writing-font',lo+'px');
   }
   fit();resize=new ResizeObserver(fit);resize.observe(area);
   document.fonts.ready.then(()=>{if(area.isConnected)fit()});
  }
  const stopDictionary=book.fit(root);
  const stop=view?.topic==='strokes'?lesson10StrokePlayer.start(root.querySelector('.writing-main')):null;
  return ()=>{resize?.disconnect();stopDictionary?.();stop?.();};
 }
 return {render,bind,lookup,routeFor,glyph,action};
};
