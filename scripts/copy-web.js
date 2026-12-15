const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "www");
const files = [
  "index.html",
  "style.css",
  "app.js",
  "manifest.json",
  "service-worker.js"
];

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

for (const file of files) {
  const source = path.join(root, file);
  if (!fs.existsSync(source)) {
    throw new Error("Required app file is missing: " + file);
  }
  fs.copyFileSync(source, path.join(output, file));
}

console.log("Kids Fun World web files prepared in www/");
