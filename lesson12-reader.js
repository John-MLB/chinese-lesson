/* Preserve the textbook's page/line/character anchors when flowing prose into teaching columns. */
window.lesson12Reader = (() => {
 'use strict';
 const {lines,sounds,terms}=lesson12ReaderData;
 const rows=13, textColumns=11, illustratedColumns=7;
 const paragraphStarts={129:{1:1,4:2,8:3},130:{1:4,8:5},131:{1:6,4:7},132:{4:8},133:{1:9,3:10,5:11,6:12,9:13}};
 const pictures={
  128:{line:1,items:[['shop','老鞋匠夫妻在鞋店裡招呼客人。'],['title','十二　老鞋匠和小精靈']]},
  129:{line:8,items:[['leather','老鞋匠望著桌上最後一張皮革，嘆了一口氣。']]},
  130:{line:4,items:[['customer','顧客拿出錢袋，要用雙倍的錢買下這雙鞋。']]},
  132:{line:1,items:[['workshop','兩個小精靈合力做鞋，老鞋匠夫妻躲在門後觀察。']]},
  133:{line:9,items:[['farewell','小精靈穿上新衣新鞋，開心地跳出店門。']]}
 };
 const cards=new Map(terms.map(({word,sound,meaning,example,readings},i)=>{
  const number=String(i+1).padStart(2,'0');
  return [word,{word,sound,note:'l12-word-'+word,source:{label:'萌典',url:'https://www.moedict.tw/'+encodeURIComponent(word)},pages:[
   {label:'詞義',headingSound:'ㄘˊ ㄧˋ',text:meaning,reading:readings.meaning,audio:number+'-meaning'},
   {label:'例句',headingSound:'ㄌㄧˋ ㄐㄩˋ',text:example,reading:readings.example,audio:number+'-example'}
  ]}];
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
 function printCell(page,{char,line,offset,sound,term}){
  const content=sound?'<ruby class="lesson-reading zhuyin-vertical">'+classroomVocabulary.annotatedTitle(char,sound)+'</ruby>':char;
  return '<span data-token="p'+page+'-l'+line+'-c'+offset+'"'+(term===null?'':' class="study-blue"')+'>'+content+'</span>';
 }
 function renderColumn(page,{cells,inset,number,justify}){
  const first=cells[0].line,last=cells.at(-1).line;
  const label=page===128?'':first===last?first:first+'–'+last;
  const badge=number?'<span class="l12-paragraph" aria-label="第 '+number+' 段">'+number+'</span>':'';
  const indent=inset?'<div class="l12-indent">'+badge+'</div>':'';
  // The same additional leading goes between the characters inside and outside a circled term.
  const gap=justify&&cells.length>1?(rows-inset-cells.length)/(cells.length-1):0;
  let html='';
  for(let i=0;i<cells.length;){
   const cell=cells[i];
   if(cell.term===null){html+=printCell(page,cell);i++;continue;}
   const word=terms[cell.term].word,n=cell.term+1;
   html+='<span class="study-term">'+cells.slice(i,i+word.length).map(c=>printCell(page,c)).join('')+
    '<button type="button" class="study-outline" data-l11-word="'+word+'" aria-label="'+word+'，字義與例句" aria-haspopup="dialog"></button>'+
    '<span class="study-number'+(n>=10?' l11-double':'')+'" aria-hidden="true">'+n+'</span></span>';
   i+=word.length;
  }
  return '<div class="verse-line l11-column" data-source-line="'+first+'"><small aria-hidden="true">'+label+'</small>'+indent+
   '<div class="verse-text" style="--l12-leading:calc(var(--l12-row) * '+gap+')">'+html+'</div></div>';
 }
 function render(index){
  const {page,first,last,columns,art}=pages[index],intro=page===128;
  const label='課本第 '+page+' 頁　'+(intro?'故事便利貼':'第 '+first+'–'+last+' 行');
  const images=art.map(([name,alt],i)=>{
   const image='<img class="l12-picture" data-token="p'+page+'-art'+i+'" src="lesson12-art/'+name+'.webp" alt="'+alt+'">';
   return name==='title'?'<figure class="l12-title">'+image+'<figcaption>改寫自格林童話</figcaption></figure>':image;
  }).join('');
  const heading=intro?'<h2 class="l11-story-heading">故事便利貼</h2>':'';
  const verse='<div class="lesson10-verse" style="--column-count:'+(columns.length+(intro?1:0))+'">'+heading+
   columns.map(col=>renderColumn(page,col)).join('')+'</div>';
  return '<div class="continuous-board lesson10-reader l11-reader l12-reader'+(intro?' l12-intro':art.length?' l12-illustrated':'')+
   '" data-lesson="lesson12" aria-label="'+label+'，由右至左讀">'+(intro?images+verse:verse+images)+
   '</div><nav class="reading-pager" aria-label="課文翻頁"><span class="small">'+label+'　｜　'+(index+1)+' / '+pages.length+'</span></nav>';
 }
 const bind=root=>lesson11Reader.bind(root,cards,'lesson12-reader-audio/hsiaochen',{});
 return {pages,render,bind,resolveRoute:route=>lineRoutes.get(route)||route};
})();
