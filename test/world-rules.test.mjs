import {test} from "node:test";
import assert from "node:assert/strict";
import {portalEncounter,weatherImpact,edenLoadout,LIGHTNING_GARAGE_QUEST} from "../src/world-rules.mjs";
test("pink portal waits then matches Eden",()=>{
 assert.equal(portalEncounter({tier:"mythic",players:["a"]}).state,"waiting");
 assert.deepEqual(portalEncounter({tier:"mythic",players:["a"],waitExpired:true}).opponents,["a","Eden"]);
});
test("human pair takes priority; reward is a chance",()=>{
 assert.deepEqual(portalEncounter({tier:"mythic",players:["a","b","c"],waitExpired:true}),{state:"battle",opponents:["a","b"],reward:"mythic-opportunity-spin"});
});
test("weather affects movement and hazards",()=>{
 assert.equal(weatherImpact("flood").speedMultiplier,.5);
 assert.equal(weatherImpact("thunderstorm",{touchingEnergizedMetal:true}).damagePerSecond,8);
 assert.equal(weatherImpact("thunderstorm").damagePerSecond,0);
});
test("Eden counters fire with variable options",()=>{
 assert.deepEqual(edenLoadout(["fire"],()=>0),["water"]);
 assert.deepEqual(edenLoadout(["fire"],()=>.99),["ice"]);
});
test("quest points to Lightning Garage",()=>assert.equal(LIGHTNING_GARAGE_QUEST.destination,"lightning-garage"));
