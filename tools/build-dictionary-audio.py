"""Generate the classroom's Taiwanese Mandarin female recordings from the lesson's reviewed Zhuyin.

Install numpy, onnxruntime and imageio-ffmpeg. Run from the repository with e.g.
python tools/build-dictionary-audio.py 10 11. For lesson 11, use --reader for the numbered
word cards or --reader-extras for the highlighted reading notes.
Models and intermediate clips stay outside the site.
Voice: Xinran, PrimeTTS v2, https://huggingface.co/Luigi/PrimeTTS (Apache-2.0).
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import subprocess
import tempfile
import urllib.request

import imageio_ffmpeg
import numpy as np
import onnxruntime as ort


ROOT = Path(__file__).resolve().parents[1]
REVISION = '7c47a46121d7006b2fc3cf7c49349fe5a86a9c5d'
MODEL_ROOT = 'https://huggingface.co/Luigi/PrimeTTS/resolve/' + REVISION
RATE = 16000
TONES = {'ˊ': 2, 'ˇ': 3, 'ˋ': 4, '˙': 5}
PUNCTUATION = {'，': ',', '、': ',', '；': ',', '：': ',', '。': '.', '！': '!', '？': '?', '…': '…'}


def model_asset(cache, filename, remote):
    target = cache / filename
    if not target.exists():
        with tempfile.NamedTemporaryFile(dir=cache, delete=False) as tmp:
            urllib.request.urlretrieve(MODEL_ROOT + '/' + remote, tmp.name)
        os.replace(tmp.name, target)
    return target


class Narrator:
    def __init__(self, cache):
        self.cache = cache
        symbols = json.loads(model_asset(cache, 'symbols.json', 'symbol_table.json').read_text())['symbols']
        self.symbols = {symbol: index for index, symbol in enumerate(symbols)}
        model = model_asset(cache, 'voice.onnx', 'v2_mbistft_16k/primetts_v2_xinran.onnx')
        options = ort.SessionOptions()
        options.intra_op_num_threads = 3
        self.model = ort.InferenceSession(str(model), options, providers=['CPUExecutionProvider'])
        (cache / 'clips').mkdir(exist_ok=True)

    def sentence(self, text, pronunciation):
        key = hashlib.sha256((REVISION + ':v1:' + text + ':' + pronunciation).encode()).hexdigest()
        cached = self.cache / 'clips' / (key + '.pcm')
        if cached.exists():
            return np.fromfile(cached, dtype='<i2')
        sounds = iter(pronunciation.split())
        phones, tones = [], []
        for char in text:
            if char in PUNCTUATION:
                phones.append(self.symbols[PUNCTUATION[char]])
                tones.append(0)
            elif '\u3400' <= char <= '\u9fff' or '\U00020000' <= char <= '\U000323af':
                syllable = next(sounds, None)
                if not syllable:
                    raise ValueError(f'Missing Zhuyin at {char} in {text}')
                tone = next((TONES[s] for s in syllable if s in TONES), 1)
                units = [s for s in syllable if s not in TONES]
                if len(units) == 1 and units[0] in 'ㄓㄔㄕㄖㄗㄘㄙ':
                    units.append('ㄭ')
                phones.extend(self.symbols[unit] for unit in units)
                tones.extend([tone] * len(units))
            elif char not in '「」『』（）《》〈〉． ':
                raise ValueError(f'Unsupported spoken character {char} in {text}')
        if next(sounds, None) is not None:
            raise ValueError(f'Extra Zhuyin after {text}')
        # PrimeTTS uses a blank before and after each phoneme.
        def blanks(values):
            out = np.zeros((1, 2 * len(values) + 1), dtype=np.int64)
            out[0, 1::2] = values
            return out
        inputs = {'x': blanks(phones), 'tone': blanks(tones), 'lang': blanks([0] * len(phones)),
                  'x_lengths': np.array([2 * len(phones) + 1], np.int64),
                  'noise_scale': np.array([0.60], np.float32), 'length_scale': np.array([1.15], np.float32)}
        wave = self.model.run(None, inputs)[0].reshape(-1)
        if not len(wave) or not np.isfinite(wave).all() or np.abs(wave).max() < 0.02:
            raise ValueError(f'Silent or invalid synthesis for {text}')
        # Match classroom volume between headings, explanations and examples.
        rms = np.sqrt(np.mean(wave ** 2))
        gain = min(0.90 / np.abs(wave).max(), 0.115 / max(rms, 0.001))
        clip = np.rint(wave * gain * 32767).astype('<i2')
        clip.tofile(cached)
        return clip

    def recording(self, term, entry):
        parts = [
            self.sentence(term, entry['termSounds']),
            self.sentence(entry['meaning'], entry['meaningSounds']),
            self.sentence(entry['example'], entry['exampleSounds']),
        ]
        pieces = [np.zeros(int(0.12 * RATE), '<i2')]
        for part in parts:
            pieces.extend([part, np.zeros(int(0.35 * RATE), '<i2')])
        return np.concatenate(pieces)


def load_lesson(number):
    script = """global.window = global;
