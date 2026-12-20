// The way over the harbour bridge (main.js roadRouter + blockedAt, with the bridge's own walls from bridge.js): taxis, tow
// trucks and police get onto the deck at its ends, never through the railings, and the Capital's z 680 street passes beneath.
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import * as THREE from 'three';import {buildBridge} from './bridge.js';
const colliders=[],scene=new THREE.Scene();
const harbourBridge=buildBridge({scene,colliders,planeBlocks:[],camBlockers:[],makeTex:()=>new THREE.Texture(),box:(w,h,d)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d));scene.add(m);return m;}});
const inside=(x,z,[x0,x1,z0,z1])=>x>x0&&x<x1&&z>z0&&z<z1;
// the town's street to the bridge, the river road to Riverside (x 0), and two of the Capital's streets with one joining them
const capital=[[120,440,672,688],[120,440,732,748],[272,288,672,748]],town=[[-8,241,74,82],[-8,8,74,710]];
const ctx={THREE,harbourBridge,woodland:null,collidersNear:()=>colliders,clamp:(v,a,b)=>Math.min(b,Math.max(a,v)),distXZ:(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),performance,
 regionalEnvironment:{isRoad:(x,z)=>capital.some(r=>inside(x,z,r))},
 isRoadAt:(x,z)=>capital.some(r=>inside(x,z,r))||town.some(r=>inside(x,z,r))||(Math.abs(x-220)<7&&z>=76&&z<=736)};
const main=fs.readFileSync('main.js','utf8'),cut=(a,b)=>{const i=main.indexOf(a),j=main.indexOf(b,i);assert(i>=0&&j>i,a);return main.slice(i,j);};
vm.createContext(ctx);vm.runInContext(cut('function blockedAt(','// People look ahead')+cut('const roadRouter = (() => {',"console.log('[traffic]'")+';globalThis.roadRouter=roadRouter;',ctx);
const V=(x,z,y=0)=>new THREE.Vector3(x,y,z);
// every half metre of the route; no step between the deck and the land beside it except at the two ends
function leavesDeck(pts){for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],n=Math.ceil(a.distanceTo(b)/.5);for(let k=1;k<=n;k++){const p=a.clone().lerp(b,(k-1)/n),q=a.clone().lerp(b,k/n),on=v=>Math.abs(v.x-220)<10;if(on(p)!==on(q)&&p.z>92&&p.z<728)return [q.x,q.z];}}return null;}
test('a taxi from the town reaches the Capital over the deck, and comes back',()=>{
 for(const [a,b] of [[V(60,78),V(280,740)],[V(280,740),V(60,78)]]){const r=ctx.roadRouter(a,b);assert(r&&!r.unreached);assert(r.some(p=>Math.abs(p.x-220)<7&&p.z>600)||r.some(p=>Math.abs(p.x-220)<7&&p.z<140));assert.equal(leavesDeck(r),null);}
});
test('the long way round is found: Riverside to the Capital goes back through the town',()=>{const r=ctx.roadRouter(V(0,700),V(280,740));assert(r&&!r.unreached);assert(Math.min(...r.map(p=>p.z))<90);});
test('the street under the bridge passes straight beneath, and a trip can start there',()=>{
 const r=ctx.roadRouter(V(160,680),V(280,680));assert(r&&!r.unreached);assert(r.every(p=>p.z<700&&p.z>660));
 const s=ctx.roadRouter(V(220,680,.3),V(280,740));assert(s&&!s.unreached);assert(Math.min(...s.map(p=>p.z))>660);
});
test('the ramp is clear for a car on the deck, its railings are not, and from the ground the ramp is solid',()=>{
 for(let z=92;z<730;z+=3)assert.equal(ctx.blockedAt(220,z,1.6,harbourBridge.heightAt(z)),false);
 assert.equal(ctx.blockedAt(229,300,1.6,harbourBridge.heightAt(300)),true);assert.equal(ctx.blockedAt(220,110,1),true);
});
