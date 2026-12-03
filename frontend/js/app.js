import { load, save } from "./storage.js";
import { checkHealth } from "./api.js";
import { renderMessages } from "./chat.js";
import { createChat, activeChat, deleteChat, searchChats } from "./history.js";
import { initSidebar, closeDrawer } from "./sidebar.js";
import { applyPrefs } from "./settings.js";

const $ = (id) => document.getElementById(id);
const state = load();
let t = applyPrefs(state.prefs);
let toastTimer;
let healthRun = 0;

function toast(text) {
  $("toast").textContent = text;
  $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ($("toast").hidden = true), 3500);
}

function persist() {
  if (!save(state)) toast(t.saveFailed);
}

function button(label, className, onClick) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = className;
  b.textContent = label;
  b.addEventListener("click", onClick);
  return b;
}

function renderHistory() {
  $("history").replaceChildren(...searchChats(state, $("search").value).map((chat) => {
    const row = document.createElement("div");
    row.className = `item${chat.id === state.activeId ? " active" : ""}`;
    const open = button(chat.title || t.untitled, "title", () => { state.activeId = chat.id; closeDrawer($("app")); update(); });
    const rename = button("✎", "btn small", () => {
      const name = prompt(t.rename, chat.title)?.trim();
      if (name) { chat.title = name.slice(0, 80); update(); }
    });
    rename.setAttribute("aria-label", t.rename);
    const remove = button("✕", "btn small", () => {
      if (confirm(t.confirmDelete)) { deleteChat(state, chat.id); update(); }
    });
    remove.setAttribute("aria-label", t.remove);
    row.append(open, rename, remove);
    return row;
  }));
}

function render() {
  renderHistory();
  const chat = activeChat(state);
  $("welcome").hidden = Boolean(chat?.messages.length);
  renderMessages($("messages"), chat, {
    locale: state.prefs.language,
    copyLabel: t.copy,
    onCopy: (text) => navigator.clipboard.writeText(text).then(() => toast(t.copied), () => toast(t.copyFailed)),
  });
  $("prompts").replaceChildren(...t.prompts.map((p) => button(p, "btn", () => { $("input").value = p; resize(); $("input").focus(); })));
}

function update() { persist(); render(); }

function resize() {
  const input = $("input");
  $("count").textContent = input.value.length;
  input.style.height = "auto";
  input.style.height = `${input.scrollHeight}px`;
}

async function refreshStatus() {
  const run = ++healthRun;
  const online = await checkHealth(state.prefs.apiUrl);
  if (run !== healthRun) return;
  $("status").dataset.state = online ? "online" : "offline";
  $("status").textContent = online ? t.online : t.offline;
}

initSidebar($("app"), $("toggleSidebar"), $("scrim"));
$("newChat").addEventListener("click", () => {
  if (activeChat(state)?.messages.length !== 0) createChat(state);
  closeDrawer($("app"));
  update();
  $("input").focus();
});
$("search").addEventListener("input", renderHistory);
$("input").addEventListener("input", resize);
$("input").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); $("composer").requestSubmit(); }
});
$("composer").addEventListener("submit", (e) => {
  e.preventDefault();
  const text = $("input").value.trim();
  if (!text) return;
  const chat = activeChat(state) ?? createChat(state);
  chat.title ||= text.slice(0, 40);
  chat.messages.push({ role: "user", text, at: Date.now() });
  $("input").value = "";
  resize();
  update();
  $("scroll").scrollTop = $("scroll").scrollHeight;
  toast(t.notReady);
});
$("openSettings").addEventListener("click", () => { closeDrawer($("app")); $("settings").showModal(); });
for (const [id, key] of [["theme", "theme"], ["language", "language"], ["apiUrl", "apiUrl"]]) {
  $(id).value = state.prefs[key];
  $(id).addEventListener("change", () => {
    if (!$(id).checkValidity()) return $(id).reportValidity();
    state.prefs[key] = $(id).value.trim();
    t = applyPrefs(state.prefs);
    update();
    refreshStatus();
  });
}

render();
refreshStatus();
setInterval(refreshStatus, 30000);
