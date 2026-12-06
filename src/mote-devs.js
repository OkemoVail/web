(() => {
  const theme = document.getElementById('mote-theme');
  const update = () => { theme.textContent = document.documentElement.classList.contains('dark') ? 'Light mode' : 'Dark mode'; };
  theme.hidden = false;
  update();
  theme.addEventListener('click', () => {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('vail_theme', dark ? 'dark' : 'light'); } catch {}
    update();
  });
  const copy = document.getElementById('mote-copy');
  if (!navigator.clipboard?.writeText) return;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const status = document.getElementById('mote-copy-status');
    try {
      await navigator.clipboard.writeText(document.getElementById('install-command').textContent);
      status.textContent = 'Install command copied.';
    } catch { status.textContent = 'Could not copy. Select the command and copy it manually.'; }
  });
})();
