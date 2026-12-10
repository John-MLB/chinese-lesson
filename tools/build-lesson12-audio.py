"""Build the lesson 12 reader, dictionary and stroke counts in Taiwanese Mandarin.

Install edge-tts, numpy and imageio-ffmpeg. Run with --cache outside the site.
Utterances are synthesized in batches with sentence timings. Cached takes can
be repacked offline. Site playback only uses the resulting local MP3s.
Use --notes to build the supplementary cards, including vocabulary, author, grammar and geography.
"""
import argparse
import asyncio
import hashlib
from html import unescape
import json
from pathlib import Path
import re
import subprocess
import tempfile

import edge_tts
import imageio_ffmpeg
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
VOICE = 'zh-TW-HsiaoChenNeural'
SPEED = '-4%'
RATE = 24000
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
NUMBERS = '一 二 三 四 五 六 七 八 九 十 十一 十二 十三 十四 十五 十六 十七 十八 十九 二十 二十一 二十二 二十三 二十四'.split()


def lesson():
    script = """global.window=global;require('./lesson12-reader-data.js');
require('./lesson12-dictionary-examples.js');
console.log(JSON.stringify([lesson12ReaderData.terms,lesson12DictionaryExamples]));"""
    terms, entries = json.loads(subprocess.check_output(['node', '-e', script], cwd=ROOT))
    reader, rooms = {}, {}
    for i, term in enumerate(terms, 1):
        reader[f'{i:02}-meaning'] = [term['word'], term['meaning']]
        reader[f'{i:02}-example'] = ['例句', term['example']]
    for char, group in entries.items():
        rooms[char] = {word: [word, room['meaning'], room['example']] for word, room in group.items()}
    return reader, rooms


def batch_texts(reader, rooms):
    all_parts = [*reader.values(), *(parts for group in rooms.values() for parts in group.values()), NUMBERS]
    distinct = dict.fromkeys(part for parts in all_parts for part in parts)
    batch, size = [], 0
    for part in distinct:
        if batch and size + len(part) > 210:
            yield batch
            batch, size = [], 0
        batch.append(part)
        size += len(part) + 2
    if batch:
        yield batch


def spoken(part):
    return part if part.endswith(('。', '！', '？')) else part + '。'


def cache_key(parts):
    script = '\n'.join(map(spoken, parts))
    key = hashlib.sha256((VOICE + SPEED + script).encode()).hexdigest()
    return key, script


async def fetch_takes(cache, batches):
    cache.mkdir(parents=True, exist_ok=True)
    for i, parts in enumerate(batches, 1):
        key, script = cache_key(parts)
        mp3, cues = cache / (key + '.mp3'), cache / (key + '.json')
        if mp3.is_file() and cues.is_file():
            continue
        voice = edge_tts.Communicate(script, VOICE, rate=SPEED, boundary='SentenceBoundary')
        timings = []
        with tempfile.NamedTemporaryFile(dir=cache, delete=False) as tmp:
            staged = Path(tmp.name)
            try:
                async for event in voice.stream():
                    if event['type'] == 'audio':
                        tmp.write(event['data'])
                    elif event['type'] == 'SentenceBoundary':
                        timings.append([unescape(event['text']), event['offset'] / 1e7])
            except BaseException:
                staged.unlink(missing_ok=True)
                raise
        if not timings or not staged.stat().st_size:
            raise ValueError(f'Empty audio or timings in batch {i}')
        staged.replace(mp3)
        with tempfile.NamedTemporaryFile('w', dir=cache, encoding='utf8', delete=False) as temp:
            json.dump(timings, temp, ensure_ascii=False)
        Path(temp.name).replace(cues)
        print(f'{i}/{len(batches)}', flush=True)


def normalized(text):
    return ''.join(re.findall(r'[\w]', text)).casefold()


