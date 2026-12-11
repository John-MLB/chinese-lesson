const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');

global.window = global;
global.document = {addEventListener() {}};
require('./classroom-vocabulary.js');
require('./classroom-dictionary-practice.js');
require('./classroom-dictionary.js');
require('./classroom-writing.js');
require('./lesson10-stroke-player.js');
require('./lesson12-reader-data.js');
require('./lesson12-reading-cues.js');
require('./lesson12-word-cues.js');
require('./lesson12-notes-data.js');
require('./lesson12-reader.js');
require('./lesson12-dictionary.js');
require('./lesson12-dictionary-examples.js');
require('./lesson12-writing-data.js');
require('./lesson12-strokes.js');
require('./lesson12-language-data.js');
require('./lesson12-language.js');
require('./lesson12.js');

test('語文焦點三單元各兩頁，每段保有逐字注音和可播放的曉臻音檔', () => {
  const {titles, sections, clips} = lesson12LanguageData;
  const routes = ['recognize', 'sounds', 'sentences'].flatMap(id =>
    ['lesson12-' + id, 'lesson12-' + id + '-2']);
  assert.deepEqual([...lesson12Language.routes.keys()], routes);
  const used = new Set(Object.keys(titles));
  for (const route of routes) {
    const page = lesson12Language.render(route);
    const {id} = lesson12Language.routes.get(route);
    const {number, bookPage} = sections[id];
    assert.ok(page.includes(number + '、'));
    assert.ok(page.includes('課本 ' + bookPage + ' 頁'));
    assert.match(page, /data-focus-section[^>]*>.*整部分朗讀/);
    assert.match(page, /data-focus-audio="all"/);
    assert.doesNotMatch(page, /教學走廊|課習對照|認字真好玩/);
    for (const [, keys] of page.matchAll(/data-focus-audio="([^"]+)"/g)) {
      if (keys === 'all') continue;
      for (const key of keys.split(' ')) {
        assert.ok(clips[key], key);
        used.add(key);
      }
    }
    for (const [, art] of page.matchAll(/src="(lesson12-art\/language\/[^"]+\.webp)"/g)) {
      assert.ok(fs.statSync(path.join(__dirname, art)).size);
    }
  }
  assert.equal(used.size, Object.keys(titles).length + Object.keys(clips).length);
  for (const [id, [text, reading]] of Object.entries({...titles, ...clips})) {
    assert.equal([...text.matchAll(/\p{Script=Han}/gu)].length, reading.split(' ').length, id);
    assert.ok(fs.statSync(path.join(__dirname, 'lesson12-reader-audio', 'language', id + '.mp3')).size, id);
  }
  for (const [id, {secondPageAt}] of Object.entries(sections)) {
    assert.ok(Number.isFinite(secondPageAt) && secondPageAt > 0, id);
    assert.ok(fs.statSync(path.join(__dirname, 'lesson12-reader-audio', 'language', id + '-full.mp3')).size, id);
  }
});