const number = process.argv[1];
require('./lesson' + number + '-dictionary-examples.js');
process.stdout.write(JSON.stringify(global['lesson' + number + 'DictionaryExamples']));
"""
    return json.loads(subprocess.check_output(['node', '-e', script, str(number)], cwd=ROOT))


def encode_mp3(path, clip):
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), '-hide_banner', '-loglevel', 'error', '-y',
                    '-f', 's16le', '-ar', str(RATE), '-ac', '1', '-i', '-', '-codec:a', 'libmp3lame',
                    '-b:a', '40k', '-threads', '1', str(path)], input=clip.tobytes(), check=True)


def write_reader_page(narrator, destination, filename, title, title_sound, text, reading, last):
    pause = np.zeros(round(0.6 * RATE), dtype='<i2')
    lead = np.zeros(round(0.08 * RATE), dtype='<i2')
    audio = np.concatenate([lead, narrator.sentence(title, title_sound), pause,
                            narrator.sentence(text, reading), lead if last else pause])
    with tempfile.NamedTemporaryFile(suffix='.mp3', dir=destination, delete=False) as tmp:
        path = Path(tmp.name)
    try:
        encode_mp3(path, audio)
        path.chmod(0o644)
        os.replace(path, destination / filename)
    finally:
        path.unlink(missing_ok=True)


def build_reader_words(narrator, destination):
    script = """global.window = global;
require('./lesson11-reader.js');
require('./lesson11-reader-pronunciation.js');
console.log(JSON.stringify(lesson11Reader.terms.map(([, , word, sound, meaning, example]) =>
    ({word, sound, meaning, example, readings: lesson11ReaderPronunciation[word]}))));
"""
    entries = json.loads(subprocess.check_output(['node', '-e', script], cwd=ROOT))
    for index, entry in enumerate(entries, start=1):
        for page, title, sound in [('meaning', entry['word'], entry['sound']), ('example', '例句', 'ㄌㄧˋ ㄐㄩˋ')]:
            write_reader_page(narrator, destination, f'{index:02}-{page}.mp3', title, sound,
                              entry[page], entry['readings'][page], last=page == 'example')
        print(f"{index:02} {entry['word']}", flush=True)


def build_reader_extras(narrator, destination):
    script = """global.window = global;
require('./lesson11-reader-extras.js');
process.stdout.write(JSON.stringify(lesson11ReaderExtras));"""
    entries = json.loads(subprocess.check_output(['node', '-e', script], cwd=ROOT))
    for entry in entries:
        for index, page in enumerate(entry['pages'], start=1):
            title, sound = (entry['word'], entry['sound']) if index == 1 else (page['label'], page['headingSound'])
            write_reader_page(narrator, destination, f"{entry['id']}-{index}.mp3", title, sound,
                              page['text'], page['reading'], last=index == len(entry['pages']))
        print(f"{entry['id']} {len(entry['pages'])} pages", flush=True)


def build_lesson(narrator, number, groups, destination):
    manifest = {}
    for char, words in groups.items():
        clips, cues, offset = [], {}, 0
        for term, entry in words.items():
            clip = narrator.recording(term, entry)
            end = offset + len(clip)
            cues[term] = [offset / RATE, end / RATE]
            clips.append(clip)
            offset = end
        if not clips:
            continue
        with tempfile.NamedTemporaryFile(suffix='.mp3', dir=destination, delete=False) as tmp:
            path = Path(tmp.name)
        try:
            encode_mp3(path, np.concatenate(clips))
            fingerprint = hashlib.sha256(path.read_bytes()).hexdigest()[:10]
            name = f'{number}-{ord(char):x}-{fingerprint}.mp3'
            path.chmod(0o644)
            os.replace(path, destination / name)
        finally:
            path.unlink(missing_ok=True)
        manifest[char] = {'file': name, 'terms': cues}
        print(f'{number} {char} {len(cues)}', flush=True)
    filename = destination / f'{number}.json'
    with tempfile.NamedTemporaryFile('w', encoding='utf-8', dir=destination, delete=False) as tmp:
        json.dump(manifest, tmp, ensure_ascii=False, indent=1)
        tmp.write('\n')
    os.chmod(tmp.name, 0o644)
    os.replace(tmp.name, filename)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('lessons', type=int, nargs='+')
    parser.add_argument('--cache', type=Path, default=Path.home() / '.cache/classroom-dictionary-audio' / REVISION)
    reader_modes = parser.add_mutually_exclusive_group()
    reader_modes.add_argument('--reader', action='store_true', help='Build the two-page vocabulary recordings for lesson 11')
    reader_modes.add_argument('--reader-extras', action='store_true', help='Build the highlighted reading notes for lesson 11')
    parser.add_argument('--output', type=Path)
    args = parser.parse_args()
    if 12 in args.lessons:
        parser.error('For lesson 12 use tools/build-lesson12-audio.py for HsiaoChen (zh-TW).')
    is_reader = args.reader or args.reader_extras
    if is_reader and args.lessons != [11]:
        parser.error('Reader audio is available for lesson 11')
    if args.output is None:
        args.output = ROOT / ('lesson11-reader-audio' if is_reader else 'dictionary-audio')
    args.cache.mkdir(parents=True, exist_ok=True)
    args.output.mkdir(parents=True, exist_ok=True)
    narrator = Narrator(args.cache)
    if args.reader:
        build_reader_words(narrator, args.output)
    elif args.reader_extras:
        build_reader_extras(narrator, args.output)
    else:
        for number in args.lessons:
            build_lesson(narrator, number, load_lesson(number), args.output)
