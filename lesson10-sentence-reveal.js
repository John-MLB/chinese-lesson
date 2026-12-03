document.addEventListener('click', event => {
 const button = event.target.closest('[data-pattern-move], [data-example], [data-other]');
 if (!button) return;
 const group = document.getElementById(button.getAttribute('aria-controls'));
 if (button.hasAttribute('data-idiom-next')) {
  const groups = [...group.children];
  const turn = Number(group.dataset.turn || 0);
  const clauseCount = groups[0].children.length;
  const active = Math.floor(turn / clauseCount);
  groups.forEach((phrase, i) => {
   phrase.hidden = i !== active;
   [...phrase.children].forEach((clause, j) => {
    clause.style.visibility = j <= turn % clauseCount ? 'visible' : 'hidden';
   });
  });
  group.dataset.turn = (turn + 1) % (groups.length * clauseCount);
  return;
 }
 if (button.hasAttribute('data-other')) {
  const phrases = [...group.children];
  const turn = Number(group.dataset.turn || 0);
  const stages = phrases[0].querySelectorAll('[data-stage]').length;
  const active = Math.floor(turn / stages);
  phrases.forEach((phrase, index) => {
   phrase.hidden = index !== active;
   for (const word of phrase.querySelectorAll('[data-stage]')) {
    word.style.visibility = Number(word.dataset.stage) > turn % stages + 1 ? "hidden" : "visible";
   }
  });
  group.dataset.turn = (turn + 1) % (phrases.length * stages);
  return;
 }
 const steps = [...group.querySelectorAll('[data-reveal-step]')];
 if (button.hasAttribute('data-example')) {
  const example = group.matches('[data-reveal-step]') ? group : steps[Number(button.dataset.example) - 1];
  example.hidden = !example.hidden;
  button.setAttribute('aria-pressed', String(!example.hidden));
  return;
 }
 const count = steps.filter(step => !step.hidden).length + Number(button.dataset.patternMove);
 steps.forEach((step, index) => { step.hidden = index >= count; });
 button.parentElement.querySelector('[data-pattern-move="1"]').disabled = count >= steps.length;
 button.parentElement.querySelector('[data-pattern-move="-1"]').disabled = count <= 0;
});
