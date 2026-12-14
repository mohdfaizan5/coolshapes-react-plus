// Renders shapes from the BUILT library (dist/) into a static HTML file.
// Usage: npm run build && node playground/render-static.mjs
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { writeFileSync } from "node:fs";
import * as cs from "../dist/esm/coolshapes.js";

const h = React.createElement;
const rows = [
  ["Original", {}],
  ["color=#6366f1", { color: "#6366f1" }],
  ["color=#22c55e, noise=false", { color: "#22c55e", noise: false }],
];
let html = `<!doctype html><meta charset="utf-8"><title>coolshapes static preview</title>
<body style="font-family:system-ui;margin:24px;background:#fafafa">`;
for (const [label, props] of rows) {
  html += `<h3>${label}</h3><div style="display:flex;flex-wrap:wrap;gap:8px">`;
  for (const type of Object.keys(cs.shapes)) {
    html += renderToStaticMarkup(h(cs.shapes[type][0], { size: 90, ...props }));
  }
  html += `</div>`;
}
writeFileSync(new URL("./static.html", import.meta.url), html + "</body>");
console.log("wrote playground/static.html");
