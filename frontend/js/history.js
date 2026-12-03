export function createChat(state) {
  const chat = { id: crypto.randomUUID(), title: "", messages: [] };
  state.chats.unshift(chat);
  state.activeId = chat.id;
  return chat;
}

export const activeChat = (state) => state.chats.find((c) => c.id === state.activeId);

export function deleteChat(state, id) {
  state.chats = state.chats.filter((c) => c.id !== id);
  if (state.activeId === id) state.activeId = state.chats[0]?.id ?? null;
}

export function searchChats(state, query) {
  const q = query.trim().toLowerCase();
  if (!q) return state.chats;
  return state.chats.filter((c) => [c.title, ...c.messages.map((m) => m.text)].some((t) => t.toLowerCase().includes(q)));
}
