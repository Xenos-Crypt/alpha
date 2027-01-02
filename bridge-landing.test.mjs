// Where the harbour bridge comes down in the Capital (bridge.js, regional-environment.js): the z 720 street ends at the
// ramp on both sides instead of running into its wall, and the way out to the z 760 street has nothing standing in it.
import test from 'node:test';import assert from 'node:assert/strict';import * as THREE from 'three';import {buildBridge} from './bridge.js';import {buildRegionalEnvironment} from './regional-environment.js';
const boxes=[],lights=[],lamps=[],scene=new THREE.Scene(),box=(w,h,d,x,y,z,color)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d));m.position.set(x,y,z);boxes.push({w,h,d,x,y,z,color});return m;},makeTex=()=>new THREE.Texture();
const bridge=buildBridge({scene,box,colliders:[],planeBlocks:[],makeTex});boxes.length=0;
const region=buildRegionalEnvironment({scene,box,makeTex,insideCollider:()=>false,addBird(){},addTrafficLight:(x,z,yaw)=>lights.push({x,z,yaw}),addLampSpot:(x,y,z)=>lamps.push({x,z})});
const over=(b,x0,x1,z0,z1)=>b.x+b.w/2>x0&&b.x-b.w/2<x1&&b.z+b.d/2>z0&&b.z-b.d/2<z1,ground=(x,z)=>bridge.groundAt(x,z,.4)??region.groundAt(x,z);
test('no street, zebra or signal leads into the side of the ramp',()=>{
 for(let x=208.5;x<232;x+=.5)for(let z=712;z<=728;z+=.5)assert.equal(region.isRoad(x,z),false);
 assert(!region.roadMeshes.some(m=>{const g=m.geometry.parameters;return over({x:m.position.x,z:m.position.z,w:g.width,d:g.depth},208,232,713,727);}));
 assert(!boxes.some(b=>b.y>.3&&b.h<.02&&over(b,208.5,231.5,713,727)),'no paint');
 assert.equal(lights.filter(l=>l.z===711&&l.x===209||l.z===729&&l.x===231).length,0);
 assert.equal(lights.filter(l=>Math.abs(l.z-720)===9&&[191,209,231,249].includes(l.x)).length,6);   // three arms each
 for(const x of [200,240])assert(region.isRoad(x,720));for(const x of [190,250,400])assert(region.isRoad(x,720));
 assert(region.isRoad(220,680)&&region.isRoad(220,760));   // the streets either side of it still run through
});
test('from the deck to the z 760 street: no kerb, no lamp post, no step, and a pavement each side',()=>{
 assert(!boxes.some(b=>b.y+b.h/2>.33&&over(b,213,227,727,752)),'nothing raised across the carriageway');
 assert(!lamps.some(l=>Math.abs(l.x-220)<7.5&&l.z>685&&l.z<752));
 for(const x of [215,220,225]){let y=ground(x,700);y=bridge.heightAt(700);for(let z=700;z<=765;z+=.25){const g=bridge.groundAt(x,z,y)??region.groundAt(x,z);assert(Math.abs(g-y)<.05,`${x},${z}: ${y} -> ${g}`);y=g;}assert.equal(y,.28);}
 for(const x of [209,211,229,231])for(let z=731;z<752;z++)assert.equal(ground(x,z),.4);
 for(let z=712.5;z<727;z++)for(const x of [209,231])assert.equal(ground(x,z),.4);
});
test('the ground round the landing is the level of the streets and pavements you see',()=>{
 for(const [x,z]of [[200,720],[240,720],[200,740],[180,760],[260,760]])assert.equal(ground(x,z),.28);
 for(const [x,z]of [[191,740],[249,740],[249,711]])assert.equal(ground(x,z),.4);
});
