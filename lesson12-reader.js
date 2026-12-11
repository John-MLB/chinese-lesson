/* Preserve the textbook's page/line/character anchors when flowing prose into teaching columns. */
window.lesson12Reader = (() => {
 'use strict';
 const {lines,sounds,terms,idioms}=lesson12ReaderData;
 const idiomCues=new Map(idioms.map(({word})=>[lesson12WordCues.findIndex(cue=>cue[2]===word),word]));
 const shapeTabs={
  '妻子':['妻','wife-shapes'],'賣':['賣','sell-shapes'],
  '雙倍':['倍','double-shapes'],'謎團':['謎','mystery-shapes']
 };
 const causeStart=lines[129][1].indexOf('由於');
 const geographyAnchor=lines[128][1].indexOf('德國');
 const rows=13, textColumns=11, illustratedColumns=7;
 const paragraphStarts={129:{1:1,4:2,8:3},130:{1:4,8:5},131:{1:6,4:7},132:{4:8},133:{1:9,3:10,5:11,6:12,9:13}};
 const pictures={
  128:{line:1,items:[['shop','老鞋匠夫妻在鞋店裡招呼客人。'],['title','十二　老鞋匠和小精靈']]},
  129:{line:8,items:[['leather','老鞋匠望著桌上最後一張皮革，嘆了一口氣。']]},
  130:{line:4,items:[['customer','顧客拿出錢袋，要用雙倍的錢買下這雙鞋。']]},
  132:{line:1,items:[['workshop','兩個小精靈合力做鞋，老鞋匠夫妻躲在門後觀察。']]},
  133:{line:9,items:[['farewell','小精靈穿上新衣新鞋，開心地跳出店門。']]}
 };
 const cards=new Map([...terms,...idioms].map(({key,word,sound,meaning,example,readings,art,guided,newExample},i)=>{
  const audio=key||String(i+1).padStart(2,'0');
  const pages=[
   {label:'詞義',headingSound:'ㄘˊ ㄧˋ',text:meaning,reading:readings.meaning,audio:audio+'-meaning'},
   {label:'例句',headingSound:'ㄌㄧˋ ㄐㄩˋ',text:example,reading:readings.example,audio:audio+'-example',art,guided,holdAfterReading:Boolean(newExample)}
  ];
  if(newExample)pages.push({label:'新例句',headingSound:'ㄒㄧㄣ ㄌㄧˋ ㄐㄩˋ',...newExample});
  return [word,{word,sound,note:'l12-word-'+word,source:key?null:{label:'萌典',url:'https://www.moedict.tw/'+encodeURIComponent(word)},pages}];
 }));
 function sourceCells(page,line){
  const text=lines[page][line-1],readings=sounds[page][line-1].split(' ');
  let syllable=0;
  const cells=[...text].map((char,offset)=>({char,line,offset,term:null,
   sound:/\p{Script=Han}/u.test(char)?readings[syllable++]:null}));
  terms.forEach((term,i)=>{
   if(term.page!==page||term.line!==line)return;
   const start=text.indexOf(term.word);
   if(start<0)throw new Error('圈詞不在課本第 '+page+' 頁第 '+line+' 行：'+term.word);
   for(let j=start;j<start+term.word.length;j++)cells[j].term=i;
  });
  return cells;
 }
 function breakAllowed(left,right){
  return (left.term===null||left.term!==right.term)&&
   !'「『（《〈'.includes(left.char)&&!'。，、！？：；」』）》〉'.includes(right.char);
 }
 function wrapParagraph(cells,number,indent){
  const columns=[];
  for(let start=0;start<cells.length;){
   const inset=start===0?indent:0;
   let end=Math.min(start+rows-inset,cells.length);
   while(end>start&&end<cells.length&&!breakAllowed(cells[end-1],cells[end]))end--;
   if(end===start)throw new Error('圈詞或標點無法在一欄內排下');
   columns.push({cells:cells.slice(start,end),inset,number:start===0?number:null,justify:end<cells.length});
   start=end;
  }
  return columns;
 }
 function pageColumns(page){
  const paragraphs=[];
  lines[page].forEach((_,i)=>{
   const line=i+1,number=paragraphStarts[page]?.[line];
   if(line===1||number)paragraphs.push({cells:[],number,inset:(number!==undefined||page===128)?2:0});
   paragraphs.at(-1).cells.push(...sourceCells(page,line));
  });
  return paragraphs.flatMap(p=>wrapParagraph(p.cells,p.number,p.inset));
 }
 const pages=[],lineRoutes=new Map();
 function routeFor(page,line){return 'lesson12-text-p'+page+'-l'+line;}
 for(const key of Object.keys(lines)){
  const page=Number(key),columns=pageColumns(page),illustration=pictures[page];
  const artAt=illustration?columns.findIndex(col=>col.cells.some(c=>c.line===illustration.line&&c.offset===0)):-1;
  for(let start=0;start<columns.length;){
   const distance=artAt-start;
   const hasArt=distance>=0&&distance<illustratedColumns;
   // Leave the illustrated passage for the following sheet if it would fall beyond its text area.
   const limit=hasArt?illustratedColumns:distance>=illustratedColumns?Math.min(distance,textColumns):textColumns;
   const sheet=columns.slice(start,start+limit),from=sheet[0].cells[0],to=sheet.at(-1).cells.at(-1);
   const route=routeFor(page,from.line)+(from.offset?'-c'+from.offset:'');
   pages.push({page,first:from.line,last:to.line,columns:sheet,route,art:hasArt?illustration.items:[]});
   for(const col of sheet)for(const cell of col.cells){
    if(cell.offset===0)lineRoutes.set(routeFor(page,cell.line),route);
   }
   start+=sheet.length;
  }
 }
 // Match each publisher excerpt across the printed line and screen-page breaks.
 const annotatedCells=pages.flatMap(p=>p.columns.flatMap(c=>c.cells));
 const annotatedText=annotatedCells.map(c=>c.char).join('');
 const passages=[
  {key:'contrast',anchor:'認真工作',label:'句型—轉折句',endsWithComma:true},
  {key:'choice',anchor:'顧客',label:'句型—選擇句',endsWithComma:true},
  {key:'exclamation',anchor:'唉！',label:'修辭—感嘆'},
  {key:'choice-truth',anchor:'不如',label:'句型—選擇句'},
  {key:'contrast-elves',anchor:'動作',label:'句型—轉折句'}
 ];
 for(const passage of passages){
  const excerpt=lesson12NotesData[passage.key].pages[1].text;
  // In the book the two sentence patterns are followed by a comma; the card quotes them on their own.
  const text=passage.endsWithComma?excerpt.slice(0,-1)+'，':excerpt;
  const from=annotatedText.indexOf(text),anchor=text.indexOf(passage.anchor);
  if(from<0||anchor<0)throw new Error('課文找不到'+passage.label);
  const marked=annotatedCells.slice(from,from+text.length);
  for(const cell of marked)cell.passage=passage.key;
  marked[0].markStart=true;
  marked.at(-1).markEnd=true;
  marked[anchor].noteTab=passage;
 }
 let lastColumn,paragraphNumber;
 function labelSummary(){
  const key='summary-'+paragraphNumber;
  if(lesson12NotesData[key]){
   const cell=lastColumn.cells.at(-1);
   cell.summary=key;
   cell.bottomSummary=lastColumn.cells.length+lastColumn.inset>=rows-1;
  }
 }
 for(const page of pages)for(const column of page.columns){
  if(column.number){
   labelSummary();
   paragraphNumber=column.number;
  }
  lastColumn=column;
 }
 labelSummary();
 // Share one cue across all the printed characters of a word, including across a page turn.
 const spokenCells=pages.flatMap(page=>page.columns.flatMap(column=>column.cells.filter(cell=>cell.sound)));
 let spokenOffset=0;
 lesson12WordCues.forEach(([,,word],index)=>{
  for(const char of word){
   const cell=spokenCells[spokenOffset++];
   if(cell?.char!==char)throw new Error('朗讀語詞與課文不符：'+word);
   cell.spokenWord=index;
  }
 });
 function printCell(page,{char,line,offset,sound,term,spokenWord,passage,markStart,markEnd,noteTab,summary,bottomSummary}){
  const content=sound?'<ruby class="lesson-reading zhuyin-vertical">'+classroomVocabulary.annotatedTitle(char,sound)+'</ruby>':char;
  const highlighted=page===129&&((line===2&&offset>=causeStart)||line===3);
  const classes=[term===null?'':'study-blue',highlighted?'l12-cause-mark':'',
   passage?'l12-passage l12-'+passage:'',markStart?'l12-mark-start':'',markEnd?'l12-mark-end':''].filter(Boolean).join(' ');
  let action='';
  const shapeTab=term===null?null:shapeTabs[terms[term].word];
  if(page===128&&line===2&&offset===geographyAnchor){
   action='<button type="button" class="l12-tab l12-geography-tab" data-l12-geography aria-haspopup="dialog">地理</button>';
  }else if(shapeTab?.[0]===char){
   action='<button type="button" class="l12-tab l12-chart-tab" data-l12-note="'+shapeTab[1]+'" aria-haspopup="dialog" aria-expanded="false">字音字形</button>';
  }else if(noteTab){
   action='<button type="button" class="l12-tab l12-passage-tab" data-l12-note="'+noteTab.key+'" aria-haspopup="dialog" aria-expanded="false">'+noteTab.label+'</button>';
  }else if(highlighted&&line===3&&offset===lines[129][2].length-1){
   action='<button type="button" class="l12-tab l12-cause-tab" data-l12-note="cause" aria-haspopup="dialog">句型—因果句</button>';
  }
  if(summary){
   const label=lesson12NotesData[summary].word+'段落大意';
   action+='<button type="button" class="l12-tab l12-summary-tab'+(bottomSummary?' l12-summary-at-edge':'')+'" data-l12-note="'+summary+'" aria-label="'+label+'" title="'+label+'" aria-haspopup="dialog">段落大意</button>';
  }
  const cue=spokenWord===undefined?'':' data-l12-spoken="'+spokenWord+'"';
  return '<span data-token="p'+page+'-l'+line+'-c'+offset+'"'+(classes?' class="'+classes+'"':'')+cue+'>'+content+action+'</span>';
 }
 function renderColumn(page,{cells,inset,number,justify}){
  const first=cells[0].line,last=cells.at(-1).line;
  const label=page===128?'':first===last?first:first+'–'+last;
  const badge=number?'<span class="l12-paragraph" aria-label="第 '+number+' 段">'+number+'</span>':'';
  const speaker=number?'<button type="button" class="l12-speaker" data-l12-paragraph="'+number+'" aria-pressed="false" aria-label="播放或暫停第 '+number+' 段朗讀" title="第 '+number+' 段朗讀">'+
   '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9h4l6-5v16l-6-5H3z"/><path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>':'';
  const indent=inset?'<div class="l12-indent">'+badge+speaker+'</div>':'';
  const video=page===131&&first===9&&cells[0].offset===13?
   '<a class="l12-tab l12-elf-video" href="https://youtu.be/n0nXTJ7qovg" target="_blank" rel="noopener noreferrer" aria-label="小精靈影片（另開分頁）" title="另開 YouTube 分頁">小精靈影片</a>':'';
  // The same additional leading goes between the characters inside and outside a circled term.
  const gap=justify&&cells.length>1?(rows-inset-cells.length)/(cells.length-1):0;
  let html='';
  for(let i=0;i<cells.length;){
   const cell=cells[i];
   const idiom=idiomCues.get(cell.spokenWord);
   if(idiom){
    // The phrase wraps to the next column. Each visible piece opens the same vocabulary card.
    let end=i+1;
    while(end<cells.length&&cells[end].spokenWord===cell.spokenWord)end++;
    html+='<span class="l11-highlight l12-idiom">'+cells.slice(i,end).map(c=>printCell(page,c)).join('')+
     '<button type="button" data-l11-extra="'+idiom+'" aria-label="'+idiom+'，字義與例句" aria-haspopup="dialog"></button></span>';
    i=end;
    continue;
   }
   if(cell.term===null){html+=printCell(page,cell);i++;continue;}
   const word=terms[cell.term].word,n=cell.term+1;
   html+='<span class="study-term">'+cells.slice(i,i+word.length).map(c=>printCell(page,c)).join('')+
    '<button type="button" class="study-outline" data-l11-word="'+word+'" aria-label="'+word+'，字義與例句" aria-haspopup="dialog"></button>'+
    '<span class="study-number'+(n>=10?' l11-double':'')+'" aria-hidden="true">'+n+'</span></span>';
   i+=word.length;
  }
  return '<div class="verse-line l11-column" data-source-line="'+first+'"><small aria-hidden="true">'+label+'</small>'+indent+
   '<div class="verse-text" style="--l12-leading:calc(var(--l12-row) * '+gap+')">'+html+'</div>'+video+'</div>';
 }
 function render(index){
  const {page,first,last,columns,art}=pages[index],intro=page===128;
  const label='課本第 '+page+' 頁　'+(intro?'故事便利貼':'第 '+first+'–'+last+' 行');
  const images=art.map(([name,alt],i)=>{
   const image='<img class="l12-picture" data-token="p'+page+'-art'+i+'" src="lesson12-art/'+name+'.webp" alt="'+alt+'">';
   return name==='title'?'<figure class="l12-title">'+image+'<figcaption>改寫自格林童話</figcaption></figure>':image;
  }).join('');
  const heading=intro?
   '<div class="l12-intro-actions"><h2 class="l11-story-heading">故事便利貼</h2>'+
   '<button type="button" class="l12-tab" data-l12-listen aria-pressed="false" title="播放或暫停出版社朗讀，課文會逐詞標示並自動翻頁">聆聽課文</button>'+
   '<button type="button" class="l12-tab" data-l12-note="author" aria-haspopup="dialog">作者簡介</button></div>':'';
  const verse='<div class="lesson10-verse" style="--column-count:'+(columns.length+(intro?1:0))+'">'+heading+
   columns.map(col=>renderColumn(page,col)).join('')+'</div>';
  return '<div class="continuous-board lesson10-reader l11-reader l12-reader'+(intro?' l12-intro':art.length?' l12-illustrated':'')+
   '" data-lesson="lesson12" aria-label="'+label+'，由右至左讀">'+(intro?images+verse:verse+images)+
   '</div><nav class="reading-pager" aria-label="課文翻頁"><span class="small">'+label+'　｜　'+(index+1)+' / '+pages.length+'</span></nav>';
 }
 // The player lives outside the reading board so turning a page never restarts the MP3.
 let player=null,board=null,frame=0;
 let currentWord=-1,markedCells=[];
 function wordAt(seconds){
  const time=seconds*1000;
  let low=0,high=lesson12WordCues.length;
  while(low<high){
   const mid=(low+high)>>>1;
   if(lesson12WordCues[mid][0]<=time)low=mid+1;
   else high=mid;
  }
  const index=low-1;
  return index>=0&&time<lesson12WordCues[index][1]?index:-1;
 }
 function markWord(index){
  if(index===currentWord)return;
  for(const cell of markedCells)cell.classList.remove('l12-reading-current','l12-reading-first','l12-reading-last');
  currentWord=index;
  markedCells=board&&index>=0?[...board.querySelectorAll('[data-l12-spoken="'+index+'"]')]:[];
  const columns=markedCells.map(cell=>cell.closest('.verse-line'));
  markedCells.forEach((cell,i)=>{
   cell.classList.add('l12-reading-current');
   if(columns[i]!==columns[i-1])cell.classList.add('l12-reading-first');
   if(columns[i]!==columns[i+1])cell.classList.add('l12-reading-last');
  });
 }
 function stopFrames(){
  cancelAnimationFrame(frame);
  frame=0;
 }
 function removePlayer(){
  if(!player)return;
  stopFrames();
  markWord(-1);
  player.querySelector('audio').pause();
  player.remove();
  player=null;
  syncListen();
 }
 function syncListen(){
  const playing=player&&!player.querySelector('audio').paused;
  board?.querySelectorAll('[data-l12-listen],[data-l12-paragraph]').forEach(button=>{
   const active=playing&&player.dataset.paragraph===(button.dataset.l12Paragraph||'0');
   button.setAttribute('aria-pressed',String(Boolean(active)));
  });
 }
 function sourceTime(audio){
  return Number(player.dataset.start)+audio.currentTime;
 }
 function listen(paragraph=0){
  if(player&&Number(player.dataset.paragraph)!==paragraph)removePlayer();
  if(!player){
   const clip=paragraph?lesson12ParagraphClips[paragraph-1]:[0,Infinity];
   const file=paragraph?'paragraphs/'+String(paragraph).padStart(2,'0')+'.mp3':'publisher-reading.mp3';
   const label=paragraph?'第 '+paragraph+' 段朗讀':'出版社課文朗讀';
   // A clip can begin just before the full recording's page-change cue.
   const firstPage=paragraph?pages.findIndex(p=>p.columns.some(c=>c.number===paragraph)):0;
   const pageCues=lesson12ReadingCues.slice(firstPage).filter(c=>c.start<clip[1]);
   player=document.createElement('div');
   player.className='l12-publisher-player';
   player.dataset.paragraph=String(paragraph);
   player.dataset.start=String(clip[0]);
   player.innerHTML='<audio controls preload="none" aria-label="'+label+'" src="lesson12-reader-audio/'+file+'"></audio>'+
    '<button type="button" aria-label="結束課文朗讀">×</button><span role="status"></span>';
   document.body.append(player);
   const audio=player.querySelector('audio');
   let previousCue=null;
   function refreshWord(){
    if(audio.isConnected&&!audio.seeking)markWord(wordAt(sourceTime(audio)));
   }
   function tick(){
    refreshWord();
    frame=audio.isConnected&&!audio.paused?requestAnimationFrame(tick):0;
   }
   function followRecording(force=false){
    if(!audio.isConnected||audio.seeking||(!force&&audio.paused))return;
    const cue=pageCues.findLast(item=>item.start<=sourceTime(audio))||pageCues[0];
    if(!cue||(!force&&cue===previousCue))return;
    previousCue=cue;
    const hash=location.hash.slice(1);
    const currentRoute=lineRoutes.get(hash)||hash;
    if(cue.route!==currentRoute&&pages.some(page=>page.route===currentRoute)){
     // Use the usual router without adding ten automatic turns to browser history.
     location.replace('#'+cue.route);
    }
   }
   // Media cue changes can fire between timeupdate events, even for a page that starts mid-word.
   if(typeof window.VTTCue==='function'&&audio.addTextTrack){
    const turns=audio.addTextTrack('metadata');
    turns.mode='hidden';
    pageCues.slice(1).forEach((next,index)=>{
     const current=pageCues[index],end=next.start-clip[0];
     if(end>0)turns.addCue(new VTTCue(Math.max(0,current.start-clip[0]),end,current.route));
    });
    turns.oncuechange=()=>followRecording();
   }
   audio.onplay=()=>{
    if(!audio.isConnected)return;
    window.lesson12Geography?.close(true);
    lesson12Notes.close(true);
    document.querySelector('#l11-word-panel:not([hidden]):not([inert]) [data-word-action="close"]')?.click();
    followRecording(true);
    syncListen();
   };
   audio.onplaying=()=>{if(audio.isConnected&&!frame)tick();};
   audio.onwaiting=()=>{if(audio.isConnected)stopFrames();};
   audio.ontimeupdate=()=>{followRecording();refreshWord();};
   audio.onseeked=()=>{followRecording(true);refreshWord();};
   audio.onpause=()=>{
    if(!audio.isConnected)return;
    stopFrames();
    refreshWord();
    syncListen();
   };
   audio.onended=()=>{
    if(!audio.isConnected)return;
    followRecording(true);
    removePlayer();
   };
   player.querySelector('button').onclick=removePlayer;
  }
  const audio=player.querySelector('audio'),status=player.querySelector('[role=status]');
  status.textContent='';
  if(audio.paused)audio.play().catch(error=>{
   if(error.name!=='AbortError')status.textContent='無法播放課文朗讀';
  });
  else audio.pause();
 }
 function bind(root){
  const cleanupWords=lesson11Reader.bind(root,cards,'lesson12-reader-audio/hsiaochen',{});
  board=root.querySelector('.l12-reader');
  if(player)markWord(wordAt(sourceTime(player.querySelector('audio'))));
  syncListen();
  function activate(event){
   const button=event.target.closest('button');
   if(!button)return;
   if(button.matches('[data-l11-word],[data-l11-extra]')){
    player?.querySelector('audio').pause();
    lesson12Notes.close(true);
    return;
   }
   if(!button.matches('[data-l12-note],[data-l12-listen],[data-l12-paragraph],[data-l12-geography]'))return;
   root.querySelector(':is([data-l11-word],[data-l11-extra])[aria-expanded=true]')?.click();
   if(button.matches('[data-l12-listen],[data-l12-paragraph]')){
    lesson12Notes.close(true);
    listen(Number(button.dataset.l12Paragraph||0));
   }else{
    player?.querySelector('audio').pause();
    if(button.hasAttribute('data-l12-geography')){
     lesson12Notes.close(true);
     lesson12Geography.open(button,(anchor,key)=>lesson12Notes.open(anchor,key));
    }else lesson12Notes.open(button,button.dataset.l12Note);
   }
  }
  root.addEventListener('click',activate,true);
  window.addEventListener('pagehide',removePlayer);
  return ()=>{
   markWord(-1);
   board=null;
   root.removeEventListener('click',activate,true);
   window.removeEventListener('pagehide',removePlayer);
   lesson12Notes.close(true);
   window.lesson12Geography?.close(true);
   cleanupWords?.();
   const nextRoute=location.hash.slice(1);
   const nextPage=lineRoutes.get(nextRoute)||nextRoute;
   if(!pages.some(page=>page.route===nextPage))removePlayer();
  };
 }
 return {pages,render,bind,resolveRoute:route=>lineRoutes.get(route)||route};
})();