def quiet_boundary(samples, offset):
    window = round(.018 * RATE)
    center = round((offset - .10) * RATE)
    start = max(0, round((offset - .30) * RATE))
    stop = min(len(samples)-window, round((offset + .035) * RATE))
    positions = np.arange(start, stop + 1, window // 4)
    if not len(positions):
        raise ValueError(f'Sentence cue outside recording at {offset}s')
    energy = np.concatenate(([0.], np.cumsum(samples[start:stop+window].astype('float64') ** 2)))
    index = positions - start
    rms = np.sqrt((energy[index+window] - energy[index]) / window)
    return int(positions[np.argmin(rms + 22 * abs(positions-center)/RATE)] + window//2)


def read_takes(cache, batches):
    recordings = {}
    for parts in batches:
        key, _ = cache_key(parts)
        cues = json.loads((cache / (key + '.json')).read_text())
        pcm = subprocess.check_output([FFMPEG, '-loglevel', 'error', '-i', str(cache/(key+'.mp3')),
                                      '-ar', str(RATE), '-ac', '1', '-f', 's16le', '-'])
        samples = np.frombuffer(pcm, '<i2')
        cuts, cursor = [0], 0
        for i, part in enumerate(parts):
            if i:
                cuts.append(quiet_boundary(samples, cues[cursor][1]))
            expected, found = normalized(spoken(part)), ''
            while len(found) < len(expected) and cursor < len(cues):
                found += normalized(cues[cursor][0])
                cursor += 1
            if found != expected:
                raise ValueError(f'Sentence mismatch for {part}: {found}')
        if cursor != len(cues):
            raise ValueError('Extra sentences at end of recording')
        cuts.append(len(samples))
        for part, left, right in zip(parts, cuts, cuts[1:]):
            clip = samples[left:right]
            if not len(clip):
                raise ValueError(f'Empty clip for {part}')
            level = np.abs(clip.astype('int32'))
            active = np.flatnonzero(level > max(100, level.max() * .006))
            if not len(active):
                raise ValueError(f'Silent clip for {part}')
            pad = round(.045 * RATE)
            recordings[part] = clip[max(0, active[0]-pad):active[-1]+pad+1]
    return recordings


def silence(seconds):
    return np.zeros(round(RATE * seconds), '<i2')


def encode(path, clip):
    subprocess.run([FFMPEG, '-loglevel', 'error', '-y', '-f', 's16le', '-ar', str(RATE), '-ac', '1',
                    '-i', '-', '-codec:a', 'libmp3lame', '-b:a', '64k', str(path)],
                   input=clip.tobytes(), check=True)


def counts_track(voice, path, slot, maximum):
    track = silence(slot * len(NUMBERS))
    for i, word in enumerate(NUMBERS):
        clip = voice[word]
        factor = len(clip) / (RATE * maximum)
        if factor > 1:
            raw = subprocess.check_output([FFMPEG, '-loglevel', 'error', '-f', 's16le', '-ar', str(RATE),
                      '-ac', '1', '-i', '-', '-af', f'atempo={factor}', '-f', 's16le', '-'], input=clip.tobytes())
            clip = np.frombuffer(raw, '<i2')
        start = round(RATE * slot * i)
        track[start:start+len(clip)] = clip
    encode(path, track)


def pack(voice, reader, rooms, output):
    audio = output / 'lesson12-reader-audio/hsiaochen'
    dictionary = output / 'dictionary-audio'
    audio.mkdir(parents=True, exist_ok=True)
    dictionary.mkdir(parents=True, exist_ok=True)
    for key, (heading, sentence) in reader.items():
        end = .40 if key.endswith('-meaning') else .10
        clip = np.concatenate([silence(.08), voice[heading], silence(.55), voice[sentence], silence(end)])
        encode(audio / (key+'.mp3'), clip)
    counts_track(voice, audio / 'stroke-counts.mp3', 1.5, .90)
    counts_track(voice, audio / 'stroke-counts-fast.mp3', 1., .49)
    manifest = {}
    for char, group in rooms.items():
        pieces, cues, offset = [], {}, 0
        for word, (term, meaning, example) in group.items():
            clip = np.concatenate([silence(.10), voice[term], silence(.32), voice[meaning],
                                   silence(.32), voice[example], silence(.20)])
            end = offset + len(clip)
            cues[word] = [offset / RATE, end / RATE]
            pieces.append(clip)
            offset = end
        with tempfile.TemporaryDirectory(dir=dictionary) as stage:
            track = Path(stage) / 'track.mp3'
            encode(track, np.concatenate(pieces))
            digest = hashlib.sha256(track.read_bytes()).hexdigest()[:10]
            name = f'12-{ord(char):x}-{digest}.mp3'
            track.replace(dictionary / name)
        manifest[char] = {'file': name, 'terms': cues}
    with tempfile.NamedTemporaryFile('w', dir=dictionary, encoding='utf8', delete=False) as tmp:
        json.dump(manifest, tmp, ensure_ascii=False, indent=1)
        tmp.write('\n')
    index = Path(tmp.name)
    index.chmod(0o644)
    index.replace(dictionary / '12.json')


def build_notes(cache, output, offline):
    script = """global.window=global;require('./lesson12-notes-data.js');require('./lesson12-reader-data.js');
console.log(JSON.stringify([lesson12NotesData,lesson12ReaderData.idioms]));"""
    notes, idioms = json.loads(subprocess.check_output(['node', '-e', script], cwd=ROOT))
    cards = {}
    for key, card in notes.items():
        for i, page in enumerate(card['pages'], 1):
            if page.get('guided'):
                continue  # These pages use their own prompt and full recording with subtitle timing.
            sentence = page.get('spokenText', page['text'])
            if card.get('reveal'):
                cards[f'{key}-{i}'] = [sentence]
            else:
                heading = card['word'] + '。' + page['label'] if i == 1 else page['label']
                cards[f'{key}-{i}'] = [heading, sentence]
    for idiom in idioms:
        cards[idiom['key']+'-meaning'] = [idiom['word'], idiom['meaning']]
        cards[idiom['key']+'-example'] = ['例句', idiom['example']]
    batches = list(cards.values())
    if not offline:
        asyncio.run(fetch_takes(cache, batches))
    voice = read_takes(cache, batches)
    audio = output / 'lesson12-reader-audio/hsiaochen'
    audio.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=audio) as staging:
        for key, parts in cards.items():
            if len(parts) == 1:
                clip = np.concatenate([voice[parts[0]], silence(.15)])
            else:
                heading, sentence = parts
                end = .10 if key.endswith('-example') else .40
                clip = np.concatenate([silence(.08), voice[heading], silence(.55), voice[sentence], silence(end)])
            encode(Path(staging) / (key + '.mp3'), clip)
        for recording in Path(staging).glob('*.mp3'):
            recording.replace(audio / recording.name)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cache', type=Path, required=True)
    parser.add_argument('--output', type=Path, default=ROOT)
    parser.add_argument('--offline', action='store_true', help='Only use existing local takes')
    parser.add_argument('--notes', action='store_true', help='Only build supplementary reader and map notes')
    args = parser.parse_args()
    if args.notes:
        build_notes(args.cache, args.output, args.offline)
    else:
        reader, rooms = lesson()
        batches = list(batch_texts(reader, rooms))
        if not args.offline:
            asyncio.run(fetch_takes(args.cache, batches))
        pack(read_takes(args.cache, batches), reader, rooms, args.output)
