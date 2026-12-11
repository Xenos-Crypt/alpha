import * as THREE from 'three';
export function buildHighlandForest(ctx){
 let seed=71821;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;},points=[];
 for(let i=0;i<1050;i++){const x=-530+rand()*230,z=580+rand()*350;if(Math.abs(x+400)<22&&z>740&&z<830||Math.abs(x+310)<6||ctx.insideCollider(new THREE.Vector3(x,0,z)))continue;const y=ctx.groundY(x,z);if(y>43)continue;points.push({x,y,z,s: .8+rand()*.8});}
 const trunk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.18,.28,5,6),new THREE.MeshStandardMaterial({color:0x674b32}),points.length),leaves=new THREE.InstancedMesh(new THREE.ConeGeometry(2.6,7,7),new THREE.MeshStandardMaterial({color:0x285c39}),points.length),dummy=new THREE.Object3D();
 points.forEach((p,i)=>{dummy.scale.setScalar(p.s);dummy.position.set(p.x,p.y+2.5*p.s,p.z);dummy.updateMatrix();trunk.setMatrixAt(i,dummy.matrix);dummy.position.y=p.y+6*p.s;dummy.updateMatrix();leaves.setMatrixAt(i,dummy.matrix);leaves.setColorAt(i,new THREE.Color().setHSL(.29+rand()*.08,.35,.18+rand()*.11));ctx.colliders.push({minX:p.x-.25*p.s,maxX:p.x+.25*p.s,minZ:p.z-.25*p.s,maxZ:p.z+.25*p.s});});trunk.castShadow=true;leaves.castShadow=true;ctx.scene.add(trunk,leaves);for(let i=0;i<18;i++){const p=points[i*30];if(p)ctx.addBird(p.x,p.z,p.y+12);}return {points,trunk,leaves};
}
// (Ember Island, the volcanic island, was removed with the other sea islands)
