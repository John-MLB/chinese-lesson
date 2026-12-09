/* Text and line breaks transcribed from the teacher's textbook, pp. 106–117. */
(() => {
'use strict';

const unitIntro = '神燈巨人、行色匆匆的兔子先生、善良的小精靈……真是奇妙！讓我們一起坐上想像力的飛毯，翱翔在奇幻的魔法世界。';
const lessons = [
 ['第十課','奇幻旋律','lamp','本課用詩歌的形式，介紹三個神奇的事物。奇幻的物品「唱出」自己的神奇，組合成一首《一千零一夜》的奇幻主題曲。'],
 ['第十一課','兔子先生等等我','rabbit','利用劇本的形式，描述愛麗絲為了追一隻拿著懷錶的兔子，不小心掉進兔子洞的冒險歷程，以及面對種種困境的危機與轉機。'],
 ['第十二課','老鞋匠和小精靈','shoe','以童話的形式，敘述勤奮的老鞋匠夫婦在生活貧困時，得到小精靈的幫助，因為懂得感恩與回饋，讓彼此都得到幸福與喜悅。']
];
const story = '一千零一夜是阿拉伯世界的民間故事，內容充滿天馬行空的奇幻色彩。本課有能快速上天下地的飛天魔毯、會聽暗號而開門的黃金洞穴，還有幫助人類達成願望的神奇油燈，他們會如何「唱出」自己的神奇之處呢？';
const stanzas = [
 ['一',109,'moon',['上下左右轉轉轉！','東西南北變變變！','中東世界雖遙遠，','【奇幻】【旋律】在耳邊……。']],
 ['二',110,'carpet',['輕輕薄薄身子【扁】，','上天下地一轉眼。','坐上來吧！快一點！','我載你離開危險，','【一瞬間】來到天邊。','一起遨遊！','千山萬水來【體驗】。','一同飛翔！','美好風光到眼前。']],
 ['三',111,'cave',['頭硬硬，【牙】尖尖。','「【芝麻】芝麻請開門！」','聽到暗語我張嘴。','小心！別讓【大盜】發現。','【邁開】大步走向前，','黃金閃閃一大片。','只怕你','心思一轉起貪念，','【困】在我的肚裡面。']],
 ['四',112,'genie',['鼻尖尖，臉圓圓，','沉睡洞裡數千年，','祕密等你來發現。','揉揉【臉龐】【搓】鼻尖，','神燈巨人就出現，','報答恩情送心願。','山珍海味、','【榮華富貴】……','說吧！說吧！為你實現！']],
 ['五',113,'finale',['前後古今轉轉轉！','分秒時刻變變變！','中東再也不遙遠，','奇幻旋律已傳【遍】。']]
];
const sections = [
 ['text-1','課文','▤','故事便利貼與五段詩'],
 ['write','我會寫字','✎','本課生字與筆順'],
 ['recognize','我會認字','字','認識有「扁」的字'],
 ['words','認識詞語','詞','和山、水有關的四字詞語'],
 ['listen','我會聆聽','聽','看圖聽故事'],
 ['sentences','造句練習','句','短語與造句']
];
// Definitions are adapted from the matching Moedict entries for this passage.
const words = {
 奇幻:['ㄑㄧˊ ㄏㄨㄢˋ','離奇又帶有幻想色彩。','故事裡的魔毯能飛上天空，展開一趟奇幻旅程。'],
 旋律:['ㄒㄩㄢˊ ㄌㄩˋ','高低、長短不同的音依節奏連起來，成為一段曲調。','這首歌的旋律很好記，我聽完就能哼出來。'],
 扁:['ㄅㄧㄢˇ','形狀寬而薄。','我把黏土壓扁，再用模具壓出星星。'],
 一瞬間:['ㄧˋ ㄕㄨㄣˋ ㄐㄧㄢ','非常短的時間。','煙火在一瞬間照亮了夜空。'],
 體驗:['ㄊㄧˇ ㄧㄢˋ','親自經歷並感受。','我們到農場體驗採番茄的樂趣。'],
 牙:['ㄧㄚˊ','嘴裡用來咬碎、咀嚼食物的器官。','小狗張開嘴，露出兩排白白的牙。'],
 芝麻:['ㄓ ˙ㄇㄚ','胡麻的別名，種子小而扁，可以食用或榨油。','奶奶在飯糰上撒了一些黑芝麻。'],
 大盜:['ㄉㄚˋ ㄉㄠˋ','強行搶走別人財物的人。','故事裡的大盜躲在山洞裡，守著搶來的寶物。'],
 邁開:['ㄇㄞˋ ㄎㄞ','跨出、踏出腳步。','聽到哨聲，選手便邁開大步往前跑。'],
 困:['ㄎㄨㄣˋ','陷在某個地方或處境，難以離開。','暴雨讓登山隊困在山屋裡。'],
 臉龐:['ㄌㄧㄢˇ ㄆㄤˊ','臉蛋、面容。','夕陽照在妹妹的臉龐上。'],
 搓:['ㄘㄨㄛ','用手反覆揉、摩擦。','天氣好冷，他搓了搓雙手取暖。'],
 榮華富貴:['ㄖㄨㄥˊ ㄏㄨㄚˊ ㄈㄨˋ ㄍㄨㄟˋ','形容很有財富，也有很高的地位。','國王過著榮華富貴的生活，住在華麗的宮殿裡。'],
 遍:['ㄅㄧㄢˋ','到處都是；在「傳遍」裡指傳到各處。','好消息很快傳遍了整個校園。']
};

function art(file, description, cls='') {
 return `<img src="${file}.webp" alt="${description}" class="${cls}">`;
}
function unit() {
 return `<div class="hero unit4-hero"><div><p class="kicker">康軒國語・四年級上學期・第四單元</p><h1>魔法變變變</h1><p class="sub">${unitIntro}</p></div></div>
 <div class="cards unit4-cards">${lessons.map(([number,title,image,description],i)=>{
  const label=`<span class="button primary">進入${number} →</span>`;
  const contents=`${art('unit4-'+image,'','unit4-icon')}<span class="number">${number}</span><h2><mark>${title}</mark></h2><p>${description}</p>${label}`;
  return `<a class="card current" href="#lesson${10+i}">${contents}</a>`;
 }).join('')}</div><footer><a href="index.html#home" target="_parent">第三單元・放眼看世界</a></footer>`;
}
function catalogue(number='第十課',title='奇幻旋律',author='侯詩瑜',prefix='lesson10',cards=sections) {
 const entries=cards.map(([id,heading,icon,description,film])=>{
  const contents=`<span class="lesson9-card-icon" aria-hidden="true">${icon}</span><h2>${heading}</h2><p>${description}</p>`;
  if(!id)return `<article class="card">${contents}</article>`;
  const target=film?`href="${film}" data-lesson-film aria-haspopup="dialog"`:`href="#${prefix}-${id}"`;
  return `<a class="card" ${target}>${contents}</a>`;
 });
 return `<section class="lesson9-catalogue"><p class="kicker">第四單元・${number}</p><h1>${title}</h1><p class="sub">${author}</p><div class="lesson9-menu">${entries.join('')}</div></section>`;
}

function markedText(text,page,line,token){
 const chars=[...text.replace(/[【】]/g,'')];
 const blue=[];
 let inBlue=false;
 for(const char of text){
  if(char==='【')inBlue=true;
  else if(char==='】')inBlue=false;
  else blue.push(inBlue);
 }
 const ranges=lesson10Terms.map(([term,p,l,anchor,extra,above],i)=>{
  const start=p===page&&l===line?chars.join('').indexOf(anchor||term):-1;
  return {term,start,length:(anchor||term).length,n:i+1,extra,above};
 }).filter(w=>w.start>=0);
 let result='';
 for(let i=0;i<chars.length;){
  const word=ranges.find(w=>w.start===i);
  const length=word?.length||1;
  const body=chars.slice(i,i+length).map((char,j)=>{
   const group=lesson10Glyphs[char];
   const shape=group&&group[0]===page&&group[1]===line?
    `<button type="button" class="shape-trigger" data-shape="${char}" aria-label="${char}的字音字形辨析" aria-haspopup="dialog"></button>`:'';
   return `<span data-token="${token(i+j)}" class="${shape?'shape-anchor ':''}${blue[i+j]?'study-blue':''}">${char}${shape}</span>`;
  }).join('');
  result+=word?`<span class="study-term">${body}<button class="study-outline" type="button" data-vocab="${word.term}" aria-label="${word.term}，字義與例句" aria-haspopup="dialog"></button><span class="study-number" aria-hidden="true">${word.n}</span>${word.extra?`<small class="study-extra${word.above?' above':''}">${word.extra}</small>`:''}</span>`:body;
  i+=length;
 }
 return result;
}
const readingStories = {2: 'carpet', 3: 'sesame', 4: 'lamp'};
function lineMarkup(line, stanza, index) {
 const hasRhetoric=index===0 && stanza>=2 && stanza<=4;
 const readingStory = readingStories[stanza];
 const storyButton = hasRhetoric && readingStory
  ? `<button type="button" data-reading-story="${readingStory}" ${stanza===2?'data-carpet-story':''} aria-haspopup="dialog" aria-controls="carpet-story">故事</button>`
  : '';
 const mediaLinks=stanza===1&&index===3
  ? `<div class="lesson10-media"><a href="https://docs.google.com/document/d/1u8ZncBwNWFHqeUYCF2pceQCLBJuj38yuhu3pPdD16po/edit?usp=drivesdk&amp;ouid=108673303949062286007" target="_blank" rel="noopener noreferrer">音樂</a>
    <a href="https://youtu.be/zrWLyjv_JBw" target="_blank" rel="noopener noreferrer">101夜故事影片</a><button type="button" data-middle-east aria-haspopup="dialog">中東世界</button></div>`
  : '';
 return `<div class="verse-line"><small aria-hidden="true">${index+1}</small><div class="verse-text">${hasRhetoric?'<span class="rhetoric-repeat">類疊修辭</span><span class="rhetoric-personify">轉化修辭</span>':''}${markedText(line,108+stanza,index+1,i=>`l${stanza}-r${index}-c${i}`)}</div>${mediaLinks}${hasRhetoric?`<div class="rhetoric-buttons" role="group" aria-label="課文補充"><button type="button" data-rhetoric="repeat" aria-label="類疊修辭" aria-pressed="false">修辭</button><button type="button" data-rhetoric="personify" aria-label="轉化修辭" aria-pressed="false">修辭</button>${storyButton}</div>`:''}</div>`;
}
function reader(index) {
 const page = index===0?'108':stanzas[index-1][1];
 const body = index===0
  ? `<div class="story-copy"><h2>故事便利貼</h2><p>${markedText(story,108,undefined,i=>'story-c'+i)}</p></div>`
  : `<div class="lesson10-verse" data-stanza="${index}">${stanzas[index-1][3].map((line,i)=>lineMarkup(line,index,i)).join('')}<h2>（第${stanzas[index-1][0]}段）</h2></div>`;
 const image=index===0?'city':stanzas[index-1][2];
 return `<div class="continuous-board lesson10-reader art-${image}" data-lesson="lesson10" aria-label="${index===0?'故事便利貼':'第'+stanzas[index-1][0]+'段，每欄一句，由右向左閱讀'}">${body}</div><nav class="reading-pager" aria-label="課文翻頁"><span class="small">課本 ${page} 頁　｜　${index+1} / 6</span></nav>`;
}
const mountainWords=[
 ['遊山玩水','遊覽山水景致。'],
 ['奇山異水','形勢特殊的山水風景。'],
 ['跋山涉水','形容走長遠路途的艱苦。'],
 ['依山傍水','靠山臨水，形容風景清幽如畫。'],
 ['青山綠水','青綠的山巒和河水，通常指風景秀麗的地方。']
];
function sentencePractice() {
 return classroomSentences.phrase({
  quote:'奇幻旋律在耳邊',citation:'課本109頁，第4行',
  pattern:[['形容詞','奇幻'],['名詞','旋律'],['在','在'],['名詞','耳邊']],
  examples:['清脆鈴聲在門外','鮮紅番茄在桌上','翠綠青蛙在池邊'],
  more:[['美麗','雲彩','在','天上'],['金黃','稻穗','在','田裡'],['柔軟','抱枕','在','床頭'],['可愛','松鼠','在','枝頭']],
  stages:[2,1,3,4]
 });
}
const sentenceTopics = [
 {
  title:'天馬行空',original:[['一千零一夜','idiom-book'],'是',['阿拉伯','idiom-name'],'世界的民間故事，內容充滿天馬行空的奇幻色彩。'],citation:'課本第108頁「故事便利貼」第1行起',
  notes:[
   ['字面','想像一匹神馬，在天空中自在地奔跑。'],
   ['比喻','把人的想像力比作這匹馬，想法可以自由奔馳。'],
   ['用法','可以說故事天馬行空，再說出故事裡哪件事特別新奇。']
  ],
  examples:[
   '妹妹的畫真是天馬行空，她把家畫在鯨魚背上。',
   '阿哲寫了一個天馬行空的故事，裡面的鉛筆會寫日記。'
  ],
  more:[
   ['弟弟天馬行空地想像，','要是書包能自己飛去上學該多好！'],
   ['「月亮找螢火蟲借手電筒？」','小安的點子也太天馬行空了！'],
   ['我提議用雲來當雨傘，','同學問：「這會不會太天馬行空了？」']
  ]
 },
 {
  title:'一轉眼',original:'輕輕薄薄身子扁，上天下地一轉眼。',citation:'課本第110頁，第1至2行',
  notes:[
   ['用法','先說原來的樣子，再用「一轉眼」說出變化有多快。'],
   ['生活情境','球剛飛過來，一轉眼就滾進草叢了。','blink-situation'],
   ['時間感受','暑假好像才開始，一轉眼就要開學了。','blink-situation']
  ],
  examples:[
   '小貓剛才還在門口，一轉眼就跳上了窗臺。',
   '我還記得剛上小學的那天，一轉眼我已經四年級了。'
  ],
  more:[
   ['我才低頭綁好鞋帶，','一轉眼弟弟已經跑到前面了。'],
   ['我們正忙著堆沙堡，','一轉眼太陽就下山了。'],
   ['開學時種下的小苗，','一轉眼就長得比尺還高了。']
  ]
 },
 {
  title:'一瞬間',original:'我載你離開危險，一瞬間來到天邊。',citation:'課本第110頁，第4至5行',
  notes:[
   ['用法','「一瞬間」是很短的時間。可以說事情變得多快，也可以指出事情發生的那一刻。'],
   ['生活情境','雷聲一響，弟弟一瞬間就躲進被窩。','blink-situation'],
   ['那一刻','吹熄蠟燭的那一瞬間，我許了個願。','blink-situation']
  ],
  examples:[
   '教室一停電，眼前一瞬間就變黑了。',
   '球進籃框的那一瞬間，全班都跳了起來。'
  ],
  more:[
   ['肥皂泡碰到我的鼻尖，','一瞬間就破了。'],
   ['接力棒掉下去的那一瞬間，','我聽見隊友喊了一聲。'],
   ['妹妹一看見生日蛋糕，','一瞬間就笑開了。']
  ]
 },
 {
  title:'千山萬水',original:'一起遨遊！千山萬水來體驗。',citation:'課本第110頁，第6至7行',
  notes:[
   ['字面','許多座山，許多條河。'],
   ['意思','形容兩地相隔很遠，或一路上走得很辛苦。'],
   ['用法','說路程可以用「走過千山萬水」，說距離可以用「隔著千山萬水」。']
  ],
  examples:[
   '候鳥飛過千山萬水，來到臺灣過冬。',
   '我和外婆隔著千山萬水，卻能天天用手機聊天。'
  ],
  more:[
   ['明信片越過千山萬水，','終於送到我的手中。'],
   ['就算要走過千山萬水，','故事裡的女孩也要找到爸爸。'],
   ['我在地球儀上找到阿姨的家，','才知道我們相隔千山萬水。']
  ]
 },
 {
  title:'山珍海味',original:'神燈巨人就出現，報答恩情送心願。山珍海味、榮華富貴……說吧！說吧！為你實現！',citation:'課本第112頁，第5至9行',
  notes:[
   ['字面','山裡的珍貴食材，海裡的美味食物。'],
   ['意思','指難得吃到的珍貴菜餚。'],
   ['用法','可以寫桌上的好菜，也可以用來比較哪道菜更合自己的口味。']
  ],
  examples:[
   '桌上擺滿山珍海味，弟弟卻先夾了煎蛋。',
   '爬完山吃到熱飯糰，我覺得比山珍海味還好吃。'
  ],
  more:[
   ['叔叔請客端出山珍海味，','我頭一次吃到鮑魚。'],
   ['要是神燈能變出山珍海味，','你最想嘗哪一道菜？'],
   ['這鍋湯裡只有蘿蔔和豆腐，','爺爺卻說勝過山珍海味。']
  ]
 }
];
function idiomPractice(page) {
 const topic=sentenceTopics[Math.floor((page-1)/2)];
 return page%2?classroomSentences.source(topic):classroomSentences.examples(topic);
}

function practice(id) {
 if(id==='sentences')return sentencePractice();
 const title=sections.find(s=>s[0]===id)[1];
 const bodies={
  write:()=>`<div class="writing-grid">${writingOrder.map(char=>
   `<a href="#${writingRoute(char)}" data-writing-card="${char}" data-saved-ink-block="b${Object.keys(lesson10Writing).indexOf(char)+2}" aria-label="${char}，開啟生字與字典">${strokeCard(char)}</a>`
  ).join('')}</div>`,
  recognize:()=>`<p class="practice-lead">念一念，認識有<mark>扁</mark>的字。</p><div class="lesson10-glyphs">${[['扁','ㄅㄧㄢˇ'],['偏','ㄆㄧㄢ'],['編','ㄅㄧㄢ'],['騙','ㄆㄧㄢˋ'],['遍','ㄅㄧㄢˋ'],['篇','ㄆㄧㄢ'],['匾','ㄅㄧㄢˇ'],['翩','ㄆㄧㄢ']].map(([glyph,sound])=>classroomVocabulary.annotatedTitle(glyph,sound)).join('')}</div>
   <p><mark>翩翩</mark>飛起把舞<mark>編</mark>，<br><mark>編</mark>織夢幻如詩<mark>篇</mark>。</p><p>牌<mark>匾</mark>內容已傳<mark>遍</mark>，<br>不<mark>偏</mark>頗也不欺<mark>騙</mark>。</p>`,
  words:()=>`<p class="practice-lead">讀一讀和「山、水」有關的詞語，你有什麼發現呢？</p><p>喜愛大自然的王爺爺，年輕時到處<mark>遊山玩水</mark>。為了探訪各地的<mark>奇山異水</mark>，就算千里迢迢、<mark>跋山涉水</mark>，也樂此不疲。後來，他找到一個<mark>依山傍水</mark>的村落住下來，終日和<mark>青山綠水</mark>相伴，過著逍遙自在的生活。</p><div class="lesson10-word-definitions">${mountainWords.map(([word,def])=>`<p><mark>${word}</mark>　${def}</p>`).join('')}</div><p>你還知道哪些和「山、水」有關的四字詞語呢？說一說這些詞語的意思。<button class="mountain-answer-open" type="button" data-mountain-open aria-haspopup="dialog" aria-controls="mountain-answers">參考答案</button></p>`,
  listen:()=>`<p class="practice-lead">看圖聽故事，故事中有許多令人感到不可思議的事物。</p><a class="button primary" href="https://qr.knsh.com.tw/GQ7HZ" target="_blank" rel="noopener noreferrer">開啟課本聆聽音檔 ↗</a><p>一、請和同學分享，在故事中，你發現了哪些奇幻的事物？</p><p>二、想一想，圖四中的人會說什麼呢？</p>${art('lesson10-listen','四格故事圖：洞門、大盜、黃金寶物與神燈巨人','lesson10-listening-art')}`
 };
 const layout=id==='write'?' writing-overview language-overview l10-overview':` vertical-practice practice-${id}`;
 return `<section class="lesson10-practice${layout}"><h1${id==='write'?' class="visually-hidden"':''}>${title}</h1>${bodies[id]()}</section>`;
}

const vocabularySupplements={
 旋律:{image:'lesson10-vocab-melody.webp',alt:'孩子敲木琴，音符從琴上跳出來',caption:'把不同的音連成一段曲調',
  fact:'敲響木琴時，琴片會振動。振動越快，聽到的音通常越高。',source:['耶魯教師研究所','https://teachersinstitute.yale.edu/curriculum/units/2000/5/00.05.05/3']},
 一瞬間:{image:'lesson10-vocab-instant.webp',alt:'一顆泡泡在眼前突然破掉',caption:'泡泡一下子就破了',
  fact:'眨一次眼，眼淚就會在眼球表面鋪成薄薄一層，讓眼睛保持溼潤。',source:['美國國家眼科研究所','https://www.nei.nih.gov/eye-health-information/healthy-vision/how-eyes-work/how-tears-work']},
 牙:{image:'lesson10-vocab-teeth.webp',alt:'牙齒插圖，旁邊畫出不同形狀的牙',caption:'牙齒形狀不同，工作也不同',
  fact:'門牙像小刀，能切斷食物。犬齒尖尖的，能撕開食物。後面的臼齒比較寬，能把食物磨碎。',source:['美國牙醫學會','https://www.ada.org/-/media/project/ada-organization/ada/mouthhealthy/files/smile-smarts/ada_watchyourmouth_presentation.pdf']},
 芝麻:{image:'lesson10-vocab-sesame.webp',alt:'芝麻植株、裂開的果實，以及黑芝麻和白芝麻',caption:'芝麻長在細長的果實裡',
  fact:'芝麻籽藏在細長的果實裡。有些芝麻的果實成熟變乾後會裂開，讓芝麻籽掉出來。',source:['芝麻果實研究','https://pmc.ncbi.nlm.nih.gov/articles/PMC5056167/']},
 大盜:{image:'lesson10-vocab-bandit.webp',alt:'故事裡戴眼罩、提布袋的大盜',caption:'故事裡的大盜',
  fact:'指尖有細細的紋路。摸過光滑表面，有時會留下指紋，成為調查線索。',source:['美國司法研究所','https://www.ojp.gov/library/publications/fingerprint-sourcebook-chapter-2-anatomy-and-physiology-adult-friction-ridge']},
 臉龐:{image:'lesson10-vocab-face.webp',alt:'孩子正面微笑，可以看見臉頰和臉的輪廓',caption:'微笑的臉龐',
  fact:'微笑時，臉部的肌肉會把嘴角往上拉。同一張臉能做出許多不同的表情。',source:['克里夫蘭診所','https://my.clevelandclinic.org/health/body/21672-facial-muscles']},
 榮華富貴:{image:'lesson10-cave.webp',alt:'課本故事插圖，山洞裡堆著金銀財寶',caption:'故事中的金銀財寶',
  fact:'故事常用黃金代表財富。純金比較軟，可以敲打成很薄的金箔。',source:['美國地質調查局','https://pubs.usgs.gov/gip/prospect1/goldgip.html']},
 搓:{fact:'兩手來回搓時，摩擦會把一部分動作的能量變成熱，所以手掌會暖起來。',source:['美國物理學會','https://www.aps.org/learning-resources/students/friction-fun']}
};
function vocabulary(term) {
 const [sound,meaning,example,lookup]=lesson10Definitions[term]||words[term];
 const inherited={牙齒:'牙',搓揉:'搓'};
 const note=classroomVocabulary.note(term,sound,meaning,example,vocabularySupplements[inherited[term]||term]);
 if(lookup)note.html=note.html.replace(encodeURIComponent(term),encodeURIComponent(lookup)).replace('>萌典<',`>萌典・${lookup}<`);
 return note;
}
function shapeNote(char){
 const rows=lesson10Glyphs[char][2];
 return {category:'字音字形辨析',title:char,html:`<div class="shape-comparison"><div class="shape-brace" aria-hidden="true"><svg viewBox="0 0 44 22"><path d="M0 17H7Q20 17 22 4Q24 17 37 17H44"/></svg></div><div class="shape-grid">${rows.map(([glyph,sound,...examples])=>`<section><h3>${classroomVocabulary.annotatedTitle(glyph,sound)}</h3>${examples.map(example=>`<p>${example}</p>`).join('')}</section>`).join('')}</div></div>`};
}
function strokeCard(char) {
 const index=Object.keys(lesson10Writing).indexOf(char);
 const x=100-50*(index%3);
 const y=25*Math.floor(index/3);
 return `<span class="writing-stroke" role="img" aria-label="${char}的筆順字卡" style="background-position:${x}% ${y}%"></span>`;
}

// Meanings adapted from MOE dictionaries; examples written for this lesson.
const mountainAnswerPages = [
 [
  ['山明水秀','形容山和水都很美。','外婆家那一帶山明水秀，我最喜歡沿著溪邊散步。'],
  ['山高水遠','形容兩地相隔很遠，來往不容易。','以前村裡的人要到山外買鹽，一路山高水遠，來回得走好幾天。']
 ],
 [
  ['山窮水盡','原指已經沒有路可走，也比喻遇到困難，想不出辦法。','大水沖走了店裡的貨，正當爸爸以為山窮水盡時，鄰居們幫他重新開了店。'],
  ['高山流水','形容樂曲十分美妙，也用來比喻兩個人懂得欣賞彼此。','姊姊的古箏聲有如高山流水，連愛說話的弟弟也安靜下來聽。']
 ]
];
const mountainDialog = document.querySelector('#mountain-answers');
const mountainEntries = mountainDialog.querySelector('.mountain-entries');
const mountainPrev = mountainDialog.querySelector('[data-mountain-prev]');
const mountainNext = mountainDialog.querySelector('[data-mountain-next]');
let mountainPage = 0;
function showMountainPage(page) {
 if (!mountainAnswerPages[page]) return;
 mountainPage = page;
 mountainEntries.innerHTML = mountainAnswerPages[page].map(([term,meaning,example]) =>
  `<article><h3>${term}</h3><p><b>意思</b>${meaning}</p><p class="mountain-example"><b>例句</b>${example}</p></article>`
 ).join('');
 annotateLesson10(mountainEntries);
 mountainDialog.querySelector('[data-mountain-page]').textContent = (page + 1) + ' / ' + mountainAnswerPages.length;
 const focused = document.activeElement;
 mountainPrev.disabled = page === 0;
 mountainNext.disabled = page === mountainAnswerPages.length - 1;
 if (focused === mountainPrev && mountainPrev.disabled) mountainNext.focus();
 if (focused === mountainNext && mountainNext.disabled) mountainPrev.focus();
}
mountainPrev.onclick = () => showMountainPage(mountainPage - 1);
mountainNext.onclick = () => showMountainPage(mountainPage + 1);
mountainDialog.querySelector('[data-mountain-close]').onclick = () => mountainDialog.close();
mountainDialog.addEventListener('keydown', event => {
 if (event.altKey || event.ctrlKey || event.metaKey) return;
 const step = {ArrowLeft:1, ArrowRight:-1}[event.key];
 if (!step) return;
 event.preventDefault();
 showMountainPage(mountainPage + step);
});

// The printed chart is read down each column, starting at the top right.
const writingOrder=Array.from('幻旋扁瞬驗牙芝盜邁困龐搓榮富遍');
const lessonPrefix='lesson10-';
const dictionaryPractice=classroomDictionaryPractice.register(10,lesson10DictionaryExamples,(char,term)=>{
 const index=lesson10Writing[char][3].findIndex(([,name])=>name===term);
 return index<0 ? undefined : writingRoute(char,'idioms',String(index)).slice(lessonPrefix.length);
});
const book=createClassroomDictionary(lesson10Dictionary,lesson10DictionaryIllustrations,{},dictionaryPractice);
const writingPhrases={...lesson10Phrases,...Object.fromEntries(
 Object.values(lesson10DictionaryCourse).map(({word,wordSounds})=>[word,wordSounds.split(' ')])
)};
const writingLabels={card:'字卡',meanings:'字義',strokes:'筆順',idioms:'成語',shape:'字音字形'};
function writingRoute(char,topic='card',detail=''){
 const base='lesson10-write-'+(writingOrder.indexOf(char)+1);
 return base+(topic==='card'?'':'-'+topic)+(detail?'-'+detail:'');
}
function readWritingRoute(route){
 const match=/^lesson10-write-(\d+)(?:-(strokes|meanings|idioms|shape|words|model|dict|art)(?:-(\d+)(?:-(\d+))?)?)?$/.exec(route);
 if(!match)return null;
 const char=writingOrder[Number(match[1])-1];
 if(!char)return null;
 const topic=match[2]||'card';
 const view={char,topic,kind:topic,sense:0};
 const [,,senses,idioms]=lesson10Writing[char];
 if(topic==='dict'){
  const r=Number(match[3])-1,s=Number(match[4])-1;
  if(!lesson10Dictionary[char].readings[r]?.senses[s])return null;
  return {char,kind:'dict',topic:'meanings',r,s};
 }
 if(topic==='art'){
  const i=Number(match[3])-1;
  return book.art(char)[i]?.src ? {char,kind:'art',topic:'art',i} : null;
 }
 // Old numeric meanings links and their example dialogs still open the teacher's practice material.
 if(topic==='words'||(topic==='meanings'&&match[3]!==undefined)){
  view.kind='words';
  if(senses[match[3]])view.sense=Number(match[3]);
 }
 if(topic==='meanings'&&match[4]!==undefined){
  const pair=senses[match[3]]?.[2]?.[match[4]];
  if(pair)Object.assign(view,{kind:'example',term:pair[0],example:pair[1]});
 }else if(topic==='idioms'&&match[3]!==undefined){
  const idiom=idioms[match[3]];
  if(idiom){
   const [,term,definition,example]=idiom;
   Object.assign(view,{kind:'example',term,definition,example});
  }
 }
 return view;
}
function studyColumns(markup) {
 return `<div class="writing-columns">${markup}</div>`;
}
function writingView(view) {
 const {char,kind,sense,example,definition}=view;
 const [,context,senses]=lesson10Writing[char];
 const link=key=>writingRoute(char,key.replace(/^meanings-/,'dict-'));
 if(kind==='card'||kind==='meanings'||kind==='dict'){
  const course=lesson10DictionaryCourse[char];
  return book.render(char,{...course,at:course.page+' 頁第 '+course.line+' 行'},view,link);
 }
 if(kind==='art')return book.renderArt(char,view.i,link);
 if(kind==='model')return strokeCard(char);
 if(kind==='strokes')return lesson10StrokePlayer.board(char);
 if(kind==='shape'){
  if(lesson10Glyphs[char])return shapeNote(char).html;
  const examples=senses[0][2].map(([term])=>`<p>${term}</p>`).join('');
  return `<div class="shape-comparison"><div class="shape-grid"><section><h3>${char}</h3>${examples}</section></div></div>`;
 }
 if(kind==='words'){
  return studyColumns(senses.map(([,meaning,terms],index)=>{
   const heading=index===0?`課文用詞「${context}」`:`造詞練習 ${index+1}`;
   return `<section ${index===sense?'':'hidden'}><h3>${heading}</h3><p>${meaning}</p>
    <div class="writing-terms">${terms.map(([term],i)=>`<a class="writing-term" href="#${writingRoute(char,'meanings',index+'-'+i)}">${term}</a>`).join('')}</div>
    </section>`;
  }).join(''));
 }
 if(kind==='idioms')return dictionaryPractice.idioms(char,writingRoute(char,'words'));
 return studyColumns(`<section>${definition?`<h3>意思</h3><p>${definition}</p>`:''}
  <h3>例句</h3><p class="writing-example">${example}</p></section>`);
}

function writingPage(view){
 const {char,kind,topic}=view;
 const index=writingOrder.indexOf(char);
 const next=writingOrder[index+1],previous=writingOrder[index-1];
 function turn(target,forward){
  const arrow=`<span class="turn-arrow" aria-hidden="true">${forward?'◀':'▶'}</span>`;
  if(!target)return `<button disabled aria-label="${forward?'沒有下一字':'沒有上一字'}">${arrow}</button>`;
  return `<a href="#${writingRoute(target,['strokes','model'].includes(kind)?kind:'card')}" aria-label="${forward?'下一字':'上一字'}，${target}">${forward?target+arrow:arrow+target}</a>`;
 }
 const senses=lesson10Writing[char][2];
 const pager=kind==='words'&&senses.length>1?`<div class="sense-pager" aria-label="造詞換頁">
  <button type="button" data-sense-step="-1" aria-label="上一組造詞" ${view.sense===0?'disabled':''}>▲</button>
  <span>${view.sense+1}／${senses.length}</span>
  <button type="button" data-sense-step="1" aria-label="下一組造詞" ${view.sense===senses.length-1?'disabled':''}>▼</button>
 </div>`:'';
 const animated=kind==='strokes';
 const dictionary=['card','meanings','dict','art','idioms'].includes(kind);
 const contentClass=dictionary?'dict-stage':({model:'stroke-stage',strokes:'stroke-stage animated-stage',words:'writing-fit'}[kind]||'');
 const topicLinks=Object.entries(writingLabels).map(([key,label])=>
  `<a href="#${writingRoute(char,key)}" ${key===topic?'aria-current="page"':''}>${label}</a>`).join('');
 const title=({words:'造詞練習',model:'課本筆順卡',art:'字典插圖'})[kind]||writingLabels[topic];
 // Keep the original meaning sheet's block anchors usable across its new pages.
 let surface=currentRoute;
 if(kind==='card')surface=writingRoute(char,'dictionary');
 if(kind==='model')surface=writingRoute(char);
 if(kind==='words')surface=writingRoute(char,'meanings');
 if(kind==='meanings'){
  const {r,s}=book.courseSense(char,lesson10DictionaryCourse[char]);
  surface=writingRoute(char,'dict',(r+1)+'-'+(s+1));
 }
 const inkPage=surface.slice(lessonPrefix.length);
 const inkBase=kind==='words'&&view.sense?'b'+(900+view.sense):'b0';
 const companion=animated||kind==='model'?`<a class="writing-return" href="#${writingRoute(char,animated?'model':'strokes')}">${animated?'課本筆順卡':'播放筆順'}</a>`:'';
 return `<section class="writing-page l10-writing${dictionary?' language-writing':''}" aria-label="${char}，${title}">
  <a class="writing-home" href="#lesson10-write" aria-label="回到生字總覽">
   <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9"/></svg>
   <span>生字總覽</span>
  </a>
  <nav class="writing-topics" aria-label="左側生字教學">${topicLinks}</nav>
  <div class="writing-main">
   ${dictionary?'':`<div class="writing-heading"><h1>${char}｜${title}</h1>${companion}</div>`}
   <div class="writing-content ${contentClass}" tabindex="-1"><div class="writing-paper" data-ink-page="${inkPage}" data-ink-base="${inkBase}">${writingView(view)}</div></div>
   ${animated?lesson10StrokePlayer.controls():''}
  </div>
  <nav class="writing-topics" aria-label="右側生字教學">${topicLinks}${pager}</nav>
  <nav class="writing-turns" aria-label="生字換頁">${turn(next,true)}${turn(previous,false)}</nav>
 </section>`;
}

function toggleRhetoric(button){
 const stanza=button.closest(".lesson10-verse");
 const key=button.dataset.rhetoric;
 const active=stanza.classList.toggle('mark-'+key);
 button.setAttribute('aria-pressed',String(active));
}

const app=document.querySelector('#app');
const dialog=document.querySelector('#lesson-note');
const movieDialog=document.querySelector('#middle-east-video');
const filmDialog=document.querySelector('#lesson-film');
let currentRoute='';
let stopStrokePlayer;
const exampleDialog=document.querySelector('#writing-example-dialog');
// Measure after adding zhuyin: its width and the vertical line breaks both
// contribute to the space needed between the two toolbars.
function fitWritingSheets(){
 for(const sheet of document.querySelectorAll('main .writing-fit,dialog[open] .writing-fit')){
  const columns=sheet.querySelector('.writing-columns');
  if(!columns||!sheet.clientWidth)continue;
  columns.style.removeProperty('--writing-font');
  if(columns.offsetWidth<=sheet.clientWidth)continue;
  let low=1,high=Math.floor(parseFloat(getComputedStyle(columns.firstElementChild).fontSize));
  while(low<high){
   const size=Math.ceil((low+high)/2);
   columns.style.setProperty('--writing-font',size+'px');
   if(columns.offsetWidth<=sheet.clientWidth)low=size;
   else high=size-1;
  }
  columns.style.setProperty('--writing-font',low+'px');
 }
}
window.addEventListener('resize',fitWritingSheets);
document.fonts.addEventListener('loadingdone',fitWritingSheets);
function annotateWriting(root){
 annotateReading(root,lesson10Sounds,writingPhrases,true);
}
// Existing bookmarks pointing straight to a numbered idiom open the same teaching dialog.
function openExample(view,route){
 if(view.topic==='idioms'){
  const opener=Array.from(app.querySelectorAll('[data-dict-term]')).find(el=>el.dataset.dictTerm===view.term);
  if(opener){opener.click();return}
 }
 lessonInk.beforeChange();
 exampleDialog.querySelector('h2').textContent=view.term+'｜例句';
 const paper=exampleDialog.querySelector('.writing-paper');
 paper.dataset.inkPage=route.slice(lessonPrefix.length);
 paper.innerHTML=writingView(view);
 exampleDialog.showModal();
 annotateWriting(exampleDialog.querySelector('h2'));
 annotateWriting(paper);
 fitWritingSheets();
 lessonInk.refresh();
}
classroomDictionaryPractice.bind(exampleDialog,fitWritingSheets);
exampleDialog.querySelector('[data-close-example]').onclick=()=>exampleDialog.close();
exampleDialog.addEventListener('close',()=>{
 if(!exampleDialog.open){lessonInk.beforeChange();lessonInk.refresh()}
});

function bindMoviePlayer(panel,fullscreen=false){
 const video=panel.querySelector('video');
 const error=panel.querySelector('[data-video-error]');
 const close=()=>{if(panel.open)panel.close()};
 let opener;
 let stream;
 let finalFragmentBuffered=false;
 function play(){
  video.play().catch(()=>{if(video.error)error.hidden=false});
 }
 panel.querySelector('[data-video-restart]').onclick=()=>{video.currentTime=0;play()};
 panel.querySelector('[data-video-close]').onclick=close;
 function showError(){
  if(!panel.open)return;
  error.hidden=false;
  if(document.fullscreenElement===video)document.exitFullscreen().catch(()=>{});
  else if(video.webkitDisplayingFullscreen)video.webkitExitFullscreen?.();
 }
 video.addEventListener('error',showError);
 // MSE can stall on the final frame when the audio and video tracks end a few frames apart.
 function finishStream(){
  if(!finalFragmentBuffered||video.paused||!video.buffered.length)return;
  const bufferedEnd=video.buffered.end(video.buffered.length-1);
  const tolerance=video.seeking ? 0.25 : 0.15;
  if(video.duration-video.currentTime<=tolerance&&video.duration-bufferedEnd<=.12)close();
 }
 if(fullscreen){
  video.addEventListener('ended',close);
  video.addEventListener('waiting',finishStream);
  video.addEventListener('seeking',finishStream);
  video.addEventListener('timeupdate',finishStream);
  video.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&error.hidden)close()});
  video.addEventListener('webkitendfullscreen',()=>{if(error.hidden)close()});
 }
 panel.addEventListener('close',async()=>{
  if(panel.open)return;
  const previous=opener;
  opener=null;
  video.pause();
  if(document.fullscreenElement===video)await document.exitFullscreen().catch(()=>{});
  else if(video.webkitDisplayingFullscreen)video.webkitExitFullscreen?.();
  if(panel.open)return;
  if(fullscreen){
   stream?.destroy();
   stream=null;
   video.removeAttribute('src');
   video.load();
  }
  if(previous?.isConnected)previous.focus({preventScroll:true});
 });
 return button=>{
  opener=button;
  panel.showModal();
  const nativeFullscreen=fullscreen&&!document.fullscreenEnabled&&typeof video.webkitEnterFullscreen==='function';
  if(fullscreen){
   error.hidden=true;
   finalFragmentBuffered=false;
   video.muted=false;
   video.playsInline=!nativeFullscreen;
   if(window.Hls?.isSupported()){
    stream=new Hls();
    stream.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal)showError()});
    stream.on(Hls.Events.FRAG_BUFFERED,(_,data)=>{
     if(data.frag.endList){finalFragmentBuffered=true;finishStream()}
    });
    stream.loadSource(button.href);
    stream.attachMedia(video);
   }else{
    video.src=button.href;
   }
  }
  play();
  // Both requests need to start during the tap. Keep the player open if the browser only allows inline video.
  if(fullscreen){
   if(nativeFullscreen){
    try{video.webkitEnterFullscreen()}catch{/* Native controls remain available. */}
   }else if(video.requestFullscreen)video.requestFullscreen().catch(()=>{});
  }
 };
}
const openMovie=bindMoviePlayer(movieDialog);
const openFilm=bindMoviePlayer(filmDialog,true);
const brandTitle=document.querySelector('[data-brand-title]');
const brandText=brandTitle.textContent;
function render() {
 const hash=location.hash.slice(1);
 let route=hash==='lesson10-text'?'lesson10-text-1':hash==='lesson10-idiom-2'?'lesson10-idiom-1':hash;
 let writing=readWritingRoute(route);
 const example=writing?.kind==='example'?writing:null;
 if(example){
  route=writingRoute(example.char,example.topic==='meanings'?'words':example.topic,example.topic==='meanings'&&example.sense?String(example.sense):'');
  writing=readWritingRoute(route);
 }
 if(route===currentRoute&&!example)return;
 if(exampleDialog.open)exampleDialog.close();
 currentRoute=route;
 if(route!==hash)history.replaceState(null,'','#'+route);
 stopStrokePlayer?.();
 stopStrokePlayer=null;
 lessonInk.beforeChange();
 if(dialog.open)dialog.close();
 if(movieDialog.open)movieDialog.close();
 if(filmDialog.open)filmDialog.close();
 if(mountainDialog.open)mountainDialog.close();
 const extraLesson=/^(lesson1[12])(?:-|$)/.exec(route);
 if(extraLesson){
  if(brandTitle.childElementCount)brandTitle.textContent=brandText;
  stopStrokePlayer=window[extraLesson[1]].render(app,route,catalogue);
  return;
 }
 if(!brandTitle.childElementCount)annotateLesson10(brandTitle);
 const match=/^lesson10-text-([1-6])$/.exec(route);
 const index=match?Number(match[1])-1:null;
 const section=route.replace('lesson10-','');
 const practicePages=['lesson10-sentences','lesson10-idiom-1','lesson10-idiom-3','lesson10-blink','lesson10-blink-examples','lesson10-instant','lesson10-instant-examples','lesson10-mountains','lesson10-mountains-examples','lesson10-feast','lesson10-feast-examples'];
 const practiceIndex=practicePages.indexOf(route);
 const teachingPages=[
  ...Array.from({length:6},(_,i)=>'lesson10-text-'+(i+1)),
  ...sections.slice(1,-1).map(([id])=>'lesson10-'+id),
  ...practicePages
 ];
 const pageIndex=teachingPages.indexOf(writing?'lesson10-write':route);
 const isUnit=route==='unit4';
 document.body.dataset.lesson='lesson10';
 document.title=(writing?writing.char+'・'+(writingLabels[writing.topic]||'生字卡')+'｜':'')+(isUnit?'魔法變變變':'奇幻旋律')+'｜國語科備課';
 document.body.classList.toggle('reading-mode',index!==null);
 document.body.classList.toggle('teaching-page',index!==null||!!writing);
 document.body.classList.toggle('sentence-practice-page',practiceIndex>=0);
 document.querySelectorAll('[data-menu]').forEach(a=>{
  a.hidden=isUnit||route==='lesson10';
  a.href='#lesson10';
 });
 document.querySelectorAll('[data-step]').forEach(a=>{
  const target=writing&&a.dataset.step==='-1'?'lesson10-write':teachingPages[pageIndex+Number(a.dataset.step)];
  a.hidden=pageIndex<0;
  a.disabled=pageIndex<0||!target;
  a.onclick=()=>{if(pageIndex>=0&&target)location.hash=target};
 });
 if(isUnit)app.innerHTML=unit();
 else if(writing)app.innerHTML=writingPage(writing);
 else if(practiceIndex>0)app.innerHTML=idiomPractice(practiceIndex);
 else if(index!==null)app.innerHTML=reader(index);
 else if(sections.some(s=>s[0]===section&&s[0]!=='text-1'))app.innerHTML=practice(section);
 else app.innerHTML=catalogue();
 if(practiceIndex>=0){
  const labels=['短語','原句與解說','例句','一轉眼','例句','一瞬間','例句','千山萬水','例句','山珍海味','例句'];
  app.insertAdjacentHTML('beforeend',classroomSentences.folio(practicePages,labels,practicePages[practiceIndex]));
 }
 if(pageIndex>=0&&index===null&&!writing)app.firstElementChild.dataset.inkPage=section;
 if(writing){
  if(writing.kind==='strokes')stopStrokePlayer=lesson10StrokePlayer.start(app.querySelector('.writing-main'));
  else if(app.querySelector('.l11-dict')){
   app.querySelectorAll('[data-lesson-sounds]').forEach(annotateWriting);
   stopStrokePlayer=book.fit(app);
  }else annotateWriting(app.querySelector('.writing-main'));
  if(writing.kind==='words')fitWritingSheets();
  app.querySelector('.writing-content').focus({preventScroll:true});
 }else if(!isUnit)annotateLesson10(app);
 app.scrollTop=0;
 window.scrollTo(0,0);
 lessonInk.refresh();
 if(example){
  app.querySelector(`a[href="#${hash}"]`)?.focus({preventScroll:true});
  openExample(example,hash);
 }
}

