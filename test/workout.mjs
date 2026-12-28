import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");
const source = read("../strivio/app.js");
assert.equal(source, read("../custom_components/strivio/app.js"));
vm.runInNewContext(source + `
  for(const [text,seconds] of [["2min",120],["1 minuta",60],["30 sek.",30],
    ["1 min 15 s",75],["01:25",85],["1,5 min",90],["10 na nogę",0],
    ["12–15",0],["30 sek. w każdą stronę",60],["30–45 sek.",45]]){
    assert.equal(setTiming(text).target,seconds,text);
  }
  const clock={start:1000,setStart:1000,setMs:0,steps:[{reps:"30 sek. na stronę"}],index:0};
  assert.equal(setTime(clock,30000).value,1);
  assert.equal(setTime(clock,31000).side,2);
  assert.equal(setTime(clock,31000).value,30);
  assert.equal(setTime(clock,61000).expired,true);
  clock.steps[0].reps="30–45 sek.";
  assert.equal(setTime(clock,31000).minimum,true);
  assert.equal(setTime(clock,31000).value,15);
  clock.hold=true;clock.setMs=5000;
  assert.equal(setTime(clock,90000).value,40);
  clock.steps[0].reps="10";
  assert.equal(setTime(clock,90000).value,5);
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
  const log={sets:setRecord({steps,notes,results:[0,0,1,0,1]})};
  assert.equal(log.sets[1].results,"101");
  assert.deepEqual(counts(log),{done:2,skip:3});
  assert.equal(complete(log),false);
  assert.equal(activeLog(log),true);
  assert.equal(activeLog({sets:[{results:"00"}]}),false);
  assert.equal(complete({sets:[{results:"11"}]}),true);
  assert.equal(complete({notes:[]}),true);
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
