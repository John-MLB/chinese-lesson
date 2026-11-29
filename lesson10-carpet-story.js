(() => {
 'use strict';
 const dialog = document.querySelector('#carpet-story');
 const audio = dialog.querySelector('audio');
 const text = dialog.querySelector('.carpet-text');
 const control = name => dialog.querySelector('[data-story-' + name + ']');
 const seek = dialog.querySelector('input');
 const stories = {
  carpet: {
   title: '三位王子和一張飛毯', cues: carpetStoryPages,
   art: 'lesson10-carpet-art', audio: 'lesson10-carpet-story.mp3?v=2'
  },
  sesame: {
   title: '阿里巴巴與四十大盜', cues: sesameStoryPages,
   art: 'lesson10-sesame-art', audio: 'lesson10-sesame-story.mp3?v=1',
   source: 'https://en.wikisource.org/wiki/Ali_Baba,_or,_the_Forty_Thieves',
   illustrations: [
    ['阿里巴巴躲進樹上', '山下來了一隊騎馬的人'],
    ['首領對岩壁喊出暗語', '石壁敞開，出現洞口'],
    ['阿里巴巴發現洞裡的財寶', '驢背上的柴蓋住了金幣'],
    ['卡西姆帶著騾子上山', '他把寶物一袋袋堆到門邊'],
    ['卡西姆忘了暗語，困在洞裡', '大盜已經回到山腳'],
    ['莫吉安娜發現門上的記號', '整排門上都有相同的白色記號'],
    ['假扮油商的首領帶來大油甕', '莫吉安娜聽見甕裡有人說話'],
    ['莫吉安娜認出再次登門的首領', '莫吉安娜與阿里巴巴的兒子舉行婚禮']
   ]
  },
  lamp: {
   title: '阿拉丁與神燈', cues: lampStoryPages,
   art: 'lesson10-lamp-art', audio: 'lesson10-lamp-story.mp3?v=1',
   source: 'https://en.wikisource.org/wiki/Aladdin_and_the_Wonderful_Lamp_(1875,_Crane)',
   sourceLabel: '改寫出處（1875 年英文繪本）',
   illustrations: [
    ['阿拉丁在石門前探頭張望', '自稱叔叔的魔法師把戒指交給阿拉丁'],
    ['地下花園的樹上結著寶石般的果子', '一盞尖嘴舊油燈藏在石壁的凹處'],
    ['石門關上，阿拉丁在黑暗中碰到戒指', '戒指精靈出現，準備送他回家'],
    ['媽媽用布擦拭舊油燈的圓肚子', '燈神現身，銀盤上盛著一頓大餐'],
    ['阿拉丁的母親向國王獻上寶石', '阿拉丁和公主站在燈神蓋好的宮殿前'],
    ['女僕在宮殿前用舊油燈換新燈', '整座宮殿被燈神搬向遠方'],
    ['阿拉丁回家只見一片空地', '戒指精靈帶阿拉丁到非洲與公主相見'],
    ['魔法師睡著後，阿拉丁和公主取回舊燈', '宮殿回到家鄉，國王迎接公主與阿拉丁']
   ]
  }
 };
 let story;
 const words = [];
 const pages = [];
 const finish = control('finish');
 const narrator = control('narrator');
 let page = -1, word = -1, frame = 0;
 function artPath(index, side) {
  return story.art + '/' + String(index + 1).padStart(2, '0') + '-' + side + '.webp';
 }
 function loadStory(nextStory) {
  if (story === nextStory) return;
  story = nextStory;
  audio.pause();
  cancelAnimationFrame(frame);
  page = word = -1;
  words.length = pages.length = 0;
  for (const [index, paragraphs] of story.cues.entries()) {
   const start = words.length;
   for (const paragraph of paragraphs) {
    for (const [label, ms, reading] of paragraph) {
     words.push({label, ms, reading, page: index});
    }
   }
   pages.push({paragraphs, start});
  }
  control('title').textContent = story.title;
  const source = control('source');
  source.hidden = !story.source;
  source.textContent = story.sourceLabel || '故事出處（英文）';
  if (story.source) source.href = story.source;
  else source.removeAttribute('href');
  audio.src = story.audio;
 }
 function buildPage(entry) {
  const section = document.createElement('section');
  let offset = entry.start;
  for (const paragraph of entry.paragraphs) {
   const p = document.createElement('p');
   for (let i = 0; i < paragraph.length; i++) {
    const cue = words[offset++];
    const span = document.createElement('span');
    span.className = 'carpet-word';
    if (cue.reading) {
     const sounds = cue.reading.split(' ');
     let soundIndex = 0;
     for (const char of cue.label) {
      if (/\p{Script=Han}/u.test(char)) {
       const ruby = document.createElement('ruby');
       ruby.className = 'lesson-reading zhuyin-vertical';
       ruby.innerHTML = classroomVocabulary.annotatedTitle(char, sounds[soundIndex++]);
       span.append(ruby);
      } else span.append(char);
     }
    } else span.textContent = cue.label;
    cue.span = span;
    p.append(span);
   }
   section.append(p);
  }
  return section;
 }
 function showPage(n) {
  if (page === n) return;
  page = n;
  const section = pages[n].section ??= buildPage(pages[n]);
  text.replaceChildren(section);
  for (const side of ['left', 'right']) {
   control(side).alt = story.illustrations?.[n][side === 'left' ? 0 : 1] ?? '';
   control(side).src = artPath(n, side);
   if (n + 1 < pages.length) {
    const preload = new Image();
    preload.src = artPath(n + 1, side);
   }
  }
  if (!words[pages[n].start].reading && !section.dataset.annotated) {
   annotateLesson10(section);
   section.dataset.annotated = 'true';
  }
  control('page').textContent = (n + 1) + ' / ' + pages.length;
  control('back').disabled = n === 0;
  control('next').disabled = n === pages.length - 1;
 }
 function showTime() {
  if (!dialog.open) return;
  const seconds = audio.currentTime;
  if (finish.hidden === audio.ended) {
   finish.hidden = !audio.ended;
   narrator.hidden = audio.ended;
  }
  let lo = 0, hi = words.length;
  while (lo < hi) {
   const mid = Math.floor((lo + hi) / 2);
   if (words[mid].ms <= seconds * 1000 + 0.01) lo = mid + 1;
   else hi = mid;
  }
  const next = lo - 1;
  showPage(words[next]?.page ?? 0);
  if (next !== word) {
   words[word]?.span.classList.remove('current');
   words[next]?.span.classList.add('current');
   word = next;
  }
  seek.value = seconds;
  control('clock').textContent = Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
 }
 function tick() {
  showTime();
  if (!audio.paused && dialog.open) frame = requestAnimationFrame(tick);
 }
 function jump(seconds) {
  audio.currentTime = seconds;
  showTime();
 }
 function play() {
  control('status').hidden = true;
  audio.play().catch(err => {
   if (err.name === 'AbortError' || !dialog.open) return;
   control('status').textContent = audio.error ? '錄音載入失敗，請重新載入頁面。' : '請按「開始朗讀」播放故事。';
   control('status').hidden = false;
  });
 }
 audio.addEventListener('loadedmetadata', () => { seek.max = audio.duration; });
 audio.addEventListener('playing', () => {
  cancelAnimationFrame(frame);
  control('play').textContent = '暫停';
  tick();
 });
 audio.addEventListener('pause', () => {
  cancelAnimationFrame(frame);
  control('play').textContent = audio.ended ? '再聽一次' : '繼續朗讀';
 });
 audio.addEventListener('ended', () => { control('play').textContent = '再聽一次'; showTime(); });
 audio.addEventListener('seeked', showTime);
 control('play').onclick = () => audio.paused ? play() : audio.pause();
 control('restart').onclick = () => { jump(0); play(); };
 function turn(delta) {
  const dest = pages[page + delta];
  if (dest) jump((words[dest.start].ms + 1) / 1000);
 }
 control('next').onclick = () => turn(1);
 control('back').onclick = () => turn(-1);
 seek.oninput = () => jump(Number(seek.value));
 control('close').onclick = () => dialog.close();
 dialog.addEventListener('close', () => { audio.pause(); cancelAnimationFrame(frame); });
 window.addEventListener('hashchange', () => { if (dialog.open) dialog.close(); });
 window.addEventListener('pagehide', () => { audio.pause(); });
 document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-reading-story]');
  if (!trigger) return;
  loadStory(stories[trigger.dataset.readingStory]);
  dialog.showModal();
  control('play').focus();
  jump(0);
  play();
 });
})();
