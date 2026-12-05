import { expect, test } from "vitest";
import { readArchive } from "../src/import/archive";
import { prepareScene } from "../src/replay/scene";
import { framesOf, timeOf, validateShot, type Draft } from "../src/production/contracts";
import { ReplayIndex } from "../src/production/events";
import { archive } from "./fixture";

const index = new ReplayIndex(prepareScene(readArchive(archive())), () => 10);
const shot: Draft = { name: "交火", inSec: 50, outSec: 58, speed: 1, camera: {mode:"frame_units", unitIds:[30,20], atSec:53.5},
  output: {width:1920,height:1080,fps:60} };

test("match times, entity roles and provenance survive a search and a clip export", () => {
  const {items} = index.findEvents({replayToken:"test", kinds:["fire"], actorId:30, targetId:20});
  expect(items).toHaveLength(1);
  expect(items[0]).toMatchObject({matchSec:53.5, source:"stream"});
  expect(items[0].estimatedImpactSec).toBeGreaterThan(53.5);
  const cues = index.cues(shot).filter(c => c.eventId === items[0].eventId);
  expect(cues.map(c => c.source)).toEqual(["stream","estimated_flight"]);
  expect(cues[0].frame).toBe(210);
  expect(timeOf(shot,210)).toBe(53.5);
  expect(framesOf(shot)).toBe(480);
  const {items: kills} = index.findEvents({replayToken:"test", kinds:["unit_destroyed"], targetId:21});
  expect(kills[0]).toMatchObject({actorId:null, source:"match_stats"});
});

test("unit positions respect transport and lifetime, and export holds the final track position", () => {
  const result = index.findUnits({replayToken:"test", name:"epokha", atSec:16});
  expect(result.items[0]).toMatchObject({id:20, team:"alpha", phase:"alive"});
  expect(index.position(20,21)).toEqual(index.position(21,21));
  expect(index.position(20,118)).toBeNull();
  expect(index.position(20,118,true)).toEqual(index.position(20,70,true));
});

test("subframe cues and exclusive end times cannot point beyond the last output frame", () => {
  expect(index.cues({...shot,inSec:53.49,outSec:53.505})[0].frame).toBeNull();
  expect(index.cues({...shot,outSec:53.5}).some(c => c.matchSec===53.5)).toBe(false);
  expect(framesOf({...shot,speed:2})).toBe(240);
  expect(() => validateShot({...shot,outSec:200},118)).toThrow();
  expect(() => validateShot({...shot,output:{...shot.output,width:1919}},118)).toThrow();
});
