export const STORAGE_KEY = 'c-quest.save.v1';
export const freshSave = () => ({version: 1, completed: {}, drafts: {}, hints: {}, attempts: {}, quizAnswers: {}, lastMission: null, lab: null, activity: []});

export function validateSave(raw, missions) {
  if (!raw || typeof raw !== 'object' || raw.version !== 1) throw new Error('This is not a supported C Quest save.');
  const save = freshSave();
  const ids = new Set(missions.map(m => m.id));
  for (const key of ['completed', 'drafts', 'hints', 'attempts', 'quizAnswers']) {
    if (!raw[key] || typeof raw[key] !== 'object' || Array.isArray(raw[key])) continue;
    for (const [id, value] of Object.entries(raw[key])) {
      if (!ids.has(id)) continue;
      // Recover slightly oversized drafts from old editor versions instead of silently replacing them.
      if (key === 'drafts' && typeof value === 'string' && value.length <= 65536) save[key][id] = value;
      if (key === 'completed' && typeof value === 'string' && Number.isFinite(Date.parse(value))) save[key][id] = value;
      if (['hints', 'attempts', 'quizAnswers'].includes(key) && Number.isInteger(value) && value >= 0 && value < 100000) save[key][id] = key === 'hints' ? Math.min(3, value) : value;
    }
  }
  save.lastMission = ids.has(raw.lastMission) ? raw.lastMission : null;
  if (raw.lab && typeof raw.lab.code === 'string' && raw.lab.code.length <= 65536 && typeof raw.lab.stdin === 'string' && raw.lab.stdin.length <= 8000) save.lab = {code: raw.lab.code, stdin: raw.lab.stdin};
  if (Array.isArray(raw.activity)) save.activity = raw.activity.filter(x => typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x)).slice(-365);
  return save;
}

export function loadSave(missions, storage) {
  try {
    if (storage === undefined) storage = localStorage;
    const raw = storage.getItem(STORAGE_KEY);
    return {save: raw ? validateSave(JSON.parse(raw), missions) : freshSave(), error: null};
  } catch { return {save: freshSave(), error: 'Your browser save could not be read. It has not been overwritten. Export or import a backup in Ship log before continuing.'}; }
}

export function isUnlocked(missions, save, id) {
  const index = missions.findIndex(m => m.id === id);
  return index >= 0 && (index === 0 || Boolean(save.completed[id]) || Boolean(save.completed[missions[index - 1].id]));
}

export function nextMission(missions, save) { return missions.find(m => !save.completed[m.id]) || missions[missions.length - 1]; }
export function totalXP(missions, save) { return missions.reduce((sum, m) => sum + (save.completed[m.id] ? m.xp : 0), 0); }
export function rankFor(completed, total) {
  const ratio = total ? completed / total : 0;
  if (ratio === 1) return 'Flight engineer';
  if (ratio >= .75) return 'Systems engineer';
  if (ratio >= .5) return 'Ship technician';
  if (ratio >= .25) return 'Junior technician';
  return 'Cadet';
}
export function localDay(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
export function streakDays(activity, now = new Date()) {
  const days = new Set(activity);
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12);
  if (!days.has(localDay(cursor))) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (days.has(localDay(cursor))) { count++; cursor.setDate(cursor.getDate() - 1); }
  return count;
}
export function recordCompletion(missions, save, id, date = new Date()) {
  const mission = missions.find(m => m.id === id);
  if (!mission || !isUnlocked(missions, save, id)) return 0;
  const earned = save.completed[id] ? 0 : mission.xp;
  save.completed[id] ||= date.toISOString();
  const day = localDay(date);
  if (!save.activity.includes(day)) save.activity.push(day);
  save.activity = save.activity.slice(-365);
  return earned;
}
