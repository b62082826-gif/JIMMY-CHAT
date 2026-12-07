export const strings = {
  en: { newChat: "New chat", search: "Search history", settings: "Settings", noModel: "No model yet", welcome: "How can I help today?", tagline: "A private AI chat that runs on your own server.", placeholder: "Message minimal", hint: "Enter to send, Shift+Enter for a new line", send: "Send", theme: "Appearance", language: "Language", apiUrl: "API address", privacy: "Conversations are stored in this browser only.", done: "Done", untitled: "Untitled chat", rename: "Rename", remove: "Delete", confirmDelete: "Delete this conversation?", copy: "Copy", copied: "Copied", copyFailed: "Could not copy", saveFailed: "Could not save in this browser", online: "Server online", offline: "Server offline", notReady: "Message saved. AI replies are not available yet in this phase.", prompts: ["Explain how a transformer works", "Help me write a Rust function", "Summarize an idea in three points", "Plan my study week"] },
  th: { newChat: "แชทใหม่", search: "ค้นหาประวัติ", settings: "ตั้งค่า", noModel: "ยังไม่มีโมเดล", welcome: "วันนี้ให้ช่วยอะไรดี", tagline: "AI แชทส่วนตัวที่รันบนเซิร์ฟเวอร์ของคุณเอง", placeholder: "ส่งข้อความถึง minimal", hint: "Enter เพื่อส่ง, Shift+Enter ขึ้นบรรทัดใหม่", send: "ส่ง", theme: "ธีม", language: "ภาษา", apiUrl: "ที่อยู่ API", privacy: "บทสนทนาถูกเก็บในเบราว์เซอร์นี้เท่านั้น", done: "เสร็จสิ้น", untitled: "แชทไม่มีชื่อ", rename: "เปลี่ยนชื่อ", remove: "ลบ", confirmDelete: "ลบบทสนทนานี้ใช่ไหม", copy: "คัดลอก", copied: "คัดลอกแล้ว", copyFailed: "คัดลอกไม่สำเร็จ", saveFailed: "บันทึกในเบราว์เซอร์ไม่สำเร็จ", online: "เซิร์ฟเวอร์ออนไลน์", offline: "เซิร์ฟเวอร์ออฟไลน์", notReady: "บันทึกข้อความแล้ว เฟสนี้ AI ยังตอบไม่ได้", prompts: ["อธิบายการทำงานของ Transformer", "ช่วยเขียนฟังก์ชัน Rust", "สรุปไอเดียเป็นสามข้อ", "วางแผนอ่านหนังสือสัปดาห์นี้"] },
};

export function applyPrefs(prefs) {
  const t = strings[prefs.language] ?? strings.en;
  document.documentElement.dataset.theme = prefs.theme;
  document.documentElement.lang = prefs.language;
  for (const el of document.querySelectorAll("[data-i18n]")) el.textContent = t[el.dataset.i18n];
  for (const el of document.querySelectorAll("[data-i18n-placeholder]")) el.placeholder = t[el.dataset.i18nPlaceholder];
  return t;
}
