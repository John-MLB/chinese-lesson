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
require('./lesson12-reader.js');
require('./lesson12-dictionary.js');
require('./lesson12-dictionary-examples.js');
require('./lesson12-writing-data.js');
require('./lesson12-strokes.js');
require('./lesson12.js');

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
