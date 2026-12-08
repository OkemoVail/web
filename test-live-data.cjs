const {test} = require('node:test');
const assert = require('node:assert/strict');
const {JSDOM} = require('jsdom');
const {render} = require('./search/live-data.js');
const fs = require('node:fs');

test('live AI seed does not repeat the long feed description', () => {
  const source = fs.readFileSync(require.resolve('./search/astra.js'), 'utf8');
  assert.match(source, /r\.live_data \? '' : ' — ' \+ \(r\.description \|\| ''\)/);
});

test('weather renders timestamps, forecast and safe source without interpreting markup', () => {
  const dom = new JSDOM('<ul><li></li></ul>');
  const row = dom.window.document.querySelector('li');
  render(row, {title: '<img src=x onerror=alert(1)>', live_data: {kind: 'weather', status: 'ok',
    temperature: 20, unit: '°C', condition: 'Clear', observed_at: '2026-12-07T14:00',
    timezone: 'Asia/Tokyo', fetched_at: '2026-12-07T05:05:00Z', provider: 'Open-Meteo',
    forecast: [{date: '2026-12-08', low: 12, high: 22, rain_chance: null}]}});
  assert.equal(row.querySelector('img'), null);
  assert.match(row.textContent, /Asia\/Tokyo/);
  assert.match(row.textContent, /Rain unavailable/);
  assert.equal(row.querySelector('a').href, 'https://open-meteo.com/');
});

test('sports keeps scheduled games scoreless and outages explicit', () => {
  const dom = new JSDOM('<ul><li></li><li></li></ul>');
  const [row, failed] = dom.window.document.querySelectorAll('li');
  render(row, {title: 'NBA', live_data: {kind: 'sports', status: 'ok', provider: 'ESPN',
    date_start: '2026-12-07', date_end: '2026-12-13', fetched_at: 'now', games: [{
      state: 'pre', status: 'Scheduled', date: '2026-12-08T20:00Z',
      teams: [{name: 'Lakers', score: '99'}, {name: 'Celtics', score: '100'}]}]}});
  assert.match(row.textContent, /Scheduled/);
  assert.doesNotMatch(row.textContent, /99|100/);
  render(failed, {title: 'Unavailable', description: 'No scores verified', live_data: {
    kind: 'sports', status: 'unavailable', provider: 'ESPN', fetched_at: 'now'}});
  assert.match(failed.textContent, /No scores verified/);
  assert.equal(failed.querySelector('.r-live-game'), null);
});

test('daily forecast starts tomorrow in the weather location, including UTC day boundaries', () => {
  for (const [timezone, fetched_at, today] of [
    ['Asia/Hong_Kong', '2026-12-07T23:02:00Z', '2026-12-08'],
    ['America/Los_Angeles', '2026-12-09T02:00:00Z', '2026-12-08']
  ]) {
    const dom = new JSDOM('<li></li>');
    const row = dom.window.document.querySelector('li');
    render(row, {title: 'Weather', live_data: {kind: 'weather', status: 'ok', timezone, fetched_at,
      observed_at: today + 'T08:00', forecast: Array.from({length: 9}, (_, i) => ({
        date: '2026-12-' + String(i + 7).padStart(2, '0'), high: 20, low: 10, rain_chance: 0
      }))}});
    const dates = [...row.querySelectorAll('time')].map(el => el.dateTime);
    assert.equal(dates[0], '2026-12-09');
    assert.equal(row.querySelector('time strong').textContent, 'Wed');
    assert.equal(dates.length, 7);
    assert.ok(dates.every(date => date > today));
  }
});

test('weather icons follow reported conditions, metrics preserve zeros and missing readings', () => {
  const cases = [['Clear sky', 'sun'], ['Mainly clear', 'partly'], ['Partly cloudy', 'partly'],
    ['Overcast', 'cloud'], ['Fog', 'fog'], ['Light drizzle', 'rain'], ['Rain showers', 'sunrain'], ['Snow fall', 'snow'],
    ['Thunderstorm', 'storm'], ['Unknown conditions', 'unknown'], ['<svg onload=alert(1)>', 'unknown']];
  for (const [condition, glyph] of cases) {
    const dom = new JSDOM('<li></li>');
    const row = dom.window.document.querySelector('li');
    render(row, {title: 'Weather', live_data: {kind: 'weather', status: 'ok', condition,
      temperature: -2.5, unit: '°F', feels_like: 0, humidity_percent: 0, wind_kmh: null,
      forecast: [{date: '2026-12-08', high: 0, low: -5, rain_chance: 0, condition}]}});
    assert.equal(row.querySelector('.r-weather-current > svg').dataset.weatherIcon, glyph);
    assert.deepEqual([...row.querySelectorAll('dd')].map(el => el.textContent), ['0°F', '0%', 'Unavailable']);
    assert.match(row.querySelector('.r-weather-range').getAttribute('aria-label'), /High 0°F, low -5°F/);
    assert.match(row.textContent, /Rain 0%/);
    assert.equal(row.querySelector('.r-weather-rain svg').dataset.weatherIcon, glyph);
    assert.match(row.querySelector('.r-weather-rain').getAttribute('aria-label'), /rain chance 0%/);
    assert.equal(row.querySelector('time').dateTime, '2026-12-08');
    assert.equal(row.querySelector('time strong').textContent, 'Tue');
    assert.equal(row.querySelector('[onload]'), null);
    assert.ok([...row.querySelectorAll('svg')].every(el => el.getAttribute('aria-hidden') === 'true'));
  }
});

test('weather bounds forecasts and keeps missing data explicit without inferred conditions', () => {
  const dom = new JSDOM('<li></li>');
  const row = dom.window.document.querySelector('li');
  render(row, {title: 'Weather', live_data: {kind: 'weather', status: 'ok', temperature: null,
    forecast: Array.from({length: 20}, () => ({date: '<b>date</b>', high: null, low: null, rain_chance: null}))}});
  assert.equal(row.querySelectorAll('.r-live-days > li').length, 7);
  assert.match(row.querySelector('.r-live-temperature').textContent, /Unavailable/);
  assert.match(row.textContent, /Conditions unavailable/);
  assert.equal(row.querySelector('b'), null);
  assert.equal(row.querySelectorAll('.r-live-days [data-weather-icon]').length, 7);
  assert.ok([...row.querySelectorAll('.r-live-days [data-weather-icon]')].every(el => el.dataset.weatherIcon === 'unknown'));
  const empty = dom.window.document.createElement('li');
  render(empty, {title: 'Weather', live_data: {kind: 'weather', status: 'ok'}});
  assert.match(empty.textContent, /Forecast unavailable/);
});
