// Non-sensitive local data only. Never store secrets here.
const KEY = "jimmy-chat:v1";
const defaults = () => ({ prefs: { theme: "dark", language: "en", apiUrl: "" }, chats: [], activeId: null });

export function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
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
