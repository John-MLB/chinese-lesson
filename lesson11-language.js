/* 第十一課，第124–126頁語文焦點、習作第88–89頁。造詞例句與聆聽提問為自編。 */
window.lesson11Language = (() => {
 'use strict';
 const order = [...'背錶掉深鎖鑰匙汁示迫袋哭盒扇遲'];
 const labels = {strokes:'筆順',meanings:'字義',idioms:'成語',shape:'字音字形'};
 // Each entry gives the reading, word in the play, printed radical strokes,
 // a child-friendly meaning, original examples, and a character to compare.
 const writing = {
  背:{sound:'ㄅㄟˋ',word:'背心',at:'119 頁第 4 行',radical:[6,7,8,9],meaning:'身體後面，從肩膀到腰的部分。背心是一種沒有袖子的上衣。',terms:[['背心','天一涼，阿公就把毛背心套在襯衫外面。'],['背影','校門口的人群散了，我才看見爸爸揮手的背影。']],shapes:[['背','ㄅㄟˋ','背心','背影'],['背','ㄅㄟ','背包','背負']],idiom:['背道而馳','原指朝相反的方向走，也比喻做法和目標相反。','我們想讓教室更安靜，卻大聲喊大家安靜，這樣的做法和目標背道而馳。']},
  錶:{sound:'ㄅㄧㄠˇ',word:'懷錶',at:'119 頁第 4 行',radical:[1,2,3,4,5,6,7,8],meaning:'可以隨身攜帶、用來看時間的小鐘。',terms:[['懷錶','爺爺從背心口袋掏出懷錶，掀開圓圓的錶蓋。'],['手錶','我的手錶滴了一聲，提醒我該去集合了。']],shapes:[['錶','ㄅㄧㄠˇ','懷錶','手錶'],['表','ㄅㄧㄠˇ','表情','表格']]},
  掉:{sound:'ㄉㄧㄠˋ',word:'掉進',at:'119 頁第 4–5 行',radical:[1,2,3],meaning:'從高處落下來。',terms:[['掉落','風一吹，幾片黃葉就從樹枝上掉落。'],['掉進','橡皮擦滾過桌邊，正好掉進我的鞋子裡。']],shapes:[['掉','ㄉㄧㄠˋ','掉落','掉下'],['悼','ㄉㄠˋ','哀悼','悼念']]},
  深:{sound:'ㄕㄣ',word:'深不見底',at:'119 頁第 5 行',radical:[1,2,3],meaning:'從表面到下面或裡面的距離很長。',terms:[['深坑','大雨過後，深坑裡積了一池黃泥水。'],['深處','走進竹林深處，連說話的聲音都聽起來不一樣。']],shapes:[['深','ㄕㄣ','深處','深入'],['探','ㄊㄢˋ','探險','探頭']],idiom:['深入淺出','把很深的道理說得容易明白。','老師用一盆水和一片葉子，深入淺出地說明小船為什麼能浮起來。']},
  鎖:{sound:'ㄙㄨㄛˇ',word:'上鎖',at:'119 頁第 9 行',radical:[1,2,3,4,5,6,7,8],meaning:'用鎖把門或東西扣住。也指扣住東西的器具。',terms:[['上鎖','離開車棚前，爸爸蹲下來替腳踏車上鎖。'],['門鎖','門鎖喀噠一聲，小狗立刻跑到門口迎接我們。']],shapes:[['鎖','ㄙㄨㄛˇ','上鎖','門鎖'],['瑣','ㄙㄨㄛˇ','瑣事','瑣碎']]},
  鑰:{sound:'ㄧㄠˋ',word:'鑰匙',at:'120 頁第 3 行',radical:[1,2,3,4,5,6,7,8],meaning:'鑰匙是能打開鎖或把鎖鎖上的工具。',terms:[['鑰匙','我把鑰匙伸進鎖孔，輕輕一轉，門就開了。'],['備用鑰匙','媽媽把備用鑰匙收在小抽屜裡。']],shapes:[['鑰','ㄧㄠˋ','鑰匙','金鑰'],['鎖','ㄙㄨㄛˇ','上鎖','鎖頭']]},
  匙:{sound:'˙ㄕ',word:'鑰匙',at:'120 頁第 3 行',radical:[10,11],meaning:'在「鑰匙」裡念輕聲。單獨念「ㄔˊ」時，可以指舀東西的小勺子。',terms:[['鑰匙','一串鑰匙在口袋裡叮叮噹噹地響。'],['湯匙','妹妹用湯匙輕輕撈起碗底最後一顆紅豆。']],shapes:[['匙','˙ㄕ','鑰匙'],['匙','ㄔˊ','湯匙','茶匙']]},
  汁:{sound:'ㄓ',word:'果汁',at:'120 頁第 9 行',radical:[1,2,3],meaning:'從動植物裡擠出來或煮出來的液體。',terms:[['果汁','我把柳丁切成兩半，擠了半杯金黃色的果汁。'],['肉汁','咬開熱騰騰的包子，肉汁從餡裡流了出來。']],shapes:[['汁','ㄓ','果汁','湯汁'],['汗','ㄏㄢˋ','流汗','汗水']],idiom:['絞盡腦汁','用盡心思思考。','為了讓紙橋撐住一盒粉筆，我們絞盡腦汁，試了三種摺法。']},
  示:{sound:'ㄕˋ',word:'標示',at:'120 頁第 10 行',radical:[1,2,3,4,5],meaning:'把意思顯出來，讓人知道。',terms:[['標示','叔叔在地圖上用紅筆標示出集合地點。'],['出示','我出示借書證，請阿姨幫我借這本恐龍圖鑑。']],shapes:[['示','ㄕˋ','標示','表示'],['宗','ㄗㄨㄥ','祖宗','宗旨']]},
  迫:{sound:'ㄆㄛˋ',word:'迫不及待',at:'121 頁第 3 行',radical:[6,7,8,9],meaning:'急切。在「迫不及待」裡，形容心裡很急，一刻也等不了。',terms:[['急迫','雨水已經漫進雞舍，把小雞抱出來是最急迫的事。'],['迫近','烏雲從海面迫近，沙灘上的人趕快收起陽傘。']],shapes:[['迫','ㄆㄛˋ','急迫','迫近'],['泊','ㄅㄛˊ','停泊','漂泊']],idiom:['迫不及待','心裡很急，一刻也等不了。','門外響起熟悉的車鈴，我迫不及待地跑出去迎接哥哥。']},
  袋:{sound:'ㄉㄞˋ',word:'口袋',at:'121 頁第 5 行',radical:[6,7,8,9,10,11],meaning:'可以裝東西的用具，通常由布、紙或塑膠等材料做成。',terms:[['口袋','我把漂亮的小石子放進口袋，走路時聽見它們喀啦喀啦的響。'],['紙袋','麵包剛出爐，裝進紙袋還透著暖意。']],shapes:[['袋','ㄉㄞˋ','口袋','布袋'],['貸','ㄉㄞˋ','貸款','借貸']]},
  哭:{sound:'ㄎㄨ',word:'哭了起來',at:'121 頁第 9 行',radical:[1,2,3],meaning:'因為難過、疼痛或感動而流淚，有時還會發出聲音。',terms:[['哭泣','小女孩在月臺上哭泣，站務員蹲下來問她怎麼了。'],['哭聲','紙箱裡傳來細細的哭聲，我探頭一看，原來是兩隻小貓。']],shapes:[['哭','ㄎㄨ','哭泣','哭聲'],['器','ㄑㄧˋ','器具','樂器']],idiom:['哭笑不得','遇到令人又好氣又好笑的事，一時不知道怎麼反應。','弟弟認真地替玩具車塗防曬乳，讓媽媽哭笑不得。']},
  盒:{sound:'ㄏㄜˊ',word:'盒子',at:'122 頁第 1 行',radical:[7,8,9,10,11],meaning:'有底、有邊，可以收放東西的容器，通常有蓋子。',terms:[['盒子','我把貝殼一顆顆排進盒子，像替它們布置小房間。'],['飯盒','打開飯盒，海苔剪成的小熊正對我眨眼睛。']],shapes:[['盒','ㄏㄜˊ','盒子','飯盒'],['合','ㄏㄜˊ','合起','集合']]},
  扇:{sound:'ㄕㄢˋ',word:'扇子',at:'123 頁第 4 行',radical:[1,2,3,4],meaning:'拿在手裡搖一搖，就能搧出風的用具。也可以當作計算門窗的單位。',terms:[['扇子','阿嬤打開扇子，扇面上的白鶴也展開了翅膀。'],['一扇窗','推開一扇窗，樓下玉蘭花的香味立刻飄了進來。']],shapes:[['扇','ㄕㄢˋ','扇子','電扇'],['搧','ㄕㄢ','搧風','搧火']]},
  遲:{sound:'ㄔˊ',word:'遲到',at:'123 頁第 5 行',radical:[13,14,15,16],meaning:'比約好的時間晚了。',terms:[['遲到','我跑到操場時，大家已經排好隊，只有我遲到了。'],['遲來','下了整週的雨，這道遲來的陽光照得教室亮了起來。']],shapes:[['遲','ㄔˊ','遲到','遲疑'],['犀','ㄒㄧ','犀牛','靈犀']],idiom:['事不宜遲','事情要趕快做，不能再拖延。','雨正往這裡來，事不宜遲，我們趕快把曬在院裡的棉被收進屋。']}
 };
 const glyph=(char,sound)=>classroomVocabulary.annotatedTitle(char,sound);
 const routeFor=(char,topic='card')=>'lesson11-write-'+(order.indexOf(char)+1)+(topic==='card'?'':'-'+topic);
 const lookup=new Map();
 for(const char of order){
  for(const topic of ['card',...Object.keys(labels)])lookup.set(routeFor(char,topic),{char,topic});
 }
 // The textbook's three columns run top-to-bottom in right-to-left order.
 function strokeCard(char){
  const index=order.indexOf(char);
  const position=`${100-50*Math.floor(index/5)}% ${25*(index%5)}%`;
  return `<span class="writing-stroke language-stroke" role="img" aria-label="${char}，${writing[char].sound}，課本第124頁筆順字卡" style="background-position:${position}"></span>`;
 }
 function action(id,text){
  return `<button type="button" class="language-action" data-language-action="${id}" aria-haspopup="dialog">${text}</button>`;
 }
 function writingBody(char,topic){
  const entry=writing[char];
  if(topic==='card')return strokeCard(char);
  if(topic==='strokes')return lesson10StrokePlayer.board(char,lesson11StrokePaths[char],entry.radical);
  if(topic==='shape')return `<div class="shape-comparison"><div class="shape-grid">${entry.shapes.map(([c,s,...words])=>`<section><h3>${glyph(c,s)}</h3>${words.map(w=>`<p>${w}</p>`).join('')}</section>`).join('')}</div></div>`;
  if(topic==='meanings')return `<div class="writing-columns"><section><h3>課文用義「${entry.word}」</h3><p>${entry.meaning}</p><div class="writing-terms">${entry.terms.map(([term],i)=>action('term-'+i,term)).join('')}</div></section></div>`;
  const item=entry.idiom;
  return `<div class="writing-columns"><section>${item?`<h3>${action('idiom',item[0])}</h3><p>${item[1]}</p>`:`<p>想練習「${char}」的用法嗎？</p><p><a class="writing-term" href="#${routeFor(char,'meanings')}">讀造詞和例句</a></p>`}</section></div>`;
 }
 function writingPage(char,topic){
  const animated=topic==='strokes',card=topic==='card',index=order.indexOf(char);
  const links=Object.entries(labels).map(([key,label])=>`<a href="#${routeFor(char,key)}" ${topic===key?'aria-current="page"':''}>${label}</a>`).join('');
  function turn(step){
   const target=order[index+step],label=step>0?'下一字':'上一字';
   const icon=`<span class="turn-arrow" aria-hidden="true">${step>0?'◀':'▶'}</span>`;
   return target?`<a href="#${routeFor(target,animated?'strokes':'card')}" aria-label="${label}，${target}">${step>0?target+icon:icon+target}</a>`:`<button disabled aria-label="沒有${label}">${icon}</button>`;
  }
  return `<section class="writing-page language-writing" aria-label="${char}，${labels[topic]||'生字卡'}">
  <a class="writing-home" href="#lesson11-write" aria-label="回到生字總覽"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9"/></svg><span>生字總覽</span></a>
  <nav class="writing-topics" aria-label="左側生字教學">${links}</nav><div class="writing-main">
  ${card||animated?'':`<div class="writing-heading"><h1>${char}｜${labels[topic]}</h1></div>`}
  <div class="writing-content ${animated?'stroke-stage animated-stage':card?'stroke-stage':''}" tabindex="-1"><div class="writing-paper" data-ink-page="${routeFor(char,topic)}" data-ink-base="b0">${writingBody(char,topic)}</div></div>
  ${animated?lesson10StrokePlayer.controls():''}</div><nav class="writing-topics" aria-label="右側生字教學">${links}</nav>
  <nav class="writing-turns" aria-label="生字換頁">${turn(1)}${turn(-1)}</nav></section>`;
 }
 const sounds={
  準:'ㄓㄨㄣˇ',  焦:'ㄐㄧㄠ',肩:'ㄐㄧㄢ',腰:'ㄧㄠ',袖:'ㄒㄧㄡˋ',衣:'ㄧ',涼:'ㄌㄧㄤˊ',毛:'ㄇㄠˊ',套:'ㄊㄠˋ',襯:'ㄔㄣˋ',衫:'ㄕㄢ',群:'ㄑㄩㄣˊ',揮:'ㄏㄨㄟ',負:'ㄈㄨˋ',朝:'ㄔㄠˊ',
  標:'ㄅㄧㄠ',隨:'ㄙㄨㄟˊ',攜:'ㄒㄧ',鐘:'ㄓㄨㄥ',掏:'ㄊㄠ',掀:'ㄒㄧㄢ',蓋:'ㄍㄞˋ',醒:'ㄒㄧㄥˇ',葉:'ㄧㄝˋ',樹:'ㄕㄨˋ',哀:'ㄞ',坑:'ㄎㄥ',積:'ㄐㄧ',泥:'ㄋㄧˊ',
  竹:'ㄓㄨˊ',林:'ㄌㄧㄣˊ',淺:'ㄑㄧㄢˇ',船:'ㄔㄨㄢˊ',浮:'ㄈㄨˊ',扣:'ㄎㄡˋ',車:'ㄔㄜ',棚:'ㄆㄥˊ',替:'ㄊㄧˋ',喀:'ㄎㄚ',噠:'ㄉㄚ',迎:'ㄧㄥˊ',孔:'ㄎㄨㄥˇ',媽:'ㄇㄚ',
  收:'ㄕㄡ',抽:'ㄔㄡ',屜:'ㄊㄧˋ',獨:'ㄉㄨˊ',舀:'ㄧㄠˇ',勺:'ㄕㄠˊ',串:'ㄔㄨㄢˋ',叮:'ㄉㄧㄥ',噹:'ㄉㄤ',撈:'ㄌㄠ',碗:'ㄨㄢˇ',紅:'ㄏㄨㄥˊ',茶:'ㄔㄚˊ',擠:'ㄐㄧˇ',
  煮:'ㄓㄨˇ',液:'ㄧㄝˋ',柳:'ㄌㄧㄡˇ',丁:'ㄉㄧㄥ',半:'ㄅㄢˋ',杯:'ㄅㄟ',騰:'ㄊㄥˊ',餡:'ㄒㄧㄢˋ',汗:'ㄏㄢˋ',絞:'ㄐㄧㄠˇ',腦:'ㄋㄠˇ',紙:'ㄓˇ',橋:'ㄑㄧㄠˊ',撐:'ㄔㄥ',
  粉:'ㄈㄣˇ',摺:'ㄓㄜˊ',顯:'ㄒㄧㄢˇ',證:'ㄓㄥˋ',恐:'ㄎㄨㄥˇ',龍:'ㄌㄨㄥˊ',鑑:'ㄐㄧㄢˋ',宗:'ㄗㄨㄥ',祖:'ㄗㄨˇ',旨:'ㄓˇ',待:'ㄉㄞˋ',急:'ㄐㄧˊ',漫:'ㄇㄢˋ',雞:'ㄐㄧ',
  舍:'ㄕㄜˋ',近:'ㄐㄧㄣˋ',烏:'ㄨ',灘:'ㄊㄢ',漂:'ㄆㄧㄠ',悉:'ㄒㄧ',鈴:'ㄌㄧㄥˊ',塑:'ㄙㄨˋ',膠:'ㄐㄧㄠ',料:'ㄌㄧㄠˋ',啦:'ㄌㄚ',麵:'ㄇㄧㄢˋ',爐:'ㄌㄨˊ',貸:'ㄉㄞˋ',
  款:'ㄎㄨㄢˇ',疼:'ㄊㄥˊ',泣:'ㄑㄧˋ',站:'ㄓㄢˋ',務:'ㄨˋ',員:'ㄩㄢˊ',箱:'ㄒㄧㄤ',應:'ㄧㄥ',塗:'ㄊㄨˊ',防:'ㄈㄤˊ',曬:'ㄕㄞˋ',乳:'ㄖㄨˇ',貝:'ㄅㄟˋ',殼:'ㄎㄜˊ',
  置:'ㄓˋ',苔:'ㄊㄞˊ',剪:'ㄐㄧㄢˇ',熊:'ㄒㄩㄥˊ',搖:'ㄧㄠˊ',嬤:'ㄇㄚ',鶴:'ㄏㄜˋ',推:'ㄊㄨㄟ',樓:'ㄌㄡˊ',玉:'ㄩˋ',花:'ㄏㄨㄚ',飄:'ㄆㄧㄠ',晚:'ㄨㄢˇ',操:'ㄘㄠ',
  週:'ㄓㄡ',疑:'ㄧˊ',牛:'ㄋㄧㄡˊ',宜:'ㄧˊ',拖:'ㄊㄨㄛ',延:'ㄧㄢˊ',院:'ㄩㄢˋ',棉:'ㄇㄧㄢˊ',卡:'ㄎㄚˇ',換:'ㄏㄨㄢˋ',玻:'ㄅㄛ',璃:'ㄌㄧˊ',淨:'ㄐㄧㄥˋ',圈:'ㄑㄩㄢ',
  團:'ㄊㄨㄢˊ',澡:'ㄗㄠˇ',般:'ㄅㄢ',猜:'ㄘㄞ',八:'ㄅㄚ',楚:'ㄔㄨˇ',六:'ㄌㄧㄡˋ',度:'ㄉㄨˋ',九:'ㄐㄧㄡˇ',建:'ㄐㄧㄢˋ',朗:'ㄌㄤˇ',薦:'ㄐㄧㄢˋ',巧:'ㄑㄧㄠˇ',決:'ㄐㄩㄝˊ',
  瓜:'ㄍㄨㄚ',托:'ㄊㄨㄛ',廳:'ㄊㄧㄥ',井:'ㄐㄧㄥˇ',漆:'ㄑㄧ',芒:'ㄇㄤˊ',剝:'ㄅㄛ',甜:'ㄊㄧㄢˊ',講:'ㄐㄧㄤˇ',碌:'ㄌㄨˋ',掛:'ㄍㄨㄚˋ',喝:'ㄏㄜ',毒:'ㄉㄨˊ',驚:'ㄐㄧㄥ',
  柴:'ㄔㄞˊ',郡:'ㄐㄩㄣˋ',求:'ㄑㄧㄡˊ',皇:'ㄏㄨㄤˊ',皿:'ㄇㄧㄣˇ',盤:'ㄆㄢˊ',盛:'ㄔㄥˊ',盆:'ㄆㄣˊ',慌:'ㄏㄨㄤ',透:'ㄊㄡˋ',泊:'ㄅㄛˊ',悼:'ㄉㄠˋ',瑣:'ㄙㄨㄛˇ',犀:'ㄒㄧ',搧:'ㄕㄢ',備:'ㄅㄟˋ',湯:'ㄊㄤ'
 };
 for(const [char,entry] of Object.entries(writing))sounds[char]=entry.sound;
 const phrases={
  背心:{0:'ㄅㄟˋ'},背包:{0:'ㄅㄟ'},背負:{0:'ㄅㄟ'},背影:{0:'ㄅㄟˋ'},鑰匙:{0:'ㄧㄠˋ',1:'˙ㄕ'},湯匙:{1:'ㄔˊ'},茶匙:{1:'ㄔˊ'},扇子:{0:'ㄕㄢˋ',1:'˙ㄗ'},搧風:{0:'ㄕㄢ'},盛放:{0:'ㄔㄥˊ'},盛湯:{0:'ㄔㄥˊ'},盛水:{0:'ㄔㄥˊ'},盛開:{0:'ㄕㄥˋ'},蓋子:{1:'˙ㄗ'},盒子:{1:'˙ㄗ'},盒裡:{1:'ㄌㄧˇ'},玻璃:{1:'˙ㄌㄧ'},一扇窗:{0:'ㄧˊ'},一串:{0:'ㄧˊ'},得乾乾淨淨:{0:'˙ㄉㄜ'},忙得:{1:'˙ㄉㄜ'},一刻:{0:'ㄧˊ'},沒空:{1:'ㄎㄨㄥˋ'},樂器:{0:'ㄩㄝˋ'},漂泊:{0:'ㄆㄧㄠ'},調整:{0:'ㄊㄧㄠˊ'},一圈:{0:'ㄧˋ'},轉身:{0:'ㄓㄨㄢˇ'},團團轉:{2:'ㄓㄨㄢˋ'},守著:{1:'˙ㄓㄜ'},反應:{1:'ㄧㄥˋ'},漂亮:{0:'ㄆㄧㄠˋ'},準備:{1:'ㄅㄟˋ'},紙袋:{1:'ㄉㄞˋ'},深入淺出:{2:'ㄑㄧㄢˇ'}
 };
 const sections={write:'我會寫字',recognize:'我會認字',words:'認識詞語',listen:'我會聆聽'};
 const pageCopy={
  recognize:[
   () => `<p class="practice-lead">念一念，認識<mark>皿</mark>部的字。</p>
    <div class="lesson10-glyphs">${[['皿','ㄇㄧㄣˇ'],['盒','ㄏㄜˊ'],['盛','ㄔㄥˊ'],['盆','ㄆㄣˊ']].map(([c,s])=>glyph(c,s)).join('')}</div>
    <p>合＋皿＝<mark>盒</mark><br>盒子、玻璃盒</p><p>成＋皿＝<mark>盛</mark><br>盛放、盛湯</p><p>分＋皿＝<mark>盆</mark><br>花盆、澡盆</p>`,
   () => `<p>找一找，這三個字的「皿」都在哪裡？</p><p>${action('vessel','看課本的提示')}</p>
    <p>還有一個皿部的字，上面是「般」。你猜是什麼？</p><p>${action('plate','看習作第八十八頁')}</p>
    <img class="language-art" src="lesson11-art/p125.webp" alt="課本插畫，蘭花種在花盆裡，水果裝在玻璃盒裡。">`
  ],
  words:[
   () => `<p class="practice-lead">讀一讀，換成哪個詞，能讓人更清楚想像眼前的樣子？</p>
    <p>愛麗絲掉進<mark>深</mark>洞。</p><p>愛麗絲掉進<mark>深不見底</mark>的洞。</p><p>${action('deep','說說這個洞有多深')}</p>`,
   () => `<p>樹上的果子<mark>熟</mark>了。</p><p>樹上的果子<mark>熟透</mark>了。</p><p>${action('ripe','說說果子熟到什麼程度')}</p>
    <img class="language-words-art" src="lesson11-art/p126.webp" alt="課本裡正在讀書的小角色。">`,
   () => `<p class="practice-lead">先說說你會選哪個詞，再把句子說完整。</p><p>阿姨最近工作忙。</p>
    <p><mark>團團轉</mark>　<mark>飄飄然</mark></p><p>${action('busy','看習作的參考說法')}</p>`
  ],
  listen:[
   () => `<p class="practice-lead">先聽兩個角色說話。愛麗絲聽到三腳桌的建議時，心裡在想什麼？</p>
    <p><a class="button primary language-audio" href="https://qr.knsh.com.tw/LCPA9" target="_blank" rel="noopener noreferrer">開啟課本朗讀 ↗</a></p>
    <p>聽到三腳桌推薦果汁時，留心愛麗絲問了什麼，又做了什麼。</p><p>${action('listenplay','回課文找線索')}</p>`,
   () => `<p><a class="button language-audio" href="https://qr.knsh.com.tw/ZYXWD" target="_blank" rel="noopener noreferrer">聽習作〈巧遇愛麗絲〉 ↗</a></p>
    <p>這回是誰在說故事？</p><p>愛麗絲最後決定往哪裡走？</p><p>${action('listencat','聽完說一說')}</p>
    <img class="language-listen-art" src="lesson11-art/p120.webp" alt="課本插畫，愛麗絲托著臉思考怎麼進門。">`
  ]
 };
 const sourcePages={recognize:['課本第125頁','課本第125頁・習作第88頁'],words:['課本第126頁','課本第126頁','習作第89頁'],listen:['課本第120頁','習作第92頁']};
 const sequence=['lesson11-write'];
 const sheets=new Map();
 for(const [id,pages] of Object.entries(pageCopy)){
  pages.forEach((draw,i)=>{
   const route='lesson11-'+id+(i?'-'+(i+1):'');
   sheets.set(route,{id,i,draw});sequence.push(route);
  });
 }
 function pageNav(page,count,previous,next){
  return `<nav class="language-pager" aria-label="本區翻頁">${previous||''}<span aria-live="polite">${page+1} / ${count}</span>${next||''}</nav>`;
 }
 const notes={
  vessel:['皿部的字',[['課本第125頁','皿是一種容器。「盒、盛、盆」的下方都有「皿」。'],['課本用詞','花盆可以裝土，玻璃盒可以裝水果。「盛湯」的「盛」念作ㄔㄥˊ，指把湯裝進容器。']]],
  plate:['般和皿',[['習作第88頁','般＋皿＝盤。你在哪些物品的名字裡看過「盤」？'],['自編例句','爸爸把切好的西瓜放上托盤，我幫忙把水果端到客廳。']]],
  deep:['深不見底',[['課本第126頁','「深不見底」寫出往下望也看不到底的樣子。'],['自編例句','我站在井邊，低頭只看見黑漆漆的一片，這口井深不見底。']]],
  ripe:['熟透',[['課本第126頁','「熟透」寫出果子已經完全成熟的程度。'],['自編例句','這顆芒果熟透了，才剝開一小角，甜甜的果香就飄出來。']]],
  busy:['團團轉',[['習作第89頁','看圖選詞。阿姨一邊講電話，一邊打電腦，還要整理文件。「團團轉」和「飄飄然」，哪一個能寫出她忙碌的樣子？'],['自編參考句','阿姨最近忙得團團轉，剛掛上電話，桌上的文件又堆高了。']]],
  listenplay:['半信半疑',[['課本第120頁第9至11行','三腳桌建議她喝果汁。她先問「真的嗎？」，還要看看有沒有毒物標示。'],['自編聆聽活動','同一句「真的嗎？」先念出相信時的驚喜，再念出懷疑時的遲疑。請同學說說，哪個字的聲音變了。']]],
  listencat:['巧遇愛麗絲',[['習作第92頁第一、九段','說故事的是柴郡貓。愛麗絲道別後，踏上求見紅心皇后之路。'],['自編聆聽活動','再聽一次「你想去哪兒？」。兩人一組，一人讀柴郡貓的問話，一人讀愛麗絲的回答。']]]
 };
 function noteMarkup(chapters,index,source){
  const [heading,body]=chapters[index];
  const nav=pageNav(index,chapters.length,
   `<button type="button" data-language-note-step="-1" aria-label="上一頁解說" ${index===0?'disabled':''}>上一頁</button>`,
   `<button type="button" data-language-note-step="1" aria-label="下一頁解說" ${index===chapters.length-1?'disabled':''}>下一頁</button>`);
  const link=source?`<a class="language-note-source" href="${source[1]}" target="_blank" rel="noopener noreferrer">${source[0]}</a>`:'';
  return `<div class="vertical-vocab language-note${body.length>39?' language-note-dense':''}"><div class="vertical-vocab-body"><section class="vertical-vocab-card"><h3>${heading}</h3><p>${body}</p></section></div><footer>${nav}${link}</footer></div>`;
 }
 function noteTitle(title){
  // Keep the title in the same one-character-per-row structure as lesson ten.
  return [...title].map(c=>`<span>${c}</span>`).join('');
 }
 function render(route){
  const view=lookup.get(route);
  if(view)return writingPage(view.char,view.topic);
  if(route==='lesson11-write'){
   const grid=order.map(char=>`<a href="#${routeFor(char)}" data-writing-card="${char}" aria-label="${char}，筆順字卡">${strokeCard(char)}</a>`);
   return `<section class="lesson10-practice writing-overview language-overview" data-ink-page="${route}"><h1 class="visually-hidden">我會寫字</h1><div class="writing-grid">${grid.join('')}</div></section>`;
  }
  const sheet=sheets.get(route);
  if(!sheet)return '';
  const {id,i,draw}=sheet,total=pageCopy[id].length;
  const pageLink=(n,label)=>`<a href="#lesson11-${id}${n?'-'+(n+1):''}">${label}</a>`;
  const nav=pageNav(i,total,i?pageLink(i-1,'上一頁'):'',i<total-1?pageLink(i+1,'下一頁'):'');
  return `<section class="lesson10-practice practice-${id} language-practice" data-ink-page="${route}"><div class="language-columns"><h1>${sections[id]}</h1><div class="language-copy">${draw()}</div></div><footer><small>${sourcePages[id][i]}</small>${nav}</footer></section>`;
 }
 function openPagedNote(open,id,{category,title,chapters,source},opener){
  function show(index){
   open(id+(index?'-'+(index+1):''),{category,title,html:noteMarkup(chapters,index,source)},opener);
   const dialog=document.getElementById('lesson-note');
   for(const button of dialog.querySelectorAll('[data-language-note-step]')){
    button.addEventListener('click',()=>{
     show(index+Number(button.dataset.languageNoteStep));
     dialog.querySelector('.language-pager button:enabled')?.focus({preventScroll:true});
    });
   }
  }
  show(0);
 }
 function bind(root,route,{open}){
  const view=lookup.get(route);
  const onClick=event=>{
   const button=event.target.closest('[data-language-action]');
   if(!button||!root.contains(button))return;
   const id=button.dataset.languageAction;
   let title,chapters;
   if(view){
    const entry=writing[view.char];
    if(id==='idiom'){title=entry.idiom[0];chapters=[['意思',entry.idiom[1]],['自編例句',entry.idiom[2]]];}
    else {
     const term=entry.terms[Number(id.slice(5))];
     if(!term)return;
     title=term[0];chapters=[['自編例句',term[1]],['回課文找字',`「${entry.word}」在課本第 ${entry.at}。`]];
    }
   }else{
    if(!notes[id])return;
    [title,chapters]=notes[id];
   }
   const category=view?labels[view.topic]:sections[sheets.get(route).id];
   openPagedNote(open,route+'-'+id,{category,title:noteTitle(title),chapters},button);
  };
  root.addEventListener('click',onClick);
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
  const stop=view?.topic==='strokes'?lesson10StrokePlayer.start(root.querySelector('.writing-main')):null;
  return ()=>{root.removeEventListener('click',onClick);resize?.disconnect();stop?.();};
 }
 return {sequence,routes:[...sequence,...lookup.keys()],render,bind,sounds,phrases,openPagedNote};
})();
