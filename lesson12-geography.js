(() => {
  'use strict';

  const assets = 'lesson12-art/geography/';
  const neighbors = [
    // Label centers and geographic anchors are separate so small countries remain legible.
    { name: '丹麥', landmark: '新港彩色屋', icon: 'denmark', label: [562, 58], place: [12.59, 55.68] },
    { name: '波蘭', landmark: '瓦維爾龍', icon: 'poland', label: [901, 201], place: [19.93, 50.05] },
    { name: '捷克', landmark: '布拉格天文鐘', icon: 'czechia', label: [826, 331], place: [14.42, 50.09] },
    { name: '奧地利', landmark: '維也納摩天輪', icon: 'austria', label: [780, 478], place: [16.40, 48.22] },
    { name: '瑞士', landmark: '馬特洪峰', icon: 'switzerland', label: [500, 508], place: [7.66, 45.98] },
    { name: '法國', landmark: '艾菲爾鐵塔', icon: 'france', label: [245, 426], place: [2.29, 48.86] },
    { name: '盧森堡', landmark: '維安登城堡', icon: 'luxembourg', label: [383, 366], place: [6.20, 49.94] },
    { name: '比利時', landmark: '原子球塔', icon: 'belgium', label: [315, 246], place: [4.34, 50.89] },
    { name: '荷蘭', landmark: '風車', icon: 'netherlands', label: [393, 130], place: [4.63, 51.88] }
  ];
  const cities = [
    { name: '柏林', key: 'berlin', landmark: '布蘭登堡門', label: [880, 180], place: [13.405, 52.52] },
    { name: '漢堡', key: 'hamburg', landmark: '易北愛樂廳', label: [414, 94], place: [9.994, 53.55] },
    { name: '科隆', key: 'cologne', landmark: '科隆大教堂', label: [302, 323], place: [6.96, 50.94] },
    { name: '慕尼黑', key: 'munich', landmark: '聖母教堂', label: [861, 469], place: [11.58, 48.14] }
  ];
  const stages = { flight: '基隆飛往德國', europe: '德國和九個鄰國', germany: '走進德國' };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = null;
  let flightMuted = false;

  const world = ([lon, lat]) => [(lon + 13) * 10, (75 - lat) * 12];
  const europe = ([lon, lat]) => [600 + (lon - 10.4) * 31, 288 + (51.2 - lat) * 47];
  const national = ([lon, lat]) => [590 + (lon - 10.45) * 47, 295 + (51.18 - lat) * 70];
  const pointStyle = ([x, y]) => `left:${x / 12}%;top:${y / 5.8}%`;
  const svg = (content, extra = '') => `<svg viewBox="0 0 1200 580" aria-hidden="true" ${extra}>${content}</svg>`;
  const stamp = (key) => {
    const use = (id, cls = '') => `<use class="${cls}" href="${assets}landmarks.svg#${id}"/>`;
    const movingPart = { netherlands: 'wind-blades', austria: 'wheel' }[key];
    return `<svg class="atlas-stamp ${key}" viewBox="0 0 100 68" aria-hidden="true" fill="none">${use(key)}${movingPart ? use(movingPart, movingPart) : ''}</svg>`;
  };

  function markerLines(points, project) {
    return points.map(({label: [lx, ly], place, key}) => {
      const [x, y] = project(place);
      return `<path class="atlas-leader" d="M${x},${y} L${lx},${ly}"/><circle class="atlas-pin ${key === 'berlin' ? 'capital' : ''}" cx="${x}" cy="${y}" r="${key === 'berlin' ? 6 : 3.8}"/>`;
    }).join('');
  }

  function compass() {
    return `<g class="atlas-compass" transform="translate(83,72)"><circle r="25"/><path d="m0-25 7 25-7 25-7-25z"/><path d="m-24 0 24-6 24 6-24 6z"/><path class="atlas-north" d="M0-25 7 0 0-4z"/><text y="-34" text-anchor="middle">北</text></g>`;
  }

  function northSeaLabels() {
    return '<g class="atlas-sea"><text x="406" y="78">北海</text><text x="745" y="76">波羅的海</text></g>';
  }

  function countryView() {
    const base = `<image width="1200" height="580" href="${assets}germany.svg"/>${compass()}${markerLines(cities, national)}`;
    const markers = cities.map(({name, key, landmark, label}) => `<button type="button" class="atlas-city" data-info="${key}" style="${pointStyle(label)}" aria-label="${name}${key === 'berlin' ? '，德國首都' : ''}簡介">${stamp(key)}<span>${key === 'berlin' ? '<small>首都</small>' : ''}${name}</span><em>${landmark}</em></button>`).join('');
    return `${svg(base, 'class="atlas-base"')}<button type="button" style="${pointStyle([608, 300])}" class="atlas-germany-name" data-info="germany" aria-label="德國簡介">德國</button>${markers}`;
  }

  function europeanView(arriving) {
    const [x, y] = europe(cities[0].place);
    const plane = arriving ? `<g transform="translate(${x},${y})"><g class="atlas-landing"><image x="-56" y="-53" width="105" height="60" href="${assets}airplane.png"/></g></g>` : '';
    const base = `<image width="1200" height="580" href="${assets}europe.svg"/>${northSeaLabels()}${markerLines(neighbors, europe)}${compass()}`;
    const markers = neighbors.map(({name, landmark, icon, label}, i) => `<div class="atlas-neighbor" style="${pointStyle(label)};--atlas-delay:${i * -.38}s">${stamp(icon)}<strong>${name}</strong><small>${landmark}</small></div>`).join('');
    return `${svg(base, 'class="atlas-base"')}${markers}<button type="button" class="atlas-region-country" data-stage="germany" style="${pointStyle([610,285])}">德國</button>${arriving ? svg(plane, 'class="atlas-plane-overlay"') : ''}`;
  }

  // Interpolate the shortest arc on the globe. Coordinates here and on the maps
  // use the same equirectangular projection, including the two endpoint labels.
  const departure = [121.745, 25.132];
  const destination = cities[0].place;
  function greatCircle(from, to, t) {
    const rad = Math.PI / 180;
    const sphere = ([x,y]) => [Math.cos(y*rad)*Math.cos(x*rad), Math.cos(y*rad)*Math.sin(x*rad), Math.sin(y*rad)];
    const a = sphere(from), b = sphere(to);
    const omega = Math.acos(a.reduce((v, n, i) => v + n * b[i], 0));
    const first = Math.sin((1 - t) * omega), last = Math.sin(t * omega);
    const [x, y, z] = a.map((n, i) => (first * n + last * b[i]) / Math.sin(omega));
    return world([Math.atan2(y, x) / rad, Math.atan2(z, Math.hypot(x, y)) / rad]);
  }
  const route = Array.from({ length: 121 }, (_,i) => greatCircle(departure, destination, i/120));
  const routeSteps = route.map(([x,y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`);

  function flightView() {
    const labels = [ ['臺灣',121,23.6], ['中國',102,34], ['蒙古',103,47], ['俄羅斯',78,61], ['德國',10.4,50], ['哈薩克',64,48] ].map(([s,x,y]) => {
      const [px,py] = world([x,y]);return `<text x="${px}" y="${py}">${s}</text>`;
    }).join('');
    const ports = [ [departure, '基隆'], [destination, '柏林'] ].map(([coord, label]) => {
      const [x, y] = world(coord);
      return `<g transform="translate(${x},${y})"><g class="atlas-airport"><circle r="5"/><text y="22">${label}</text></g></g>`;
    }).join('');
    return svg(`<image href="${assets}eurasia.svg" width="1600" height="780"/><g class="atlas-world-label">${labels}</g><path class="atlas-trail" d="" stroke-dasharray="7 6"/>${ports}<g class="atlas-aircraft"><image x="-55" y="-56" width="110" height="63" href="${assets}airplane.png"/></g>`, 'class="atlas-flight-map"');
  }

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const smooth = v => v*v*(3-2*v);
  function animateFlight(session) {
    const map = session.sheet.querySelector('.atlas-flight-map');
    const trail = map.querySelector('.atlas-trail');
    const aircraft = map.querySelector('.atlas-aircraft');
    const ports = map.querySelectorAll('.atlas-airport');
    const start = session.flightStartedAt;
    const begin = world(departure), end = world(destination);
    const wide = [ (begin[0]+end[0])/2, 315, 1470 ];
    const near = [begin[0]-26, begin[1]-20, 260], approach = [end[0]+44, end[1]-18, 460];
    function frame(now) {
      if (active !== session || session.stage !== 'flight') return;
      if (session.hiddenAt !== null) {
        session.raf = requestAnimationFrame(frame);
        return;
      }
      const audio = session.audio;
      const elapsed = !audio.paused && audio.readyState >= 3 ? audio.currentTime * 1000 : now - session.flightStartedAt;
      const t = clamp(elapsed/9300, 0, 1);
      const distance = smooth(clamp((t-.08)/.87, 0, 1));
      const point = greatCircle(departure, destination, distance);
      const direction = greatCircle(departure, destination, Math.min(1, distance+.002));
      const tilt = distance>.997 ? 0 : clamp(Math.atan2(direction[1]-point[1],point[0]-direction[0])* -180/Math.PI,-18,18);
      const leaving = t < .62;
      const zoom = smooth(clamp(leaving ? (t-.06)/.36 : (t-.62)/.31,0,1));
      const camera = (leaving ? near : wide).map((v, i) => v + ((leaving ? wide : approach)[i]-v)*zoom);
      const [cx,cy,w] = camera, h=w*580/1200, scale=w/1200;
      map.setAttribute('viewBox',`${cx-w/2} ${cy-h/2} ${w} ${h}`);
      const traveled = routeSteps.slice(0, 1 + Math.floor(distance * (route.length - 1)));
      trail.setAttribute('d', `${traveled.join(' ')}L${point.join(',')}`);
      aircraft.setAttribute('transform',`translate(${point.join(',')}) scale(${scale}) rotate(${tilt})`);
      ports.forEach(port => port.setAttribute('transform',`scale(${scale})`));
      if (t === 1) selectStage(session, 'europe', true);
      else session.raf = requestAnimationFrame(frame);
    }
    frame(start);
  }

  function stopMotion(session) {
    cancelAnimationFrame(session.raf);
    clearTimeout(session.timer);
    session.nextStage = null;
  }

  function scheduleStage(session, stage, delay, arriving = false) {
    session.nextStage = {stage, arriving, due: performance.now() + delay};
    session.timer = setTimeout(() => selectStage(session, stage, arriving), delay);
  }

  function updateSoundButton(session) {
    const quiet = flightMuted || session.playbackBlocked;
    session.soundButton.setAttribute('aria-pressed', String(quiet));
    session.soundButton.textContent = quiet ? '飛行靜音' : '飛行有聲';
    session.soundButton.title = quiet ? '開啟音樂和螺旋槳聲' : '關閉音樂和螺旋槳聲';
    session.audio.muted = flightMuted;
  }

  function stopSound(session) {
    session.flightStartedAt = null;
    session.audio.pause();
    session.audio.currentTime = 0;
  }

  function playSound(session) {
    session.playbackBlocked = false;
    updateSoundButton(session);
    session.audio.play().catch(error => {
      if (error.name === 'AbortError' || session !== active || session.flightStartedAt === null) return;
      session.playbackBlocked = true;
      updateSoundButton(session);
    });
  }

  function selectStage(session, stage, arriving = false) {
    if (active !== session) return;
    window.lesson12Notes?.close(true);
    stopMotion(session);
    // Keep the propeller running during the automatic descent over Berlin.
    if (!arriving) stopSound(session);
    session.stage = stage;
    session.dialog.dataset.stage = stage;
    session.sheet.className = `atlas-sheet atlas-${stage}`;
    session.heading.textContent = stages[stage];
    session.nav.querySelectorAll('[data-stage]').forEach(button => {
      if (button.dataset.stage === stage) button.setAttribute('aria-current','step');
      else button.removeAttribute('aria-current');
    });
    if (stage === 'germany') {
      session.sheet.innerHTML = countryView();
      session.hint.textContent = '點選國名或城市，聽聽它的故事。';
    } else if (stage === 'europe') {
      session.sheet.innerHTML = europeanView(arriving);
      session.hint.textContent = arriving ? '飛抵柏林，即將放大德國。' : '點選德國，看看它的城市。';
      if (arriving) scheduleStage(session,'germany',6400);
    } else {
      session.sheet.innerHTML = flightView();
      session.hint.textContent = '從臺灣的基隆出發，向西北飛往歐洲。';
      session.flightStartedAt = performance.now();
      playSound(session);
      if (reducedMotion.matches) {
        const map = session.sheet.querySelector('.atlas-flight-map');
        map.setAttribute('viewBox','30 10 1480 715');
        map.querySelector('.atlas-trail').setAttribute('d',routeSteps.join(' '));
        map.querySelector('.atlas-aircraft').setAttribute('transform',`translate(${world(departure).join(',')})`);
        scheduleStage(session,'europe',9300,true);
      }
      else animateFlight(session);
    }
  }

  function close(immediate = true) {
    if (!active) return;
    const session = active;
    active = null;
    stopMotion(session);
    stopSound(session);
    document.removeEventListener('visibilitychange',session.onVisibility);
    session.audio.removeAttribute('src');
    session.audio.load();
    window.lesson12Notes?.close(true);
    if (session.dialog.open) session.dialog.close();
    session.dialog.remove();
    if (session.opener?.isConnected) session.opener.focus({ preventScroll: true });
  }

  function open(opener, onInfo) {
    if (active) close();
    const dialog = document.createElement('dialog');
    dialog.className = 'lesson12-atlas-dialog';
    dialog.setAttribute('aria-labelledby','lesson12-atlas-heading');
    dialog.innerHTML = `<div class="atlas-layout"><header class="atlas-header"><div class="atlas-header-symbol" aria-hidden="true">✥</div><div><p>第十二課・地理</p><h2 id="lesson12-atlas-heading" aria-live="polite"></h2></div><button type="button" data-sound aria-label="飛行靜音"></button><button type="button" data-close aria-label="關閉地圖">×</button></header><div class="atlas-viewport"><div class="atlas-sheet"></div></div><footer class="atlas-footer"><span class="atlas-hint" role="status"></span><nav aria-label="地圖畫面"><button type="button" data-stage="flight">重飛航線</button><button type="button" data-stage="europe">歐洲鄰國</button><button type="button" data-stage="germany">德國地圖</button></nav></footer></div><audio class="atlas-soundtrack" src="${assets}flight-soundtrack.mp3" preload="auto"></audio>`;
    (document.querySelector('#app') || document.body).append(dialog);
    const session = { dialog, opener, heading: dialog.querySelector('h2'), sheet: dialog.querySelector('.atlas-sheet'), hint: dialog.querySelector('.atlas-hint'), nav: dialog.querySelector('nav'), soundButton: dialog.querySelector('[data-sound]'), audio: dialog.querySelector('.atlas-soundtrack'), flightStartedAt: null, hiddenAt: null };
    active = session;
    updateSoundButton(session);
    session.onVisibility = () => {
      if (document.hidden) {
        if (session.hiddenAt !== null) return;
        session.hiddenAt = performance.now();
        session.dialog.classList.add('atlas-suspended');
        session.audio.pause();
        clearTimeout(session.timer);
      } else if (session.hiddenAt !== null) {
        const pausedAt = session.hiddenAt;
        session.hiddenAt = null;
        session.dialog.classList.remove('atlas-suspended');
        if (session.flightStartedAt !== null) {
          session.flightStartedAt += performance.now() - pausedAt;
          if (!session.audio.ended && !session.playbackBlocked) playSound(session);
        }
        if (session.nextStage) {
          const {stage, arriving, due} = session.nextStage;
          scheduleStage(session, stage, Math.max(0, due - pausedAt), arriving);
        }
      }
    };
    document.addEventListener('visibilitychange', session.onVisibility);
    dialog.addEventListener('cancel', event => {
      event.preventDefault();
      if (dialog.querySelector('.l12-note-panel:not([inert])')) window.lesson12Notes?.close();
      else close();
    });
    dialog.addEventListener('close', () => { if (active === session) close(); });
    dialog.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (event.target === dialog || button?.hasAttribute('data-close')) return close();
      if (button === session.soundButton) {
        flightMuted = !(flightMuted || session.playbackBlocked);
        if (!flightMuted && session.flightStartedAt !== null && !session.audio.ended) playSound(session);
        else updateSoundButton(session);
        return;
      }
      if (button?.dataset.stage) {
        const fromSheet = session.sheet.contains(button);
        selectStage(session, button.dataset.stage);
        if (fromSheet) session.sheet.querySelector('[data-info="germany"]')?.focus();
      }
      if (button?.dataset.info) {
        stopSound(session);
        (onInfo || window.lesson12Notes?.open)?.(button, button.dataset.info);
      }
    });
    dialog.showModal();
    selectStage(session, reducedMotion.matches ? 'germany' : 'flight');
    dialog.querySelector('[data-close]').focus({ preventScroll: true });
  }
  window.lesson12Geography = { open, close };
})();
