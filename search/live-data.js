(function (root) {
  'use strict';
  // Fixed, local SVG geometry only. Provider strings never become markup.
  const glyphs = {
    sun: ['M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6L7 7m10 10 1.4 1.4M5.6 18.4 7 17m10-10 1.4-1.4', 'M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0'],
    cloud: ['M6 18a4 4 0 0 1-.6-8 6 6 0 0 1 11.5-1A4.5 4.5 0 1 1 18 18Z'],
    partly: ['M8 2v2M2 8h2M3.8 3.8l1.4 1.4M12 4l1.4-1.4', 'M5 10a4 4 0 1 1 7-3', 'M8 19a4 4 0 0 1-.5-8 5 5 0 0 1 9.5-1A4.5 4.5 0 1 1 18 19Z'],
    rain: ['M6 14a4 4 0 0 1-.6-8 6 6 0 0 1 11.5-1A4.5 4.5 0 0 1 18 14', 'M8 17l-1 3m6-3-1 3m6-3-1 3'],
    sunrain: ['M7 2v1M2 7h1M3.5 3.5l.7.7M10.5 3.5l-.7.7',
      'M4.5 9a3.5 3.5 0 1 1 6-3.5',
      'M6 16a3 3 0 0 1 0-6h1a4.5 4.5 0 0 1 8.8-.8A3.5 3.5 0 0 1 18 16',
      'M8 19l-1 2m6-2-1 2m6-2-1 2'],
    snow: ['M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9', 'M9 5l3 3 3-3M9 19l3-3 3 3M5 11l4-1-1-4m8 12-1-4 4-1M5 13l4 1-1 4m8-12-1 4 4 1'],
    fog: ['M5 10a4 4 0 0 1 1-7 6 6 0 0 1 11 2 4 4 0 0 1 2 5M3 14h18M5 18h14M8 22h8'],
    storm: ['M6 15a3.5 3.5 0 0 1-.5-7 5.5 5.5 0 0 1 10.5-1 4 4 0 0 1 2 8',
      'M12 12l-3 5h4l-2 5 6-8h-4'],
    drop: ['M12 3S5 11 5 15a7 7 0 0 0 14 0c0-4-7-12-7-12Z', 'M8 15a4 4 0 0 0 4 4'],
    thermometer: ['M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z', 'M12 7v10m0 0v1m6-10h3m-3 4h2'],
    wind: ['M3 8h12a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h5a3 3 0 1 1-3 3'],
    unknown: ['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z', 'M9.5 9a2.5 2.5 0 1 1 4 2c-1 .7-1.5 1-1.5 2m0 3v.1']
  };
  function conditionGlyph(condition) {
    const value = String(condition || '').toLowerCase();
    if (/thunder/.test(value)) return 'storm';
    if (/snow|ice|sleet/.test(value)) return 'snow';
    if (/shower/.test(value)) return 'sunrain';
    if (/rain|drizzle/.test(value)) return 'rain';
    if (/fog|mist/.test(value)) return 'fog';
    if (/partly|mainly clear/.test(value)) return 'partly';
    if (/cloud|overcast/.test(value)) return 'cloud';
    if (/^clear|sunny/.test(value)) return 'sun';
    return 'unknown';
  }
  function icon(doc, name) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = doc.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    svg.setAttribute('class', 'r-weather-icon');
    svg.setAttribute('data-weather-icon', name);
    (glyphs[name] || glyphs.unknown).forEach(d => {
      const path = doc.createElementNS(ns, 'path');
      path.setAttribute('d', d);
      svg.appendChild(path);
    });
    return svg;
  }
  function number(value, unit) {
    return typeof value === 'number' && Number.isFinite(value) ? String(value) + unit : 'Unavailable';
  }
  function dayLabel(date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(date))) return String(date || 'Date unavailable');
    const parsed = new Date(date + 'T12:00:00Z');
    if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return date;
    return new Intl.DateTimeFormat('en', {weekday: 'short', timeZone: 'UTC'}).format(parsed);
  }
  function weatherDate(data) {
    const fetched = new Date(data.fetched_at);
    if (data.timezone && Number.isFinite(fetched.getTime())) {
      try {
        const parts = new Intl.DateTimeFormat('en', {timeZone: data.timezone,
          year: 'numeric', month: '2-digit', day: '2-digit'}).formatToParts(fetched);
        return ['year', 'month', 'day'].map(type => parts.find(part => part.type === type).value).join('-');
      } catch (_) { /* Fall back to the provider's local observation date. */ }
    }
    const observed = String(data.observed_at || '').slice(0, 10);
    return /^\d{4}-\d{2}-\d{2}$/.test(observed) ? observed : null;
  }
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
      box.className = 'r-weather';
      const current = text('div', '', 'r-weather-current');
      const summary = doc.createElement('div');
      const temperature = doc.createElement('p');
      temperature.className = 'r-live-temperature';
      temperature.append(doc.createTextNode(number(data.temperature, '')));
      if (typeof data.temperature === 'number' && Number.isFinite(data.temperature)) {
        const unit = doc.createElement('span');
        unit.textContent = data.unit || '';
        temperature.appendChild(unit);
      }
      const condition = doc.createElement('p');
      condition.className = 'r-weather-condition';
      condition.textContent = data.condition || 'Conditions unavailable';
      summary.append(temperature, condition);
      current.append(summary, icon(doc, conditionGlyph(data.condition)));
      text('p', 'As of ' + (data.observed_at || 'unavailable') + ' · ' + (data.timezone || 'local time'), 'r-weather-time');
      const metrics = text('dl', '', 'r-weather-metrics');
      [['Feels like', 'thermometer', data.feels_like, data.unit || ''],
        ['Humidity', 'drop', data.humidity_percent, '%'],
        ['Wind', 'wind', data.wind_kmh, ' km/h']].forEach(([label, glyph, value, unit]) => {
        const metric = doc.createElement('div');
        const name = doc.createElement('dt');
        name.append(icon(doc, glyph), doc.createTextNode(label));
        const reading = doc.createElement('dd');
        reading.textContent = number(value, unit);
        metric.append(name, reading);
        metrics.appendChild(metric);
      });
      const today = weatherDate(data);
      const days = (Array.isArray(data.forecast) ? data.forecast : [])
        .filter(day => !today || (/^\d{4}-\d{2}-\d{2}$/.test(String(day.date)) && day.date > today))
        .slice(0, 7);
      text('h3', 'Daily forecast', 'r-weather-forecast-title');
      const list = doc.createElement('ul');
      list.className = 'r-live-days';
      list.style.setProperty('--weather-days', String(Math.max(1, days.length)));
      days.forEach(day => {
        const item = doc.createElement('li');
        const date = doc.createElement('time');
        if (/^\d{4}-\d{2}-\d{2}$/.test(String(day.date))) date.setAttribute('datetime', day.date);
        const weekday = doc.createElement('strong');
        weekday.textContent = dayLabel(day.date);
        const fullDate = doc.createElement('span');
        fullDate.textContent = day.date || 'Date unavailable';
        date.append(weekday, fullDate);
        const temperatures = doc.createElement('span');
        temperatures.className = 'r-weather-range';
        const high = doc.createElement('strong');
        high.textContent = number(day.high, data.unit || '');
        const low = doc.createElement('span');
        low.textContent = number(day.low, data.unit || '');
        temperatures.append(high, low);
        temperatures.setAttribute('aria-label', 'High ' + high.textContent + ', low ' + low.textContent);
        const rain = doc.createElement('span');
        rain.className = 'r-weather-rain';
        const sky = icon(doc, conditionGlyph(day.condition));
        const label = day.condition || 'Conditions unavailable';
        rain.setAttribute('aria-label', label + ', rain chance ' + number(day.rain_chance, '%').toLowerCase());
        rain.title = label;
        rain.append(sky, doc.createTextNode('Rain ' + number(day.rain_chance, '%').toLowerCase()));
        item.append(date, temperatures, rain);
        list.appendChild(item);
      });
      box.appendChild(list);
      if (!days.length) text('p', 'Forecast unavailable.', 'r-weather-time');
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
