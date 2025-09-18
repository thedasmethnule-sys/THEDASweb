document.addEventListener('DOMContentLoaded', () => {
  const checks = Array.from(document.querySelectorAll('.step-check'));
  const total = checks.length;
  const progressText = document.getElementById('mlProgressText');
  const progress = document.getElementById('mlProgress');

  function keyFor(idx){ return 'ml_step_' + idx; }

  function load(){
    checks.forEach((cb, i) => {
      const saved = localStorage.getItem(keyFor(i+1));
      cb.checked = saved === '1';
    });
    update();
  }

  function update(){
    const done = checks.filter(cb => cb.checked).length;
    if(progress) progress.value = done;
    if(progressText) progressText.textContent = `${done}/${total}`;
  }

  checks.forEach((cb, i) => {
    cb.addEventListener('change', () => {
      localStorage.setItem(keyFor(i+1), cb.checked ? '1' : '0');
      update();
    });
  });

  document.getElementById('resetProgress')?.addEventListener('click', () => {
    checks.forEach((cb, i) => {
      cb.checked = false;
      localStorage.setItem(keyFor(i+1), '0');
    });
    update();
  });

  load();
});