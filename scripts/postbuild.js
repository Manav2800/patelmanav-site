// Makes every page load directly on GitHub Pages (no 404 for /privacy).
import { copyFileSync, mkdirSync } from "node:fs";
const pages = ["privacy"];
for (const page of pages) {
  mkdirSync(`dist/${page}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${page}/index.html`);
}
copyFileSync("dist/index.html", "dist/404.html");
console.log("postbuild: added", pages.join(", "), "+ 404.html");
