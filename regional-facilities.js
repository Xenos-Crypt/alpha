import * as THREE from 'three';
export function buildRegionalFacilities(ctx){
 const stations=[],guards=[];
 // 20 x 18 m, like the Capital's service buildings: it stands inside its block, clear of the pavement. (At 26 x 22 it
 // covered the block's corners, where the pavement walkers turn, so residents walked into its walls all day.)
 function building(name,x,z,w=20,d=18,h=9,type='police'){ctx.prepareSite?.(x,z,w,d);
  ctx.box(w,.3,d,x,.15,z,0xa9b0ad,false);ctx.box(w,.3,d,x,h,z,0x495b6b,false);
  for(const side of [-1,1]){ctx.box(.3,h,d,x+side*w/2,h/2,z,0xc2c9c9,true);ctx.box(w/2-2,h,.3,x+side*(w/4+1),h/2,z-d/2,0xc2c9c9,true);}
  ctx.box(w,h,.3,x,h/2,z+d/2,0xc2c9c9,true);ctx.sign(name,x,h+1,z-d/2-.2,w);
  for(let i=-1;i<=1;i++)ctx.box(4,2,.08,x+i*7,5,z-d/2-.2,0x577e95,false);
  const b={name,type,x,z,minX:x-w/2,maxX:x+w/2,minZ:z-d/2,maxZ:z+d/2,doorFace:-1};/* door in the gap of the front (z-d/2) wall, under the sign */ctx.civicBuildings.push(b);ctx.destinations.push({name,x,z:z-d/2-2});
  for(let i=0;i<3;i++){const g=ctx.makePerson({outfit:0x273e59,hair:0x3e3024,pants:0x213246});g.root.position.set(x-7+i*7,.3,z-4);guards.push(g);}
  return b;
 }
 // kerb: the edge of the street outside the front door, and road: that street's height
 for(const [name,x,z,kerb,road]of [['Riverside',-60,700,688,.08],['Capital',380,900,888,.28],['Poison Land',620,300,287,.06]]){
  const b=building(name+' POLICE STATION',x,z);stations.push(b);ctx.interactables.push({pos:new THREE.Vector3(x,.3,b.minZ+2),r:3,label:'Visit '+name+' police reception',action:()=>ctx.reception()});
  // the patrol car waits in a marked bay along the kerb, facing the way its lane runs (it used to stand broadside
  // across the lane, 4 m out from the kerb)
  const bx=x+4.5,bz=kerb-1.3;ctx.addPolice(bx,bz,-Math.PI/2);
  for(const side of [-1,1])ctx.box(.12,.02,2.4,bx+side*2.9,road+.01,bz,0xf2f2f2,false);ctx.box(5.92,.02,.12,bx,road+.01,bz-1.26,0xf2f2f2,false);
 }
 // (the Presidential Residence was a box here, entered as an office; it's its own place now: presidential-residence.js)
 return {stations,residence:null,groundAt(){return null;},update(dt){for(const g of guards)ctx.animatePerson(g,false,dt);}};
}
