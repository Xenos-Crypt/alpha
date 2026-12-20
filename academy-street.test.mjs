// The weapons shop, the Heroes Academy and the Special Force HQ (adventure-services.js): open towards their street, with the
// desk inside and walls on the other three sides; and their street joins the town (road-links.js, access-roads.js).
import test from 'node:test';import assert from 'node:assert/strict';import * as THREE from 'three';
const el=()=>({append(){},querySelector:()=>el(),replaceChildren(){},style:{}});
globalThis.document={createElement:el,body:{append(){}}};
const {buildAdventureServices}=await import('./adventure-services.js');const {LINKS}=await import('./road-links.js');const {ACCESS_ROADS}=await import('./access-roads.js');
const solids=[],roads=[],interactables=[],person=()=>({root:new THREE.Group()});
buildAdventureServices({scene:new THREE.Scene(),interactables,destinations:[],sign(){},makePerson:person,
 box:(w,h,d,x,y,z,c,solid)=>{const r=[x-w/2,x+w/2,z-d/2,z+d/2];if(solid)solids.push(r);else if(c===0x44535b)roads.push(r);}});
const desks=interactables.filter(i=>i.pos.x>0),hit=(x,z)=>solids.some(([a,b,c,d])=>x>a-.4&&x<b+.4&&z>c-.4&&z<d+.4);
test('each is entered from its street side only',()=>{
 assert.equal(desks.length,3);
 for(const {pos,label} of desks){
  const walk=(dx,dz)=>{for(let s=.2;s<30;s+=.2)if(hit(pos.x+dx*s,pos.z+dz*s))return false;return true;};
  assert(walk(0,1),label+': open to the street');assert(!walk(0,-1),label+': back');assert(!walk(1,0),label+': side');assert(!walk(-1,0),label+': side');
 }
});
test('the street joins the town, and a driveway leads to both buildings on it',()=>{
 const touch=(p,q)=>p[0]<q[1]&&q[0]<p[1]&&p[2]<q[3]&&q[2]<p[3],[street]=roads,town=[155.5,164.5,-164.5,164.5];
 const net=[street];for(let more=true;more;){more=false;for(const l of LINKS)if(!net.includes(l)&&net.some(n=>touch(n,l))){net.push(l);more=true;}}
 assert(net.some(l=>touch(l,town)));
 for(const x of [220,300])assert(ACCESS_ROADS.some(r=>touch(r,street)&&r[0]>=x-13&&r[1]<=x+13&&r[2]<-245),'driveway at x '+x);
});
