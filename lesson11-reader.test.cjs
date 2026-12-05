const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

global.window = global;
require('./classroom-vocabulary.js');
require('./lesson10-sounds.js');
require('./lesson11-reader-pronunciation.js');
require('./lesson11-reader-extras.js');
require('./lesson11-reader.js');

const expectedHighlights = [
  [1, 1, '愛麗絲夢遊仙境'],
  [1, 3, '路易斯．卡洛爾'],
  [1, 5, '兔子洞'],
  [4, 4, '不慌不忙']
];
const expectedTerms = '背心 懷錶 掉 深不見底 上鎖 鑰匙 果汁 標示 迫不及待 口袋 哭 盒子 扇子 遲到'.split(' ');
const slides = lesson11Reader.pages.map((_, index) => lesson11Reader.render(index));

test('補充標示涵蓋完整詞語，且全課只出現在指定投影片及直欄', () => {
  const highlights = [];
  for (const [slide, html] of slides.entries()) {
    const columns = html.split(/<div\b[^>]* data-source-line="\d+"[^>]*>/).slice(1);
    for (const [column, markup] of columns.entries()) {
      for (const match of markup.matchAll(/<span class="l11-highlight">([\s\S]*?)<button\b[^>]* data-l11-extra="([^"]+)"/g)) {
        const [, contents, word] = match;
        const printed = contents.replace(/<[^>]+>/g, '').replace(/[ㄅ-ㄩˊˇˋ˙]/gu, '');
        assert.equal(printed, word);
        highlights.push([slide + 1, column + 1, word]);
      }
    }
  }
  assert.deepEqual(highlights, expectedHighlights);
  assert.equal(slides.join('').match(/ data-l11-extra="/g).length, highlights.length);
});

test('原有十四個圈詞各出現一次，依課文順序編號', () => {
  const html = slides.join('');
  const words = [...html.matchAll(/<button\b[^>]*class="study-outline"[^>]* data-l11-word="([^"]+)"/g)];
  assert.deepEqual(words.map(match => match[1]), expectedTerms);
  const numbers = [...html.matchAll(/<span class="study-number[^"]*"[^>]*>(\d+)<\/span>/g)];
  assert.deepEqual(numbers.map(match => Number(match[1])), expectedTerms.map((_, index) => index + 1));
});

test('四份補充資料逐字有注音，十個頁面各有朗讀音檔', () => {
  assert.deepEqual(lesson11ReaderExtras.map(card => card.word), expectedHighlights.map(item => item[2]));
  assert.deepEqual(lesson11ReaderExtras.map(card => card.pages.length), [3, 3, 2, 2]);
  for (const card of lesson11ReaderExtras) {
    const passages = [[card.word, card.sound]];
    for (const [index, page] of card.pages.entries()) {
      passages.push([page.label, page.headingSound], [page.text, page.reading]);
      const file = path.join(__dirname, 'lesson11-reader-audio', `${card.id}-${index + 1}.mp3`);
      assert.ok(fs.statSync(file).size > 0, file);
    }
    for (const [text, sounds] of passages) {
      const syllables = sounds.trim().split(/\s+/);
      assert.equal(syllables.length, [...text.matchAll(/\p{Script=Han}/gu)].length, text);
      assert.ok(syllables.every(syllable => /^˙?[ㄅ-ㄩ]+[ˊˇˋ]?$/.test(syllable)), text);
    }
  }
});
