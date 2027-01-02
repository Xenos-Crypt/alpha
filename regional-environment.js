import {roadsidePosition} from './roadside-placement.js';
import * as THREE from 'three';
// Where the harbour bridge comes down in the Capital (bridge.js: deck x 210-230, on the ground at z 730). Its ramp stands
// across the z 720 street, too low there for anything to pass beneath, so that street ends at a T-junction on each side of it
// (x 200 and x 240), with a pavement along the ramp's walls. The block at its foot is the bridge's way out to the z 760
// street: a 14 m carriageway between two pavements, as wide as the deck.
const RAMP={x:220,streetZ:720,half:12,foot:727,end:752,road:7};
// where nothing may stand upright: under or through the ramp, and in the carriageway at its foot
export const inRampWay=(x,z)=>z>684&&z<RAMP.end&&Math.abs(x-RAMP.x)<(z<730?RAMP.half:RAMP.road);
const inRampGap=(x,z)=>Math.abs(x-RAMP.x)<RAMP.half&&Math.abs(z-RAMP.streetZ)<=8;
export function buildRegionalEnvironment(ctx){
 const {scene,box,makeTex}=ctx,regions=[{name:'Riverside',minX:-80,maxX:80,minZ:640,maxZ:780},{name:'Ashford Capital',minX:120,maxX:440,minZ:680,maxZ:920}];
 const islands=[]/* (the sea islands, Palm Cove, Pine Rock and Gull Rest, were removed) */,squirrels=[],roadMeshes=[];
 function tree(x,z,palm=false){const safe=roadsidePosition(x,z,13);x=safe.x;z=safe.z;if(ctx.forest){ctx.forest.add(x,0,z,{kind:palm?'palm':(Math.abs(Math.sin(x*3.1+z))%1<.6?'pine':'oak'),scale:palm?1.1:1.2});return;}box(.35,5,.35,x,2.65,z,0x73553a,false);if(palm){for(let i=0;i<5;i++){const leaf=box(5,.15,1.2,x+Math.cos(i*1.25)*1.6,5.2,z+Math.sin(i*1.25)*1.6,0x3f7e49,false);leaf.rotation.y=-i*1.25;leaf.rotation.z=.15;}}else{const m=new THREE.Mesh(new THREE.ConeGeometry(2,5,9),new THREE.MeshStandardMaterial({color:0x477250}));m.position.set(x,5,z);scene.add(m);}}
 function squirrel(x,z){const g=new THREE.Group(),brown=new THREE.MeshStandardMaterial({color:0x9a7456});for(const [r,px,py,pz,sx,sy,sz]of [[.18,0,.22,0,1,1,1.5],[.12,0,.4,.2,1,1,1],[.14,0,.45,-.25,1,2.2,1]]){const m=new THREE.Mesh(new THREE.SphereGeometry(r,8,6),brown);m.position.set(px,py,pz);m.scale.set(sx,sy,sz);g.add(m);}scene.add(g);g.position.set(x,.15,z);squirrels.push({g,x,z,phase:squirrels.length});}
 function label(text,x,z){const map=makeTex(768,96,g=>{g.fillStyle='#284e44';g.fillRect(0,0,768,96);g.fillStyle='white';g.font='bold 38px sans-serif';g.textAlign='center';g.fillText(text,384,60);});const m=new THREE.Mesh(new THREE.PlaneGeometry(5.5,.7),new THREE.MeshBasicMaterial({map,side:THREE.DoubleSide}));m.position.set(x,2.8,z);scene.add(m);}
 const cut=(r,z)=>r.name==='Ashford Capital'&&z===RAMP.streetZ;
 // the foot of the bridge: pavements either side, a zebra across its mouth, and a chevron board on each side of the ramp
 // facing the street that ends there
 function rampBlock(roadY){const {x,foot,end,road,half}=RAMP,w=half-road;
  for(const side of [-1,1]){box(w,.15,end-foot,x+side*(road+w/2),roadY+.045,(foot+end)/2,0xb5b5ab,false);box(2,.15,foot-712,x+side*11,roadY+.045,(712+foot)/2,0xb5b5ab,false);}
  for(let z=734;z<746;z+=6)box(.16,.015,3,x,roadY+.02,z,0xf1e9cb,false);
  for(let s=-5;s<=5;s++)box(.5,.015,2.5,x+s*1.15,roadY+.035,749.5,0xf2efdf,false);
  const map=makeTex(512,96,g=>{g.fillStyle='#14181b';g.fillRect(0,0,512,96);g.strokeStyle='#f4f4ee';g.lineWidth=20;for(const [x0,d]of [[40,-1],[110,-1],[180,-1],[332,1],[402,1],[472,1]]){g.beginPath();g.moveTo(x0-d*16,6);g.lineTo(x0+d*20,48);g.lineTo(x0-d*16,90);g.stroke();}}),mat=new THREE.MeshStandardMaterial({map,roughness:.6}),back=0x3a4248;
  for(const side of [-1,1]){const bx=x+side*10.45;for(const dz of [-1.9,1.9])box(.1,1.9,.1,bx,1.3,RAMP.streetZ+dz,back,false);box(.06,.9,4.8,bx+side*.08,1.75,RAMP.streetZ,back,false);
   const m=new THREE.Mesh(new THREE.PlaneGeometry(4.7,.82),mat);m.position.set(bx+side*.12,1.75,RAMP.streetZ);m.rotation.y=side*Math.PI/2;m.name='chevron board';scene.add(m);}}
 for(const r of regions){const roadY=r.name==='Ashford Capital'?.28:.08,baseY=r.name==='Ashford Capital'?.2:.04;box(r.maxX-r.minX+16,.08,r.maxZ-r.minZ+16,(r.minX+r.maxX)/2,baseY-.04,(r.minZ+r.maxZ)/2,0x7e9075,false);
  for(let x=Math.ceil(r.minX/40)*40;x<=r.maxX;x+=40){roadMeshes.push(box(16,.04,r.maxZ-r.minZ,x,roadY-.02,(r.minZ+r.maxZ)/2,0x444b50,false));for(let z=r.minZ+10;z<r.maxZ;z+=12)if(Math.abs(z-Math.round(z/40)*40)>10)box(.16,.015,6,x,roadY+.02,z,0xf1e9cb,false);for(const dx of [-7.8,7.8])box(.12,.015,r.maxZ-r.minZ,x+dx,roadY+.02,(r.minZ+r.maxZ)/2,0xd9dacf,false);}
  for(let z=Math.ceil(r.minZ/40)*40;z<=r.maxZ;z+=40){for(const [x0,x1]of cut(r,z)?[[r.minX,200],[240,r.maxX]]:[[r.minX,r.maxX]])roadMeshes.push(box(x1-x0,.04,16,(x0+x1)/2,roadY-.019,z,0x444b50,false));for(let x=r.minX+10;x<r.maxX;x+=12)if(Math.abs(x-Math.round(x/40)*40)>10&&!(cut(r,z)&&inRampGap(x,z)))box(6,.015,.16,x,roadY+.025,z,0xf1e9cb,false);for(let x=Math.ceil(r.minX/40)*40;x<=r.maxX;x+=40){for(const side of [-1,1])for(let stripe=-5;stripe<=5;stripe++){/* (no zebra off the far side of an outer street: there it would be painted on the water) */if(z+side*10>=r.minZ-8&&z+side*10<=r.maxZ+8)box(.5,.015,2.5,x+stripe*1.15,roadY+.035,z+side*10,0xf2efdf,false);if(x+side*10>=r.minX-8&&x+side*10<=r.maxX+8&&!(cut(r,z)&&inRampGap(x+side*10,z)))box(2.5,.015,.5,x+side*10,roadY+.036,z+stripe*1.15,0xf2efdf,false);}const phase=((x+z)/40)%6;
 for(const [dx,dz,yaw,offset]of [[9,9,Math.PI,0],[-9,-9,0,0],[-9,9,Math.PI/2,3],[9,-9,-Math.PI/2,3]])if(!(cut(r,z)&&dx*dz<0&&inRampGap(x+dx,z))/* no signal for the arm the ramp closes */&&x+dx>=r.minX&&x+dx<=r.maxX&&z+dz>=r.minZ&&z+dz<=r.maxZ/* not on the far side of an outer street: that corner is the bank (or the water), outside the district */&&!ctx.insideCollider(new THREE.Vector3(x+dx,0,z+dz)))ctx.addTrafficLight(x+dx,z+dz,yaw,roadY+.12,(phase+offset)%6);
}}
  for(let x=r.minX;x<r.maxX;x+=40)for(let z=Math.ceil(r.minZ/40)*40;z+40<=r.maxZ;z+=40){if(cut(r,z)&&x===200){rampBlock(roadY);continue;}for(const side of [-1,1]){box(2,.15,24,x+20+side*11,roadY+.045,z+20,0xb5b5ab,false);box(24,.15,2,x+20,roadY+.046,z+20+side*11,0xb5b5ab,false);}}
  for(let x=r.minX+20;x<r.maxX;x+=40)for(let z=r.minZ+20;z<r.maxZ;z+=40)for(const [dx,dz]of [[-10.2,0],[10.2,0],[0,-10.2],[0,10.2]])if(!inRampWay(x+dx,z+dz))ctx.addLampSpot?.(x+dx,roadY,z+dz);
  for(let i=0;i<6;i++){const columns=Math.max(1,Math.floor((r.maxX-r.minX)/40)),x=r.minX+20+(i%columns)*40,z=r.minZ+20+Math.floor(i/columns)*40;if(!(Math.abs(x-220)<14&&z<741)&&!ctx.insideCollider(new THREE.Vector3(x,0,z))){tree(x,z);squirrel(x,z);}ctx.addBird(x,z,18);}
 }
 for(const island of islands){const land=new THREE.Mesh(new THREE.CylinderGeometry(island.r,island.r*1.08,1.8,40),new THREE.MeshStandardMaterial({color:island.style==='sand'?0xd7c699:island.style==='rock'?0x858d91:0x718769}));land.position.set(island.x,-.7,island.z);scene.add(land);
  for(let i=0;i<5;i++){const x=island.x+Math.sin(i*1.4)*island.r*.6,z=island.z+Math.cos(i*1.4)*island.r*.6;if(island.style==='rock')box(3,1.5,2,x,.95,z,0x78828a,false);else tree(x,z,island.style==='sand');squirrel(x+1,z);ctx.addBird(x,z,10);}
  box(3,.25,12,island.x,.08,island.z-island.r-4,0x85745b,false);label(island.name,island.x,island.z-island.r+2);
 }
 return {regions,islands,squirrels,roadMeshes,
  // the streets of Riverside and the Capital: a 16 m road every 40 m each way (as laid above)
  isRoad(x,z){if(inRampGap(x,z))return false;for(const g of regions)if(x>=g.minX-8&&x<=g.maxX+8&&z>=g.minZ-8&&z<=g.maxZ+8){const dx=Math.abs(x-Math.round(x/40)*40),dz=Math.abs(z-Math.round(z/40)*40);return (dx<=7.5&&x>=g.minX-8&&x<=g.maxX+8)||(dz<=7.5&&z>=g.minZ-8&&z<=g.maxZ+8);}return false;},
  groundAt(x,z){if(inRampGap(x,z))return .4;if(Math.abs(x-RAMP.x)<=RAMP.half&&z>=728&&z<=RAMP.end)return Math.abs(x-RAMP.x)<=RAMP.road?.28:.4;for(const i of islands)if(Math.hypot(x-i.x,z-i.z)<=i.r||(Math.abs(x-i.x)<=1.5&&z>=i.z-i.r-10&&z<=i.z-i.r))return .2;for(const r of regions)if(x>=r.minX-8&&x<=r.maxX+8&&z>=r.minZ-8&&z<=r.maxZ+8){const dx=Math.abs(x-Math.round(x/40)*40),dz=Math.abs(z-Math.round(z/40)*40);return dx<=8||dz<=8?(r.name==='Ashford Capital'?.28:.08):dx<=12||dz<=12?(r.name==='Ashford Capital'?.4:.2):(r.name==='Ashford Capital'?.2:.15);}return null;},
  // (The carriageway is checked before the pavement strips. The strips run along each block only (the 2 x 24 m kerbs
  // laid above), never across the road; when the pavement was checked first, its band ran on across every street at
  // the zebra crossings, so the flat, painted road read 12 cm higher there: a step for every car, cyclist and walker.)
  update(time){for(const a of squirrels){const candidate=new THREE.Vector3(a.x+Math.sin(time*.4+a.phase)*1.4,.2,a.z+Math.cos(time*.35+a.phase)*1.4);if(!ctx.insideCollider(candidate)){a.g.position.copy(candidate);a.g.rotation.y=time*.4+a.phase;}}}
 };
}
