/* Project narrow bands of the printed card onto a curved sheet, from the word to its reading position. */
(() => {
'use strict';

const mix=(a,b,t)=>a+(b-a)*t;
function ease(t) {
 t=Math.max(0,Math.min(1,t));
 return t*t*(3-2*t);
}

function geometry(board,panel,opener) {
 const paper=board.getBoundingClientRect(),card=panel.getBoundingClientRect(),word=opener.getBoundingClientRect();
 if(!card.width||!card.height||!word.width||!word.height)return null;
 const horizontal=card.right<=word.left+1||card.left>=word.right-1;
 const along=horizontal?'left':'top',across=horizontal?'top':'left';
 const length=horizontal?'width':'height',breadth=horizontal?'height':'width';
 const nearWord=word[along]+word[length]/2;
 const sign=card[along]+card[length]/2>=nearWord?1:-1;
 return {
  horizontal,sign,length:card[length],breadth:card[breadth],
  start:nearWord+sign*(word[length]/2+1)-paper[along],
  startCross:word[across]+word[breadth]/2-paper[across],
  slit:Math.max(8,Math.min(30,word[breadth]*.25)),
  destination:card[along]-paper[along],
  destinationCross:card[across]+card[breadth]/2-paper[across]
 };
}

// Cross sections near the word release last. Their different speeds bend the sheet and
// keep the narrow throat attached while the opposite edge opens to its full breadth.
function crossSection(g,u,t) {
 const fraction=Math.max(0,Math.min(1,u/g.length));
 const reach=g.sign>0?fraction:1-fraction;
 const front=ease(t/.82),back=ease((t-.29)/.71);
 const travel=mix(back,front,ease(reach));
 const spread=ease((t-.35*(1-ease(reach)))/mix(.65,.78,ease(reach)));
 const crossCenter=mix(g.startCross,g.destinationCross,spread);
 const scale=mix(g.slit/g.breadth,1,spread);
 const along=mix(g.start+g.sign*1.6*reach,g.destination+fraction*g.length,travel);
 // Extrapolate the shadow just beyond the physical card.
 return {along:along+(u-fraction*g.length)*mix(.002,1,travel),center:crossCenter,scale};
}

// Paint the actual laid-out card once. Range rectangles carry its exact glyph positions,
// including the separate Zhuyin letters and tone marks. No second text layout is needed.
const pad=26;
function paintCard(panel,density) {
 const card=panel.getBoundingClientRect();
 const image=document.createElement('canvas');
 image.width=Math.ceil((card.width+pad*2)*density);
 image.height=Math.ceil((card.height+pad*2)*density);
 const ctx=image.getContext('2d');
 if(!ctx?.roundRect)return null;
 ctx.setTransform(density,0,0,density,(pad-card.x)*density,(pad-card.y)*density);
 function roundedBox(element) {
  const r=element.getBoundingClientRect(),style=getComputedStyle(element);
  if(!r.width||!r.height)return;
  const radius=Math.min(parseFloat(style.borderTopRightRadius)||0,r.width/2,r.height/2);
  const thickness=parseFloat(style.borderTopWidth)||0;
  const inset=thickness/2;
  ctx.save();
  ctx.globalAlpha=Number(style.opacity);
  ctx.beginPath();
  ctx.roundRect(r.x+inset,r.y+inset,r.width-2*inset,r.height-2*inset,Math.max(0,radius-inset));
  ctx.fillStyle=style.backgroundColor;
  ctx.fill();
  if(thickness){ctx.lineWidth=thickness;ctx.strokeStyle=style.borderTopColor;ctx.stroke();}
  ctx.restore();
 }
 const style=getComputedStyle(panel);
 const radius=parseFloat(style.borderTopLeftRadius);
 ctx.fillStyle=style.backgroundColor;
 ctx.save();
 ctx.beginPath();ctx.roundRect(card.x,card.y,card.width,card.height,radius);
 ctx.shadowColor='#353e321f';ctx.shadowOffsetX=8*density;ctx.shadowOffsetY=11*density;ctx.shadowBlur=20*density;ctx.fill();
 ctx.shadowColor='#62644538';ctx.shadowOffsetX=5*density;ctx.shadowOffsetY=6*density;ctx.shadowBlur=0;ctx.fill();
 ctx.restore();
 ctx.save();
 ctx.clip();
 const footer=panel.querySelector('.l11-word-footer'),f=footer.getBoundingClientRect(),fs=getComputedStyle(footer);
 ctx.fillStyle=fs.backgroundColor;ctx.fillRect(f.x,f.y,f.width,f.height);
 ctx.fillStyle=fs.borderTopColor;ctx.fillRect(f.x,f.y,f.width,parseFloat(fs.borderTopWidth));
 const title=panel.querySelector('.l11-word-title'),h=title.getBoundingClientRect(),hs=getComputedStyle(title);
 ctx.fillStyle=hs.borderLeftColor;ctx.fillRect(h.x,h.y,parseFloat(hs.borderLeftWidth),h.height);
 const picture=panel.querySelector('.l11-card-art:not([hidden]) img');
 if(picture?.complete&&picture.naturalWidth){
  const box=picture.getBoundingClientRect();
  const scale=Math.min(box.width/picture.naturalWidth,box.height/picture.naturalHeight);
  const w=picture.naturalWidth*scale,h=picture.naturalHeight*scale;
  ctx.drawImage(picture,box.x+(box.width-w)/2,box.y+(box.height-h)/2,w,h);
 }
 for(const button of panel.querySelectorAll('button'))roundedBox(button);
 const range=document.createRange(),walker=document.createTreeWalker(panel,NodeFilter.SHOW_TEXT);
 ctx.textAlign='center';
 while(walker.nextNode()){
  const node=walker.currentNode,copy=node.textContent;
  if(!copy.trim())continue;
  range.selectNodeContents(node);
  const r=range.getBoundingClientRect();
  if(!r.width||!r.height)continue;
  const cs=getComputedStyle(node.parentElement);
  ctx.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;
  ctx.fillStyle=cs.color;
  ctx.globalAlpha=Number(cs.opacity);
  const m=ctx.measureText(copy);
  const baseline=(m.fontBoundingBoxAscent-m.fontBoundingBoxDescent)/2;
  ctx.fillText(copy,r.x+r.width/2,r.y+r.height/2+(Number.isFinite(baseline)?baseline:parseFloat(cs.fontSize)*.32));
 }
 ctx.globalAlpha=1;
 const svg=panel.querySelector('.ink-layer');
 if(svg?.childElementCount){
  const ink=svg.getBoundingClientRect(),vb=svg.viewBox.baseVal;
  ctx.save();ctx.translate(ink.x,ink.y);
  if(vb.width&&vb.height)ctx.scale(ink.width/vb.width,ink.height/vb.height);
  for(const path of svg.querySelectorAll('path')){
   const cs=getComputedStyle(path);
   ctx.strokeStyle=cs.stroke;ctx.globalAlpha=Number(cs.opacity);
   ctx.lineWidth=parseFloat(cs.strokeWidth);ctx.lineCap=cs.strokeLinecap;ctx.lineJoin=cs.strokeLinejoin;
   ctx.stroke(new Path2D(path.getAttribute('d')));
  }
  ctx.restore();
 }
 ctx.restore();
 const border=parseFloat(style.borderTopWidth);
 ctx.strokeStyle=style.borderColor;ctx.lineWidth=border;ctx.beginPath();
 ctx.roundRect(card.x+border/2,card.y+border/2,card.width-border,card.height-border,radius-border/2);
 ctx.stroke();
 return image;
}

function makeSheet(board,panel) {
 const layer=document.createElement('canvas'),box=board.getBoundingClientRect();
 const density=Math.min(2,window.devicePixelRatio||1);
 layer.className='l11-word-motion';
 layer.setAttribute('aria-hidden','true');
 layer.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:7;pointer-events:none;';
 layer.width=Math.ceil(box.width*density);
 layer.height=Math.ceil(box.height*density);
 const ctx=layer.getContext('2d');
 if(!ctx)return null;
 const image=paintCard(panel,density);
 if(!image)return null;
 ctx.scale(density,density);
 board.append(layer);
 const picture=panel.querySelector('.l11-card-art:not([hidden]) img');
 return {layer,image,ctx,density,pendingPicture:picture&&!picture.naturalWidth?picture:null};
}

function paintSheet(sheet,g,t) {
 const {layer,image,ctx,density}=sheet;
 ctx.clearRect(0,0,layer.width/density,layer.height/density);
 const length=g.length+2*pad,breadth=g.breadth+2*pad;
 const start=crossSection(g,-pad,t),end=crossSection(g,g.length+pad,t);
 // Two screen pixels per sample are enough to bend the printed glyphs continuously.
 const count=Math.max(1,Math.ceil((end.along-start.along)/2));
 let a=start;
 for(let i=0;i<count;i++){
  const u=length*i/count,v=length*(i+1)/count;
  const b=crossSection(g,v-pad,t);
  const extent=breadth*(a.scale+b.scale)/2;
  const cross=(a.center+b.center-extent)/2;
  const width=b.along-a.along+.4/density;
  if(g.horizontal){
   ctx.drawImage(image,u*density,0,(v-u)*density,image.height,a.along,cross,width,extent);
  }else{
   ctx.drawImage(image,0,u*density,image.width,(v-u)*density,cross,a.along,extent,width);
  }
  a=b;
 }
}

function create(board,panel) {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let active=null;
 function cancel() {
  if(!active)return;
  cancelAnimationFrame(active.frame);
  active.sheet?.layer.remove();
  panel.style.opacity=active.opacity;
  active=null;
 }
 function finish() {
  const callback=active?.onFinish;
  cancel();
  callback?.();
 }
 function animate(opener,opening,onFinish) {
  const target=opening?1:0;
  const previous=active?.opener===opener?active:null;
  const progress=previous?previous.progress:1-target;
  if(reduced.matches||progress===target){cancel();onFinish?.();return;}
  // Read positions before concealing the original. Transform only the inert replica;
  // keyboard focus, hit targets and layout always belong to the one real card.
  const g=geometry(board,panel,opener);
  if(!g){cancel();onFinish?.();return;}
  const reusable=previous&&previous.page===panel.dataset.page;
  const sheet=reusable?previous.sheet:null;
  if(reusable)previous.sheet=null;
  cancel();
  const state={opener,onFinish,sheet,progress,page:panel.dataset.page,opacity:panel.style.opacity,frame:0};
  active=state;
  panel.style.opacity='0';
  function capture(){
   try{
    state.sheet??=makeSheet(board,panel);
    if(state.sheet?.pendingPicture?.naturalWidth){
     state.sheet.image=paintCard(panel,state.sheet.density)||state.sheet.image;
     state.sheet.pendingPicture=null;
    }
   }
   catch{ /* Older devices can reject a canvas allocation. Return to the real card. */ }
   if(!state.sheet){finish();return false;}
   return true;
  }
  // Capture closing ink synchronously, before the reader releases its drawing surface.
  if(!opening&&!capture())return;
  let start=null;
  function draw(time) {
   if(active!==state)return;
   if(reduced.matches){finish();return;}
   // Opening captures the current ink and playback button after the click handler finishes.
   if(!capture())return;
   if(start===null)start=time;
   const step=(time-start)/(opening?520:400);
   state.progress=opening?Math.min(1,progress+step):Math.max(0,progress-step);
   if(state.progress===target){finish();return;}
   try{paintSheet(state.sheet,g,state.progress);}catch{finish();return;}
   const reveal=ease((state.progress-.965)/.035);
   // Once the two shapes coincide, crossfade the texture over opaque paper.
   panel.style.opacity=reveal>0?'1':'0';
   state.sheet.layer.style.opacity=String(1-reveal);
   state.frame=requestAnimationFrame(draw);
  }
  // A newly captured closing sheet must be at its final geometry before the next paint.
  state.frame=requestAnimationFrame(draw);
 }
 function settle(){if(active)finish();}
 window.addEventListener('resize',settle);
 function destroy(){cancel();window.removeEventListener('resize',settle);}
 return {open:opener=>animate(opener,true),close:(opener,onFinish)=>animate(opener,false,onFinish),cancel,destroy};
}

window.lesson11WordMotion={create};
})();
