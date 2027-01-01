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
  assert.equal(setTime(clock,31000).progress,30);
  assert.equal(setTime(clock,71000).progress,60);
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
  const shorter={steps:[{reps:"30 sek. na stronę"}],index:0,start:1,hold:true,setMs:5000};
  adjustSet(shorter,-15);
  assert.equal(setTime(shorter).value,10);
  assert.equal(timerTarget(shorter).target,45);
  shorter.setMs=16000;
  assert.equal(setTime(shorter).value,29);
  adjustSet(shorter,-10);
  assert.equal(setTime(shorter).value,19);
  adjustSet(shorter,-20);
  assert.equal(setTime(shorter).value,19);
  const extension={steps:[{reps:"30 sek. na stronę"}],index:0,start:1,hold:true,setMs:10000};
  adjustSet(extension,15);
  assert.equal(setTime(extension).value,35);
  extension.setMs=50000;
  assert.equal(setTime(extension).side,2);
  adjustSet(extension,10);
  assert.equal(setTime(extension).value,35);
  extension.setMs=100000;
  extension.sounded=true;
  adjustSet(extension,20);
  assert.equal(setTime(extension).value,20);
  assert.equal(extension.sounded,false);
  assert.equal(timerTarget(extension).target,105);
  assert.equal(extension.steps[0].reps,"30 sek. na stronę");
  assert.match(exerciseHint("30 sek.", "pl"), /oba pola puste/);
  assert.match(exerciseHint("1 minuta", "pl"), /Minutnik/);
  assert.match(exerciseHint("10 na nogę", "pl"), /20 ruchów/);
  assert.match(exerciseHint("10–12", "pl"), /jedną liczbę/);
  for(const lang of Object.keys(words)) {
    assert.ok(!exerciseExample(lang).includes("undefined"));
    assert.ok(exerciseHint("12",lang).includes("12"));
  }
  const row=["Press",3,"10–12",{kg:"12,5",reps:"10"}];
  assert.equal(plannedLoad(row,"pl"),"375 kg");
  const history={
    "2026-03-02":{sets:[{name:"Press",results:"101",values:[{kg:0},{kg:80},{kg:15}]}]},
    "2026-03-01":{sets:[{name:"Press",results:"1",values:[{kg:20}]}]},
    "2026-03-03":{sets:[{name:"Other",results:"1",values:[{kg:90}]},{name:"Press",results:"1"}]},
    "2026-03-04":{sets:[{name:"Press",results:"1",values:[{kg:99}]}]}
  };
  assert.deepEqual(weightHints(history,"2026-03-04",row,1),[0,12.5,20]);
  assert.deepEqual(weightHints(history,"2026-03-04",row,2),[15,12.5,20]);
  assert.deepEqual(weightHints(history,"2026-02-28",["Press"],1),[null,null,null]);
  const changed=defaultSet(row);
  changed.kg="15";changed.reps="8";
  assert.equal(defaultSet(row).kg,"12,5");
  assert.equal(suggestedReps("10 na nogę"),"20");
  assert.equal(suggestedReps("10–12"),"");
  assert.equal(suggestedReps("30 sek."),"");
  assert.ok(Number.isNaN(amount("-2",true)));
  assert.equal(amount("",true),null);
  const rec={sets:setRecord({steps:[{count:3}],notes:[{name:"Press"}],
    results:[1,1,1],entries:[defaultSet(row),changed,defaultSet(row)]})};
  assert.deepEqual(setVolume(rec),{grams:370000,reps:28,done:3,measured:3});
  rec.sets[0].results="101";
  assert.equal(setVolume(rec).grams,250000);
  rec.sets[0].values[0].kg=null;
  assert.deepEqual(setVolume(rec),{grams:125000,reps:20,done:2,measured:1});
  assert.equal(setVolume(rec,"Other").grams,0);
  assert.equal(setVolume({sets:[{results:"111"}]}).measured,0);
  assert.equal(volumeTotal([[1,rec],[2,rec]],"Press").grams,250000);
  const backup=blank();
  backup.items.a={section:"Main",name:"Test",rows:[row]};
  backup.log["2026-01-01"]={...rec,title:"Test",seconds:20,notes:[]};
  validate(JSON.parse(JSON.stringify(backup)));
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
  const tracking={sections,steps,start:1000,sectionStart:1000,index:0,
                  sectionMs:[0,0],results:[1,1,1,0,1]};
  trackSection(tracking,61000);
  tracking.start=0;
  trackSection(tracking,90000);
  tracking.start=tracking.sectionStart=91000;
  tracking.index=2;
  trackSection(tracking,121000);
  const records=recordedSections(tracking);
  assert.deepEqual(records.map(r=>[r.ms,r.partial]),[[60000,false],[30000,true]]);
  const sample={items:{},log:{a:{sectionTimes:records},b:{sectionTimes:[
    {...records[0],ms:10000,partial:true},{...records[0],ms:120000}]}}};
  const table=estimateIndex(sample);
  assert.equal(forecast(table,[sections[0]],"min").seconds,60);
  assert.equal(forecast(table,[sections[0]],"max").seconds,120);
  assert.deepEqual(forecast(table,sections,"avg"),{seconds:120,partial:true});
  assert.equal(forecast(table,[{...sections[0],rows:[["Walk",3,"30s"]]}],"avg"),null);
  sample.log.c={sectionTimes:[{...records[1],ms:90000,partial:false}]};
  assert.deepEqual(forecast(estimateIndex(sample),sections,"avg"),{seconds:180,partial:false});
  assert.equal(recordedSections({...tracking,results:[0,0,0,0,0]}).length,0);
  const legacy={items:{a:sections[0]},log:{a:{title:"A",seconds:42,sets:[{name:"Walk",results:"11"}]}}};
  assert.equal(forecast(estimateIndex(legacy),[sections[0]],"avg").seconds,42);
  legacy.log.a.sets.push({name:"Squat",results:"111"});
  assert.equal(estimateIndex(legacy).size,0);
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

const permission = Object.assign(new EventTarget(), {state:"granted"});
const storage = new Map();
let denied = true, stopped = false;
const preferences = vm.runInNewContext(source + "\ndictationPreferences", {
  HTMLElement: class {}, customElements:{get:()=>true},
  window:Object.assign(new EventTarget(),{SpeechRecognition:class {}}),
  navigator:{
    permissions:{query:async()=>permission},
    mediaDevices:{getUserMedia:async()=>{
      if(denied) throw Error();
      return {getTracks:()=>[{stop(){stopped=true}}]};
    }}
  },
  localStorage:{
    getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)
  }
});
async function openVoice(id){
  const voice=preferences(id,()=>{});
  await voice.init();
  voice.connect();
  return voice;
}
async function toggle(voice){
  let action;
  voice.settings("pl",(_,fn)=>{action=fn});
  await action();
}
const voice=await openVoice("a");
assert.equal(voice.enabled,false);
await toggle(voice);
assert.equal(voice.enabled,false);
denied=false;
await toggle(voice);
assert.ok(stopped && voice.enabled);
voice.disconnect();
const restored=await openVoice("a");
assert.ok(restored.enabled);
assert.equal((await openVoice("b")).enabled,false);
permission.state="denied";
permission.dispatchEvent(new Event("change"));
assert.equal(restored.enabled,false);
assert.equal(storage.size,0);
console.log("Microphone consent, account isolation and revocation OK");
