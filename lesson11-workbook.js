(() => {
  'use strict';

  const pages = window.lesson11WorkbookPages = [];
  const revealed = new Set();
  const routeFor = (page, index) => 'lesson11-workbook-' + page.page + '-' + (index + 1);

  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  // Each rectangle uses pixels in the student sheet. The matching answer crop
  // and its touch target share those coordinates even when the sheet is enlarged.
  function artwork(node, page, box, key) {
    const [x, y, width, height] = box;
    const position = (start, full, crop) => full === crop ? '0%' : 100 * start / (full - crop) + '%';
    node.style.backgroundImage = 'url("lesson11-workbook/p' + page.page + (key ? '-key' : '') + '.webp")';
    node.style.backgroundSize = (100 * page.width / width) + '% ' + (100 * page.height / height) + '%';
    node.style.backgroundPosition = position(x, page.width, width) + ' ' + position(y, page.height, height);
  }

  function overlap(box, panel) {
    const left = Math.max(box[0], panel[0]);
    const top = Math.max(box[1], panel[1]);
    const width = Math.min(box[0] + box[2], panel[0] + panel[2]) - left;
    const height = Math.min(box[1] + box[3], panel[1] + panel[3]) - top;
    return width > 0 && height > 0 ? [left, top, width, height] : null;
  }

  function position(node, [x, y, width, height], [left, top, panelWidth, panelHeight]) {
    node.style.left = (100 * (x - left) / panelWidth) + '%';
    node.style.top = (100 * (y - top) / panelHeight) + '%';
    node.style.width = (100 * width / panelWidth) + '%';
    node.style.height = (100 * height / panelHeight) + '%';
  }

  function render(app, route) {
    const original = route.endsWith('-original');
    const teachingRoute = route.replace(/-original$/, '');
    const page = pages.find(item => item.slides.some((slide, index) => routeFor(item, index) === teachingRoute));
    const index = page.slides.findIndex((slide, i) => routeFor(page, i) === teachingRoute);
    const slide = original ? {
      title: page.title,
      panels: [{box: [0, 0, page.width, page.height], alt: '第 ' + page.page + ' 頁原頁，' + page.title}]
    } : page.slides[index];
    const pageKey = 'workbook-' + page.page + '-';
    app.innerHTML = `<section class="l11-workbook" aria-label="習作">
      <div class="wb-heading"><div class="wb-title"><span>習作</span><h1></h1></div>
        <nav class="wb-pages" aria-label="依習作頁碼跳頁"></nav></div>
      <div class="wb-viewport"><div class="wb-strip"></div></div>
      <div class="wb-tools">
        <span class="wb-folio"></span><span class="wb-hint"></span>
        <a class="wb-original"></a>
        <button type="button" class="wb-zoom" aria-pressed="false">放大題目</button>
        <button type="button" class="wb-close-answers">收起本頁答案</button>
      </div></section>`;
    const root = app.firstElementChild;
    root.querySelector('h1').textContent = slide.title;
    const nav = root.querySelector('.wb-pages');
    for (const item of pages) {
      const link = element('a', '', String(item.page));
      link.href = '#' + routeFor(item, 0);
      link.setAttribute('aria-label', '習作第' + item.page + '頁，' + item.title);
      if (item === page) link.setAttribute('aria-current', 'page');
      nav.append(link);
    }
    root.querySelector('.wb-folio').textContent = '第 ' + page.page + ' 頁　' + (original ? '原頁' : (index + 1) + ' / ' + page.slides.length);
    const originalLink = root.querySelector('.wb-original');
    originalLink.href = '#' + teachingRoute + (original ? '' : '-original');
    originalLink.textContent = original ? '返回分題' : '看原頁';
    const viewport = root.querySelector('.wb-viewport');
    const strip = root.querySelector('.wb-strip');
    strip.dataset.inkPage = original ? pageKey + 'original' : teachingRoute.slice('lesson11-'.length);
    const stack = slide.layout === 'stack';
    strip.classList.toggle('wb-stack', stack);
    const reset = root.querySelector('.wb-close-answers');
    const zoom = root.querySelector('.wb-zoom');
    const layers = [], buttons = [];
    const panels = slide.panels.map((part, n) => {
      const panel = element('div', 'wb-panel');
      panel.dataset.inkBlock = 'b' + (n + 1);
      panel.setAttribute('role', 'group');
      panel.setAttribute('aria-label', part.alt);
      artwork(panel, page, part.box, false);
      strip.append(panel);
      page.answers.forEach((answer, a) => {
        const id = pageKey + a;
        const boxes = answer.boxes || [answer.box];
        for (const box of boxes) {
          const crop = overlap(box, part.box);
          if (!crop) continue;
          const layer = element('span', 'wb-answer');
          layer.setAttribute('aria-hidden', 'true');
          position(layer, crop, part.box);
          artwork(layer, page, crop, true);
          panel.append(layer);
          layers.push({layer, id});
        }
        const hits = answer.hits || (answer.hit ? [answer.hit] : boxes);
        for (const box of hits) {
          const crop = overlap(box, part.box);
          if (!crop) continue;
          const button = element('button', 'wb-hit');
          button.type = 'button';
          position(button, crop, part.box);
          button.onclick = () => {
            if (revealed.has(id)) revealed.delete(id);
            else revealed.add(id);
            syncAnswers();
          };
          panel.append(button);
          buttons.push({button, answer, id});
        }
      });
      return panel;
    });
    function syncAnswers() {
      for (const {layer, id} of layers) layer.hidden = !revealed.has(id);
      for (const {button, answer, id} of buttons) {
        const open = revealed.has(id);
        button.setAttribute('aria-pressed', String(open));
        button.setAttribute('aria-label', open ? answer.label + '，' + answer.text + '，點選收起' : '顯示' + answer.label);
      }
      reset.disabled = !page.answers.some((answer, i) => revealed.has(pageKey + i));
    }
    reset.hidden = !page.answers.length;
    reset.onclick = () => {
      page.answers.forEach((answer, i) => revealed.delete(pageKey + i));
      syncAnswers();
    };
    root.querySelector('.wb-hint').textContent = buttons.length ? '點空格看答案，再點一次收起' : '';
    syncAnswers();

    const gap = 12;
    // Most cards fit each crop to the row. Reflowed reading columns must keep
    // the same character size, including a shorter column at the end of a line.
    const nativeSizes = slide.panels.map(({box, scale = 1}) => {
      if (!slide.sameScale) scale /= stack ? box[2] : box[3];
      return {width: box[2] * scale, height: box[3] * scale};
    });
    const widths = nativeSizes.map(size => size.width);
    const heights = nativeSizes.map(size => size.height);
    const sum = list => list.reduce((total, n) => total + n, 0);
    const naturalWidth = stack ? Math.max(...widths) : sum(widths);
    const naturalHeight = stack ? sum(heights) : Math.max(...heights);
    let enlarged = false;
    function fit() {
      const width = viewport.clientWidth, height = viewport.clientHeight;
      if (!width || !height) return;
      const gaps = (panels.length - 1) * gap;
      const scale = Math.min((width - (stack ? 0 : gaps)) / naturalWidth,
        (height - (stack ? gaps : 0)) / naturalHeight) * (enlarged ? 1.7 : 1);
      panels.forEach((panel, i) => {
        panel.style.width = (widths[i] * scale) + 'px';
        panel.style.height = (heights[i] * scale) + 'px';
      });
    }
    zoom.onclick = () => {
      enlarged = !enlarged;
      zoom.setAttribute('aria-pressed', String(enlarged));
      zoom.textContent = enlarged ? '還原大小' : '放大題目';
      fit();
      viewport.scrollTo(viewport.scrollWidth - viewport.clientWidth, 0);
    };
    const observer = new ResizeObserver(fit);
    observer.observe(viewport);
    fit();
    return () => {
      observer.disconnect();
      if (!location.hash.startsWith('#lesson11-workbook')) revealed.clear();
    };
  }

  window.lesson11Workbook = {
    render,
    get routes() { return pages.flatMap(page => page.slides.map((slide, i) => routeFor(page, i))); }
  };
})();
