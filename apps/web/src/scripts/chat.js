// Message rendering. Uses textContent only, so message text is never parsed as HTML.
export function renderMessages(container, chat, { locale, copyLabel, onCopy }) {
  container.replaceChildren(...(chat?.messages ?? []).map((m) => {
    const el = document.createElement("article");
    el.className = `message ${m.role}`;
    const body = document.createElement("div");
    body.textContent = m.text;
    const footer = document.createElement("footer");
    const time = document.createElement("time");
    time.textContent = new Date(m.at).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" });
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "btn small";
    copy.textContent = copyLabel;
    copy.addEventListener("click", () => onCopy(m.text));
    footer.append(time, copy);
    el.append(body, footer);
    return el;
  }));
}
