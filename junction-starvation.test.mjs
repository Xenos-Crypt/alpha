import assert from 'node:assert/strict';
import {createJunctionControl} from './junction-control.js';
// Someone always wants to cross: the cars in both directions still get their green (they used to wait for ever).
const walkers=[{position:{x:-12,z:10},target:{x:12,z:10}}];
const control=createJunctionControl({pedestrians:()=>walkers});
const j=control.register(0,0);
const seen={'cars-x':0,'cars-z':0,pedestrians:0};
for(let t=0;t<120;t+=.1){control.update(.1);if(j.mode in seen)seen[j.mode]+=.1;}
assert(seen['cars-x']>=8,`cars-x green ${seen['cars-x'].toFixed(1)} s`);
assert(seen['cars-z']>=8,`cars-z green ${seen['cars-z'].toFixed(1)} s`);
assert(seen.pedestrians>=20);
console.log('PASS: a steady stream of pedestrians no longer holds the cars at a red light for ever');