test('六頁原文、標點、插圖、圈詞和朗讀均可從課文頁取得', () => {
  const {lines, sounds, terms} = lesson12ReaderData;
  const plain = Object.values(lines).flat().join('').replaceAll('|', '');
  // Digest of the supplied plain-text introduction and story, with layout whitespace removed.
  assert.equal(createHash('sha256').update(plain).digest('hex'),
    '48c6bea83bce22c0482e32fd827c6ca96fcb48df15827f6539812ae8275233b6');
  for (const [p, page] of Object.entries(lines)) {
    page.forEach((line, i) => {
      assert.equal(sounds[p][i].split(' ').length, line.match(/\p{Script=Han}/gu).length);
    });
  }
  const slides = lesson12Reader.pages.map((_, i) => lesson12Reader.render(i));
  const all = slides.join('');
  const anchors = [...all.matchAll(/data-token="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(anchors).size, anchors.length);
  assert.equal(anchors.filter(a => /-l\d+-c\d+$/.test(a)).length, [...plain].length);
  assert.equal((all.match(/class="l12-paragraph"/g) || []).length, 13);
  const pictures = slides.flatMap((html, i) => [...html.matchAll(/src="(lesson12-art\/(.+?)\.webp)"/g)].map(m => {
    assert.ok(fs.existsSync(path.join(__dirname, m[1])));
    return [lesson12Reader.pages[i].page, m[2]];
  }));
  assert.deepEqual(pictures, [[128,'shop'],[128,'title'],[129,'leather'],[130,'customer'],[132,'workshop'],[133,'farewell']]);
  assert.deepEqual([...all.matchAll(/data-l11-word="([^"]+)"/g)].map(m => m[1]), terms.map(t => t.word));
  terms.forEach((term, i) => {
    for (const page of ['meaning','example']) {
      const file = String(i + 1).padStart(2, '0') + '-' + page + '.mp3';
      assert.ok(fs.statSync(path.join(__dirname, 'lesson12-reader-audio', 'hsiaochen', file)).size > 0);
      assert.equal(term.readings[page].split(' ').length, term[page].match(/\p{Script=Han}/gu).length);
    }
  });
});

test('散文跨原書行號接排，每段縮兩格、每欄最多十三格，舊行號仍可導覽', () => {
  const {pages, resolveRoute} = lesson12Reader;
  const {lines, terms} = lesson12ReaderData;
  assert.equal(pages.length, 11);
  const badges = [];
  for (const page of pages) {
    assert.equal(resolveRoute(page.route), page.route);
    assert.ok(page.columns.length <= (page.art.length ? 7 : 11));
    const allCells = page.columns.flatMap(column => column.cells);
    for (const {line, offset} of allCells) {
      if (offset === 0) assert.equal(resolveRoute('lesson12-text-p' + page.page + '-l' + line), page.route);
    }
    for (const {cells, inset, number, justify} of page.columns) {
      if (number) badges.push(number);
      assert.equal(inset, number || (page.page === 128 && cells[0].offset === 0 && cells[0].line === 1) ? 2 : 0);
      assert.ok(cells.length > 0 && cells.length + inset <= 13);
      assert.ok(!'。，、！？：；」』）》〉'.includes(cells[0].char));
      if (justify) assert.ok(!'「『（《〈'.includes(cells.at(-1).char));
      for (const i of new Set(cells.map(c => c.term).filter(n => n !== null))) {
        assert.equal(cells.filter(c => c.term === i).map(c => c.char).join(''), terms[i].word);
      }
    }
  }
  assert.deepEqual(badges, Array.from({length:13}, (_, i) => i + 1));
  for (const [page, source] of Object.entries(lines)) {
    const text = pages.filter(p => p.page === Number(page)).flatMap(p => p.columns)
      .flatMap(col => col.cells).map(c => c.char).join('');
    assert.equal(text, source.join(''));
  }
});

test('小精靈影片只出現在第七頁的最後一欄，另開 YouTube 分頁', () => {
  const pages = lesson12Reader.pages.map((_, index) => lesson12Reader.render(index));
  assert.deepEqual(pages.flatMap((html, index) => html.includes('l12-elf-video') ? [index] : []), [6]);
  assert.equal(lesson12Reader.pages[6].columns.at(-1).cells.map(cell => cell.char).join(''), '作卻十分靈巧，很快就做好了');
  assert.match(pages[6], /data-token="p131-l9-c25"[^>]*>[\s\S]*?<\/div><a class="l12-tab l12-elf-video" href="https:\/\/youtu\.be\/n0nXTJ7qovg" target="_blank" rel="noopener noreferrer"/);
});

test('出版社朗讀的切點依序對應十一張實際課文頁，包含跨頁的半句', () => {
  const cues = lesson12ReadingCues;
  assert.deepEqual(cues.map(cue => cue.route), lesson12Reader.pages.map(page => page.route));
  assert.equal(cues[0].start, 0);
  cues.slice(1).forEach((cue, index) => {
    assert.ok(Number.isFinite(cue.start) && cue.start > cues[index].start);
  });
  assert.ok(cues.at(-1).start < 358.36);
});

test('逐詞朗讀從「本課」到「喜悅」，依錄音時間排列且不跨標點', () => {
  const cues = lesson12WordCues;
  assert.equal(cues[0][2], '本課');
  assert.equal(cues.at(-1)[2], '喜悅');
  // The publisher reads the title before 本課 and plays music after 喜悅.
  assert.ok(cues[0][0] >= 15000 && cues[0][0] < 17000);
  assert.ok(cues.at(-1)[1] >= 349000 && cues.at(-1)[1] < 352000);
  const source = Object.values(lesson12ReaderData.lines).flat().join('');
  let offset = 0, previousEnd = 0;
  for (const [start, end, word] of cues) {
    assert.ok(Number.isInteger(start) && Number.isInteger(end) && start >= previousEnd && end > start, word);
    assert.match(word, /^\p{Script=Han}+$/u);
    while (offset < source.length && !/\p{Script=Han}/u.test(source[offset])) offset++;
    assert.equal(source.slice(offset, offset + word.length), word, '課文位置 ' + offset);
    offset += word.length;
    previousEnd = end;
  }
  assert.doesNotMatch(source.slice(offset), /\p{Script=Han}/u);
});

test('十三個段首喇叭各對應一個音檔，段落首尾包含完整語詞', () => {
  const spans = [];
  for (const page of lesson12Reader.pages) {
    for (const column of page.columns) {
      if (column.number) spans.push([]);
      if (spans.length) spans.at(-1).push(...column.cells.filter(c => c.sound));
    }
  }
  const html = lesson12Reader.pages.map((_, i) => lesson12Reader.render(i)).join('');
  const numbers = [...html.matchAll(/class="l12-paragraph"[^>]*>(\d+)<\/span><button[^>]*data-l12-paragraph="(\d+)"/g)];
  assert.equal(spans.length, 13);
  assert.equal(numbers.length, spans.length);
  assert.equal(lesson12ParagraphClips.length, spans.length);
  spans.forEach((cells, i) => {
    const [from, to] = lesson12ParagraphClips[i].map(t => Math.round(t * 1000));
    const first = cells[0].spokenWord, last = cells.at(-1).spokenWord;
    assert.ok(lesson12WordCues[first-1][1] < from && from <= lesson12WordCues[first][0]);
    assert.ok(lesson12WordCues[last][1] <= to && to < (lesson12WordCues[last+1]?.[0] ?? Infinity));
    assert.deepEqual(numbers[i].slice(1), [String(i+1), String(i+1)]);
    assert.ok(fs.statSync(path.join(__dirname, 'lesson12-reader-audio/paragraphs', String(i+1).padStart(2,'0')+'.mp3')).size);
  });
});

test('兩個粉紅句型分別收筆，感嘆修辭連到原句，賣字可開原廠辨析圖', () => {
  const cells = lesson12Reader.pages.flatMap(p => p.columns.flatMap(c => c.cells));
  const html = lesson12Reader.pages.map((_, i) => lesson12Reader.render(i)).join('');
  for (const key of ['contrast','choice','exclamation','choice-truth','contrast-elves']) {
    const marked = cells.filter(c => c.passage === key);
    const quote = lesson12NotesData[key].pages[1].text;
    const insideSentence = key === 'contrast' || key === 'choice';
    assert.equal(marked.map(c => c.char).join(''), insideSentence ? quote.slice(0,-1)+'，' : quote);
    assert.ok(marked[0].markStart && marked.at(-1).markEnd);
    assert.equal(marked.filter(c => c.noteTab).length, 1);
    assert.match(html, new RegExp('data-l12-note="'+key+'"'));
    for (const page of lesson12NotesData[key].pages) {
      assert.equal(page.reading.split(' ').length, page.text.match(/\p{Script=Han}/gu).length);
    }
  }
  const sell = cells.find(c => c.passage === 'exclamation' && c.char === '賣');
  assert.equal(lesson12ReaderData.terms[sell.term].word, '賣');
  assert.match(html, /data-l12-note="sell-shapes"[^>]*>字音字形<\/button>/);
  const png = fs.readFileSync(path.join(__dirname, 'lesson12-art/sell-character-chart.png'));
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)], [1262,1132]);
});

