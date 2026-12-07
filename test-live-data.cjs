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
