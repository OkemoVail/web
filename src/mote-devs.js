(() => {
  const mascot = document.querySelector('.mote-mascot');
  const eyes = mascot.querySelector('.mote-eyes');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let blinkAnimation;
  let mascotVisible = false;
  const stopBlink = () => { blinkAnimation?.cancel(); blinkAnimation = null; };
  const syncBlink = () => {
    if (reducedMotion.matches || navigator.webdriver || document.hidden || !mascotVisible || !eyes.animate) { stopBlink(); return; }
    if (blinkAnimation) return;
    blinkAnimation = eyes.animate([
      { transform: 'scaleY(1)', offset: 0 },
      { transform: 'scaleY(1)', offset: 0.6 },
      { transform: 'scaleY(0.08)', offset: 0.62 },
      { transform: 'scaleY(1)', offset: 0.65 },
      { transform: 'scaleY(1)', offset: 1 }
    ], { duration: 5000, iterations: Infinity, easing: 'linear' });
  };
  const mascotObserver = new IntersectionObserver(entries => {
    mascotVisible = entries[0].isIntersecting;
    syncBlink();
  }, { threshold: 0.5 });
  mascotObserver.observe(mascot);
  reducedMotion.addEventListener('change', syncBlink);
  document.addEventListener('visibilitychange', syncBlink);
  window.addEventListener('pagehide', stopBlink);
  window.addEventListener('pageshow', syncBlink);
  const theme = document.getElementById('mote-theme');
  const update = () => { const label = document.documentElement.classList.contains('dark') ? 'Switch to light theme' : 'Switch to dark theme'; theme.setAttribute('aria-label', label); theme.title = label; };
  theme.hidden = false;
  update();
  theme.addEventListener('click', () => {
    const dark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('vail_theme', dark ? 'dark' : 'light'); } catch {}
    update();
  });
  const system = matchMedia('(prefers-color-scheme: dark)');
  const syncTheme = () => {
    let saved;
    try { saved = localStorage.getItem('vail_theme'); } catch { return; }
    document.documentElement.classList.toggle('dark', saved === 'dark' || (saved !== 'light' && system.matches));
    update();
  };
  window.addEventListener('storage', event => { if (event.key === 'vail_theme' || event.key === null) syncTheme(); });
  system.addEventListener('change', syncTheme);
  const copy = document.getElementById('mote-copy');
  let copiedTimer;
  const tabs = [...document.querySelectorAll('[data-platform]')];
  const commands = {
    unix: 'curl -fsSL https://okemovail.com/devs/install.sh | bash',
    windows: 'powershell -NoProfile -ExecutionPolicy Bypass -Command "[Net.ServicePointManager]::SecurityProtocol = 3072; $w = New-Object Net.WebClient; $w.Encoding = [Text.Encoding]::UTF8; iex $w.DownloadString(\'https://okemovail.com/devs/install.ps1\')"'
  };
  const selectPlatform = tab => {
    tabs.forEach(item => {
      item.setAttribute('aria-selected', String(item === tab));
      item.tabIndex = item === tab ? 0 : -1;
    });
    document.getElementById('install-command').textContent = commands[tab.dataset.platform];
    document.getElementById('mote-install-panel').setAttribute('aria-labelledby', tab.id);
    document.querySelector('.mote-command pre').setAttribute('aria-label', `${tab.textContent.trim()} install command`);
    document.querySelector('.mote-prompt').textContent = tab.dataset.platform === 'windows' ? '>' : '$';
    clearTimeout(copiedTimer);
    delete copy.dataset.copied;
    document.getElementById('mote-copy-status').textContent = '';
  };
  document.querySelector('.mote-install-tabs').hidden = false;
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectPlatform(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = tabs[event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
      selectPlatform(next);
      next.focus();
    });
  });
  if (!navigator.clipboard?.writeText) return;
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const status = document.getElementById('mote-copy-status');
    const command = document.getElementById('install-command').textContent;
    try {
      await navigator.clipboard.writeText(command);
      if (document.getElementById('install-command').textContent !== command) return;
      clearTimeout(copiedTimer);
      copy.dataset.copied = 'true';
      copiedTimer = setTimeout(() => { delete copy.dataset.copied; }, 2000);
      status.textContent = 'Install command copied.';
    } catch { clearTimeout(copiedTimer); delete copy.dataset.copied; status.textContent = 'Could not copy. Select the command and copy it manually.'; }
  });
})();
