// Lesson manifests map each word to its own interval in the character's recording.
window.classroomDictionaryAudio = (() => {
  'use strict';
  const preference = 'classroom-dictionary-female-read-aloud';
  const manifests = new Map();
  let enabled = false;
  let status = 'idle';
  let current = null;
  let generation = 0;
  let context;
  let source;
  let track;

  try { enabled = localStorage.getItem(preference) === 'on'; } catch {}

  function notify(next) {
    status = next;
    window.dispatchEvent(new Event('classroom-dictionary-audio-change'));
  }
  function stop() {
    generation++;
    if (source) {
      source.onended = null;
      source.stop();
      source.disconnect();
      source = null;
    }
    notify('idle');
  }
  async function read(url, responseType, options) {
    const response = await fetch(url, options);
    if (!response.ok) throw Error('Missing dictionary audio: ' + response.status);
    return response[responseType]();
  }
  function manifest(lesson) {
    if (!manifests.has(lesson)) {
      // Revalidate the lesson index once on a fresh page. Tracks have content-hashed filenames.
      const request = read('dictionary-audio/' + encodeURIComponent(lesson) + '.json', 'json', {cache:'no-cache'})
        .catch(error => { manifests.delete(lesson); throw error; });
      manifests.set(lesson, request);
    }
    return manifests.get(lesson);
  }
  function loadTrack(file) {
    if (track?.file !== file) {
      const request = read('dictionary-audio/' + encodeURIComponent(file), 'arrayBuffer')
        .then(bytes => context.decodeAudioData(bytes))
        .catch(error => { if (track?.file === file) track = null; throw error; });
      track = {file, request};
    }
    return track.request;
  }
  async function play() {
    stop();
    if (!enabled || !current) return;
    const id = generation;
    // Resume inside the click handler, before starting network work. Browsers
    // can leave this promise pending until the next gesture on a direct link.
    let prompt;
    try {
      context ||= new (window.AudioContext || window.webkitAudioContext)();
      const resume = new Promise((resolve, reject) => {
        context.resume().then(() => resolve(true), reject);
        if (context.state !== 'running') {
          prompt = setTimeout(() => resolve(context.state === 'running'), 450);
        }
      });
      const {lesson, char, term} = current;
      const decode = manifest(lesson).then(index => {
        if (id !== generation) return;
        const group = index[char];
        const clip = group?.terms[term];
        if (!clip) throw Error('Missing example recording');
        return loadTrack(group.file).then(buffer => ({buffer, clip}));
      });
      const [permitted, recording] = await Promise.all([resume, decode]);
      if (id !== generation) return;
      if (!permitted || context.state !== 'running') {
        notify('blocked');
        return;
      }
      const {buffer, clip: [start, end]} = recording;
      source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(context.destination);
      source.onended = () => {
        if (id !== generation) return;
        source.disconnect();
        source = null;
        notify('idle');
      };
      source.start(0, start, end - start);
      notify('playing');
    } catch (error) {
      if (id === generation) notify(error.name === 'NotAllowedError' ? 'blocked' : 'error');
    } finally {
      clearTimeout(prompt);
    }
  }
  function apply(next) {
    enabled = next;
    if (enabled) play();
    else stop();
  }
  window.addEventListener('storage', event => {
    if (event.key === preference || event.key === null) apply(event.newValue === 'on');
  });
  window.addEventListener('pagehide', () => { current = null; stop(); });

  return {
    get enabled() { return enabled; },
    get state() { return status; },
    open(entry) { current = entry; return play(); },
    close() { current = null; stop(); },
    toggle() {
      const next = !enabled;
      try { localStorage.setItem(preference, next ? 'on' : 'off'); } catch {}
      apply(next);
    },
    replay: play
  };
})();
