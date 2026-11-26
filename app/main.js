// StatAtlas bootstrap: wire the router to the page and redraw charts when
// the window size changes, so a resized chart stays crisp.
import { route } from "./views.js";

window.addEventListener("hashchange", route);

let resizeTimer = null;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(route, 200);
});

route();
