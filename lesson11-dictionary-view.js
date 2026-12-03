/* 《國語小字典》字條與課本活動共用生字卡；原典逐字注音來自 lesson11-dictionary.js。 */
window.lesson11DictionaryView = (() => {
  'use strict';
  const entry = char => window.lesson11Dictionary[char];
  const escape = text => String(text).replace(/[&<>"']/g, ch => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[ch]);
  const external = 'target="_blank" rel="noopener noreferrer"';
  const senseKey = (r, s) => 'meanings-'+(r+1)+'-'+(s+1);
  const radicalSounds = {肉:'ㄖㄡˋ',金:'ㄐㄧㄣ',手:'ㄕㄡˇ',水:'ㄕㄨㄟˇ',匕:'ㄅㄧˇ',示:'ㄕˋ',辵:'ㄔㄨㄛˋ',衣:'ㄧ',口:'ㄎㄡˇ',皿:'ㄇㄧㄣˇ',戶:'ㄏㄨˋ'};
  const selectedSense = {鎖:1,示:1,迫:1};

  function courseSense(char, course) {
    const r = entry(char).readings.findIndex(reading => reading.sound === course.sound);
    return {r, s:selectedSense[char] || 0};
  }
  function sourceURL(char) {
    const url = new URL('https://dict.mini.moe.edu.tw/SearchIndex/word_detail');
    url.searchParams.set('breadcrumbs','Search_'+char+'_one');
    url.searchParams.set('dictSearchField',char);
    url.searchParams.set('wordID',entry(char).id);
    return escape(url.href);
  }
  function credit(char) {
    return `<footer class="dict-credit"><span>中華民國教育部（Ministry of Education, R.O.C.）。<a href="${sourceURL(char)}" ${external}>《國語小字典》「${char}」原典 ↗</a></span>
      <span>版本 <span lang="en">dict_mini_2019_20260929</span></span><a href="https://creativecommons.org/licenses/by-nd/3.0/tw/" ${external}>CC BY-ND 3.0 TW</a><a href="lesson11-dictionary-license.pdf" ${external}>授權使用說明</a></footer>`;
  }
  function ruby(ch, sound) {
    return `<ruby class="lesson-reading zhuyin-vertical">${classroomVocabulary.annotatedTitle(ch,sound)}</ruby>`;
  }
  function original(sense) {
    let i=0;
    const sounds=sense.sounds.split(/\s+/);
    return [...sense.text].map(ch => /\p{Script=Han}/u.test(ch) ? ruby(ch,sounds[i++]) : escape(ch)).join('');
  }
  function positions(char) {
    return entry(char).readings.flatMap((reading,r) => reading.senses.map((_,s) => ({r,s})));
  }
  const illustrations={
  "背": [
    {
      "reading": 2,
      "sense": 1,
      "caption": "背、抱",
      "alt": "左圖把小孩背在背上，右圖把小孩抱在胸前。",
      "author": "劉正修",
      "sourceUrl": "https://dict.mini.moe.edu.tw/SearchIndex/word_detail?wordID=D0000853&dictSearchField=%E8%83%8C&breadcrumbs=Search_%E8%83%8C_one#pic_263",
      "originalUrl": "https://dict.mini.moe.edu.tw/Public/Upload/Image/PictureSub/60108.gif",
      "src": "lesson11-dictionary-art/60108.jpg",
      "licenseUrl": "lesson11-dictionary-art/license.pdf",
      "downloadUrl": "https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/dict_concised_download.html"
    }
  ],
  "掉": [
    {
      "reading": 1,
      "sense": 1,
      "caption": "掉",
      "alt": "小貨車往前開，車尾有一個箱子掉了下來。",
      "author": "劉正修",
      "sourceUrl": "https://dict.mini.moe.edu.tw/SearchIndex/word_detail?wordID=D0000405&dictSearchField=%E6%8E%89&breadcrumbs=Search_%E6%8E%89_one#pic_293",
      "originalUrl": "https://dict.mini.moe.edu.tw/Public/Upload/Image/PictureSub/60180.gif",
      "src": "lesson11-dictionary-art/60180.jpg",
      "licenseUrl": "lesson11-dictionary-art/license.pdf",
      "downloadUrl": "https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/dict_concised_download.html"
    }
  ],
  "深": [
    {
      "reading": 1,
      "sense": 1,
      "caption": "深、淺",
      "alt": "泳池左側的池底低，水較深，右側的池底高，水較淺。",
      "author": "藍采瑛",
      "sourceUrl": "https://dict.mini.moe.edu.tw/SearchIndex/word_detail?wordID=D0000775&dictSearchField=%E6%B7%B1&breadcrumbs=Search_%E6%B7%B1_one#pic_78",
      "originalUrl": "https://dict.mini.moe.edu.tw/Public/Upload/Image/PictureSub/20325.gif",
      "src": "lesson11-dictionary-art/20325.jpg",
      "licenseUrl": "lesson11-dictionary-art/license.pdf",
      "downloadUrl": "https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/dict_concised_download.html"
    }
  ],
  "哭": [
    {
      "reading": 1,
      "sense": 1,
      "caption": "哭",
      "alt": "孩子閉著眼睛張大嘴巴，眼淚從兩頰滑落。",
      "author": "劉正修",
      "sourceUrl": "https://dict.mini.moe.edu.tw/SearchIndex/word_detail?wordID=D0002692&dictSearchField=%E5%93%AD&breadcrumbs=Search_%E5%93%AD_one#pic_328",
      "originalUrl": "https://dict.mini.moe.edu.tw/Public/Upload/Image/PictureSub/60266.gif",
      "src": "lesson11-dictionary-art/60266.jpg",
      "licenseUrl": "lesson11-dictionary-art/license.pdf",
      "downloadUrl": "https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/dict_concised_download.html"
    }
  ],
  "扇": [
    {
      "reading": 2,
      "sense": 1,
      "caption": "搧",
      "alt": "孩子坐在矮凳上，拿著扇子朝煮水的爐子搧風。",
      "author": "劉正修",
      "sourceUrl": "https://dict.mini.moe.edu.tw/SearchIndex/word_detail?wordID=D0004222&dictSearchField=%E6%89%87&breadcrumbs=Search_%E6%89%87_one#pic_379",
      "originalUrl": "https://dict.mini.moe.edu.tw/Public/Upload/Image/PictureSub/60384.gif",
      "src": "lesson11-dictionary-art/60384.jpg",
      "licenseUrl": "lesson11-dictionary-art/license.pdf",
      "downloadUrl": "https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/dict_concised_download.html"
    },
    {
      "reading": 1,
      "sense": 1,
      "caption": "扇子(1)",
      "alt": "打開的摺扇上畫著山石和樹木，左側還有題字。",
      "author": "國立歷史博物館館藏",
      "sourceUrl": "https://dict.mini.moe.edu.tw/SearchIndex/word_detail?wordID=D0004222&dictSearchField=%E6%89%87&breadcrumbs=Search_%E6%89%87_one#pic_624",
      "originalUrl": "https://dict.mini.moe.edu.tw/Public/Upload/Image/PictureSub/97070818.jpg",
      "externalUrl": "https://dict.mini.moe.edu.tw/Public/Upload/Image/PictureSub/97070818.jpg"
    },
    {
      "reading": 1,
      "sense": 1,
      "caption": "扇子(2)",
      "alt": "扇面上畫著幾個人和樹木，下方接著一根繫有細繩的扇柄。",
      "author": "國立歷史博物館館藏",
      "sourceUrl": "https://dict.mini.moe.edu.tw/SearchIndex/word_detail?wordID=D0004222&dictSearchField=%E6%89%87&breadcrumbs=Search_%E6%89%87_one#pic_626",
      "originalUrl": "https://dict.mini.moe.edu.tw/Public/Upload/Image/PictureSub/97070819.jpg",
      "externalUrl": "https://dict.mini.moe.edu.tw/Public/Upload/Image/PictureSub/97070819.jpg"
    },
    {
      "reading": 1,
      "sense": 1,
      "caption": "扇子(3)",
      "alt": "打開的摺扇上畫著開紅花的枝條，扇骨從底部向外展開。",
      "author": "國立歷史博物館館藏",
      "sourceUrl": "https://dict.mini.moe.edu.tw/SearchIndex/word_detail?wordID=D0004222&dictSearchField=%E6%89%87&breadcrumbs=Search_%E6%89%87_one#pic_628",
      "originalUrl": "https://dict.mini.moe.edu.tw/Public/Upload/Image/PictureSub/97070820.jpg",
      "externalUrl": "https://dict.mini.moe.edu.tw/Public/Upload/Image/PictureSub/97070820.jpg"
    },
    {
      "reading": 1,
      "sense": 1,
      "caption": "電扇",
      "alt": "桌上型電扇的紅色扇葉外面有網罩，底座上有按鈕。",
      "author": "藍采瑛",
      "sourceUrl": "https://dict.mini.moe.edu.tw/SearchIndex/word_detail?wordID=D0004222&dictSearchField=%E6%89%87&breadcrumbs=Search_%E6%89%87_one#pic_678",
      "originalUrl": "https://dict.mini.moe.edu.tw/Public/Upload/Image/PictureSub/202031.gif",
      "src": "lesson11-dictionary-art/202031.jpg",
      "licenseUrl": "lesson11-dictionary-art/license.pdf",
      "downloadUrl": "https://language.moe.gov.tw/001/Upload/Files/site_content/M0001/respub/dict_concised_download.html"
    }
  ]
};
  const art=char=>illustrations[char]||[];
  function fields(char,course,reading,isCard) {
    const {radical,strokes,outside} = entry(char);
    return `<aside class="dict-fields" aria-label="字頭與課文用詞"><h1 aria-label="${char}，${reading.sound}">${ruby(char,reading.sound)}</h1>
      <p class="dict-pinyin" lang="zh-Latn">${escape(reading.pinyin)}</p>
      ${isCard ? `<dl class="dict-facts"><div><dt>部首</dt><dd>${ruby(radical,radicalSounds[radical])}</dd></div><div><dt>部首外筆畫</dt><dd>${outside}</dd></div><div><dt>總筆畫</dt><dd>${strokes}</dd></div></dl>` : ''}
      <div class="dict-course"><small>課文用詞${reading.sound===course.sound?'':'（'+course.sound+'）'}</small><strong data-lesson-sounds>${course.word}</strong><small>課本第${course.at}</small></div>
    </aside>`;
  }
  function link(href,label,current=false) {
    return `<a href="#${href}"${current?' aria-current="page"':''}>${label}</a>`;
  }
  function matchingArt(char,r,s) {
    return art(char).findIndex(item=>item.src && item.reading===r+1 && item.sense===s+1);
  }
  function artLink(char,r,s,route,all=false) {
    let i=matchingArt(char,r,s);
    if(i<0 && all)i=art(char).findIndex(item=>item.src);
    return i<0?'':link(route('art-'+(i+1)),all?'本字插圖':'看插圖');
  }
  function thumbnail(char,r,s,route) {
    const i=matchingArt(char,r,s);
    if(i<0)return '';
    const item=art(char)[i];
    return `<a class="dict-thumbnail" href="#${route('art-'+(i+1))}" title="繪圖：${escape(item.author)}｜教育部《國語辭典簡編本》" aria-label="放大插圖，${escape(item.caption)}，繪圖：${escape(item.author)}"><img src="${escape(item.src)}" alt="${escape(item.alt)}"><span>${escape(item.caption)} ↗</span></a>`;
  }
  function renderArt(char,index,route) {
    const pictures=art(char), picture=pictures[index];
    const imageNav=pictures.map((item,i)=>item.src ? link(route('art-'+(i+1)),escape(item.caption),index===i)
      : `<a href="${escape(item.externalUrl)}" ${external} aria-label="${escape(item.author)}，${escape(item.caption)}，在新分頁開啟原圖">${escape(item.caption)} ↗</a>`).join('');
    return `<article class="l11-dict dict-art"><header class="dict-bar"><h2>${char}的插圖</h2><nav class="dict-nav" aria-label="選插圖">${imageNav}</nav></header>
      <figure><img src="${escape(picture.src)}" alt="${escape(picture.alt)}"><figcaption><strong>${escape(picture.caption)}</strong><span>繪圖　${escape(picture.author)}</span></figcaption></figure>
      <div class="dict-lower"><nav class="dict-nav">${link(route('card'),'回本字字卡')}${link(route(senseKey(picture.reading-1,picture.sense-1)),'讀相關字義')}</nav></div>
      <footer class="dict-credit"><a href="${escape(picture.sourceUrl)}" ${external}>《國語小字典》原圖頁 ↗</a><a href="${escape(picture.downloadUrl)}" ${external}>中華民國教育部（Ministry of Education, R.O.C.）《國語辭典簡編本》插圖</a><span>版本 2014_20260929</span><a href="https://creativecommons.org/licenses/by-nd/3.0/tw/" ${external}>CC BY-ND 3.0 TW</a><a href="${escape(picture.licenseUrl)}" ${external}>插圖授權使用說明</a></footer></article>`;
  }
  function senseNav(char,r,s,route) {
    const all=positions(char), now=all.findIndex(pos=>pos.r===r && pos.s===s);
    const step=(i,label) => all[i] ? link(route(senseKey(all[i].r,all[i].s)),label) : `<button disabled>${label}</button>`;
    return `<nav class="dict-nav dict-steps" aria-label="逐義翻頁">${step(now-1,'上一義')}
      <span aria-live="polite">全字 ${now+1} / ${all.length} 義</span>${step(now+1,'下一義')}</nav>`;
  }
  function choices(char,r,s,route) {
    const readings=entry(char).readings;
    return `<nav class="dict-nav dict-pick" aria-label="選讀音和義項">${readings.length>1 ? `<span>讀音</span>${readings.map((v,i)=>link(route(senseKey(i,0)),v.sound,i===r)).join('')}` : ''}
      <span>義項</span>${readings[r].senses.map((_,i)=>link(route(senseKey(r,i)),i+1,s===i)).join('')}</nav>`;
  }
  function render(char,course,view,route) {
    const isCard=view.topic==='card';
    const chosen=view.r===undefined?courseSense(char,course):view;
    const {r,s}=chosen, reading=entry(char).readings[r], sense=reading.senses[s];
    const label=`${reading.sound}・第 ${s+1} 義`;
    const cardLinks=`<nav class="dict-nav dict-card-links" aria-label="生字活動">${link(route(senseKey(r,s)),'讀完整字義')}${artLink(char,r,s,route,true)}${link(route('model'),'課本筆順卡')}${link(route('words'),'造詞練習')}</nav>`;
    return `<article class="l11-dict ${isCard?'dict-entry':'dict-meanings'}">
      <header class="dict-bar"><h2>${isCard?'國語小字典':'逐義讀字典'}</h2>${isCard?cardLinks:choices(char,r,s,route)}</header>
      <div class="dict-body">${fields(char,course,reading,isCard)}
        <section class="dict-definition" aria-label="${char}，${label}"><h3>${label}</h3><div class="dict-prose-frame"><p class="dict-prose" aria-label="${escape(sense.text)}">${original(sense)}</p></div></section>${isCard?thumbnail(char,r,s,route):''}</div>
      ${isCard?'':`<div class="dict-lower"><nav class="dict-nav">${link(route('card'),'回本字字卡')}${artLink(char,r,s,route)}</nav>${senseNav(char,r,s,route)}</div>`}
      ${credit(char)}</article>`;
  }
  function fit(root) {
    const frame=root.querySelector('.dict-prose-frame');
    if(!frame)return null;
    const prose=frame.querySelector('.dict-prose');
    function measure() {
      if(!frame.isConnected || !frame.clientWidth || !frame.clientHeight)return;
      const box=frame.getBoundingClientRect();
      const range=document.createRange();
      range.selectNodeContents(prose);
      // Vertical text overflows towards the physical left. scrollWidth can omit that edge.
      function fits() {
        return [...range.getClientRects()].every(rect => !rect.width || !rect.height ||
          (rect.left>=box.left-1 && rect.right<=box.right+1 && rect.top>=box.top-1 && rect.bottom<=box.bottom+1));
      }
      let lo=38, hi=Math.min(98, Math.round(Math.min(frame.clientWidth*.14, frame.clientHeight*.2)));
      while(lo<hi) {
        const size=Math.ceil((lo+hi)/2);
        prose.style.setProperty('--dict-type', size+'px');
        if(fits())lo=size;
        else hi=size-1;
      }
      prose.style.setProperty('--dict-type',lo+'px');
    }
    measure();
    const observer=new ResizeObserver(measure);
    observer.observe(frame);
    document.fonts.ready.then(measure);
    return ()=>observer.disconnect();
  }
  return {courseSense,senseKey,positions,art,render,renderArt,fit};
})();
