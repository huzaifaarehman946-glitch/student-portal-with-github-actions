const http = require('http');

let isFaultInjected = false;

http.createServer((req, res) => {
  if (req.url === '/inject-fault') {
    isFaultInjected = true;
    res.writeHead(500, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: "CRITICAL_FAULT", message: "SLO Breached! High CPU & Memory Leak Injected." }));
  }

  if (isFaultInjected || req.url === '/error') {
    res.writeHead(500, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: "500 Internal Server Error", message: "Service Degraded" }));
  }

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ 
    status: "200 OK", 
    service: "Weather-Data-API", 
    uptime: process.uptime() + "s"
  }));
}).listen(3000, () => {
  console.log("Weather Data Aggregation API running on port 3000...");
});