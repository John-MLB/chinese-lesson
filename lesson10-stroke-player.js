/* Draw the pen track from its starting point inside the exact outline of each stroke. */
window.lesson10StrokePlayer = (() => {
 'use strict';
 let playbackRate=1;
 function board(char){
  const strokes=lesson10StrokePaths[char];
  const paths=strokes.map(([outline,track],i)=>
   `<clipPath id="pen-clip-${i}"><path d="${outline}"/></clipPath>
    <path class="pen-outline" d="${outline}"/>
    <g clip-path="url(#pen-clip-${i})">
     <path class="pen-track" d="${track}" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" visibility="hidden"/>
    </g>
    <path class="pen-filled" d="${outline}" visibility="hidden"/>`).join('');
  return `<svg class="stroke-board" viewBox="0 0 2048 2048" role="img" aria-label="${char}的筆順動畫，共${strokes.length}畫">
    <path class="pen-grid" d="M1024 0V2048M0 1024H2048"/>
    ${paths}</svg>`;
 }
 function controls(){
  return `<div class="stroke-controls" role="group" aria-label="筆順播放控制">
   <output></output>
   <button type="button" data-stroke-play>暫停</button>
   <button type="button" data-stroke-step>下一筆</button>
   <button type="button" data-stroke-restart>重播</button>
   <button type="button" data-stroke-speed aria-pressed="${playbackRate===2}">二倍速</button>
   <a href="https://stroke-order.learningweb.moe.edu.tw/" target="_blank" rel="noopener">教育部筆順學習網</a>
  </div>`;
 }
 function start(root){
  const tracks=[...root.querySelectorAll('.pen-track')];
  const fills=root.querySelectorAll('.pen-filled');
  const status=root.querySelector('.stroke-controls output');
  const play=root.querySelector('[data-stroke-play]');
  const step=root.querySelector('[data-stroke-step]');
  const restart=root.querySelector('[data-stroke-restart]');
  const speed=root.querySelector('[data-stroke-speed]');
  let end=800;
  const timing=tracks.map(track=>{
   const start=end;
   const duration=Math.min(2300,600+track.getTotalLength()*.7);
   end+=duration+440;
   return {start,finish:start+duration};
  });
  const finish=timing.at(-1).finish;
  let position=0,limit=finish,frame=0,last=null;
  function paint(){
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
   const caption=shown?`第 ${shown} 筆／共 ${tracks.length} 畫`:`共 ${tracks.length} 畫`;
   if(status.textContent!==caption)status.textContent=caption;
   step.disabled=position>=finish;
  }
  function pause(){
   cancelAnimationFrame(frame);
   frame=0;
   last=null;
   play.textContent=position>=finish?'再播放':'播放';
  }
  function tick(now){
   if(!root.isConnected)return;
   if(last!==null)position=Math.min(limit,position+Math.min(100,now-last)*playbackRate);
   last=now;
   paint();
   if(position>=limit)pause();
   else frame=requestAnimationFrame(tick);
  }
  function run(to){
   pause();
   limit=to;
   play.textContent='暫停';
   frame=requestAnimationFrame(tick);
  }
  play.onclick=()=>{
   if(frame){pause();return}
   if(position>=finish){position=0;paint()}
   run(finish);
  };
  speed.onclick=()=>{
   playbackRate=playbackRate===1?2:1;
   speed.setAttribute('aria-pressed',String(playbackRate===2));
  };
  restart.onclick=()=>{position=0;paint();run(finish)};
  step.onclick=()=>{
   const next=timing.find(s=>s.finish>position);
   if(!next)return;
   position=Math.max(position,next.start);
   run(next.finish);
  };
  paint();
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)pause();
  else run(finish);
  return pause;
 }
 return {board,controls,start};
})();
