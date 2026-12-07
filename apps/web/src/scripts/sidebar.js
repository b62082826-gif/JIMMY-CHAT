const mobile = window.matchMedia("(max-width: 860px)");

export function initSidebar(app, toggle, scrim) {
  toggle.addEventListener("click", () => app.classList.toggle(mobile.matches ? "drawer" : "collapsed"));
  scrim.addEventListener("click", () => closeDrawer(app));
  document.addEventListener("keydown", (e) => e.key === "Escape" && closeDrawer(app));
}

export const closeDrawer = (app) => app.classList.remove("drawer");