app.addEventListener('click',event=>{
 const film=event.target.closest('[data-lesson-film]');
 if(film){
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  event.preventDefault();
  openFilm(film);
  return;
 }
 if(document.body.dataset.lesson!=='lesson10')return;
 const term=event.target.closest('a.writing-term');
 if(term){
  event.preventDefault();
  const route=term.hash.slice(1);
  openExample(readWritingRoute(route),route);
  return;
 }
 const senseButton=event.target.closest('[data-sense-step]');
 if(senseButton){
  const view=readWritingRoute(currentRoute);
  const n=view.sense+Number(senseButton.dataset.senseStep);
  location.hash=writingRoute(view.char,'words',n?String(n):'');
  return;
 }
 if (event.target.closest('[data-mountain-open]')) {
  mountainDialog.showModal();
  showMountainPage(0);
  return;
 }
 const opener=event.target.closest('[data-middle-east]');
 if(opener){
  openMovie(opener);
  return;
 }
 const rhetoric=event.target.closest('[data-rhetoric]');
 if(rhetoric){toggleRhetoric(rhetoric);return}
 const word=event.target.closest('[data-vocab]');
 const shape=event.target.closest('[data-shape]');
 if(word||shape){
  const term=word?.dataset.vocab;
  const char=shape?.dataset.shape;
  lesson9.openLessonNote('word-'+(term||'字'+char),word||shape,term?vocabulary(term):shapeNote(char),'l10-');
  annotateLesson10(dialog.querySelector('.note-paper'));
  lessonInk.refresh();
 }
});
document.addEventListener('keydown',event=>{
 if(exampleDialog.open||mountainDialog.open||document.querySelector('#carpet-story').open||dialog.open||movieDialog.open||filmDialog.open||event.altKey||event.ctrlKey||event.metaKey||event.target.closest('button,a,input,textarea,audio'))return;
 const step={ArrowLeft:'1',ArrowRight:'-1'}[event.key];
 if(!step)return;
 const turns=app.querySelector('.writing-turns');
 if(turns){
  event.preventDefault();
  turns.children[step==='1'?0:1].click();
  return;
 }
 const button=document.querySelector(`[data-step="${step}"]:not([hidden]):not(:disabled)`);
 if(button){event.preventDefault();button.click()}
});
document.querySelectorAll('#middle-east-video [data-video-error]').forEach(annotateLesson10);
window.addEventListener('hashchange',render);
window.addEventListener('popstate',render);
render();
})();
