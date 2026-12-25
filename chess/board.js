(function () {
  'use strict';
  const ns = window.OkemoChess = window.OkemoChess || {};
  const names = { p: 'pawn', r: 'rook', n: 'knight', b: 'bishop', q: 'queen', k: 'king' };
  const files = 'abcdefgh';
  ns.board = { mount(host, { onMove }) {
    let view, flipped = false, selected = null, focus = 'e2', promotion = null, position = {};
    const dialog = document.querySelector('#chess-promotion');
    host.setAttribute('role', 'grid'); host.setAttribute('aria-rowcount', '8'); host.setAttribute('aria-colcount', '8');
    function close() { promotion = null; if (dialog.open && dialog.close) dialog.close(); else dialog.removeAttribute('open'); }
    function draw() {
      const fragment = document.createDocumentFragment();
      const legal = selected ? (view?.legal_moves || []).filter(m => m.slice(0, 2) === selected) : [];
      for (let row = 0; row < 8; row++) {
        const line = document.createElement('div'); line.setAttribute('role', 'row');
        for (let col = 0; col < 8; col++) {
          const file = flipped ? 7 - col : col, rank = flipped ? row + 1 : 8 - row;
          const sq = files[file] + rank, piece = position[sq];
          const cell = document.createElement('div'); cell.setAttribute('role', 'gridcell');
          const button = document.createElement('button'); button.type = 'button'; button.dataset.square = sq;
          button.className = 'chess-square' + ((file + rank) % 2 ? ' chess-light' : ' chess-dark');
          button.tabIndex = sq === focus ? 0 : -1;
          const destination = legal.some(m => m.slice(2, 4) === sq);
          button.classList.toggle('chess-selected', selected === sq); button.classList.toggle('chess-legal', destination);
          button.setAttribute('aria-pressed', String(selected === sq));
          button.setAttribute('aria-label', `${sq}, ${piece ? (piece === piece.toUpperCase() ? 'White ' : 'Black ') + names[piece.toLowerCase()] : 'empty'}${destination ? ', legal destination' : ''}`);
          if (piece) {
            const image = document.createElement('img'); image.src = `pieces.svg#${piece === piece.toUpperCase() ? 'w' : 'b'}${piece.toLowerCase()}`;
            image.alt = ''; image.draggable = false; button.append(image);
          }
          if (col === 0 || row === 7) { const coord = document.createElement('span'); coord.className = 'chess-coordinate'; coord.textContent = (col === 0 ? rank : '') + (row === 7 ? files[file] : ''); coord.setAttribute('aria-hidden', 'true'); button.append(coord); }
          cell.append(button); line.append(cell);
        }
        fragment.append(line);
      }
      const hadFocus = host.contains(document.activeElement);
      host.replaceChildren(fragment);
      if (hadFocus) host.querySelector(`[data-square="${focus}"]`)?.focus({ preventScroll: true });
    }
    function canMove() { return view?.status === 'active' && view.fen.split(' ')[1] === (view.seat === 'white' ? 'w' : 'b') && !view.input_locked; }
    function select(sq) {
      if (!canMove()) return;
      focus = sq;
      const moves = (view.legal_moves || []).filter(m => m.slice(0, 2) === selected && m.slice(2, 4) === sq);
      if (moves.length) {
        if (moves.length > 1) {
          promotion = moves; for (const b of dialog.querySelectorAll('[data-promote]')) b.disabled = !moves.some(m => m[4] === b.dataset.promote);
          if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
          dialog.querySelector('[data-promote]:not(:disabled)')?.focus();
          return;
        }
        selected = null; draw(); onMove(moves[0]); return;
      }
      selected = (view.legal_moves || []).some(m => m.slice(0, 2) === sq) && selected !== sq ? sq : null; draw();
    }
    function click(event) { const sq = event.target.closest('[data-square]'); if (sq) select(sq.dataset.square); }
    function key(event) {
      const sq = event.target.closest('[data-square]'); if (!sq) return;
      let file = files.indexOf(sq.dataset.square[0]), rank = Number(sq.dataset.square[1]);
      const direction = flipped ? -1 : 1;
      if (event.key === 'Escape') { event.preventDefault(); selected = null; draw(); return; }
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      if (event.key === 'ArrowUp') rank += direction;
      if (event.key === 'ArrowDown') rank -= direction;
      if (event.key === 'ArrowLeft') file -= direction;
      if (event.key === 'ArrowRight') file += direction;
      if (event.key === 'Home') file = flipped ? 7 : 0;
      if (event.key === 'End') file = flipped ? 0 : 7;
      focus = files[Math.min(7, Math.max(0, file))] + Math.min(8, Math.max(1, rank));
      for (const button of host.querySelectorAll('button')) button.tabIndex = button.dataset.square === focus ? 0 : -1;
      host.querySelector(`[data-square="${focus}"]`).focus({ preventScroll: true });
    }
    function promote(event) { const button = event.target.closest('[data-promote]'); if (!button || button.disabled || !promotion || !canMove()) return;
      const move = promotion.find(m => m[4] === button.dataset.promote); close(); selected = null; draw(); if (move) onMove(move);
    }
    host.addEventListener('click', click); host.addEventListener('keydown', key); dialog.addEventListener('click', promote);
    const cancel = () => { close(); selected = null; draw(); host.querySelector(`[data-square="${focus}"]`)?.focus(); };
    document.querySelector('#chess-promotion-cancel').addEventListener('click', cancel); dialog.addEventListener('cancel', cancel);
    function update(snapshot) {
      if (view && (view.id !== snapshot.id || view.revision !== snapshot.revision || snapshot.input_locked)) { selected = null; close(); }
      view = snapshot; position = {}; let rank = 8;
      for (const row of snapshot.fen.split(' ')[0].split('/')) { let file = 0; for (const c of row) { if (/\d/.test(c)) file += Number(c); else position[files[file++]+rank] = c; } rank--; }
      draw();
    }
    update({ fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', legal_moves: [], status: 'waiting', revision: 0 });
    return { update, flip() { flipped = !flipped; draw(); }, destroy() { close(); host.removeEventListener('click', click); host.removeEventListener('keydown', key); dialog.removeEventListener('click', promote); dialog.removeEventListener('cancel', cancel); document.querySelector('#chess-promotion-cancel').removeEventListener('click', cancel); host.replaceChildren(); } };
  } };
}());
