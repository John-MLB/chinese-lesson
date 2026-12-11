/* 每一項保存課本一行。「|」為教學折欄，「~」表示續接上一原行的末欄。 */
(() => {
'use strict';
const source = {
 118: [
  '愛麗絲夢遊仙境|由英國作家|路易斯．卡洛爾所著。',
  '故事主角愛麗絲|在掉進兔子洞後，|發生了什麼事呢？'
 ],
 119: [
  '地點：兔子洞',
  '人物：愛麗絲、兔子先生、|小門、三腳桌',
  '旁白：夏日的午後，|原本與姐姐在樹下|閱讀的愛麗絲，|為了',
  '~追一隻身穿|鵝黃色背心，|手裡還拿著懷錶的兔子，|掉',
  '~進了深不見底的兔子洞。',
  '愛麗絲：（四處張望）|這是哪裡？怎麼都是門？|我來開開看，',
  '說不定能找到兔子先生。',
  '小門：（大聲驚呼）|痛……痛……我的鼻子，',
  '你別再轉了，|這裡的門都是上鎖的。',
  '愛麗絲：（東張西望）|是誰在說話？',
  '小門：我是小門，|看到我了嗎？'
 ],
 120: [
  '愛麗絲：|（張大眼睛看著小門）|太神奇了！門居然會說話。',
  '三腳桌：（不慌不忙）|還有我，如果你想打開門，|就得使用我',
  '~頭上的|這把金鑰匙。',
  '小門：三腳桌，|快收起鑰匙啊！|萬一被主人發現，|這小女孩',
  '~可就危險了！',
  '愛麗絲：|（快速拿鑰匙開門）|太棒了！真的打',
  '~開了。|但是，門實在太小了，|就算我',
  '~的頭進得去，|我的身體也進不去呀！',
  '三腳桌：孩子，桌上的果汁|或許可以解決你的問題。',
  '愛麗絲：（半信半疑）|真的嗎？我看看！|沒有毒物標示，|或',
  '~許可以喝掉它。'
 ],
 121: [
  '小門：（驚訝）|你居然敢一口喝下果汁，|我得快鎖門，|不可以',
  '~讓你出去呀！',
  '旁白：變成二十五公分高的|愛麗絲迫不及待的|想跨出門，|想',
  '~不到門已經鎖上，|而那把鑰匙|居然沒放在她身邊。',
  '愛麗絲：（摸摸口袋）|啊！鑰匙在桌上。|三腳桌，我變小了，',
  '抓不到桌上的鑰匙，|你可以幫我嗎？',
  '三腳桌：（溫柔）|孩子，這得靠你自己拿，|我幫不上你的忙。',
  '旁白：難過的愛麗絲|不由自主的',
  '~哭了起來。|只見小門得意',
  '~的守著入口，|而三腳桌|在',
  '~旁邊靜靜的陪著她。'
 ],
 122: [
  '愛麗絲：|（看著桌邊的小盒子）|那是什麼？裡面',
  '~有塊蛋糕，|還有一張寫著|「吃我」的',
  '~字條。|好吧！吃了它。',
  '三腳桌：（驚慌）等等，|你想過吃了它的後果嗎？',
  '愛麗絲：（堅定的眼神）|吃了它，如果我變大，|就可以拿到鑰匙。',
  '如果我變小，|就從門縫鑽過去。',
  '小門：（看著吃完蛋糕的|愛麗絲，驚訝萬分）|你……你長高了！',
  '你……有兩百|七十幾公分吧？'
 ],
 123: [
  '愛麗絲：（大聲叫喊）|我不想再長高了，|快停下來呀！',
  '三腳桌：（著急）|停不了，停不了，怎麼辦？',
  '愛麗絲：（看著腳邊|突然出現的兔子先生）|兔子先生！',
  '拿著扇子的兔子先生，|等一下……。',
  '兔子先生：（急忙走著）|遲到了！遲到了！',
  '我得走快點，|以免夫人等太久。',
  '愛麗絲：（大喊）|兔子先生！',
  '兔子先生：（嚇了一跳）|來不及了！來不及了！|可別找我！',
  '愛麗絲：（拾起兔子先生|掉落的扇子，|搖了幾下，驚呼）',
  '我變小了！我變小了！|我可以去找兔子先生了！',
  '旁白：變回原形的愛麗絲，|又踏上了她的奇幻之旅。'
 ]
};
const divisions={118:[2],119:[5,11],120:[5,11],121:[4,11],122:[4,8],123:[6,11]};
const oldDivisions={118:[2],119:[2,5,9,11],120:[3,5,8,11],121:[2,4,7,11],122:[3,6,8],123:[2,6,8,11]};
function pageRanges(divisions) {
 return Object.entries(divisions).flatMap(([page,ends])=>ends.map((lastLine,i)=>{
  const firstLine=i===0?1:ends[i-1]+1;
  return {page:Number(page),firstLine,lastLine,route:'lesson11-text-p'+page+'-l'+firstLine};
 }));
}
const pages=pageRanges(divisions);
const originalPages=pageRanges(oldDivisions);
function routeForLine(page,line=1) {
 return pages.find(p=>p.page===Number(page) && p.firstLine<=line && p.lastLine>=line)?.route || null;
}
function legacyRoute(number) {
 const old=originalPages[Number(number)-1];
 return old?routeForLine(old.page,old.firstLine):null;
}
const terms = [
 [119,4,'背心','ㄅㄟˋ ㄒㄧㄣ','穿在上半身、沒有袖子的衣服。','風一吹，我趕緊把背心的拉鍊拉到下巴。'],
 [119,4,'懷錶','ㄏㄨㄞˊ ㄅㄧㄠˇ','可以放在衣服口袋裡、拿出來看時間的錶。','爺爺打開懷錶的蓋子，讓我聽裡頭滴答、滴答的聲音。'],
 [119,4,'掉','ㄉㄧㄠˋ','從高處落下去。','書包一倒，兩枝鉛筆就掉進桌腳旁的縫裡。'],
 [119,5,'深不見底','ㄕㄣ ㄅㄨˊ ㄐㄧㄢˋ ㄉㄧˇ','深得看不到底部。','我趴在橋邊往下看，底下那潭綠水深不見底。'],
 [119,9,'上鎖','ㄕㄤˋ ㄙㄨㄛˇ','把鎖鎖起來。','最後一個人離開教室前，記得把門上鎖。'],
 [120,3,'鑰匙','ㄧㄠˋ ˙ㄕ','插進鎖裡，用來開鎖或鎖住的用具。','弟弟把鑰匙插進信箱的鎖孔，輕輕轉了一下。'],
 [120,9,'果汁','ㄍㄨㄛˇ ㄓ','水果榨出來的汁液。','我用力擠半顆柳橙，果汁順著指縫流進杯裡。'],
 [120,10,'標示','ㄅㄧㄠ ㄕˋ','用來說明內容或提醒人注意的文字、符號。','我看了盒子上的標示，才知道裡面的餅乾含有花生。'],
 [121,3,'迫不及待','ㄆㄛˋ ㄅㄨˋ ㄐㄧˊ ㄉㄞˋ','心裡很急，一刻也等不下去。','聽見盒子裡傳來喵喵聲，我迫不及待地掀開蓋子。'],
 [121,5,'口袋','ㄎㄡˇ ㄉㄞˋ','衣服或褲子上可以放小東西的袋子。','我把撿到的橡實放進口袋，一走路，它就碰得鑰匙叮噹響。'],
 [121,9,'哭','ㄎㄨ','因傷心、疼痛等感受而流淚或發出哭聲。','弟弟跌坐在地上，先吸了一口氣，才哇的一聲哭出來。'],
 [122,1,'盒子','ㄏㄜˊ ˙ㄗ','可以裝東西、有底和四周邊壁的容器。','妹妹打開床底下的盒子，裡頭躺著一排彩色彈珠。'],
 [123,4,'扇子','ㄕㄢˋ ˙ㄗ','拿在手裡搖動，能送來涼風的用具。','阿公把扇子遞給我，讓我替睡著的小狗搧風。'],
 [123,5,'遲到','ㄔˊ ㄉㄠˋ','比約定的時間晚到。','我一路小跑，還是遲到了，到教室時大家已經念完第一段了。']
];
const extras=window.lesson11ReaderExtras||[];
const illustrations={
 '愛麗絲夢遊仙境':{file:'alice-cover',alt:'紅褐色的書封上，愛麗絲坐在兩隻奇特的動物中間',credit:'亞瑟・拉克漢插畫版',
  source:{label:'封面出處',url:'https://www.gutenberg.org/files/28885/28885-h/28885-h.htm',title:'佛羅里達大學數位館藏，古騰堡計畫收錄（公版）'}},
 '路易斯．卡洛爾':{file:'carroll',alt:'卡洛爾穿著深色外套，打著淺色領結，坐著面向鏡頭',credit:'1863 年，奧斯卡・雷蘭德攝',
  source:{label:'照片出處',url:'https://www.metmuseum.org/art/collection/search/285656',title:'紐約大都會藝術博物館（公版）'}},
 '背心':{file:'vest',alt:'一件鵝黃色背心，左右兩側都沒有袖子'},
 '懷錶':{file:'pocket-watch',alt:'一只連著錶鍊的懷錶，可以收進口袋'},
 '深不見底':{file:'cliff',alt:'一個人從懸崖邊往下望，崖壁伸入深谷，看不見谷底'},
 '迫不及待':{file:'eager',alt:'聽見貓叫聲，孩子迫不及待地掀開紙盒，想看裡面的小貓'},
 '扇子':{file:'fan',alt:'一把展開的摺扇，竹製的扇骨撐住扇面'}
};
const cards=new Map(terms.map((entry,index)=>{
 const [, ,word,sound,meaning,example]=entry;
 const number=String(index+1).padStart(2,'0');
 const readings=window.lesson11ReaderPronunciation?.[word]||{};
 return [word,{word,sound,note:'l11-word-'+word,source:{label:'萌典',url:'https://www.moedict.tw/'+encodeURIComponent(word)},pages:[
  {label:'詞義',headingSound:'ㄘˊ ㄧˋ',text:meaning,reading:readings.meaning,audio:number+'-meaning'},
  {label:'例句',headingSound:'ㄌㄧˋ ㄐㄩˋ',text:example,reading:readings.example,audio:number+'-example'}
 ]}];
}));
for(const extra of extras){
 cards.set(extra.word,{...extra,note:'l11-reading-'+extra.id,
  pages:extra.pages.map((part,index)=>({...part,audio:extra.id+'-'+(index+1)}))});
}
const additionalSounds = {
 危:'ㄨㄟˊ',英:'ㄧㄥ',斯:'ㄙ',卡:'ㄎㄚˇ',洛:'ㄌㄨㄛˋ',爾:'ㄦˇ',夏:'ㄒㄧㄚˋ',午:'ㄨˇ',
 姐:'ㄐㄧㄝˇ',樹:'ㄕㄨˋ',穿:'ㄔㄨㄢ',鵝:'ㄜˊ',深:'ㄕㄣ',驚:'ㄐㄧㄥ',
 呼:'ㄏㄨ',鎖:'ㄙㄨㄛˇ',慌:'ㄏㄨㄤ',使:'ㄕˇ',鑰:'ㄧㄠˋ',匙:'˙ㄕ',收:'ㄕㄡ',
 啊:'ㄚ',但:'ㄉㄢˋ',汁:'ㄓ',解:'ㄐㄧㄝˇ',決:'ㄐㄩㄝˊ',半:'ㄅㄢˋ',
 疑:'ㄧˊ',毒:'ㄉㄨˊ',標:'ㄅㄧㄠ',喝:'ㄏㄜ',訝:'ㄧㄚˋ',敢:'ㄍㄢˇ',
 迫:'ㄆㄛˋ',待:'ㄉㄞˋ',抓:'ㄓㄨㄚ',溫:'ㄨㄣ',陪:'ㄆㄟˊ',盒:'ㄏㄜˊ',
 堅:'ㄐㄧㄢ',縫:'ㄈㄥˋ',百:'ㄅㄞˇ',七:'ㄑㄧ',叫:'ㄐㄧㄠˋ',急:'ㄐㄧˊ',
 扇:'ㄕㄢˋ',遲:'ㄔˊ',免:'ㄇㄧㄢˇ',久:'ㄐㄧㄡˇ',嚇:'ㄒㄧㄚˋ',拾:'ㄕˊ',
 搖:'ㄧㄠˊ',示:'ㄕˋ',哭:'ㄎㄨ',袋:'ㄉㄞˋ',貼:'ㄊㄧㄝ',著:'˙ㄓㄜ'
};
const sounds = {...window.lesson10Sounds,...additionalSounds};
const wordReadings = {
 '什麼':'ㄕㄣˊ ˙ㄇㄜ','主角':'ㄓㄨˇ ㄐㄩㄝˊ','所著':'ㄙㄨㄛˇ ㄓㄨˋ','匙啊':'˙ㄕ ˙ㄚ','突然':'ㄊㄨˊ ㄖㄢˊ','為了':'ㄨㄟˋ ˙ㄌㄜ','姐姐':'ㄐㄧㄝˇ ˙ㄐㄧㄝ',
 '一隻':'ㄧˋ ㄓ','不見':'ㄅㄨˊ ㄐㄧㄢˋ','不定':'ㄅㄨˊ ㄉㄧㄥˋ',
 '東張西望':'ㄉㄨㄥ ㄓㄤ ㄒㄧ ㄨㄤˋ','萬一':'ㄨㄢˋ ㄧ','就得':'ㄐㄧㄡˋ ㄉㄟˇ',
 '進得去':'ㄐㄧㄣˋ ˙ㄉㄜ ㄑㄩˋ','進不去':'ㄐㄧㄣˋ ㄅㄨˊ ㄑㄩˋ',
 '一口':'ㄧˋ ㄎㄡˇ','我得':'ㄨㄛˇ ㄉㄟˇ','不到':'ㄅㄨˊ ㄉㄠˋ',
 '這得':'ㄓㄜˋ ㄉㄟˇ','不上':'ㄅㄨˊ ㄕㄤˋ','一張':'ㄧˋ ㄓㄤ','長高':'ㄓㄤˇ ㄍㄠ',
 '著急':'ㄓㄠ ㄐㄧˊ','停不了':'ㄊㄧㄥˊ ㄅㄨˋ ㄌㄧㄠˇ',
 '一下':'ㄧˊ ㄒㄧㄚˋ','一跳':'ㄧˊ ㄊㄧㄠˋ','搖了':'ㄧㄠˊ ˙ㄌㄜ'
};
function readings(text) {
 const result=[...text].map(char=>sounds[char]);
 for(const [word,syllables] of Object.entries(wordReadings)) {
  for(let start=text.indexOf(word);start>=0;start=text.indexOf(word,start+word.length))
   syllables.split(' ').forEach((sound,offset)=>result[start+offset]=sound);
 }
 return result;
}
function ruby(char,sound) {
 return sound ? '<ruby class="lesson-reading zhuyin-vertical">'+window.classroomVocabulary.annotatedTitle(char,sound)+'</ruby>' : char;
}
function ranges(page,line,text) {
 const result=[];
 terms.forEach(([p,l,word],index)=>{
  if(page===p && line===l)result.push({word,start:text.indexOf(word),number:index+1});
 });
 for(const entry of extras){
  if(entry.page===page&&entry.line===line)result.push({word:entry.word,start:text.indexOf(entry.word),extra:true});
 }
 return result;
}
function segmentMarkup({text,start,full,page,line,markers,pronunciations}) {
 const colon=full.indexOf('：'),cueStart=full.indexOf('（'),cueEnd=full.indexOf('）');
 const cells=(offset,length,marker)=>{
  let html='';
  for(let i=offset;i<offset+length;i++){
   const role=colon>=0 && i<colon, cue=cueStart>=0 && i>=cueStart && i<=cueEnd;
   const blue=marker && (marker.word!=='深不見底'||i===marker.start);
   const cls=[role?'l11-role':'', cue?'l11-stage-direction':'',blue?'study-blue':''].filter(Boolean).join(' ');
   html+='<span data-token="p'+page+'-l'+line+'-c'+i+'" class="'+cls+'">'+ruby(full[i],pronunciations[i])+'</span>';
  }
  return html;
 };
 const end=start+text.length;
 let body='';
 for(let offset=start;offset<end;){
  const marker=markers.find(entry=>entry.start===offset);
  if(!marker) {body+=cells(offset,1);offset++;continue;}
  const inner=cells(offset,marker.word.length,marker.extra?null:marker);
  if(marker.extra){
   body+='<span class="l11-highlight">'+inner+'<button type="button" data-l11-extra="'+marker.word+'" aria-label="'+marker.word+'，課文補充" aria-haspopup="dialog"></button></span>';
  }else{
   const numberClass=marker.number>=10?'study-number l11-double':'study-number';
   body+='<span class="study-term">'+inner+'<button type="button" class="study-outline" data-l11-word="'+marker.word+'" aria-label="'+marker.word+'，字義與例句" aria-haspopup="dialog"></button><span class="'+numberClass+'" aria-hidden="true">'+marker.number+'</span></span>';
  }
  offset+=marker.word.length;
 }
 return body;
}
function readingColumns({page,firstLine,lastLine}) {
 const columns=[];
 for(let line=firstLine;line<=lastLine;line++) {
  const printed=source[page][line-1];
  const parts=printed.replace(/^~/,'').split('|'), full=parts.join('');
  const pronunciations=readings(full), markers=ranges(page,line,full);
  let start=0;
  parts.forEach((text,i)=>{
   if(i>0 || !printed.startsWith('~'))columns.push([]);
   columns[columns.length-1].push({text,start,full,page,line,markers,pronunciations});
   start+=text.length;
  });
 }
 return columns;
}
function renderColumn(segments) {
 const first=segments[0];
 const last=segments[segments.length-1];
 const lineNumber=first.page===118?'':first.line===last.line?first.line:first.line+'–'+last.line;
 const body=segments.map((segment,i)=>{
  const boundary=i?'<span class="l11-line-boundary" data-line="'+segment.line+'" aria-label="原行 '+segment.line+'"></span>':'';
  return boundary+segmentMarkup(segment);
 }).join('');
 return '<div class="verse-line l11-column" data-source-line="'+first.line+'"><small aria-hidden="true">'+lineNumber+'</small><div class="verse-text">'+body+'</div></div>';
}
function render(index) {
 const {page,firstLine,lastLine}=pages[index];
 const columns=readingColumns(pages[index]);
 const sourceLabel=page===118?'故事便利貼':'第 '+firstLine+'–'+lastLine+' 行';
 const heading=page===118?'<h2 class="l11-story-heading">故事便利貼</h2>':'';
 const label='課本第 '+page+' 頁　'+sourceLabel;
 const count=columns.length+(heading?1:0);
 return '<div class="continuous-board lesson10-reader l11-reader l11-p'+page+'" data-lesson="lesson11" aria-label="'+label+'，由右至左讀"><div class="lesson10-verse" style="--column-count:'+count+'">'+heading+columns.map(renderColumn).join('')+'</div></div><nav class="reading-pager" aria-label="課文翻頁"><span class="small">'+label+'　｜　'+(index+1)+' / '+pages.length+'</span></nav>';
}
function bind(root,wordCards=cards,audioDir='lesson11-reader-audio',artwork=illustrations) {
 const buttons=root.querySelectorAll('[data-l11-word],[data-l11-extra]');
 if(!buttons.length)return;
 const board=root.querySelector('.l11-reader');
 const audio=document.createElement('audio');
 audio.className='l11-word-audio';
 audio.hidden=true;
 board.append(audio);
 let selected=null;
 let page=0;
 let request=0;
 const panel=window.lesson11WordPanel.create(board,{
  onPage:showPage,
  onClose:close,
  onReplay:play,
  onStop:stop,
  onArtOpen:()=>{if(selected?.card.pages[page].guided)play(true);},
  onArtClose:()=>{if(selected?.card.pages[page].guided)stop();}
 });

 function stop(){
  request++;
  panel.stopArtCaption();
  audio.pause();
  audio.onended=null;
  audio.onerror=null;
  panel.setPlayback('idle');
 }
 function play(enlarged=false){
  if(!selected)return;
  stop();
  const current=request;
  const part=selected.card.pages[page];
  const clip=enlarged?part.guided.fullAudio:part.guided?.promptAudio||part.audio;
  const finishCaption=enlarged?panel.startArtCaption(part,audio):null;
  audio.src=audioDir+'/'+clip+'.mp3';
  panel.setPlayback('playing');
  function failed(){
   if(current!==request)return;
   finishCaption?.();
   stop();
   panel.setPlayback('error');
  }
  audio.onerror=()=>{if(audio.error)failed();};
  audio.onended=()=>{
   if(current!==request || !audio.ended)return;
   finishCaption?.();
   // Advance after the recording's final pause unless the teacher controls the next page.
   if(!part.holdAfterReading&&page+1<selected.card.pages.length)showPage(page+1);
   else stop();
  };
  // Reuse the element started by the user's click when the example plays automatically.
  audio.play().catch(failed);
 }
 function showPage(nextPage){
  if(!selected)return;
  page=nextPage;
  const {button,card}=selected;
  panel.show(button,card,page,card.pages[page].art||(page===0?artwork[card.word]:null));
  window.lessonInk.refresh();
  play();
 }
 function close(immediate=false){
  if(!selected){
   if(immediate)panel.hide(true);
   return;
  }
  stop();
  selected=null;
  audio.removeAttribute('src');
  audio.load();
  panel.hide(immediate);
  window.lessonInk.beforeChange();
  window.lessonInk.refresh();
 }
 for(const button of buttons){
  const word=button.dataset.l11Word||button.dataset.l11Extra;
  const card=wordCards.get(word);
  const art=artwork[word];
  if(art)new Image().src='lesson11-reader-art/'+art.file+'.webp';
  button.onclick=()=>{
   if(selected?.button===button){close();return;}
   selected={button,card};
   showPage(0);
  };
 }
 // Give the teacher time to write on the current card without an automatic page turn.
 function stopForWriting(event){
  if(selected && !audio.paused && event.target.closest('[data-ink-note] .ink-active'))stop();
 }
 board.addEventListener('pointerdown',stopForWriting,true);
 const leavePage=()=>close(true);
 window.addEventListener('pagehide',leavePage);
 return ()=>{
  window.removeEventListener('pagehide',leavePage);
  board.removeEventListener('pointerdown',stopForWriting,true);
  leavePage();
  panel.destroy();
  audio.remove();
 };
}
window.lesson11Reader={pages,terms,render,bind,routeForLine,legacyRoute,sounds,wordReadings};
})();
