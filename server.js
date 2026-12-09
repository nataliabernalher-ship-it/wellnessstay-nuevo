// Servidor estático mínimo de WellnessStay (la web vive en la raíz).
// Uso: node server.js  →  http://localhost:4321/
// Emula cleanUrls + trailingSlash:false de Vercel.
const http = require("http");
const fs = require("fs");
const path = require("path");

const root = __dirname;
const port = Number(process.env.PORT) || 4321;
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

http
  .createServer((req, res) => {
    const [pathname, search = ""] = decodeURIComponent(req.url).split("?");
    const qs = search ? `?${search}` : "";
    let urlPath = pathname;

    // trailingSlash: false
    if (urlPath.length > 1 && urlPath.endsWith("/")) {
      res.writeHead(308, { Location: urlPath.replace(/\/+$/, "") + qs }).end();
      return;
    }

    // cleanUrls: /page.html → /page ; /dir/index.html → /dir
    if (/\.html$/i.test(urlPath)) {
      let clean = urlPath.replace(/\.html$/i, "") || "/";
      if (clean.endsWith("/index")) clean = clean.slice(0, -"/index".length) || "/";
      res.writeHead(308, { Location: clean + qs }).end();
      return;
    }

    let file = path.normalize(path.join(root, urlPath === "/" ? "" : urlPath));
    if (!file.startsWith(root)) {
      res.writeHead(403).end();
      return;
    }

    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      file = path.join(file, "index.html");
    } else if (!path.extname(urlPath)) {
      const asHtml = `${file}.html`;
      if (fs.existsSync(asHtml) && fs.statSync(asHtml).isFile()) file = asHtml;
      else if (fs.existsSync(path.join(file, "index.html"))) file = path.join(file, "index.html");
    }

    fs.readFile(file, (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("No encontrado");
        return;
      }
      res.writeHead(200, {
        "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream",
      });
      res.end(data);
    });
  })
  .listen(port, () => console.log(`WellnessStay en http://localhost:${port}/`));
