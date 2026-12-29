import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../strivio/app.js", import.meta.url), "utf8");
const tones = [];
let context, primed = false;
class AudioContext {
  constructor() { context = this; }
  state = "suspended";
  currentTime = 0;
  createBuffer() { return {}; }
  createBufferSource() {
    return { connect() {}, start() { primed = true; } };
  }
  async resume() {
    assert.ok(primed);
    this.state = "running";
  }
  createOscillator() {
    return { frequency: {}, connect() {}, stop() {},
      start(time) { tones.push([this.frequency.value, time]); } };
  }
  createGain() {
    return { connect() {}, gain: { setValueAtTime() {},
      linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} } };
  }
}
const audio = vm.runInNewContext(
  source.slice(source.indexOf("const soundLabels"), source.indexOf("function timerTarget")) +
    "\ntimerAudio()", { window: { webkitAudioContext: AudioContext }, setTimeout, clearTimeout });
assert.ok(await audio.prepare());
for (const [sound, count] of [[undefined,3],["chime",2],["pulse",6],["siren",4]]) {
  context.state = "interrupted";
  primed = false;
  tones.length = 0;
  assert.ok(await audio.play(sound));
  assert.equal(tones.length, count);
  assert.ok(primed);
}
tones.length = 0;
assert.equal(await audio.play("beep", () => false), false);
context.state = "interrupted";
context.resume = async () => { throw Error("blocked"); };
assert.equal(await audio.play("beep"), false);
context.resume = () => new Promise(() => {});
assert.equal(await audio.play("beep"), false);
assert.equal(tones.length, 0);
console.log("Alarm presets, interrupted audio, stale playback and blocked resume OK");

const retry = { hidden: true };
const display = {
  dataset: {}, isConnected: true, classList: { toggle() {} },
  querySelector(key) { return key === ".retry-alarm" ? retry : {}; },
};
const session = { start: 1 };
let calls = 0;
const panel = {
  calendarDay: 1, stamp: () => 1, document: { hidden: true },
  session, d: { timerAlarm: true }, setTime: () => ({ expired: true }),
  duration: String, audio: { play: async () => ++calls > 1 },
  root: { querySelector: key => key === ".setclock" ? display : key === ".retry-alarm" ? retry : null },
};
vm.runInNewContext(source.slice(source.indexOf("this.tick = () =>"),
  source.indexOf("function focusExercise()")), panel);
panel.tick();
assert.equal(calls, 0);
panel.document.hidden = false;
panel.tick();
panel.tick();
await Promise.resolve();
assert.equal(retry.hidden, false);
panel.tick();
assert.equal(calls, 1);
retry.hidden = true;
panel.tick();
await Promise.resolve();
panel.tick();
assert.equal(calls, 2);
assert.equal(session.sounded, true);
console.log("Hidden page, manual retry and duplicate prevention OK");
