// Renders cv/cv.html to public/cv/Emmanuel_Bamgbala_CV.pdf.
// Needs Playwright with Chromium installed (npx playwright install chromium).
// Usage: node scripts/build-cv.mjs
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "cv", "cv.html");
const output = path.join(root, "public", "cv", "Emmanuel_Bamgbala_CV.pdf");

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(source).href, { waitUntil: "networkidle" });
await page.pdf({ path: output, format: "A4", printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`CV written to ${path.relative(root, output)}`);
