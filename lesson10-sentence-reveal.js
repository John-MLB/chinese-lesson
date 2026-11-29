/* Build the grammar pattern cumulatively and show examples one at a time. */
document.addEventListener('click', event => {
 const button = event.target.closest('[data-reveal-next]');
 if (!button) return;
 const group = document.getElementById(button.getAttribute('aria-controls'));
 if (group.hasAttribute('data-reveal-replace')) {
  const steps = [...group.querySelectorAll('[data-reveal-step]')];
  const current = steps.findIndex(step => !step.hidden);
  if (current !== -1) steps[current].hidden = true;
  steps[(current + 1) % steps.length].hidden = false;
  return;
 }
 const next = group.querySelector('[data-reveal-step][hidden]');
 if (!next) return;
 next.hidden = false;
 button.disabled = !group.querySelector('[data-reveal-step][hidden]');
});
