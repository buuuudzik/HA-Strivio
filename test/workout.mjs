import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
const source = read("../strivio/app.js");
assert.equal(source, read("../custom_components/strivio/app.js"));
vm.runInNewContext(source + `
  const ref = localDay("2024-02-29");
  assert.deepEqual(statBounds(1,ref).map(stamp),["2024-02-01","2024-02-29"]);
  assert.deepEqual(statBounds(2,ref,-1).map(stamp),["2023-10-01","2023-12-31"]);
  assert.deepEqual(statBounds(0,localDay("2027-01-01")).map(stamp),["2026-12-28","2027-01-03"]);
  assert.deepEqual(statBounds(3,ref,-1).map(stamp),["2023-01-01","2023-12-31"]);
  const plan=blank();
  recordSchedule(plan,"2024-01-01");
  recordSchedule(plan,"2024-01-02");
  plan.items.a={name:"A"};
  plan.days[2].push("a");
  recordSchedule(plan,"2024-01-03");
  assert.equal(scheduleHistory(plan).length,2);
  assert.equal(plan.schedules["2024-01-01"][2],"");
  assert.equal(plan.schedules["2024-01-03"][2],"A");
  const sections = [{name:"A", section:"Warmup", rows:[["Walk",2,"30s"]]},
                    {name:"B", section:"Main", rows:[["Squat",3,"10"]]}];
  const notes = [];
  const steps = expandWorkout(sections, notes);
  assert.equal(steps.length, 5);
  steps[2].note.text = "test";
  assert.equal(steps[3].note.text, "test");
  assert.equal(steps[1].note.text, "");
  const today = stamp(new Date());
  const snapshot = JSON.parse(JSON.stringify({
    today, id:today, sections, notes, summary:"ok", ms:3000, index:3
  }));
  assert.ok(validPause(snapshot));
  const resumed = expandWorkout(snapshot.sections, snapshot.notes)[snapshot.index];
  assert.equal(resumed.set, 2);
  assert.equal(resumed.note.text, "test");
  assert.ok(!validPause({...snapshot,today:"2001-01-01"}));
  assert.ok(!validPause({...snapshot,index:5}));
  assert.ok(!validPause({...snapshot,notes:[]}));
  assert.equal(symbol("💪"), "💪");
  assert.equal(symbol("<img>"), "");
`, {assert, HTMLElement: class {}, customElements:{get:()=>true}});
console.log("Workout, pause expiry, icons and UI parity OK");
