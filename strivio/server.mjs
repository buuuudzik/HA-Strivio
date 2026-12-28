import {createServer} from "node:http";
import {readFileSync, writeFileSync, renameSync, mkdirSync} from "node:fs";
import {pathToFileURL} from "node:url";
import {join} from "node:path";

const assets = new Map([
  ["/", ["text/html", readFileSync(new URL("./index.html", import.meta.url))]],
  ["/app.js", ["text/javascript", readFileSync(new URL("./app.js", import.meta.url))]]
]);

export function createApp(directory, ingress = "172.30.32.2") {
  mkdirSync(directory, {recursive:true, mode:0o700});
  return createServer(async (req,res) => {
    function send(status, value, mime="application/json") {
      res.writeHead(status, {"Content-Type": mime+"; charset=utf-8",
        "Cache-Control":"no-store", "X-Content-Type-Options":"nosniff"});
      res.end(Buffer.isBuffer(value) ? value : JSON.stringify(value));
    }
    const uid = req.headers["x-remote-user-id"];
    if (req.socket.remoteAddress !== ingress || !/^[a-f0-9]{32}$/i.test(uid || ""))
      return send(403, {});
    const path = req.url.split("?")[0];
    if (req.method === "GET" && assets.has(path)) {
      const [mime,body] = assets.get(path);
      return send(200,body,mime);
    }
    if (path !== "/plan") return send(404,{});
    try {
      let update;
      if (req.method === "POST") {
        if (req.headers["content-type"]?.split(";")[0] !== "application/json")
          return send(415,{});
        const chunks = [];
        let size = 0;
        for await (const chunk of req) {
          size += chunk.length;
          if (size > 4000000) return send(413,{});
          chunks.push(chunk);
        }
        try { update = JSON.parse(Buffer.concat(chunks).toString()); }
        catch { return send(400,{}); }
        const data = update?.data;
        if (!Array.isArray(data?.days) || data.days.length !== 7 ||
            !data.days.every(Array.isArray) || !data.items || !data.log ||
            typeof data.items !== "object" || typeof data.log !== "object")
          return send(400,{});
      } else if (req.method !== "GET") return send(405,{});

      // Keep revision check and atomic replacement together, without yielding.
      const file = join(directory, uid+".json");
      let plan = {revision:0, data:null};
      try { plan = JSON.parse(readFileSync(file,"utf8")); }
      catch (error) { if (error.code !== "ENOENT") throw error; }
      if (update) {
        if (update.revision !== plan.revision) return send(409,{});
        plan = {revision:plan.revision+1, data:update.data};
        writeFileSync(file+".tmp",JSON.stringify(plan),{mode:0o600});
        renameSync(file+".tmp",file);
      }
      const raw = req.headers["x-remote-user-display-name"] || req.headers["x-remote-user-name"];
      // Node exposes HTTP header bytes as latin1. Ingress sends UTF-8.
      const displayName = raw && Buffer.from(raw,"latin1").toString("utf8");
      send(200, displayName ? {...plan,displayName} : plan);
    } catch (error) {
      console.error("Strivio request failed", error.code || error.name);
      send(500,{});
    }
  });
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  createApp("/data/plans").listen(8099,"0.0.0.0");
