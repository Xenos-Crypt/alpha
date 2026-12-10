import {conditionFactors} from './crash-infrastructure.js';
import * as THREE from 'three';
// BRIDGE TRAFFIC: cars and walkers going back and forth over the river bridge (x 0) and the harbour bridge (x 220), in
// proper lanes (northbound on the west lane, southbound on the east), stopping for the lift bridge and for anything in
// their lane ahead, whichever way it faces. A car faces the way it drives from the start, is never shoved backwards
// along the road by something running into it (it stops instead), and turns round at the end of its run only when the
// other lane there is clear.
export function buildBridgeTraffic(ctx){const cars=[],walkers=[],routes=[{x:0,min:140,max:680,foot:5.9},{x:220,min:90,max:760,foot:8.4}];
 for(const r of routes){for(let i=0;i<4;i++){const v=ctx.makeVehicle('car',[0xe2b652,0x78a2bc,0xc7cbd1,0x8a6c92][i]);v.routeTraffic=true;v.ai={cruise:12,stopTimer:0};const dir=i%2?-1:1;v.group.position.set(r.x+(dir>0?-3.3:3.3),r.x===220?ctx.harbourHeight(r.min+(i+1)*(r.max-r.min)/5):ctx.groundY(r.x,r.min+(i+1)*(r.max-r.min)/5),r.min+(i+1)*(r.max-r.min)/5);v.group.rotation.y=dir>0?0:Math.PI;cars.push({v,r,dir,wait:0});}
 for(let i=0;i<3;i++){const h=ctx.makePerson({outfit:0x5b7f84,hair:0x453427,pants:0x314154});const dir=i%2?-1:1;h.root.position.set(r.x+(dir>0?-r.foot:r.foot),floor(r,r.x+(dir>0?-r.foot:r.foot),r.min+i*170),r.min+i*170);walkers.push({h,r,dir});}}
 function floor(r,x,z,y){return r.x===220?ctx.harbourHeight(z)+(Math.abs(x-r.x)>7?.08:0):ctx.groundY(x,z,y);}
 function blocked(r,z,direction){return r.x===0&&ctx.liftWarning()&&(direction>0&&z<400&&z>375||direction<0&&z>416&&z<443);}
 return {cars,walkers,update(dt){for(const c of cars){const {v,r}=c;if(!v.routeTraffic||v.disabled)continue;const p=v.group.position,start=p.clone();if(c.turn){c.turn.time+=dt;const q=Math.min(1,c.turn.time/1.2),smooth=q*q*(3-2*q),to=r.x+(c.dir>0?3.3:-3.3);p.x=c.turn.x+(to-c.turn.x)*smooth;p.z=c.turn.z+c.dir*Math.sin(q*Math.PI)*3;p.y=floor(r,p.x,p.z,p.y);v.group.rotation.y=(c.dir>0?0:Math.PI)+Math.PI*q;ctx.resolve(v,start,dt);if(q===1){c.dir*=-1;c.turn=null;}continue;}v.crashCooldown=Math.max(0,(v.crashCooldown||0)-dt);v.ai.stopTimer=Math.max(0,v.ai.stopTimer-dt);let speed=blocked(r,p.z,c.dir)||v.ai.stopTimer>0?0:12*conditionFactors(v.health).topSpeed;
 for(const other of ctx.vehicles){if(other===v||other.disabled||Math.abs(other.group.position.y-p.y)>2||Math.abs(other.group.position.x-p.x)>2.7)continue;const ahead=(other.group.position.z-p.z)*c.dir;if(ahead>0&&ahead<8+Math.abs(v.speed)*1.6)speed=Math.min(speed,Math.max(0,(ahead-6)*.6));}
 v.speed=THREE.MathUtils.lerp(v.speed,speed,Math.min(1,dt*4));v.group.rotation.y=c.dir>0?0:Math.PI;p.z+=c.dir*v.speed*dt;p.y=floor(r,p.x,p.z,p.y);ctx.resolve(v,start,dt);if((p.z-start.z)*c.dir<0){p.z=start.z;v.speed=0;}if(p.z>=r.max||p.z<=r.min){p.z=THREE.MathUtils.clamp(p.z,r.min,r.max);v.speed=0;const to=r.x+(c.dir>0?3.3:-3.3);if(!ctx.vehicles.some(o=>o!==v&&!o.disabled&&Math.abs(o.group.position.y-p.y)<2&&Math.abs(o.group.position.x-to)<2.7&&Math.abs(o.group.position.z-p.z)<14))c.turn={time:0,x:p.x,z:p.z};}}
 for(const w of walkers){const p=w.h.root.position;if(!blocked(w.r,p.z,w.dir))p.z+=w.dir*1.4*dt;if(p.z>w.r.max||p.z<w.r.min)w.dir*=-1;p.y=floor(w.r,p.x,p.z,p.y);w.h.root.rotation.y=w.dir>0?0:Math.PI;ctx.animatePerson(w.h,!blocked(w.r,p.z,w.dir),dt);}}};
}
