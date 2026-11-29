(() => {
 'use strict';
 const dialog = document.querySelector('#carpet-story');
 const audio = dialog.querySelector('audio');
 const text = dialog.querySelector('.carpet-text');
 const control = name => dialog.querySelector('[data-story-' + name + ']');
 const seek = dialog.querySelector('input');
 const words = [];
 const pages = [];
 const finish = control('finish');
 const narrator = control('narrator');
 function artPath(index, side) {
  return 'lesson10-carpet-art/' + String(index + 1).padStart(2, '0') + '-' + side + '.webp';
 }
 for (const [page, paragraphs] of carpetStoryPages.entries()) {
  const section = document.createElement('section');
  const start = words.length;
  for (const paragraph of paragraphs) {
   const p = document.createElement('p');
   for (const [label, ms] of paragraph) {
    const span = document.createElement('span');
    span.className = 'carpet-word';
    span.textContent = label;
    p.append(span);
    words.push({ms, page, span});
   }
   section.append(p);
  }
  pages.push({section, start});
 }
 let page = -1, word = -1, frame = 0;
 function showPage(n) {
  if (page === n) return;
  page = n;
  const section = pages[n].section;
  text.replaceChildren(section);
  for (const side of ['left', 'right']) {
   control(side).src = artPath(n, side);
   if (n + 1 < pages.length) {
    const preload = new Image();
    preload.src = artPath(n + 1, side);
   }
  }
  if (!section.dataset.annotated) {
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
  if (!event.target.closest('[data-carpet-story]')) return;
  dialog.showModal();
  control('play').focus();
  jump(0);
  play();
 });
})();
