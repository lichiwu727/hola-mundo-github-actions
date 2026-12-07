const http = require("http");

function handler(req, res) {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok" }));
  }
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end("<h1>¡Hola Mundo desde Node.js!</h1><p>Desplegado con GitHub Actions, Docker Hub y Render.</p>");
  }
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("No encontrado");
}

const server = http.createServer(handler);

if (require.main === module) {
  const port = process.env.PORT || 3000;
  server.listen(port, () => console.log(`Servidor escuchando en el puerto ${port}`));
}

module.exports = { server, handler };
