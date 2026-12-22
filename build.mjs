import { cp, mkdir, readdir, rm } from "node:fs/promises";
import { extname, join } from "node:path";

const output = "dist";
const allowedExtensions = new Set([
  ".html",
  ".css",
  ".js",
  ".json",
  ".png",
  ".jpg",
  ".jpeg",
  ".svg",
  ".pdf",
  ".mp4",
  ".mp3",
  ".ppt",
  ".pptx",
  ".doc",
  ".docx",
  ".rar",
  ".ttf",
]);

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

const entries = await readdir(".", { withFileTypes: true });
await Promise.all(entries.map(async (entry) => {
  if (entry.name.startsWith(".") || entry.name === "node_modules" || entry.name === output) return;
  if (entry.isDirectory()) return;
  if (!allowedExtensions.has(extname(entry.name).toLowerCase())) return;
  await cp(join(".", entry.name), join(output, entry.name));
}));

console.log("Static site built in dist.");
