// Serve the built site inside the Playwright container without a Ruby runtime.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "../../_site");
if (!fs.existsSync(path.join(root, "index.html"))) throw new Error("Build _site with Jekyll before running STATIC_SITE=1 checks.");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".pdf": "application/pdf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

http
  .createServer((request, response) => {
    let filename;
    try {
      filename = path.resolve(root, `.${decodeURIComponent(new URL(request.url, "http://localhost").pathname)}`);
      if (!filename.startsWith(`${root}${path.sep}`) && filename !== root) throw new Error("Invalid path");
      if (fs.statSync(filename).isDirectory()) filename = path.join(filename, "index.html");
      if (!fs.statSync(filename).isFile()) throw new Error("Not a file");
    } catch {
      response.writeHead(404);
      response.end("Not found");
      return;
    }
    response.writeHead(200, { "Content-Type": types[path.extname(filename)] || "application/octet-stream" });
    const stream = fs.createReadStream(filename);
    stream.on("error", () => response.destroy());
    stream.pipe(response);
  })
  .listen(4000, "127.0.0.1", () => console.log("Serving _site at http://127.0.0.1:4000"));
