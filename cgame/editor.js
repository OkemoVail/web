export const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));

// Tokenize original source, then escape each token. Never insert source as HTML.
export function highlightC(code) {
  const tokens = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|^\s*#[^\n]*|\b(?:int|void|char|float|double|long|short|unsigned|signed|const|size_t|struct|typedef|enum|static|return|if|else|for|while|do|break|continue|switch|case|default|sizeof|NULL)\b|\b\d+(?:\.\d+)?\b)/gm;
  let result = '', last = 0;
  for (const match of code.matchAll(tokens)) {
    result += escapeHTML(code.slice(last, match.index));
    const t = match[0];
    const kind = /^\s*#/.test(t) ? 'directive' : /^\//.test(t) ? 'comment' : /^["']/.test(t) ? 'string' : /^\d/.test(t) ? 'number' : 'keyword';
    result += `<span class="syn-${kind}">${escapeHTML(t)}</span>`;
    last = match.index + t.length;
  }
  return result + escapeHTML(code.slice(last)) + '\n';
}

export function wireEditor(root, code, onChange, onRun) {
  const input = root.querySelector('textarea');
  const highlight = root.querySelector('.code-highlight');
  const numbers = root.querySelector('.line-numbers');
  const position = root.parentElement.querySelector('.cursor-position');
  input.value = code;
  let tabInserts = false;
  function insertText(text) {
    const resultingLength = input.value.length - (input.selectionEnd - input.selectionStart) + text.length;
    if (input.maxLength >= 0 && resultingLength > input.maxLength) {
      root.parentElement.querySelector('.editor-help').textContent = 'Draft limit reached (30,000 characters). Remove text before inserting more.';
      return true;
    }
    // insertText retains native undo/redo; setRangeText does not. If unsupported,
    // leave normal keyboard behavior intact instead of silently breaking undo.
    return document.execCommand('insertText', false, text);
  }
  function sync() {
    highlight.innerHTML = highlightC(input.value);
    const count = input.value.split('\n').length;
    numbers.textContent = Array.from({length: count}, (_, i) => i + 1).join('\n');
    syncScroll();
    cursor();
  }
  function syncScroll() { highlight.scrollTop = input.scrollTop; highlight.scrollLeft = input.scrollLeft; numbers.scrollTop = input.scrollTop; }
  function cursor() {
    if (!position) return;
    const before = input.value.slice(0, input.selectionStart).split('\n');
    position.textContent = `Ln ${before.length}, Col ${before[before.length - 1].length + 1}`;
  }
  input.addEventListener('input', () => { sync(); onChange(input.value); });
  input.addEventListener('scroll', syncScroll);
  input.addEventListener('click', cursor);
  input.addEventListener('keyup', cursor);
  input.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); onRun(); return; }
    if (e.key === 'Escape') { tabInserts = false; return; }
    if (e.key === 'm' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault(); tabInserts = !tabInserts;
      root.parentElement.querySelector('.editor-help').textContent = tabInserts ? 'Tab inserts spaces. Escape restores keyboard navigation.' : 'Ctrl + Enter to run. Ctrl + M enables Tab indentation.';
      return;
    }
    if (e.key === 'Tab' && tabInserts) {
      if (insertText('    ')) e.preventDefault();
    }
    if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) {
      const before = input.value.slice(0, input.selectionStart);
      const line = before.slice(before.lastIndexOf('\n') + 1);
      const indent = line.match(/^\s*/)[0] + (line.trimEnd().endsWith('{') ? '    ' : '');
      if (indent && insertText('\n' + indent)) e.preventDefault();
    }
  });
  sync();
  if (code.length > input.maxLength) root.parentElement.querySelector('.editor-help').textContent = 'Oversized draft recovered. Download it before shortening to 30,000 characters.';
  return {get: () => input.value, set: value => { input.value = value; sync(); onChange(value); }, focus: () => input.focus()};
}
