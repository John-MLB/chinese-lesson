/* Classroom projection of the ministry's original entries and annotated examples. */
'use strict';
window.createClassroomDictionary = function(entries, illustrations, defaultSenses = {}, practice) {
  const entry = char => entries[char];
  const escape = text => String(text).replace(/[&<>"']/g, ch => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[ch]);
  const external = 'target="_blank" rel="noopener noreferrer"';
  const senseKey = (r, s) => 'meanings-'+(r+1)+'-'+(s+1);
  const radicalSounds = {肉:'ㄖㄡˋ',金:'ㄐㄧㄣ',手:'ㄕㄡˇ',水:'ㄕㄨㄟˇ',匕:'ㄅㄧˇ',示:'ㄕˋ',辵:'ㄔㄨㄛˋ',衣:'ㄧ',口:'ㄎㄡˇ',皿:'ㄇㄧㄣˇ',戶:'ㄏㄨˋ'};

  function courseSense(char, course) {
    const r = entry(char).readings.findIndex(reading => reading.sound === course.sound);
    return {r, s:course.sense ?? defaultSenses[char] ?? 0};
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
  function original(char,sense) {
    let i=0;
    const sounds=sense.sounds.split(/\s+/);
    const annotated=text=>[...text].map(ch=>/\p{Script=Han}/u.test(ch) ? ruby(ch,sounds[i++]) : escape(ch)).join('');
    // Keep the ministry's characters, punctuation and individual readings in their original order.
    return sense.text.split(/(「[^「」]+」[、。，；：！？]?)/u).map(part=>{
      if(!practice || !part.startsWith('「'))return annotated(part);
      const end=part.indexOf('」');
      const content=part.slice(1,end);
      const quote='「'+practice.quote(char,content,annotated)+escape(part.slice(end));
      return /^[\p{Script=Han}]{1,5}$/u.test(content) ? '<span class="dict-short-quote">'+quote+'</span>' : quote;
    }).join('');
  }
  function positions(char) {
    return entry(char).readings.flatMap((reading,r) => reading.senses.map((_,s) => ({r,s})));
  }
  const art=char=>illustrations[char]||[];
  function fields(char,course,reading,isCard) {
    const {radical,strokes,outside} = entry(char);
    const term=course.wordSounds ? classroomVocabulary.annotatedTitle(course.word,course.wordSounds) : escape(course.word);
    return `<aside class="dict-fields" aria-label="字頭與課文用詞"><h1 aria-label="${char}，${reading.sound}">${ruby(char,reading.sound)}</h1>
      <p class="dict-pinyin" lang="zh-Latn">${escape(reading.pinyin)}</p>
      ${isCard ? `<dl class="dict-facts"><div><dt>部首</dt><dd>${ruby(radical,entry(char).radicalSound || radicalSounds[radical])}</dd></div><div><dt>部首外筆畫</dt><dd>${outside}</dd></div><div><dt>總筆畫</dt><dd>${strokes}</dd></div></dl>` : ''}
      <div class="dict-course"><small>課文用詞${reading.sound===course.sound?'':'（'+course.sound+'）'}</small><strong data-lesson-sounds>${term}</strong><small>課本第${course.at}</small></div>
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
    if(i>=0)return link(route('art-'+(i+1)),all?'本字插圖':'看插圖');
    return art(char).filter(item=>item.externalUrl && (all || (item.reading===r+1 && item.sense===s+1)))
      .map(item=>`<a href="${escape(item.externalUrl)}" ${external} aria-label="${escape(item.author)}，${escape(item.caption)}，在新分頁開啟原圖">${escape(item.caption)}原圖 ↗</a>`).join('');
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
    const wordNote=isCard && course.wordNote
      ? `<aside class="dict-course-note"><strong>課文裡的「${escape(course.word)}」</strong><p>${escape(course.wordNote)}</p><a href="${escape(course.wordSource)}" ${external}>教育部《國語辭典簡編本》詞條 ↗</a></aside>` : '';
    const cardLinks=`<nav class="dict-nav dict-card-links" aria-label="生字活動">${link(route(senseKey(r,s)),'讀完整字義')}${artLink(char,r,s,route,true)}${link(route('model'),'課本筆順卡')}${link(route('words'),'造詞練習')}</nav>`;
    return `<article class="l11-dict ${isCard?'dict-entry':'dict-meanings'}">
      <header class="dict-bar"><h2>${isCard?'國語小字典':'逐義讀字典'}</h2>${isCard?cardLinks:choices(char,r,s,route)}</header>
      <div class="dict-body">${fields(char,course,reading,isCard)}
        <section class="dict-definition" aria-label="${char}，${label}">${wordNote}<h3>${wordNote?'小字典「'+char+'」・':''}${label}</h3><div class="dict-prose-frame"><p class="dict-prose" aria-label="${escape(sense.text)}">${original(char,sense)}</p></div></section>${isCard?thumbnail(char,r,s,route):''}</div>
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
};
