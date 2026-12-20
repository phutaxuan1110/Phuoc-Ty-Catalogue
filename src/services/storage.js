export function loadState(products) {
  const key = 'pt-state-v2';
  let state, raw;
  try {
    raw = localStorage.getItem(key);
    state = JSON.parse(raw);
  } catch {}
  if (!state || typeof state !== 'object' || Array.isArray(state)) state = {};
  const ids = new Set(products.map(p => p.id));
  for (const k of ['favorites', 'compare']) {
    const saved = Array.isArray(state[k]) ? state[k] : [];
    state[k] = [...new Set(saved.map(v => typeof v === 'string' ? v : v?.id)
      .filter(id => ids.has(id)))];
    if (k === 'compare') state[k] = state[k].slice(0, 4);
  }
  delete state.selected;
  delete state.samples;
  // Persist cleanup even when the visitor never edits the saved lists.
  if (raw && raw !== JSON.stringify(state)) {
    try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
  }
  return state;
}
