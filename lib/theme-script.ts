import { themeColors } from "./site";

/**
 * Inline script that runs before paint: applies the stored or system theme to
 * `<html data-theme>` and keeps the browser UI colour in sync with it.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t;var c=t==="dark"?"${themeColors.dark}":"${themeColors.light}";document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.setAttribute("content",c)})}catch(e){}})()`;
