// Fake error rates: GET /<flag>. new_checkout is unhealthy, the others are fine.
import { createServer } from "node:http";
const BASE = { new_checkout: 8, express_shipping: 0.4, dark_mode: 0.6 };
createServer((req, res) => {
  const base = BASE[(req.url ?? "/").slice(1).split("?")[0]];
  if (base === undefined) return res.writeHead(404).end("{}");
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ error_rate: Math.round((base + (Math.random() - 0.5) * 0.4) * 100) / 100 }));
}).listen(4999, () => console.log("metrics on http://localhost:4999"));
