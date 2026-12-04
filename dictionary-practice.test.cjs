const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const context = vm.createContext({});
context.window = context;
function load(file) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, file), 'utf8'), context, { filename: file });
}
load('classroom-vocabulary.js');
load('classroom-dictionary-practice.js');
const files = fs.readdirSync(__dirname).filter(file => /^lesson\d+-dictionary-examples\.js$/.test(file));
let total = 0;
for (const file of files) {
  const lesson = Number(file.match(/lesson(\d+)/)[1]);
  load(file);
  load(`lesson${lesson}-dictionary.js`);
  const examples = context.window[`lesson${lesson}DictionaryExamples`];
  const entries = context.window[`lesson${lesson}Dictionary`];
  const practice = context.window.classroomDictionaryPractice.register(lesson, examples);
  const recordings = JSON.parse(fs.readFileSync(path.join(__dirname, 'dictionary-audio', lesson+'.json')));
  assert.deepEqual(Object.keys(examples).sort(), Object.keys(entries).sort());
  for (const [char, words] of Object.entries(examples)) {
    const linked = new Set();
    for (const {senses} of entries[char].readings) {
      for (const {text} of senses) {
        for (const [,quote] of text.matchAll(/「([^」]+)」/gu)) {
          let displayed = '';
          const html = practice.quote(char, quote, part => { displayed += part; return part; });
          assert.equal(displayed, quote, `${char}: annotation order in ${quote}`);
          for (const [,term] of html.matchAll(/data-dict-term="([^"]+)"/gu)) linked.add(term);
        }
      }
    }
    const idiomHtml = practice.idioms(char, 'words');
    const listed = [...idiomHtml.matchAll(/data-dict-term="([^"]+)"/gu)].map(m=>m[1]);
    assert.deepEqual(listed, Object.keys(words).filter(term=>words[term].idiom), char);
    const group = recordings[char];
    assert.ok(fs.statSync(path.join(__dirname, 'dictionary-audio', group.file)).size > 0);
    assert.deepEqual(Object.keys(group.terms).sort(), Object.keys(words).sort());
    let previousEnd = 0;
    for (const [start,end] of Object.values(group.terms).sort(([a],[b])=>a-b)) {
      assert.ok(start >= previousEnd && end > start, `${char}: overlapping or empty audio intervals`);
      previousEnd = end;
    }
    for (const [term,row] of Object.entries(words)) {
      total++;
      assert.ok(row.meaning?.trim(), `Missing explanation for ${char} / ${term}`);
      assert.ok(linked.has(term) || (row.supplemental && row.idiom), `Unreachable ${char} / ${term}`);
      assert.ok(row.example.includes(term), `Example missing ${term}`);
      for (const [text,sounds] of [[term,row.termSounds],[row.example,row.exampleSounds],[row.meaning,row.meaningSounds]]) {
        if (!text) continue;
        assert.equal(sounds.trim().split(/\s+/).length, [...text.matchAll(/\p{Script=Han}/gu)].length, text);
        assert.match(sounds, /^[ㄅ-ㄩˊˇˋ˙ ]+$/u);
      }
    }
  }
}
console.log(`PASS: ${files.length} lessons, ${total} reachable examples with matching phonetics and recorded clips`);
