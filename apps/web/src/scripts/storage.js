// Non-sensitive local data only. Never store secrets here.
const KEY = "minimal:v1";
// Chats saved before the rename live under this key; they are copied over once.
const LEGACY_KEY = "jimmy-chat:v1";
const defaults = () => ({ prefs: { theme: "dark", language: "en", apiUrl: "" }, chats: [], activeId: null });

function readSaved() {
  const current = localStorage.getItem(KEY);
  if (current !== null) return JSON.parse(current);
  const legacy = localStorage.getItem(LEGACY_KEY);
  if (legacy === null) return null;
  const parsed = JSON.parse(legacy);
  // Keep the old entry as a backup; only the new key is used from now on.
  localStorage.setItem(KEY, legacy);
  return parsed;
}

export function load() {
  try {
    const saved = readSaved();
    if (!saved || !Array.isArray(saved.chats)) return defaults();
    return { ...defaults(), ...saved, prefs: { ...defaults().prefs, ...saved.prefs } };
  } catch {
    return defaults();
  }
}

export function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
