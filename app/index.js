const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hello from Node.js behind Nginx!");
});

server.listen(3000, () => {
  console.log("Node app running on port 3000");
});
