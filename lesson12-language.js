window.lesson12Language = (() => {
 'use strict';
 const {titles,sections,clips}=lesson12LanguageData;
 const routes=new Map(Object.keys(titles).flatMap(id=>[
  ['lesson12-'+id,{id,index:0}],['lesson12-'+id+'-2',{id,index:1}]
 ]));
 const speakerIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>';

 function play(keys,label){
  return '<button type="button" class="l12-focus-play" data-focus-audio="'+keys+'" aria-label="'+label+'" title="'+label+'" aria-pressed="false">'+speakerIcon+'</button>';
 }
 function glyph(char,sound,change){
  return '<ruby class="lesson-reading zhuyin-vertical'+(change?' l12-focus-component '+change:'')+'"'+
   (change?' data-component="'+char+'"':'')+'>'+classroomVocabulary.annotatedTitle(char,sound)+'</ruby>';
 }
 function print(text,sounds,marks={}){
  const syllables=sounds.split(' ');
  const highlight=[];
  for(const [tone,words] of Object.entries(marks)){
   for(const word of words){
    for(let at=text.indexOf(word);at>=0;at=text.indexOf(word,at+word.length)){
     const match={tone};
     for(let i=at;i<at+word.length;i++)highlight[i]=match;
    }
   }
  }
  const groups=[];
  let index=0;
  for(const [at,char] of [...text].entries()){
   const content=/\p{Script=Han}/u.test(char)?glyph(char,syllables[index++]):
    char==='◼'?'<span class="l12-focus-swatch" role="img" aria-label="藍色標示"></span>':char;
   const mark=highlight[at];
   const token=mark?'<span class="l12-focus-'+mark.tone+'">'+content+'</span>':content;
   if(at&&(/[。，、？！；：…]/u.test(char)||(mark&&mark===highlight[at-1])))groups.at(-1).push(token);
   else groups.push([token]);
  }
  return groups.map(group=>group.length>1?'<span class="l12-focus-run">'+group.join('')+'</span>':group[0]).join('');
 }
 function copy(id,rows,marks){
  return '<p class="l12-focus-copy" style="--rows:'+rows+'">'+print(...clips[id].slice(0,2),marks)+'</p>';
 }
 function art(file,alt){
  return '<img class="l12-focus-picture" src="lesson12-art/language/'+file+'.webp" alt="'+alt+'">';
 }
 function figure(file,alt){
  return '<figure class="l12-focus-figure">'+art(file,alt)+'</figure>';
 }
 function textCard(id,rows,{label='播放這段文字',number='',marks,kind=''}={}){
  return '<section class="l12-focus-card '+kind+'"><div class="l12-focus-tools">'+
   (number?'<span class="l12-focus-number">'+number+'.</span>':'')+play(id,label)+'</div>'+copy(id,rows,marks)+'</section>';
 }
 function wordGroup(id,component){
  const [text,reading]=clips[id];
  const [char,terms]=text.split('。'),syllables=reading.split(' ');
  return '<section class="l12-focus-group">'+play(id,'朗讀'+char+'和詞語')+
   '<div class="l12-focus-glyph">'+glyph(char,syllables[0],component)+'</div>'+
   '<span class="l12-focus-down" aria-hidden="true">↓</span>'+
   '<p class="l12-focus-wordlist">'+print(terms,syllables.slice(1).join(' '),{stress:[char]})+'</p></section>';
 }
 function compareWords(groups){
  return '<div class="l12-focus-comparison">'+groups.map(([id,part])=>wordGroup(id,part)).join('')+'</div>';
 }
 function pictureNote(id,rows,marks,file,alt){
  return '<div class="l12-focus-note-wrap">'+textCard(id,rows,{kind:'l12-focus-note',label:'播放說明',marks})+
   art(file,alt)+'</div>';
 }
 const pattern={stress:['不是','就是','……']};
 const sounds={sound:['滴答滴答','嘖嘖','撲通']};
 const pages={
  recognize:[
   ()=>textCard('compare',12,{label:'播放比較問題',marks:{stress:['賣','買','鐘','鍾']},kind:'l12-focus-prompt'})+
    compareWords([['sell','top'],['buy']])+
    textCard('market',16,{label:'播放跳蚤市場的例句',marks:{blue:['義賣','購買']}})+
    figure('toy-stall','男孩在跳蚤市場的攤位上擺出自己帶來的玩具。'),
   ()=>compareWords([['clock','right'],['fond','right']])+
    textCard('collector',13,{label:'播放收藏時鐘的例句',marks:{blue:['時鐘','情有獨鍾']}})+
    figure('clock-collection','阿姨用放大鏡觀察收藏的老式時鐘。')
  ],
  sounds:[
   ()=>textCard('soundPrompt',11,{label:'播放讀一讀',kind:'l12-focus-prompt'})+
    textCard('tick',12,{label:'播放第一句',number:1,marks:sounds})+
    textCard('tickNote',13,{label:'播放滴答的說明',kind:'l12-focus-note',marks:{stress:['滴答']}})+
    figure('midnight-clock','時鐘指向十二點，窗外是夜空與月亮。'),
   ()=>'<div class="l12-focus-examples">'+textCard('marvel',13,{number:2,label:'播放第二句',marks:sounds})+
    textCard('heartbeat',14,{number:3,label:'播放第三句',marks:sounds})+'</div>'+
    pictureNote('soundNote',12,{},'sound-reader','黃色的小角色指向摹聲詞說明。')+
    '<section class="l12-focus-practice"><div class="l12-focus-tools"><h2><span aria-hidden="true">💡</span>'+
    print(...clips.practiceTitle)+'</h2>'+play('practiceTitle practice','播放我會運用的說明')+'</div>'+
    '<div class="l12-focus-exercise">'+copy('practice',10)+
    '<div class="l12-focus-samples">'+['snap','chatter','drip'].map(id=>
     '<div>'+play(id,'朗讀'+clips[id][0])+copy(id,4)+'</div>').join('')+'</div></div></section>'
  ],
  sentences:[
   ()=>textCard('sentencePrompt',13,{label:'播放念一念',marks:pattern,kind:'l12-focus-prompt'})+
    '<div class="l12-focus-situations">'+textCard('customer',15,{number:1,label:'播放第一句',marks:{
     ...pattern,blue:['轉身失望離去'],green:['回家耐心等待']
    }})+'<div class="l12-focus-choice-list">'+['leave','wait'].map((id,i)=>{
     const label=clips[id][0].split('：')[0],reading=clips[id][1].split(' ').slice(0,3).join(' ');
     return '<div class="l12-focus-choice l12-focus-'+(i?'green':'blue')+'">'+
      print(label,reading)+play(id,'朗讀'+label)+'</div>';
    }).join('')+'</div></div>',
   ()=>textCard('shoemaker',15,{number:2,label:'播放第二句',marks:pattern})+
    figure('leather-work','上圖是剪裁皮革，下圖是用針線縫製皮革。')+
    textCard('elves',15,{number:3,label:'播放第三句',marks:pattern})+
    pictureNote('sentenceNote',14,pattern,'sentence-reader','捧著書的小角色提醒讀者留意句型。')
  ]
 };
 function render(route){
  const {id,index}=routes.get(route);
  const title=titles[id][0];
  const {number,bookPage}=sections[id];
  const first='#lesson12-'+id,second=first+'-2';
  return '<section class="l12-focus" data-ink-page="'+route+'" aria-labelledby="l12-focus-title">'+
   '<div class="l12-focus-header"><div class="l12-focus-heading"><h1 id="l12-focus-title">'+
   '<span>'+number+'、</span>'+print(...titles[id])+'</h1><p>課本 '+bookPage+' 頁</p></div>'+
   '<div class="l12-focus-actions"><button type="button" class="l12-focus-all l12-focus-section" data-focus-section aria-pressed="false">'+
   speakerIcon+'<span>整部分朗讀</span></button>'+
   '<button type="button" class="l12-focus-all" data-focus-audio="all" aria-pressed="false">'+speakerIcon+'<span>本頁朗讀</span></button></div></div>'+
   '<div class="l12-focus-content l12-focus-'+id+'-'+(index+1)+'" data-ink-block="content" aria-label="'+title+'，由右至左讀">'+pages[id][index]()+'</div>'+
   '<nav class="l12-focus-pager" aria-label="'+title+'翻頁">'+
   (index?'<a href="'+first+'">上一頁</a>':'<span></span>')+'<span>'+(index+1)+' / 2</span>'+
   (index?'<span></span>':'<a href="'+second+'">下一頁</a>')+'</nav>'+
   '<p class="l12-focus-status" role="status" hidden>朗讀載入失敗，請再點一次。</p>'+
   '<audio preload="none" hidden></audio></section>';
 }
 // Keep the continuous recording outside the page while the router replaces it.
 let sectionPlayer=null;
 function syncSection(){
  const audio=sectionPlayer?.audio;
  document.querySelector('[data-focus-section]')?.setAttribute('aria-pressed',String(Boolean(audio&&!audio.paused&&!audio.ended)));
 }
 function closeSection(){
  if(!sectionPlayer)return;
  const {audio,controls}=sectionPlayer;
  sectionPlayer=null;
  window.removeEventListener('pagehide',closeSection);
  audio.pause();
  audio.removeAttribute('src');
  audio.load();
  controls.remove();
  syncSection();
 }
 function toggleSection(id){
  if(!sectionPlayer){
   const controls=document.createElement('div');
   controls.className='l12-focus-section-player';
   controls.innerHTML='<audio controls preload="none" aria-label="'+titles[id][0]+'整部分朗讀"></audio>'+
    '<button type="button" aria-label="結束整部分朗讀">×</button><span role="status"></span>';
   const audio=controls.querySelector('audio');
   const player={id,audio,controls,pendingRoute:null};
   sectionPlayer=player;
   audio.src='lesson12-reader-audio/language/'+id+'-full.mp3';
   function follow(){
    if(sectionPlayer!==player)return;
    const current=location.hash.slice(1);
    if(routes.get(current)?.id!==id)return;
    const target='lesson12-'+id+(audio.currentTime>=sections[id].secondPageAt?'-2':'');
    if(current!==target){
     player.pendingRoute=target;
     location.replace('#'+target);
    }
   }
   audio.onplay=()=>{follow();syncSection();};
   audio.ontimeupdate=()=>{if(!audio.paused&&!audio.seeking)follow();};
   audio.onseeked=follow;
   audio.onpause=syncSection;
   audio.onended=()=>{follow();syncSection();};
   audio.onerror=()=>{
    if(sectionPlayer===player&&audio.error)controls.querySelector('[role="status"]').textContent='朗讀載入失敗。';
   };
   controls.querySelector('button').onclick=closeSection;
   document.body.append(controls);
   window.addEventListener('pagehide',closeSection);
  }
  const {audio,controls}=sectionPlayer;
  if(!audio.paused){
   audio.pause();
   syncSection();
   return;
  }
  if(audio.ended)audio.currentTime=0;
  const status=controls.querySelector('[role="status"]');
  status.textContent='';
  audio.play().catch(error=>{
   if(audio.isConnected&&error.name!=='AbortError')status.textContent='無法播放整部分朗讀。';
  });
 }
 function bind(root,route){
  const page=root.querySelector('.l12-focus');
  const audio=page.querySelector('audio');
  const status=page.querySelector('[role="status"]');
  const controls=[...page.querySelectorAll('[data-focus-audio]')];
  const {id}=routes.get(route);
  const readPage=[id,...controls.slice(1).flatMap(button=>button.dataset.focusAudio.split(' '))];
  if(sectionPlayer?.pendingRoute===route)sectionPlayer.pendingRoute=null;
  syncSection();
  let active,generation=0;
  function stop(){
   generation++;
   audio.pause();
   audio.onended=audio.onerror=null;
   active?.setAttribute('aria-pressed','false');
   active=null;
  }
  function onClick(event){
   const button=event.target.closest('[data-focus-audio],[data-focus-section]');
   if(!button||!page.contains(button))return;
   if(button.hasAttribute('data-focus-section')){
    stop();
    status.hidden=true;
    toggleSection(id);
    return;
   }
   closeSection();
   const replay=button!==active;
   stop();
   status.hidden=true;
   if(!replay)return;
   active=button;
   active.setAttribute('aria-pressed','true');
   const keys=button.dataset.focusAudio;
   const queue=keys==='all'?[...readPage]:keys.split(' ');
   const request=generation;
   function fail(){
    if(request!==generation)return;
    stop();
    status.hidden=false;
   }
   function next(){
    if(request!==generation)return;
    const clip=queue.shift();
    if(!clip){stop();return;}
    audio.src='lesson12-reader-audio/language/'+clip+'.mp3';
    audio.onended=()=>{if(audio.ended)next();};
    audio.onerror=()=>{if(audio.error)fail();};
    audio.play().catch(fail);
   }
   next();
  }
  page.addEventListener('click',onClick);
  return ()=>{
   page.removeEventListener('click',onClick);
   stop();
   audio.removeAttribute('src');
   audio.load();
   if(sectionPlayer&&sectionPlayer.pendingRoute!==location.hash.slice(1))closeSection();
  };
 }
 return {routes,render,bind};
})();
