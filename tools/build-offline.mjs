import fs from "fs";
import * as Babel from "@babel/standalone";

const html = fs.readFileSync("../index.html", "utf8");
const css = html.match(/<style>([\s\S]*?)<\/style>/)[1];
const app = html.match(/<script type="text\/babel">([\s\S]*?)<\/script>/)[1];

// Soft modern blocks (2026-12-21): carry the look, art and motion into the offline file.
// Art is inlined as data URIs so the file still needs no network.
const block = (name) => { const m = html.match(new RegExp(`<!-- ${name}:start -->([\\s\\S]*?)<!-- ${name}:end -->`)); return m ? m[1] : ""; };
const inlineArt = (text) => text.replace(/assets\/art\/([\w-]+_3d_v01\.webp)/g, (_, f) =>
  "data:image/webp;base64," + fs.readFileSync(`../assets/art/${f}`).toString("base64"));
// No web font link in the offline file: it makes no network calls and uses the system font instead.
const smHead = inlineArt(block("soft-modern")).replace(/<link [^>]*>/g, "");
const smBody = block("soft-modern-js");
// Pictures used by the components (<Pic n="..."/>): pass every one in as window.KG_ART.
const names = [...new Set([...app.matchAll(/(?:pic:|<(?:Pic|Ob) n=)"([a-z_]+)"/g)].map((m) => m[1]))].sort();
const art = JSON.stringify(Object.fromEntries(names.map((n) => [n, inlineArt(`assets/art/${n}_3d_v01.webp`)])));

const compiled = Babel.transform(app, { presets: ["react"] }).code;
fs.writeFileSync("./_compiled.js", compiled); // for node --check

const react = fs.readFileSync("./node_modules/react/umd/react.production.min.js", "utf8");
const reactDom = fs.readFileSync("./node_modules/react-dom/umd/react-dom.production.min.js", "utf8");

const out = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Keygarden: Symbol Typing Trainer (offline)</title>
<style>${inlineArt(css)}</style>
${smHead}
</head>
<body>
<div id="root"></div>
<script>${react}</script>
<script>${reactDom}</script>
<script>window.KG_ART=${art};</script>
<script>${compiled}</script>
${smBody}
</body>
</html>
`;
fs.writeFileSync("../keygarden-offline.html", out);
console.log("built keygarden-offline.html");
console.log("react umd bytes:", react.length, "| react-dom umd bytes:", reactDom.length);
console.log("compiled app bytes:", compiled.length);
console.log("total file KB:", Math.round(out.length / 1024));
