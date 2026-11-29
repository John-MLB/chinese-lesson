document.addEventListener('click', event => {
 const button = event.target.closest('[data-pattern-move], [data-example], [data-other]');
 if (!button) return;
 const group = document.getElementById(button.getAttribute('aria-controls'));
 if (button.hasAttribute('data-other')) {
  const phrases = [...group.children];
  const turn = Number(group.dataset.turn || 0);
  const active = Math.floor(turn / 2);
  phrases.forEach((phrase, index) => {
   phrase.hidden = index !== active;
   phrase.querySelector('[data-ending]').hidden = turn % 2 === 0;
  });
  group.dataset.turn = (turn + 1) % (phrases.length * 2);
  return;
 }
 const steps = [...group.querySelectorAll('[data-reveal-step]')];
 if (button.hasAttribute('data-example')) {
  steps[Number(button.dataset.example) - 1].hidden = false;
  button.setAttribute('aria-pressed', 'true');
  return;
 }
 const count = steps.filter(step => !step.hidden).length + Number(button.dataset.patternMove);
 steps.forEach((step, index) => { step.hidden = index >= count; });
 button.parentElement.querySelector('[data-pattern-move="1"]').disabled = count >= steps.length;
 button.parentElement.querySelector('[data-pattern-move="-1"]').disabled = count <= 0;
});
