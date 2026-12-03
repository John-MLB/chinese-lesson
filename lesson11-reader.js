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
// Anchors are on the printed words. The two readings of p.120 use the very same line.
const activities = [
 {id:'story', page:118,line:1,anchor:'愛麗絲夢遊仙境',label:'故事', title:'兔子哪裡不一樣？', prompt:'想像草地上跑過一隻兔子。讀第119頁的旁白，找出兩個讓愛麗絲想追上牠的地方。', hint:'兔子穿著鵝黃色背心，手裡還拿著懷錶。'},
 {id:'wonder',page:119,line:6,anchor:'四處張望',label:'演一演',title:'她在看什麼？',prompt:'你剛掉進一個四周都是門的地方。請先用眼睛和身體找兔子先生，再念愛麗絲的第一句話。',hint:'「這是哪裡？」可以先停一下，再看看周圍的門。'},
 {id:'look',page:119,line:10,anchor:'東張西望',label:'演一演',title:'聲音從哪裡來？',prompt:'同學躲在你身後替小門說話。你會怎麼轉頭、怎麼念「是誰在說話？」',hint:'「東張西望」是向四周張望。愛麗絲正在找剛才喊痛的那個聲音。'},
 {id:'key',page:120,line:2,anchor:'如果',label:'提問',title:'開門需要什麼？',prompt:'三腳桌說了哪個條件？找到「如果」和「就」，把他的辦法念給同桌聽。',hint:'要打開門，就得用三腳桌頭上的金鑰匙。'},
 {id:'trust',page:120,line:10,anchor:'半信半疑',label:'讀語氣',title:'同一句話，念兩次',prompt:'看著原句「真的嗎？我看看！」先當作你相信三腳桌，念一次。再當作你懷疑這杯果汁有問題，念一次。',hint:'請全班說一說：哪一次的「真的嗎」拖得比較長？哪裡停了一下？哪一次聽起來比較相信？'},
 {id:'hurry',page:121,line:3,anchor:'迫不及待',label:'演一演',title:'她急著做什麼？',prompt:'你只有二十五公分高，眼前正好有一扇小門。請用一步跨出去的動作，演出「迫不及待」。接著讀下一行，腳步會怎麼變？',hint:'她急著跨出門；一發現門鎖上了，腳步就停了下來。'},
 {id:'tears',page:121,line:8,anchor:'不由自主',label:'提問',title:'眼淚怎麼掉下來了？',prompt:'找出前面兩件讓愛麗絲難過的事。你想怎麼念「不由自主的哭了起來」？',hint:'門又鎖上了，鑰匙放在她抓不到的桌上。她難過得忍不住哭了。'},
 {id:'cake',page:122,line:5,anchor:'如果',label:'想一想',title:'同一塊蛋糕，兩種打算',prompt:'如果變大，愛麗絲打算怎麼做？如果變小呢？請兩個人各用一句「如果……就……」接下去說。',hint:'變大就拿鑰匙；變小就從門縫鑽過去。'},
 {id:'avoid',page:123,line:6,anchor:'以免',label:'提問',title:'兔子先生急著走的原因',prompt:'一位同學讀兔子先生採取的行動，另一位接讀他想避免的事。你怎麼知道他心裡很急？',hint:'他說自己遲到了，得走快點，才不會讓夫人等太久。'},
 {id:'ending',page:123,line:11,anchor:'奇幻之旅',label:'說大意',title:'愛麗絲的身體怎麼了？',prompt:'用手比一比，愛麗絲喝果汁、吃蛋糕、搖扇子後，各變成什麼樣子？用「先、接著、最後」說給同桌聽。',hint:'先變得只有二十五公分高，接著長到兩百七十幾公分，最後搖了扇子，變回原來的模樣。'}
];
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
 activities.forEach(activity=>{
  if(page===activity.page && line===activity.line) {
   const term=result.find(item=>item.word===activity.anchor);
   if(term)term.activity=activity;
   else result.push({word:activity.anchor,start:text.indexOf(activity.anchor),activity});
  }
 });
 return result;
}
function segmentMarkup({text,start,full,page,line,markers,pronunciations}) {
 const colon=full.indexOf('：'),cueStart=full.indexOf('（'),cueEnd=full.indexOf('）');
 const cells=(offset,length,marker)=>{
  let html='';
  for(let i=offset;i<offset+length;i++){
   const role=colon>=0 && i<colon, cue=cueStart>=0 && i>=cueStart && i<=cueEnd;
   const blue=marker?.number && (marker.word!=='深不見底'||i===marker.start);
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
  const inner=cells(offset,marker.word.length,marker);
  if(marker.number) {
   body+='<span class="study-term">'+inner+'<button type="button" class="study-outline" data-l11-word="'+marker.word+'" aria-label="'+marker.word+'，字義與例句" aria-haspopup="dialog"></button><span class="study-number" aria-hidden="true">'+marker.number+'</span></span>';
  } else {
   body+='<span class="l11-text-activity">'+inner+'<button type="button" class="l11-activity-hit" data-l11-activity="'+marker.activity.id+'" aria-label="'+marker.word+'，'+marker.activity.label+'" aria-expanded="false"></button></span>';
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
 const buttons=segments.flatMap(({markers,start,text})=>markers.filter(m=>m.activity && m.start>=start && m.start<start+text.length)).map(({activity})=>
  '<button class="l11-inline-button" type="button" data-l11-activity="'+activity.id+'" aria-expanded="false">'+activity.label+'</button>'+(activity.id==='story' ? '<a class="l11-inline-button l11-listen" href="https://qr.knsh.com.tw/LCPA9" target="_blank" rel="noopener noreferrer">課文朗讀</a>' : '')
 ).join('');
 return '<div class="verse-line l11-column" data-source-line="'+first.line+'"><small aria-hidden="true">'+lineNumber+'</small><div class="verse-text">'+body+'</div>'+buttons+'</div>';
}
function render(index) {
 const {page,firstLine,lastLine}=pages[index];
 const columns=readingColumns(pages[index]);
 const sourceLabel=page===118?'故事便利貼':'第 '+firstLine+'–'+lastLine+' 行';
 const heading=page===118?'<h2 class="l11-story-heading">故事便利貼</h2>':'';
 const label='課本第 '+page+' 頁　'+sourceLabel;
 const count=columns.length+(heading?1:0);
 return '<div class="continuous-board lesson10-reader l11-reader l11-p'+page+'" data-lesson="lesson11" aria-label="'+label+'，由右至左讀"><div class="lesson10-verse" style="--column-count:'+count+'">'+heading+columns.map(renderColumn).join('')+'</div><aside class="l11-cue-panel" hidden aria-live="polite"></aside></div><nav class="reading-pager" aria-label="課文翻頁"><span class="small">'+label+'　｜　'+(index+1)+' / '+pages.length+'</span></nav>';
}
// Leave the entire active speech in place and place the teaching prompt on its free side.
function placePrompt(panel,activity) {
 const board=panel.parentElement;
 const rect=board.getBoundingClientRect();
 const following=source[activity.page].slice(activity.line).findIndex(text=>text.includes('：'));
 const last=activity.page===118?2:following<0?source[activity.page].length:activity.line+following;
 const from=activity.id==='avoid'?5:activity.line;
 const columns=[...board.querySelectorAll('.l11-column')].filter(col=>
  [...col.querySelectorAll('[data-token]')].some(el=>{
   const line=Number(el.dataset.token.split('-')[1].slice(1));
   return line>=from && line<=last;
  })
 );
 const bounds=columns.map(col=>col.getBoundingClientRect());
 const left=Math.min(...bounds.map(b=>b.left))-rect.left;
 const right=rect.right-Math.max(...bounds.map(b=>b.right));
 panel.classList.toggle('l11-prompt-right',right>left);
 panel.style.width=Math.min(34,100*Math.max(left,right)/rect.width-2.4)+'%';
}
function bind(root,{open}) {
 root.querySelectorAll('[data-l11-word]').forEach(button=>button.onclick=()=>{
  const [, ,word,sound,meaning,example]=terms.find(entry=>entry[2]===button.dataset.l11Word);
  window.lesson11Language.openPagedNote(open,'word-'+word,{
   category:'認識詞語',
   title:window.classroomVocabulary.annotatedTitle(word,sound),
   chapters:[['課文中的意思',meaning],['自編例句',example]],
   source:['萌典','https://www.moedict.tw/'+encodeURIComponent(word)]
  },button);
 });
 const panel=root.querySelector('.l11-cue-panel');
 let opener;
 const resize=new ResizeObserver(()=>{
  if(opener && !panel.hidden)placePrompt(panel,activities.find(a=>a.id===opener.dataset.l11Activity));
 });
 resize.observe(panel.parentElement);
 const close=()=>{
  panel.hidden=true;
  window.lessonInk?.refresh();
  root.querySelectorAll('[data-l11-activity][aria-expanded="true"]').forEach(b=>b.setAttribute('aria-expanded','false'));
  opener?.focus({preventScroll:true});
 };
 root.querySelectorAll('[data-l11-activity]').forEach(button=>button.onclick=()=>{
  if(button.getAttribute('aria-expanded')==='true'){close();return;}
  root.querySelectorAll('[data-l11-activity]').forEach(b=>b.setAttribute('aria-expanded',String(b.dataset.l11Activity===button.dataset.l11Activity)));
  opener=button;
  const activity=activities.find(a=>a.id===button.dataset.l11Activity);
  panel.innerHTML='<div class="l11-cue-top"><strong>'+activity.title+'</strong><button type="button" data-l11-close aria-label="關閉活動，回到這句課文">×</button></div><p>'+activity.prompt+'</p><details><summary>看參考說法</summary><p>'+activity.hint+'</p></details>';
  placePrompt(panel,activity);
  panel.hidden=false;
  window.annotateLesson11?.(panel);
  window.lessonInk?.refresh();
  panel.querySelector('[data-l11-close]').onclick=close;
  panel.querySelector('[data-l11-close]').focus({preventScroll:true});
 });
 panel.onkeydown=event=>{if(event.key==='Escape'){event.preventDefault();close();}};
 return ()=>resize.disconnect();
}
window.lesson11Reader={pages,render,bind,routeForLine,legacyRoute,sounds,wordReadings};
})();
