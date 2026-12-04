// Prototype rules, not a multiplayer or reward authority.
export const PORTAL_COLORS = Object.freeze({common:"white",uncommon:"green",rare:"blue",epic:"purple",legendary:"gold",mythic:"pink"});
export const WEATHER = Object.freeze({
 clear:{speed:1}, rain:{speed:.85}, flood:{speed:.5}, mud:{speed:.65},
 thunderstorm:{speed:1,electrifiedMetalDamagePerSecond:8},
 fireTornado:{speed:1,hazardDamagePerSecond:12,counters:["water","ice"]},
 blizzard:{speed:.65}, sandstorm:{speed:.85}
});
export function weatherImpact(kind,{touchingEnergizedMetal=false,insideTornado=false}={}){
 const rule=WEATHER[kind]??WEATHER.clear;
 return {speedMultiplier:rule.speed,damagePerSecond:(touchingEnergizedMetal?(rule.electrifiedMetalDamagePerSecond??0):0)+(insideTornado?(rule.hazardDamagePerSecond??0):0)};
}
export function portalEncounter({tier,players,waitExpired=false}){
 const unique=[...new Set(players)];
 if(tier!=="mythic") return {state:"standard",tier};
 if(unique.length>=2) return {state:"battle",opponents:unique.slice(0,2),reward:"mythic-opportunity-spin"};
 if(unique.length===1&&waitExpired) return {state:"battle",opponents:[unique[0],"Eden"],reward:"mythic-opportunity-spin"};
 return {state:"waiting"};
}
const counters={fire:["water","ice"],water:["electric","ice"],ice:["fire"],electric:["earth"],earth:["water"]};
export function edenLoadout(elements,rng=Math.random){
 const options=elements.flatMap(e=>counters[e]??[]);
 const pool=options.length?options:["fire","water","ice","electric","earth"];
 return elements.map(()=>pool[Math.floor(rng()*pool.length)]);
}
export const LIGHTNING_GARAGE_QUEST=Object.freeze({id:"missing-child",clue:"My child went missing near the Lightning Garage.",destination:"lightning-garage",objective:"Locate the missing child and return them safely."});
