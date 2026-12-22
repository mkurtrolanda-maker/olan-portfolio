import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL(".", import.meta.url)));
const port = Number(process.env.PORT || 3000);
const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
  ".mp4": "video/mp4",
  ".mp3": "audio/mpeg",
  ".ttf": "font/ttf",
  ".rar": "application/vnd.rar",
  ".doc": "application/msword",
  ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ".ppt": "application/vnd.ms-powerpoint",
  ".pptx": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
};

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const requested = decoded === "/" ? "/index.html" : decoded;
  const candidate = normalize(join(root, requested));
  return candidate.startsWith(root) ? candidate : null;
}

function sendText(res, status, message) {
  res.writeHead(status, { "content-type": "text/plain; charset=utf-8" });
  res.end(message);
}

const server = createServer(async (req, res) => {
  if (!req.url || !["GET", "HEAD"].includes(req.method || "GET")) {
    return sendText(res, 405, "Method Not Allowed");
  }

  const filePath = safePath(req.url);
  if (!filePath) return sendText(res, 400, "Bad Request");

  try {
    const info = await stat(filePath);
    if (!info.isFile()) return sendText(res, 404, "Not Found");
    const type = mime[extname(filePath).toLowerCase()] || "application/octet-stream";
    const headers = { "content-type": type, "accept-ranges": "bytes", "cache-control": "no-cache" };
    const range = req.headers.range;

    if (range) {
      const match = range.match(/bytes=(\d*)-(\d*)/);
      if (match) {
        const start = match[1] ? Number(match[1]) : Math.max(info.size - Number(match[2]), 0);
        const end = match[2] ? Number(match[2]) : info.size - 1;
        if (start <= end && start < info.size) {
          const boundedEnd = Math.min(end, info.size - 1);
          res.writeHead(206, { ...headers, "content-range": `bytes ${start}-${boundedEnd}/${info.size}`, "content-length": boundedEnd - start + 1 });
          if (req.method === "HEAD") return res.end();
          return createReadStream(filePath, { start, end: boundedEnd }).pipe(res);
        }
      }
      res.writeHead(416, { ...headers, "content-range": `bytes */${info.size}` });
      return res.end();
    }

    res.writeHead(200, { ...headers, "content-length": info.size });
    if (req.method === "HEAD") return res.end();
    createReadStream(filePath).pipe(res);
  } catch {
    sendText(res, 404, "Not Found");
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`OLAN portfolio listening on http://0.0.0.0:${port}`);
});
