const fs = require("fs");
const path = require("path");
const esbuild = require("esbuild");

const root = path.resolve(__dirname, "..");
const output = path.join(root, "www");
const files = ["index.html", "style.css", "manifest.json", "service-worker.js"];

async function build() {
  fs.rmSync(output, { recursive: true, force: true });
  fs.mkdirSync(output, { recursive: true });

  for (const file of files) {
    const source = path.join(root, file);
    if (!fs.existsSync(source)) throw new Error("Required app file is missing: " + file);
    fs.copyFileSync(source, path.join(output, file));
  }

  await esbuild.build({
    entryPoints: [path.join(root, "app.js")],
    outfile: path.join(output, "app.js"),
    bundle: true,
    platform: "browser",
    format: "iife",
    target: ["es2020"]
  });

  console.log("Kids Fun World web files and voice plugin prepared in www/");
}

build().catch(error => { console.error(error); process.exit(1); });
