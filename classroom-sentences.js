/* Shared projection layouts for the unit’s phrase and sentence practice.
   Buttons use the reveal controls in lesson10-sentence-reveal.js. */
(() => {
'use strict';
const escape = value => String(value).replace(/[&<>"']/g, char=>({
 '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
})[char]);
const pageNumbers = citation => escape(citation).replace(/\d+/g, digits=>`<span>${digits}</span>`);
function phrase({quote,citation,pattern,examples,more,stages}) {
 return `<section class="sentence-practice" aria-label="造句練習">
  <div class="sentence-practice-board">
   <section class="sentence-practice-panel sentence-source">
    <h2>短語練習</h2>
    <div class="sentence-source-line"><p class="sentence-quote">${escape(quote)}</p>
    <p class="sentence-citation">${pageNumbers(citation)}</p></div>
   </section>
   <section class="sentence-practice-panel sentence-reveal-panel">
    <div class="sentence-heading">
     <h2>詞性組成</h2>
     <button type="button" class="sentence-reveal" data-pattern-move="1" aria-controls="sentence-pattern" aria-label="顯示下一組詞性" title="顯示下一組詞性">＋</button>
     <button type="button" class="sentence-reveal" data-pattern-move="-1" aria-controls="sentence-pattern" aria-label="收回一組詞性" title="收回一組詞性" disabled>−</button>
    </div>
    <div class="sentence-pattern" id="sentence-pattern" aria-live="polite">
     ${pattern.map(([role,word],index)=>
      `<div class="sentence-pattern-step" data-reveal-step hidden>
       <p class="sentence-role">${escape(role)}</p><p>${escape(word)}</p>
       ${index<pattern.length-1?'<span>＋</span><span>＋</span>':''}
      </div>`).join('')}
    </div>
   </section>
   <section class="sentence-practice-panel sentence-reveal-panel">
    <div class="sentence-heading">
     <h2>例句</h2>
     ${examples.map((_,i)=>`<button type="button" class="sentence-reveal" data-example="${i+1}" aria-controls="sentence-examples" aria-pressed="false" aria-label="例句${i+1}">${i+1}</button>`).join('')}
     <button type="button" class="sentence-reveal sentence-other" data-other aria-controls="sentence-other">其它</button>
    </div>
    <div class="sentence-examples" id="sentence-examples" aria-live="polite">
     ${examples.map(text=>`<p data-reveal-step hidden>${escape(text)}</p>`).join('')}
     <div id="sentence-other">
      ${more.map(parts=>`<p hidden>${parts.map((text,i)=>`<span data-stage="${escape(stages[i])}">${escape(text)}</span>`).join('')}</p>`).join('')}
     </div>
    </div>
   </section>
  </div>
 </section>`;
}
function practiceTitle(title) {
 return `<h3>${escape(title)}<span class="practice-dash">——</span></h3>`;
}
function source({category='造句練習',title,original,citation,notes}) {
 // A book title or person's name in a quotation may carry the textbook underline.
 const quote=Array.isArray(original)
  ? original.map(part=>Array.isArray(part)?`<span class="${escape(part[1])}">${escape(part[0])}</span>`:escape(part)).join('')
  : escape(original);
 return `<section class="idiom-page idiom-source"><h2>${escape(category)}</h2>${practiceTitle(title)}
 <div class="idiom-flow"><p><b>原句</b>${quote}<small>${pageNumbers(citation)}</small></p>
 ${notes.map(([label,text,css])=>`<p${css?` class="${escape(css)}"`:''}><b>${escape(label)}</b>${escape(text)}</p>`).join('')}</div></section>`;
}
function examples({title,examples,more}) {
 return `<section class="idiom-page idiom-writing">${practiceTitle(title)}<h2>例句</h2>
 <div class="idiom-blocks" id="idiom-examples">
 ${examples.map((text,i)=>`<section class="idiom-block">
  <button class="sentence-reveal" data-example="${i+1}" aria-controls="idiom-example-${i+1}" aria-pressed="false" aria-label="例句${i+1}">${i+1}</button>
  <p class="idiom-lines" id="idiom-example-${i+1}" data-reveal-step hidden>${escape(text)}</p></section>`).join('')}
 <section class="idiom-block"><button class="sentence-reveal sentence-other" data-idiom-next data-other aria-controls="idiom-more">其它</button>
 <div id="idiom-more" aria-live="polite">${more.map(parts=>`<p class="idiom-lines" hidden>${parts.map(t=>`<span>${escape(t)}</span>`).join('')}</p>`).join('')}</div></section></div></section>`;
}

function folio(routes,labels,activeRoute) {
 return `<nav class="practice-folio" aria-label="造句練習頁次">${routes.map((route,i)=>`<a href="#${escape(route)}" ${route===activeRoute?'aria-current="page"':''}>${i+1} · ${escape(labels[i])}</a>`).join('')}</nav>`;
}
window.classroomSentences={phrase,source,examples,folio};
})();