test('段落大意只在各組的末段出現，題目與參考答案各有一頁', () => {
  const ends = [];
  let paragraph;
  for (const p of lesson12Reader.pages) for (const column of p.columns) {
    if (column.number) paragraph = column.number;
    for (const cell of column.cells) {
      if (!cell.summary) continue;
      assert.equal(cell.summary, 'summary-' + paragraph);
      assert.equal(cell, column.cells.at(-1));
      assert.match(cell.char, /[。！？」]/u);
      const card = lesson12NotesData[cell.summary];
      assert.ok(card.reveal);
      assert.deepEqual(card.pages.map(page => page.label), ['引導問題','參考答案']);
      ends.push(paragraph);
    }
  }
  assert.deepEqual(ends, [1,3,4,5,8,11,13]);
});

test('句型引導版與大圖朗讀分開，字幕時間涵蓋完整造句', () => {
  for (const [key, number] of [['cause', 4], ['contrast', 4], ['choice', 4], ['choice-truth', 3], ['contrast-elves', 4]]) {
    const {text, guided, art, reading} = lesson12NotesData[key].pages[number - 1];
    assert.equal(guided.preview, text.split('，')[0] + '……');
    assert.equal(guided.cueMs.length, [...text].length);
    assert.ok(guided.cueMs.every((time, i) => Number.isInteger(time) && time > (guided.cueMs[i - 1] ?? 0)));
    assert.equal(reading.split(' ').length, [...text.matchAll(/\p{Script=Han}/gu)].length);
    assert.ok(fs.statSync(path.join(__dirname, art.src)).size > 0);
    for (const clip of [guided.promptAudio, guided.fullAudio]) {
      assert.ok(fs.statSync(path.join(__dirname, 'lesson12-reader-audio', 'hsiaochen', clip + '.mp3')).size > 0);
    }
  }
});

