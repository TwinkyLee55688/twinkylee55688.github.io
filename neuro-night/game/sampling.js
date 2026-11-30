// Fisher–Yates does not mutate the source; callers can inject a deterministic RNG in tests.
export function shuffle(values, random = Math.random) {
  const out = [...values];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
export const profileKey = name => 'neuro_progress_v1:' + encodeURIComponent(name.trim().slice(0, 40).normalize('NFKC').toLocaleLowerCase());
export function readProgress(storage, name, cases) {
  const valid = new Set(cases.map(c => c.id));
  try {
    const p = JSON.parse(storage.getItem(profileKey(name)) || '{}');
    return { seen: [...new Set((Array.isArray(p.seen) ? p.seen : []).filter(x => valid.has(x)))], recent: (Array.isArray(p.recent) ? p.recent : []).filter(x => valid.has(x)).slice(-8), round: Number.isSafeInteger(p.round) && p.round > 0 ? p.round : 1 };
  } catch { return { seen: [], recent: [], round: 1 }; }
}
export function rankUnseen(cases, progress, random = Math.random) {
  const unseen = cases.filter(c => !progress.seen.includes(c.id));
  if (unseen.length) return shuffle(unseen, random);
  const fresh = shuffle(cases.filter(c => !progress.recent.includes(c.id)), random);
  return [...fresh, ...shuffle(cases.filter(c => progress.recent.includes(c.id)), random)];
}
export function encounter(progress, id, cases) {
  if (!cases.some(c => c.id === id)) throw new Error('Unknown case');
  const next = { ...progress, seen: [...progress.seen], recent: [...progress.recent] };
  if (next.seen.length === cases.length) { next.seen = []; next.round++; }
  if (!next.seen.includes(id)) next.seen.push(id);
  next.recent = [...next.recent.filter(x => x !== id), id].slice(-8);
  return next;
}
// The same question retains its order. Across new questions, the preferred answer cannot
// occupy the same position three times in a row; this is intentionally constrained randomness.
export function optionOrder(options, previous = [], random = Math.random) {
  const order = shuffle(options.map((_, i) => i), random);
  const best = order.findIndex(i => options[i].grade === 'best');
  if (previous.length >= 2 && previous.at(-1) === best && previous.at(-2) === best && order.length > 1) {
    const other = (best + 1 + Math.floor(random() * (order.length - 1))) % order.length;
    [order[best], order[other]] = [order[other], order[best]];
  }
  return order;
}
// Do not fill the end of a cycle with repeated cases merely to reach a night-size target.
export function planNight(cases, progress, slots, wanted, random = Math.random) {
  const left = rankUnseen(cases, progress, random), plan = [];
  const limit = Math.min(wanted, left.length);
  for (const slot of slots) {
    if (plan.length >= limit) break;
    const c = left.find(c => slot.dark || !c.night);
    if (!c) continue;
    left.splice(left.indexOf(c), 1); plan.push({ ...slot, c });
  }
  return plan;
}
