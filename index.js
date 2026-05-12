const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const { promises: fsp } = fs;

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";
const ROOT = __dirname;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".csv": "text/csv; charset=utf-8",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ".xls": "application/vnd.ms-excel",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function send(response, statusCode, body, contentType) {
  response.writeHead(statusCode, { "Content-Type": contentType });
  response.end(body);
}

function resolvePath(urlPath) {
  const safePath = decodeURIComponent(urlPath.split("?")[0]);
  const normalized = safePath === "/" ? "index.html" : safePath.replace(/^[/\\]+/, "");
  const fullPath = path.join(ROOT, normalized);
  return fullPath.startsWith(ROOT) ? fullPath : null;
}

function getLanAddresses() {
  const interfaces = os.networkInterfaces();
  const addresses = [];

  Object.values(interfaces).forEach((entries) => {
    (entries || []).forEach((entry) => {
      if (!entry || entry.family !== "IPv4" || entry.internal) {
        return;
      }
      addresses.push(entry.address);
    });
  });

  return [...new Set(addresses)];
}

async function renderHtml(filePath, stack = []) {
  const includePattern = /<!--#include virtual="([^"]+)" -->/g;

  if (stack.includes(filePath)) {
    throw new Error(`Circular include detected for ${filePath}`);
  }

  const source = await fsp.readFile(filePath, "utf8");
  const nextStack = stack.concat(filePath);
  let lastIndex = 0;
  let result = "";
  let match;

  while ((match = includePattern.exec(source)) !== null) {
    result += source.slice(lastIndex, match.index);
    const includePath = resolvePath(`/${match[1]}`);
    if (!includePath) {
      throw new Error(`Forbidden include path: ${match[1]}`);
    }
    result += await renderHtml(includePath, nextStack);
    lastIndex = includePattern.lastIndex;
  }

  return result + source.slice(lastIndex);
}

const server = http.createServer(async (request, response) => {
  const filePath = resolvePath(request.url || "/");
  if (!filePath) {
    send(response, 403, "Forbidden", "text/plain; charset=utf-8");
    return;
  }

  try {
    const stats = await fsp.stat(filePath);
    if (!stats.isFile()) {
      send(response, 404, "Not Found", "text/plain; charset=utf-8");
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[extension] || "application/octet-stream";

    if (extension === ".html") {
      const html = await renderHtml(filePath);
      send(response, 200, html, contentType);
      return;
    }

    const data = await fsp.readFile(filePath);
    send(response, 200, data, contentType);
  } catch (error) {
    if (error && error.code === "ENOENT") {
      send(response, 404, "Not Found", "text/plain; charset=utf-8");
      return;
    }
    send(response, 500, "Internal Server Error", "text/plain; charset=utf-8");
  }
});

server.listen(PORT, HOST, () => {
  console.log("U-Pass prototype server running");
  console.log(`Local : http://localhost:${PORT}`);
  getLanAddresses().forEach((address) => {
    console.log(`LAN   : http://${address}:${PORT}`);
  });
});
