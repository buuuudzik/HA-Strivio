import {createApp} from "../strivio/server.mjs";
import {once} from "node:events";
import assert from "node:assert/strict";
import {mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
const dir = mkdtempSync(join(tmpdir(),"strivio-"));
const a = "a".repeat(32), b = "b".repeat(32);
async function start(ip) {
  const app = createApp(dir,ip).listen(0,"127.0.0.1");
  await once(app,"listening");
  return app;
}
let server = await start();
async function request(user, body, path="/plan", extra={}) {
  return fetch("http://127.0.0.1:"+server.address().port+path,{
    headers:{...extra,"X-Remote-User-Id":user,"Content-Type":"application/json"},
    method:body?"POST":"GET",body:JSON.stringify(body)
  });
}
try {
  assert.equal((await request(a)).status,403);
  server.close();
  server = await start("127.0.0.1");
  assert.equal((await request("")).status,403);
  for (const path of ["/","/app.js"]) assert.equal((await request(a,undefined,path)).status,200);
  const plan = {revision:0,data:{days:Array.from({length:7},()=>[]),items:{},log:{},lang:"pl"}};
  const named = await request(a,plan,"/plan",{"X-Remote-User-Display-Name":Buffer.from("Łukasz").toString("latin1")});
  assert.equal(named.status,200);
  assert.equal((await named.json()).displayName,"Łukasz");
  assert.equal((await request(a,plan)).status,409);
  assert.equal((await (await request(b)).json()).data,null);
  server.close();
  server = await start("127.0.0.1");
  assert.deepEqual(await (await request(a)).json(),{...plan,revision:1,accountId:a});
  console.log("Ingress, assets, isolation, revisions and persistence OK");
} finally {
  server.close();
  rmSync(dir,{recursive:true});
}
