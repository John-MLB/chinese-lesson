document.addEventListener('click', event => {
 const button = event.target.closest('[data-pattern-move], [data-example]');
 if (!button) return;
 const group = document.getElementById(button.getAttribute('aria-controls'));
 const steps = [...group.querySelectorAll('[data-reveal-step]')];
 if (button.hasAttribute('data-example')) {
  const selected = Number(button.dataset.example) - 1;
  steps.forEach((step, index) => { step.hidden = index !== selected; });
  button.parentElement.querySelectorAll('[data-example]').forEach(choice => {
   choice.setAttribute('aria-pressed', String(choice === button));
  });
  return;
 }
 const count = steps.filter(step => !step.hidden).length + Number(button.dataset.patternMove);
 steps.forEach((step, index) => { step.hidden = index >= count; });
 button.parentElement.querySelector('[data-pattern-move="1"]').disabled = count >= steps.length;
 button.parentElement.querySelector('[data-pattern-move="-1"]').disabled = count <= 0;
});
