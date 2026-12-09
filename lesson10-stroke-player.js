/* Draw the pen track from its starting point inside the exact outline of each stroke. */
window.lesson10StrokePlayer = (() => {
 'use strict';
 // One-based stroke numbers from the lesson's printed character cards.
 const radicalStrokes={
  幻:[1,2,3],                  // 幺
  旋:[1,2,3,4],                // 方
  扁:[1,2,3,4],                // 戶
  瞬:[1,2,3,4,5],              // 目
  驗:[1,2,3,4,5,6,7,8,9,10],   // 馬
  牙:[1,2,3,4],                // 牙
  芝:[1,2,3,4],                // 艸
  盜:[8,9,10,11,12],           // 皿
  邁:[14,15,16,17],            // 辵
  困:[1,2,7],                  // 囗
  龐:[1,2,3],                  // 广
  搓:[1,2,3],                  // 手
  榮:[11,12,13,14],            // 木
  富:[1,2,3],                  // 宀
  遍:[10,11,12,13]             // 辵
 };
 let playbackRate=1;
 let countEnabled=true;
 let context,voice;
 const tracksBySpeed={
  original:{url:'lesson10-stroke-counts.mp3',slot:1.5},
  triple:{url:'lesson10-stroke-counts-3x.mp3',slot:1}
 };
 const lesson12Counts={
  original:{url:'lesson12-reader-audio/hsiaochen/stroke-counts.mp3',slot:1.5},
  fast:{url:'lesson12-reader-audio/hsiaochen/stroke-counts-fast.mp3',slot:1}
 };
 function recording(){
  if(document.body.dataset.lesson==='lesson12')return playbackRate===1?lesson12Counts.original:lesson12Counts.fast;
  return playbackRate===3?tracksBySpeed.triple:tracksBySpeed.original;
 }
 function prepareVoice(unlock=false){
  const Engine=window.AudioContext||window.webkitAudioContext;
  if(!Engine)return Promise.reject(new Error('audio unavailable'));
  context??=new Engine();
  if(unlock&&context.state!=='running')context.resume().catch(()=>{});
  const track=recording();
  if(!track.loading){
   track.loading=fetch(track.url).then(response=>{
    if(!response.ok)throw new Error('audio unavailable');
    return response.arrayBuffer();
   }).then(bytes=>context.decodeAudioData(bytes)).then(buffer=>{track.buffer=buffer})
     .catch(error=>{track.loading=null;throw error});
  }
  return track.loading;
 }
 // Unlock in the original tap, before hash navigation creates the player.
 document.addEventListener('click',event=>{
  if(event.target.closest('a[href$="-strokes"],.stroke-controls button'))prepareVoice(true).catch(()=>{});
 },true);
 function silence(){
  if(voice){voice.stop();voice=null}
 }
 // The original classroom voice counts to 23. Complete the two additional
 // counts for 鑰 using the same voice's 二十 followed by 四 or 五.
 function longerCount(track,number){
  track.extended??={};
  if(track.extended[number])return track.extended[number];
  const rate=track.buffer.sampleRate,pcm=track.buffer.getChannelData(0);
  function syllables(n){
   let left=Math.round((n-1)*track.slot*rate),right=Math.round(n*track.slot*rate);
   while(left<right&&Math.abs(pcm[left])<.003)left++;
   while(right>left&&Math.abs(pcm[right-1])<.003)right--;
   return pcm.subarray(Math.max(0,left-Math.round(.012*rate)),Math.min(pcm.length,right+Math.round(.018*rate)));
  }
  const tens=syllables(20),units=syllables(number-20);
  const joined=context.createBuffer(1,tens.length+units.length,rate);
  joined.copyToChannel(tens,0);joined.copyToChannel(units,0,tens.length);
  return track.extended[number]=joined;
 }
 function count(number){
  const track=recording();
  if(!track.buffer||context.state!=='running')return;
  silence();
  const source=context.createBufferSource();
  const recorded=number<=Math.round(track.buffer.duration/track.slot);
  source.buffer=recorded?track.buffer:longerCount(track,number);
  // The newer recordings have separate, pitch-preserving fast counts.
  source.playbackRate.value=track===tracksBySpeed.original&&playbackRate===2?1.35:1;
  source.connect(context.destination);
  source.onended=()=>{source.disconnect();if(voice===source)voice=null};
  voice=source;
  if(recorded)source.start(0,(number-1)*track.slot,track.slot);
  else source.start();
 }
 function board(char,strokes=lesson10StrokePaths[char],highlight=radicalStrokes[char]){
  const paths=strokes.map(([outline,track],i)=>
   `<clipPath id="pen-clip-${i}"><path d="${outline}"/></clipPath>
    <path class="pen-outline" d="${outline}"/>
    <g clip-path="url(#pen-clip-${i})">
     <path class="pen-track" d="${track}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" visibility="hidden"/>
    </g>
    <path class="pen-filled${highlight.includes(i+1)?' pen-radical':''}" d="${outline}" visibility="hidden"/>`).join('');
  return `<svg class="stroke-board" viewBox="0 0 2048 2048" role="img" aria-label="${char}的筆順動畫，共${strokes.length}畫">
    <path class="pen-grid" d="M1024 0V2048M0 1024H2048"/>
    ${paths}</svg>`;
 }
 function controls(){
  return `<div class="stroke-controls" role="group" aria-label="筆順播放控制">
   <output></output>
   <button type="button" data-stroke-play>暫停</button>
   <button type="button" data-stroke-restart>重播</button>
   <button type="button" data-stroke-speed="2" aria-pressed="${playbackRate===2}">二倍速</button>
   <button type="button" data-stroke-speed="3" aria-pressed="${playbackRate===3}">三倍速</button>
   <button type="button" data-stroke-count aria-pressed="${countEnabled}">女聲報數</button>
   <small data-count-status role="status"></small>
  </div>`;
 }
 function start(root){
  const strokeBoard=root.querySelector('.stroke-board');
  const tracks=[...root.querySelectorAll('.pen-track')];
  const fills=root.querySelectorAll('.pen-filled');
  const status=root.querySelector('.stroke-controls output');
  const play=root.querySelector('[data-stroke-play]');
  const restart=root.querySelector('[data-stroke-restart]');
  const speeds=root.querySelectorAll('[data-stroke-speed]');
  const countButton=root.querySelector('[data-stroke-count]');
  const message=root.querySelector('[data-count-status]');
  let counted=0,loadFailed=false;
  function loadVoice(){
   loadFailed=false;
   const track=recording();
   prepareVoice().then(()=>{
    if(root.isConnected&&context.state==='running')message.textContent='';
   }).catch(()=>{if(track===recording()){loadFailed=true;message.textContent='報數音檔未載入，可再點播放重試。'}});
  }
  if(countEnabled)loadVoice();
  let end=800;
  const timing=tracks.map(track=>{
   const start=end;
   const duration=Math.min(2300,600+track.getTotalLength()*.7);
   end+=duration+440;
   return {start,finish:start+duration};
  });
  const finish=timing.at(-1).finish;
  let position=0,frame=0,last=null;
  function paint(){
   strokeBoard.classList.toggle('stroke-complete',position>=finish);
   let shown=0;
   timing.forEach(({start,finish},i)=>{
    const fraction=Math.max(0,Math.min(1,(position-start)/(finish-start)));
    const state=fraction===0?'empty':fraction===1?'filled':'drawing';
    const track=tracks[i];
    if(track.dataset.state!==state){
     track.dataset.state=state;
     track.setAttribute('visibility',state==='drawing'?'visible':'hidden');
     fills[i].setAttribute('visibility',state==='filled'?'visible':'hidden');
    }
    if(state==='drawing')track.setAttribute('stroke-dashoffset',1-fraction);
    if(position>=start)shown=i+1;
   });
   if(shown!==counted){
    counted=shown;
    if(shown&&countEnabled)count(shown);
   }
   const caption=shown?`第 ${shown} 筆／共 ${tracks.length} 畫`:`共 ${tracks.length} 畫`;
   if(status.textContent!==caption)status.textContent=caption;
  }
  function pause(){
   cancelAnimationFrame(frame);
   frame=0;
   last=null;
   play.textContent=position>=finish?'再播放':'播放';
  }
  function tick(now){
   if(!root.isConnected)return;
   if(countEnabled&&!loadFailed&&(!recording().buffer||context.state!=='running')){
    if(context?.state!=='running'){
     pause();
     message.textContent='點「播放」開始有聲示範';
    }else{last=null;frame=requestAnimationFrame(tick)}
    return;
   }
   if(last!==null)position=Math.min(finish,position+Math.min(100,now-last)*playbackRate);
   last=now;
   paint();
   if(position>=finish)pause();
   else frame=requestAnimationFrame(tick);
  }
  function run(){
   pause();
   play.textContent='暫停';
   frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
   if(frame){pause();silence();return}
   if(countEnabled){message.textContent='';loadVoice()}
   if(position>=finish){position=0;paint()}
   run();
  };
  speeds.forEach(button=>{
   button.onclick=()=>{
    const selected=Number(button.dataset.strokeSpeed);
    playbackRate=playbackRate===selected?1:selected;
    if(countEnabled)loadVoice();
    speeds.forEach(option=>option.setAttribute('aria-pressed',String(Number(option.dataset.strokeSpeed)===playbackRate)));
   };
  });
  countButton.onclick=()=>{
   countEnabled=!countEnabled;
   countButton.setAttribute('aria-pressed',String(countEnabled));
   message.textContent='';
   if(countEnabled)loadVoice();
   else silence();
  };
  restart.onclick=()=>{silence();if(countEnabled)loadVoice();position=0;paint();run()};
  paint();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)pause();
  else run();
  return ()=>{pause();silence()};
 }
 return {board,controls,start};
})();