test('兩種課文入口都可套用圖像示造句，跨分句的字幕時間完整', () => {
  const guidedWords = [...lesson12ReaderData.idioms, ...lesson12ReaderData.terms].filter(({guided}) => guided);
  assert.deepEqual(guidedWords.map(({word}) => word),
    ['遠近知名', '喜出望外', '不明就裡', '嘖嘖稱奇', '手舞足蹈', '蹦蹦跳跳', '內心']);
  const lastPages = lesson12Reader.pages.slice(8).map((_, i) =>
    [...lesson12Reader.render(i + 8).matchAll(/data-l11-word="([^"]+)"/g)].map(match => match[1]));
  assert.deepEqual(lastPages, [[], [], ['手舞足蹈', '蹦蹦跳跳', '內心']]);
  const addedExamples = lesson12ReaderData.terms.filter(({newExample}) => newExample);
  assert.deepEqual(addedExamples.map(({word}) => word),
    ['妻子', '耐心', '皮革', '賣', '雙倍', '謎團', '鐘聲', '敲', '小精靈', '鐵鎚']);
  for (const {word, example, guided, newExample} of addedExamples) {
    assert.equal(guided, undefined, word);
    assert.notEqual(newExample.text, example, word);
    assert.ok(newExample.text.includes(word), word);
    assert.equal(newExample.reading.split(' ').length, [...newExample.text.matchAll(/\p{Script=Han}/gu)].length, word);
  }
  const guidedExamples = [
    ...guidedWords.map(({example: text, art, guided}) => ({text, art, guided})),
    ...addedExamples.map(({newExample}) => newExample)
  ];
  for (const {text, art, guided} of guidedExamples) {
    assert.equal(guided.preview, text.split('，')[0] + '……');
    assert.equal(guided.cueMs.length, [...text].length);
    assert.ok(guided.cueMs.every((time, i) => Number.isInteger(time) && time > (guided.cueMs[i - 1] ?? 0)));
    for (const clip of [guided.promptAudio, guided.fullAudio]) {
      assert.ok(fs.statSync(path.join(__dirname, 'lesson12-reader-audio', 'hsiaochen', clip + '.mp3')).size > 0);
    }
    assert.ok(fs.statSync(path.join(__dirname, art.src)).size > 0);
  }
});

test('第四至六段的字形入口連在指定字，成語跨欄時保留完整原句和插圖朗讀', () => {
  const slides = lesson12Reader.pages.map((_, index) => lesson12Reader.render(index));
  for (const [sheet, term, char, key] of [[3,'雙倍','倍','double'],[4,'謎團','謎','mystery']]) {
    const cell = lesson12Reader.pages[sheet].columns.flatMap(c => c.cells)
      .find(c => c.char === char && lesson12ReaderData.terms[c.term]?.word === term);
    const anchor = 'p130-l'+cell.line+'-c'+cell.offset;
    assert.match(slides[sheet], new RegExp('data-token="'+anchor+'"[^>]*><ruby[^]*?</ruby><button[^>]*data-l12-note="'+key+'-shapes"'));
    assert.ok(fs.statSync(path.join(__dirname, 'lesson12-art', key+'-character-chart.png')).size);
  }
  for (const [index,word,expected] of [[3,'喜出望外',['喜出望外']], [5,'不明就裡',['不明就','裡']]]) {
    const p = lesson12Reader.pages[index];
    const fragments = [...slides[index].matchAll(/<span class="l11-highlight l12-idiom">(.+?)<button[^>]*data-l11-extra="([^"]+)"/g)]
      .filter(m => m[2] === word).map(m => [...m[1].matchAll(/data-token="p\d+-l(\d+)-c(\d+)"/g)]
        .map(([,l,c]) => lesson12ReaderData.lines[p.page][l-1][c]).join(''));
    assert.deepEqual(fragments, expected);
    const card = lesson12ReaderData.idioms.find(c => c.word === word);
    assert.ok(fs.statSync(path.join(__dirname,card.art.src)).size);
    for (const kind of ['meaning','example']) {
      assert.equal(card.readings[kind].split(' ').length,card[kind].match(/\p{Script=Han}/gu).length);
      assert.ok(fs.statSync(path.join(__dirname,'lesson12-reader-audio/hsiaochen',card.key+'-'+kind+'.mp3')).size);
    }
  }
});

test('漢字保留原有畫筆定位，朗讀語詞可跨欄、跨行和跨教學頁', () => {
  const pages = lesson12Reader.pages;
  const groups = Array.from(lesson12WordCues, () => '');
  let previousIndex = -1;
  for (const [index, page] of pages.entries()) {
    const html = lesson12Reader.render(index);
    const tags = new Map([...html.matchAll(/<span\b[^>]*\bdata-token="(p\d+-l\d+-c\d+)"[^>]*>/g)]
      .map(match => [match[1], match[0]]));
    for (const cell of page.columns.flatMap(column => column.cells)) {
      const anchor = 'p' + page.page + '-l' + cell.line + '-c' + cell.offset;
      const tag = tags.get(anchor);
      assert.ok(tag, anchor);
      const printedIndex = tag.match(/\bdata-l12-spoken="(\d+)"/)?.[1];
      if (!/\p{Script=Han}/u.test(cell.char)) {
        assert.equal(printedIndex, undefined, anchor);
        continue;
      }
      assert.ok(Number.isInteger(cell.spokenWord) && cell.spokenWord >= 0 && cell.spokenWord < groups.length, anchor);
      assert.ok(cell.spokenWord === previousIndex || cell.spokenWord === previousIndex + 1, anchor);
      assert.equal(printedIndex, String(cell.spokenWord), anchor);
      groups[cell.spokenWord] += cell.char;
      previousIndex = cell.spokenWord;
    }
  }
  assert.deepEqual(groups, lesson12WordCues.map(cue => cue[2]));
  for (const [index, word] of [[4,'這筆'], [8,'好好'], [10,'鞋子']]) {
    const last = pages[index - 1].columns.at(-1).cells.at(-1);
    const first = pages[index].columns[0].cells[0];
    assert.equal(last.char + first.char, word);
    assert.equal(last.spokenWord, first.spokenWord);
    assert.equal(groups[first.spokenWord], word);
  }
});

test('課文補充連回對應的字與完整因果句，每頁小卡有臺灣女聲音檔', () => {
  const [intro, body, ...later] = lesson12Reader.pages.map((_, index) => lesson12Reader.render(index));
  assert.match(intro, /故事便利貼<\/h2>.*?>聆聽課文<\/button>.*?>作者簡介<\/button>/);
  assert.match(intro, /data-token="p128-l2-c1"[^>]*><ruby[^]*?<\/ruby><button[^>]*data-l12-geography/);
  assert.ok(![body, ...later].some(html => /data-l12-listen|data-l12-geography/.test(html)));
  const marks = [...body.matchAll(/data-token="p129-l(\d+)-c(\d+)" class="[^"]*l12-cause-mark[^"]*"/g)];
  const markedText = marks.map(([,line,offset]) => lesson12ReaderData.lines[129][line-1][offset]).join('');
  assert.equal(markedText, lesson12NotesData.cause.pages[1].text);
  assert.match(body, /data-l12-note="cause"[^>]*>句型—因果句/);
  assert.ok(later.every(html => !html.includes('l12-cause-mark')));
  assert.equal(lesson12NotesData.cause.pages[0].text,'由兩個有因果關係的分句組成，分句之間是說明原因和結果的關係。');
  const assets = path.join(__dirname, 'lesson12-reader-audio');
  assert.ok(fs.statSync(path.join(assets, 'publisher-reading.mp3')).size > 0);
  for (const [key,card] of Object.entries(lesson12NotesData)) {
    card.pages.forEach((page, i) => {
      const clips = page.guided ? [page.guided.promptAudio, page.guided.fullAudio] : [key + '-' + (i + 1)];
      for (const clip of clips) assert.ok(fs.statSync(path.join(assets, 'hsiaochen', clip + '.mp3')).size > 0);
    });
  }
});

test('跨欄成語兩端連回同一張小卡，妻的字形圖連結在原字格', () => {
  const page = lesson12Reader.render(1);
  const parts = [...page.matchAll(/<span class="l11-highlight l12-idiom">(.+?)<button[^>]*data-l11-extra="遠近知名"/g)];
  const fragments = parts.map(([, html]) => [...html.matchAll(/data-token="p129-l2-c(\d+)"/g)]
    .map(([, offset]) => lesson12ReaderData.lines[129][1][offset]).join(''));
  assert.deepEqual(fragments, ['遠近知', '名']);
  assert.match(page, /data-token="p129-l3-c0"[^>]*><ruby[^]*?<\/ruby><button[^>]*data-l12-note="wife-shapes"/);
  const {meaning, example, readings} = lesson12ReaderData.idioms.find(card => card.word === '遠近知名');
  assert.equal(meaning, '形容名聲響亮，眾人皆知。');
  assert.equal(example, '這家店的小籠包味道鮮美，遠近知名，專程來品嘗的人絡繹不絕。');
  for (const [kind, text] of Object.entries({meaning, example})) {
    assert.equal(readings[kind].split(' ').length, text.match(/\p{Script=Han}/gu).length);
    assert.ok(fs.statSync(path.join(__dirname, 'lesson12-reader-audio/hsiaochen/far-known-' + kind + '.mp3')).size);
  }
  assert.ok(fs.statSync(path.join(__dirname, 'lesson12-art/xiaolongbao.webp')).size);
  const chart = fs.readFileSync(path.join(__dirname, 'lesson12-art/wife-character-chart.png'));
  assert.equal(createHash('sha256').update(chart).digest('hex'), '953a6da137bb20b410a9bec94b576f5973df821f786876d3f079d8715fe68af3');
});

test('我會寫字的臺灣女聲涵蓋每個詞與筆順速度', () => {
  const index = JSON.parse(fs.readFileSync(path.join(__dirname, 'dictionary-audio/12.json')));
  for (const [char, entries] of Object.entries(lesson12DictionaryExamples)) {
    const {file, terms} = index[char];
    assert.deepEqual(Object.keys(terms), Object.keys(entries));
    const track = fs.readFileSync(path.join(__dirname, 'dictionary-audio', file));
    assert.ok(file.includes(createHash('sha256').update(track).digest('hex').slice(0,10)));
    let previous = 0;
    for (const [from, to] of Object.values(terms)) {
      assert.equal(from, previous);
      assert.ok(to > from);
      previous = to;
    }
  }
  for (const name of ['stroke-counts.mp3', 'stroke-counts-fast.mp3']) {
    assert.ok(fs.statSync(path.join(__dirname, 'lesson12-reader-audio/hsiaochen', name)).size > 0);
  }
});

test('十五張課本生字卡依序使用共用字典及對應筆順', () => {
  const order = [...'妻耐革賣倍謎鐘敲靈鎚嘖足蹈蹦內'];
  const {entries, publisherShapes} = lesson12WritingData;
  assert.deepEqual(Object.keys(entries), order);
  const practice = classroomDictionaryPractice.register(12, lesson12DictionaryExamples);
  const book = createClassroomDictionary(lesson12Dictionary, lesson12DictionaryArt, {}, practice);
  const writing = createClassroomWriting({prefix:'lesson12', order, writing:entries, book, practice,
    strokePaths:lesson12StrokePaths, cardPage:134, publisherShapes, shapeFile:'lesson12-shape-components.svg'});
  const grid = writing.render('lesson12-write');
  assert.deepEqual([...grid.matchAll(/data-writing-card="(.)"/gu)].map(m => m[1]), order);
  for (const char of order) {
    const entry = entries[char], strokes = lesson12Dictionary[char].strokes;
    const card = writing.render(writing.routeFor(char));
    assert.ok(card.includes('aria-label="' + char + '，' + entry.sound + '"'));
    const animated = writing.render(writing.routeFor(char, 'strokes'));
    assert.equal((animated.match(/class="pen-track"/g) || []).length, strokes);
    assert.equal((animated.match(/class="pen-filled pen-radical"/g) || []).length, entry.radical.length);
  }
});
