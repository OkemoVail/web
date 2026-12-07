(function (root) {
  'use strict';
  function render(row, result) {
    const doc = row.ownerDocument;
    const data = result.live_data;
    row.classList.add('r-live');
    const box = doc.createElement('div');
    function text(tag, value, className) {
      const el = doc.createElement(tag);
      el.textContent = value;
      if (className) el.className = className;
      box.appendChild(el);
      return el;
    }
    text('h2', result.title, 'r-live-title');
    if (data.status !== 'ok') {
      text('p', result.description);
    } else if (data.kind === 'weather') {
      text('p', String(data.temperature) + data.unit + ' · ' + data.condition, 'r-live-temperature');
      text('p', 'As of ' + data.observed_at + ' · ' + (data.timezone || 'local time'));
      const list = doc.createElement('ul');
      list.className = 'r-live-days';
      (data.forecast || []).slice(0, 7).forEach(day => {
        const item = doc.createElement('li');
        item.textContent = day.date + ' · ' + day.low + '–' + day.high + data.unit +
          ' · Rain ' + (day.rain_chance == null ? 'unavailable' : day.rain_chance + '%');
        list.appendChild(item);
      });
      box.appendChild(list);
      text('p', 'Model-based current conditions. Forecasts are predictions.', 'r-live-note');
    } else {
      text('p', data.date_start + ' through ' + data.date_end + ' · Dates selected in UTC');
      (data.games || []).slice(0, 20).forEach(game => {
        const item = text('p', '', 'r-live-game');
        const names = (game.teams || []).map(team => team.name +
          (game.state !== 'pre' && team.score != null ? ' ' + team.score : '')).join(' vs ');
        const name = doc.createElement('strong');
        name.textContent = names;
        const status = doc.createElement('span');
        status.textContent = game.status + ' · ' + game.date;
        item.append(name, status);
      });
      if (!(data.games || []).length) text('p', 'No matching games returned in this date range.');
      text('p', 'Scores may be delayed. Scheduled games have no result yet.', 'r-live-note');
    }
    const footer = text('p', '', 'r-live-note');
    const source = doc.createElement('a');
    source.href = data.kind === 'weather' ? 'https://open-meteo.com/' : 'https://www.espn.com/';
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    source.textContent = data.provider + ' (opens in a new tab)';
    footer.append(source, doc.createTextNode(' · Fetched ' + data.fetched_at));
    row.appendChild(box);
  }
  root.AstraLiveData = { render };
  if (typeof module === 'object' && module.exports) module.exports = { render };
})(typeof window === 'object' ? window : globalThis);
