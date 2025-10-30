import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import url from "node:url";

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, "..", "dist");
const port = Number(process.env.PORT || 5173);
const host = process.env.HOST || "127.0.0.1";

function getContentType(filePath) {
	const ext = path.extname(filePath).toLowerCase();
	switch (ext) {
		case ".html":
			return "text/html; charset=utf-8";
		case ".js":
			return "application/javascript; charset=utf-8";
		case ".css":
			return "text/css; charset=utf-8";
		case ".json":
			return "application/json; charset=utf-8";
		case ".svg":
			return "image/svg+xml";
		case ".png":
			return "image/png";
		case ".jpg":
		case ".jpeg":
			return "image/jpeg";
		case ".gif":
			return "image/gif";
		case ".webp":
			return "image/webp";
		default:
			return "application/octet-stream";
	}
}

function safeResolve(baseDir, requestPath) {
	const decoded = decodeURIComponent(requestPath.split("?", 1)[0]);
	const resolved = path.resolve(baseDir, "." + decoded);
	if (!resolved.startsWith(baseDir)) {
		return baseDir; // prevent path traversal
	}
	return resolved;
}

const server = http.createServer((req, res) => {
	if (!req.url) {
		res.writeHead(400);
		res.end("Bad Request");
		return;
	}

	let requestPath = req.url;
	if (requestPath === "/") requestPath = "/index.html";

	let filePath = safeResolve(distDir, requestPath);

	fs.stat(filePath, (err, stats) => {
		if (!err && stats.isDirectory()) {
			filePath = path.join(filePath, "index.html");
		}

		fs.readFile(filePath, (readErr, data) => {
			if (readErr) {
				// SPA fallback to index.html for client-side routing
				const indexPath = path.join(distDir, "index.html");
				fs.readFile(indexPath, (idxErr, idxData) => {
					if (idxErr) {
						res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
						res.end("Not Found");
						return;
					}
					res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
					res.end(idxData);
				});
				return;
			}

			res.writeHead(200, { "Content-Type": getContentType(filePath) });
			res.end(data);
		});
	});
});

server.listen(port, host, () => {
	console.log(`Serving dist on http://${host}:${port}`);
});
