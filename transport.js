import * as THREE from 'three';
import {arrivalBoard,formatWait,railArrival} from './arrival-boards.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {ROAD_LAYOUT} from './junction-control.js';
import {makeHover} from './hover.js';
export function buildTransport(ctx){
 const {scene,box,interactables,makePerson,animatePerson,toast}=ctx;const services=[],stopBoards=[];let boardTimer=0;
 function vehicle(name,x,z,length,color){const g=new THREE.Group();scene.add(g);const add=(w,h,d,px,py,pz,c)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:c}));m.position.set(px,py,pz);g.add(m);return m;};add(length,2.2,2.7,0,1.5,0,color);for(let px=-length/2+1;px<length/2;px+=2)for(const side of [-1,1])add(1.3,1,.05,px,2,side*1.37,0x698c9f);for(const px of [-length/2+2,length/2-2])for(const side of [-1,1])add(.7,.7,.25,px,.5,side*1.45,0x232b31);g.position.set(x,0,z);return {name,g,add};}
 const tram=vehicle('Tram',20,ROAD_LAYOUT.tramZ,18,0x448b88),train=vehicle('Train',-220,155,32,0x334f86);
 // Replace the tram's solid box with a rounded carriage and separate windows.
 for(const m of [...tram.g.children]){tram.g.remove(m);m.geometry.dispose();m.material.dispose();}
 const tramPaint=new THREE.MeshStandardMaterial({color:0x2f7c83,metalness:.3,roughness:.4});
 const shell=new THREE.Mesh(new RoundedBoxGeometry(18,2.65,2.7,3,.22),tramPaint);shell.position.y=1.65;tram.g.add(shell);
 tram.add(17.8,.38,2.69,0,2.77,0,0xe6e4d8);
 for(const side of [-1,1]){
  for(let px=-7.7;px<8;px+=1.8){tram.add(1.46,1.05,.035,px,2.02,side*1.36,0x29434e);tram.add(1.58,.055,.08,px,1.44,side*1.4,0xb1bab9);}
  for(const px of [-4.8,4.5]){tram.add(1.1,2,.05,px,1.52,side*1.39,0x6e9da0);tram.add(.035,1.9,.035,px,1.55,side*1.44,0x203b44);tram.add(.9,.8,.025,px,2.0,side*1.43,0x29434e);}
  tram.add(17.8,.18,.07,0,.66,side*1.39,0xe6e4d8);
  for(const px of [-6,6]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.2,16),new THREE.MeshStandardMaterial({color:0x24292c}));wheel.rotation.x=Math.PI/2;wheel.position.set(px,.4,side*1.2);tram.g.add(wheel);}
 }
 for(const end of [-1,1]){tram.add(.04,1.25,2.15,end*9.01,2,0,0x29434e);for(const side of [-1,1])tram.add(.05,.18,.3,end*9.04,.91,side*.86,end>0?0xffedc3:0xdb4d44);}
 tram.add(.15,2,.15,0,3.4,0,0x434b52);tram.add(6,.1,.1,0,4.4,0,0x434b52);
 // Trams and trains hover on maglev pads instead of rolling on wheels.
 const isWheel=m=>m.isMesh&&(m.geometry.type==='BoxGeometry'&&m.geometry.parameters.width===.7&&m.geometry.parameters.height===.7&&m.geometry.parameters.depth===.25||m.geometry.type==='CylinderGeometry'&&m.geometry.parameters.radiusTop===.38);
 for(const [v,len] of [[tram,18],[train,32]])makeHover(v.g,{lift:.3,bob:.015,width:len,length:2.7,hide:v.g.children.filter(isWheel),strips:[-1,1].map(z=>({z:z*1.05,w:len-2,d:.22}))});
 for(const [min,max,z]of [[20,590,ROAD_LAYOUT.tramZ],[-220,100,155]]){box(max-min,.04,3.1,(min+max)/2,.075,z,0x667371,false);for(const offset of [-.8,.8])box(max-min,.045,.09,(min+max)/2,.12,z+offset,new THREE.MeshStandardMaterial({color:0xc1ced7,metalness:.8,roughness:.25}),false);for(let x=min;x<=max;x+=2)box(.18,.035,2.1,x,.105,z,0x4e5755,false);}
 services.push({...tram,length:18,stops:[20,300,420,580],z:ROAD_LAYOUT.tramZ,index:0,direction:1,speed:0,wait:10,doors:true});services.push({...train,length:32,stops:[-220,-100,78],z:155,index:0,direction:1,speed:0,wait:12,doors:true});
 for(const s of services)for(const x of s.stops){
 // tram platforms sit on the pavement strip (z -10 to -8), clear of the gardens and houses behind it
 const T=s.name==='Train',platformZ=s.z+(T?6:-9.05),pd=T?4:1.85,back=T?platformZ-1.5:platformZ-.8;
 // (on the tram platforms the bench, board and sign keep clear of the garden paths of the houses behind)
 const seat={x:x+(T?6:9.5),z:T?platformZ:platformZ+.15,yaw:Math.PI,seatY:.75,label:'Sit at '+s.name.toLowerCase()+' stop'};ctx.sitSpots?.push(seat);box(3,.15,.7,seat.x,.675,seat.z,0x6e6051,false);box(3,.65,.1,seat.x,1,seat.z+.3,0x6e6051,false);for(const dx of [-1,1])box(.12,.6,.5,seat.x+dx,.3,seat.z,0x3a454f,false);
 const board=arrivalBoard(ctx,s.name.toUpperCase()+' STOP '+(s.stops.indexOf(x)+1),T?x-5:x,T?2.2:1.6,back+.3);stopBoards.push({s,x,board});
 if(ctx.makeTex){const map=ctx.makeTex(512,96,g=>{g.fillStyle='#243949';g.fillRect(0,0,512,96);g.fillStyle='white';g.font='bold 30px sans-serif';g.textAlign='center';g.fillText(s.name.toUpperCase()+' STOP',256,60);});const sign=new THREE.Mesh(T?new THREE.PlaneGeometry(6,1.1):new THREE.PlaneGeometry(4.3,.8),new THREE.MeshBasicMaterial({map}));sign.position.set(x,T?2.7:2.85,back);scene.add(sign);}box(22,.25,pd,x,.125,platformZ,0x9b9d94,false);box(20,.2,pd,x,3.4,platformZ,0x4b636b,false);for(const dx of [-8,8])box(.15,3.4,.15,x+dx,1.7,back+.1,0x4b636b,false);}
 const plane=vehicle('Scheduled regional flight',-550,-400,20,0xd8e3e8);plane.g.rotation.y=Math.PI/2;plane.add(3,.2,23,0,1.4,0,0xcedbe1);plane.add(.2,4,3,-8,3,0,0x456b93);plane.g.position.y=60;
 plane.g.position.set(-617,0,24);const airport={...plane,state:'parked',timer:0,doors:false,pathIndex:0,passengerPhase:0};
 const people=[];for(let i=0;i<8;i++){const h=makePerson({outfit:[0x8b6353,0x517f6c,0x6e6892][i%3],hair:0x44362b,pants:0x344455});h.root.visible=false;people.push({h,phase:i});}
 const transit={services,airport,people,rider:null};
 for(const s of [...services,airport]){const interaction={pos:new THREE.Vector3(),r:4,label:'Board '+s.name,action:()=>{if(transit.rider===s){if(!s.doors){toast('Wait until the vehicle stops and its doors open.');return;}ctx.leave(s.g.position.clone().add(new THREE.Vector3(0,0,s.name==='Train'?5:-10)));transit.rider=null;return;}if(!s.doors){toast('Wait for arrival and boarding.');return;}if(transit.rider||!ctx.canBoard()){toast('Finish your current action before boarding.');return;}const fare=s===airport?ctx.fares?.flight:s.name==='Tram'?ctx.fares?.tram:ctx.fares?.train;if(fare&&ctx.fare&&!ctx.fare(fare,(s===airport?'Flight':s.name)+' fare'))return;/* you pay as you board, like anywhere */transit.rider=s;ctx.board();toast('Aboard '+s.name+'. Use Interact at a stop to leave.');}};s.interaction=interaction;interactables.push(interaction);}
 function moveTo(s,target,speed,dt){const delta=target.clone().sub(s.g.position),distance=delta.length();if(distance<speed*dt){s.g.position.copy(target);return true;}s.g.position.addScaledVector(delta.normalize(),speed*dt);s.g.rotation.y=Math.atan2(delta.x,delta.z)-Math.PI/2;return false;}
 const taxi=[new THREE.Vector3(-550,0,-160),new THREE.Vector3(-598,0,-160),new THREE.Vector3(-598,0,24),new THREE.Vector3(-617,0,24)];
 // The scheduled flight calls at every airport in turn (airports.js adds the others): at each it comes in from `from`, touches
 // down at `touch`, rolls and taxis along `taxi` to its stand, lets people off, takes people on, taxis back and takes off
 // towards `up`, then flies on to the next one's `from`. a.at: the airport it is at, or flying to.
 const V3=(x,y,z)=>new THREE.Vector3(x,y,z),calls=[{name:'Ashford Regional Airport',from:V3(-550,60,-400),touch:V3(-550,0,-220),taxi,up:V3(-550,70,390),stand:taxi[taxi.length-1]}];
 const here=()=>calls[(airport.at||0)%calls.length],next=()=>calls[((airport.at||0)+1)%calls.length];
 function update(dt){


  for(const s of services){const previousX=s.g.position.x;if(s.collisionStop>0){s.collisionStop=Math.max(0,s.collisionStop-dt);s.velocityX=0;continue;}if(s.doors){s.wait-=dt;if(s.wait<=0){s.doors=false;s.direction=s.index===s.stops.length-1?-1:s.index===0?1:s.direction;s.index+=s.direction;}}else{const target=s.stops[s.index],distance=Math.abs(target-s.g.position.x);s.speed=Math.min(s.name==='Train'?18:8,Math.sqrt(2*3*distance));const direction=Math.sign(target-s.g.position.x),requested=Math.min(distance,Math.max(.2,s.speed)*dt),travel=ctx.tramTravelLimit?ctx.tramTravelLimit(s.g.position,{x:direction,z:0},requested,s):requested;s.g.position.x+=direction*travel;if(travel<requested-.0001)s.speed=0;if(distance<.1){s.g.position.x=target;s.doors=true;s.wait=10;s.speed=0;}}s.velocityX=dt>0?(s.g.position.x-previousX)/dt:0;}
  const a=airport;a.timer+=dt;
  if(a.state==='parked'&&a.timer>45){a.state='boarding';a.doors=true;a.timer=0;}
  else if(a.state==='approach'){if(moveTo(a,here().touch,18,dt)){a.state='taxi-in';a.pathIndex=0;a.timer=0;}}
  else if(a.state==='taxi-in'){const T=here().taxi;if(moveTo(a,T[a.pathIndex],7,dt)){a.pathIndex++;if(a.pathIndex>=T.length){a.state='unloading';a.doors=true;a.timer=0;}}}
  else if(a.state==='unloading'&&a.timer>=14){a.state='parked';a.doors=false;a.timer=0;}
  else if(a.state==='boarding'&&a.timer>=20){a.state='taxi-out';a.pathIndex=here().taxi.length-2;a.doors=false;a.timer=0;}
  else if(a.state==='taxi-out'){if(moveTo(a,here().taxi[Math.max(0,a.pathIndex)],7,dt)){a.pathIndex--;if(a.pathIndex<0){a.state='takeoff';a.timer=0;}}}
  else if(a.state==='takeoff'){if(moveTo(a,here().up,28,dt)){a.state='cruise';a.timer=0;a.at=((a.at||0)+1)%calls.length;}}
  else if(a.state==='cruise'){if(moveTo(a,here().from,30,dt)){a.state='approach';a.timer=0;}}
  for(const p of people){const unloading=a.state==='unloading',boarding=a.state==='boarding',progress=Math.min(1,a.timer/10);p.h.root.visible=unloading||boarding;if(p.h.root.visible){const t=boarding?1-progress:progress;const st=here().stand;p.h.root.position.set(st.x-6-t*25,0,st.z+t*30+p.phase*.6);p.h.root.rotation.y=boarding?Math.PI/2:-Math.PI/2;animatePerson(p.h,true,dt);}}
  for(const s of [...services,a]){s.interaction.pos.copy(s.g.position).add(new THREE.Vector3(0,0,s.name==='Train'?3:-9));{const fare=s===a?ctx.fares?.flight:s.name==='Tram'?ctx.fares?.tram:ctx.fares?.train;s.interaction.label=transit.rider===s?'Leave '+(s===a?'the plane':s.name):s===a?'Board the flight to '+next().name+(fare?' ('+fare+' gold)':''):'Board '+s.name+(fare?' ('+fare+' gold)':'');}s.g.visible=!(transit.rider===s&&ctx.firstPerson());}
 boardTimer-=dt;if(boardTimer<=0){boardTimer=1;for(const {s,x,board}of stopBoards){const eta=railArrival(s,x);board.update(eta?.boarding?'BOARDING NOW':eta?'ARRIVAL ~'+formatWait(eta.seconds):'NO SERVICE',eta?.boarding?'Doors close in '+Math.ceil(eta.seconds)+' seconds':'Estimated from vehicle location');}}
  if(transit.rider)ctx.carry(transit.rider.g.position.clone().add(new THREE.Vector3(0,.7,0)));
 }
 // where the flight is now, in words, for an airport's flight desk
 function flightInfo(name){const a=airport,h=here(),n=next(),at=h.name===name,i=calls.findIndex(c=>c.name===name);if(i<0)return null;
  const words={parked:'is at the stand',boarding:'is boarding now: go out to the plane',unloading:'has just landed: passengers are getting off','taxi-in':'has landed and is taxiing in','taxi-out':'is taxiing out for take-off',takeoff:'is taking off',cruise:'is on its way here',approach:'is coming in to land'}[a.state]||'';
  const stops=(i-(a.at||0)+calls.length)%calls.length,route=calls.map(c=>c.name).join(' → ')+' → '+calls[0].name;
  if(at)return '✈️ The scheduled flight '+words+(['parked','boarding','unloading'].includes(a.state)?'. Next stop: '+n.name+'.':'.')+' It goes round: '+route+'. Fare '+(ctx.fares?.flight??'')+' gold, paid as you board.';
  const where=['cruise','approach'].includes(a.state)?'is flying to '+h.name:a.state==='takeoff'?'has just left '+calls[((a.at||0)-1+calls.length)%calls.length].name:'is at '+h.name;
  return '✈️ The scheduled flight '+where+' now; it calls here '+(stops<=1?'next':'after '+(stops-1)+' more stop'+(stops>2?'s':''))+'. It goes round: '+route+'.';}
 function addCalls(list){for(const c of list)if(!calls.some(k=>k.name===c.name))calls.push(c);}
 return {...transit,stopBoards,flightInfo,addCalls,calls,snapshot(){return {rider:transit.rider?.name,vehicles:[...services,airport].map(s=>({name:s.name,position:s.g.position.toArray(),index:s.index,direction:s.direction,speed:s.speed,wait:s.wait,doors:s.doors,state:s.state,timer:s.timer,pathIndex:s.pathIndex,at:s.at}))};},restore(save){if(!save)return;for(const record of save.vehicles||[]){const s=[...services,airport].find(v=>v.name===record.name);if(s){s.g.position.fromArray(record.position);for(const key of ['index','direction','speed','wait','doors','state','timer','pathIndex','at'])if(record[key]!=null)s[key]=record[key];}}transit.rider=[...services,airport].find(s=>s.name===save.rider)||null;},groundAt(x,z){for(const s of services)for(const stop of s.stops){if(Math.abs(x-stop)<=11&&Math.abs(z-(s.z+(s.name==='Train'?6:-4)))<=2)return .25;}return null;},cancel(){if(transit.rider){ctx.leave(transit.rider===airport?new THREE.Vector3(-645,0,54):new THREE.Vector3(transit.rider.g.position.x,0,transit.rider.z-10));transit.rider=null;}},get rider(){return transit.rider;},update,leave(){if(transit.rider)transit.rider.interaction.action();}};
}
