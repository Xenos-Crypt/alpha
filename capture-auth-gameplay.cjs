// Films the video behind the sign-in, menu and loading screens from the real game, one frame at a time (so a slow
// computer still gives a smooth film). Start server.cjs (port 8080) first, then:
//   node capture-auth-gameplay.cjs            every scene, then cuts them together into assets/
//   node capture-auth-gameplay.cjs fire,sky stills    three photos of those scenes, to check them
// Keep the story's secrets out of it: no Blood power, no System.
const fs=require('fs'),path=require('path'),{chromium}=require('playwright'),esbuild=require('esbuild'),{spawnSync}=require('child_process');
const FPS=24,FADE=.5,stills=process.argv[3]==='stills';
// d: seconds. set: code run once. step: code each frame. at: {second: code}. cam(t 0..1): [from x,y,z, towards x,y,z]. All of it runs inside the game.
const SC={
 dawn:{d:5,set:`dayTime=.035;place(760,0,525);show(false);`,cam:`(t)=>[846-70*t,20-9*t,566-18*t,700,6,511]`},
 walk:{d:4.5,set:`dayTime=.07;place(664,0,500);show(true);yaw=Math.PI/2;keys.KeyW=true;`,step:`yaw=-Math.PI/2;`,cam:`(t)=>{const p=player.position;return [p.x+4.6-1.8*t,1.15+.5*t,p.z+2.2-1.2*t,p.x-.2,1.45,p.z]}`},
 drive:{d:5,set:`dayTime=.2;show(false);place(0,0,-145);const c=myCar;c.disabled=false;c.health=100;c.speed=15;c.group.position.set(0,0,-145);c.group.rotation.set(0,0,0);driving=c;inCar=true;keys.KeyW=true;stats.hp=100;`,cam:`(t)=>{const p=driving.group.position,f=new V(0,0,1).applyQuaternion(driving.group.quaternion),r=new V(f.z,0,-f.x);const a=p.clone().addScaledVector(f,7-13*t).addScaledVector(r,4.4);return [a.x,1.1+2*t,a.z,p.x+f.x*2*t,1,p.z+f.z*2*t]}`},
 fair:{d:5,set:`dayTime=.6;place(292,0,-640);show(false);`,cam:`(t)=>[276-44*t,9+11*t,-616-12*t,292,9,-700]`},
 sky:{d:5,set:`dayTime=.485;place(-600,0,-300);show(false);`,cam:`(t)=>{const a=.5+.55*t;return [-600+Math.sin(a)*330,236-14*t,-560+Math.cos(a)*330,-600,206,-560]}`},
 deep:{d:4,set:`dayTime=.2;place(-128,-19.4,420);show(false);`,cam:`(t)=>[-128.5,-13.5+3.5*t,402-20*t,-127,-14.2,352]`},
 fire:{d:4.6,set:`dayTime=.47;setGfx&&0;show(true);place(-60,0,-330);charIdx=0;__P.mats.outfit.color.set(characters[0].color);yaw=0;pitch=.1;prog.level=30;stats.hp=100;for(let i=0;i<5;i++){const e=makeMonster(i%2?'demon':'imp',4,new V(-64+i*2.2,0,-339-(i%3)*1.6));e.hp=e.maxHp=75;}`,step:`yaw=0;`,at:{.25:`characters[0].skills[2].run()`,1.5:`characters[0].skills[3].run()`,3.1:`characters[0].skills[1].run()`},cam:`(t,s)=>{FILM.o=FILM.o||player.position.clone();const o=FILM.o;return [o.x+3.4-3.2*t,1.5+.9*t,o.z+4.6,o.x-.3,1.6+Math.max(0,player.position.y)*.5,o.z-6]}`},
 storm:{d:3.8,set:`dayTime=.5;show(true);place(-60,0,-330);charIdx=1;__P.mats.outfit.color.set(characters[1].color);__P.mats.hair.color.set(characters[1].hair);yaw=0;prog.level=30;stats.hp=100;for(let i=0;i<5;i++){const e=makeMonster(i%2?'knight':'demon',4,new V(-65+i*2.4,0,-341-(i%3)*1.6));e.hp=e.maxHp=110;}`,step:`yaw=0;`,at:{.2:`characters[1].skills[1].run()`,2.6:`characters[1].skills[2].run()`},cam:`(t)=>{FILM.o=FILM.o||player.position.clone();const o=FILM.o;return [o.x-4+3*t,1.3+.8*t,o.z+5.4,o.x+.5,2.6,o.z-7]}`},
 night:{d:5.5,set:`dayTime=.66;place(0,0,-40);show(false);`,cam:`(t)=>{const a=-.5+.35*t;return [Math.sin(a)*250,86-22*t,-40+Math.cos(a)*250,0,26+10*t,-40]}`},
};
(async()=>{const which=process.argv[2]&&process.argv[2]!=='all'?process.argv[2].split(','):Object.keys(SC);
const source=fs.readFileSync('main.js','utf8').replace(/^boot\(\)\.catch/m,'window.__ev=s=>eval(s);window.__P=P;\nboot().catch');
const built=await esbuild.build({stdin:{contents:source,resolveDir:process.cwd(),sourcefile:'capture.js'},bundle:true,format:'esm',write:false,tsconfigRaw:{},loader:{'.wasm':'file'},outdir:'dist',external:['node:fs/promises','node:url'],plugins:[{name:'addons',setup(b){b.onResolve({filter:/^three\/addons\//},a=>({path:path.resolve('node_modules/three/examples/jsm',a.path.replace('three/addons/',''))}));}}]});
const js=built.outputFiles.find(f=>f.path.endsWith('.js')).text;fs.mkdirSync('test-results/film',{recursive:true});
const b=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
for(const name of which){const s=SC[name],p=await b.newPage({viewport:{width:960,height:540},deviceScaleFactor:1});p.on('pageerror',e=>console.log(name,'ERR',e.message.slice(0,200)));
await p.route('**/dist/bundle.js',r=>r.fulfill({contentType:'text/javascript',body:js}));
await p.goto('http://localhost:8080/index.html');await p.waitForFunction(()=>window.__ev,null,{timeout:90000});await p.waitForTimeout(9000);
await p.evaluate(()=>{Element.prototype.requestPointerLock=()=>Promise.resolve();for(const id of ['auth','menu','spawn','classSelect','gameLoading'])document.getElementById(id)?.remove();
 window.__t=performance.now();performance.now=()=>window.__t;window.__q=[];window.requestAnimationFrame=f=>{window.__q.push(f);return window.__q.length};});
await p.waitForTimeout(1500);
const ev=c=>p.evaluate(x=>window.__ev(x),c);
await ev(`(()=>{const V=player.position.constructor;window.FILM={t:0,dur:${s.d}};const place=(x,y,z)=>{player.position.set(x,y||0,z);player.position.y=groundY(x,z,y||0);vy=0;};const show=v=>{FILM.show=v;};
 locked=true;gfxQuality='high';renderer.setPixelRatio(1);renderer.setPixelRatio=()=>{};weatherState='clear';wanted=0;stats.hunger=stats.energy=100;hasBag=false;backpack.visible=false;overlayCheckAt=0;
 for(const k in keys)keys[k]=false;${s.set.replace('setGfx&&0;','')}
 FILM.cam=${s.cam};FILM.step=()=>{${s.step||''}};FILM.at=${JSON.stringify(s.at||{})};FILM.done={};FILM.V=V;})()`);
const step=(n,shot)=>p.evaluate(([n,shot])=>{const F=window.FILM;for(let i=0;i<n;i++){window.__t+=1000/24;
 window.__ev(`(()=>{const F=window.FILM;F.step();for(const k in F.at)if(F.live&&F.t>=+k&&!F.done[k]){F.done[k]=1;eval(F.at[k]);}const c=F.cam(Math.min(1,F.t/F.dur),F.t);camOverride={snap:true,pos:new F.V(c[0],c[1],c[2]),at:new F.V(c[3],c[4],c[5])};stats.hp=maxHp();wanted=0;hitStop=0;overlayCovered=true;overlayCheckAt=1e15;})()`);
 const q=window.__q;window.__q=[];for(const f of q)f(window.__t);window.__ev(`player.visible=!!FILM.show;`);if(F.live)F.t+=1/24;}
 if(shot){window.__ev(`player.visible=!!FILM.show;renderer.shadowMap.needsUpdate=true;renderer.render(scene,camera);window.__png=renderer.domElement.toDataURL('image/jpeg',.94)`);return window.__png;}},[n,shot]);
await step(30,false);await p.waitForTimeout(1200);await step(12,false);await p.evaluate(()=>{FILM.live=true});
const N=Math.round(s.d*FPS);const save=(u,f)=>fs.writeFileSync(f,Buffer.from(u.split(',')[1],'base64'));
if(stills){for(let k=0;k<3;k++){const u=await step(k?Math.floor(N*.42):1,true);save(u,`test-results/film/s_${name}_${k}.jpg`);}}
else{fs.mkdirSync(`test-results/film/${name}`,{recursive:true});for(let i=0;i<N;i++){const u=await step(1,true);save(u,`test-results/film/${name}/${String(i).padStart(4,'0')}.jpg`);}}
console.log(name,'ok');await p.close();}
await b.close();if(stills||which.length<Object.keys(SC).length)return;
// cut together: each scene melts into the next, and the last one into the first, so it loops
const names=Object.keys(SC),args=['-y','-v','error'];for(const n of [...names,names[0]])args.push('-framerate',String(FPS),'-i',`test-results/film/${n}/%04d.jpg`);
let chain='',last='[0]',at=0;names.forEach((n,i)=>{at+=SC[n].d-FADE;chain+=`${last}[${i+1}]xfade=transition=fade:duration=${FADE}:offset=${at.toFixed(3)}[x${i}];`;last=`[x${i}]`;});
args.push('-filter_complex',chain+`${last}trim=start=${FADE}:end=${(at+FADE).toFixed(3)},setpts=PTS-STARTPTS[v]`,'-map','[v]','-c:v','libx264','-preset','veryslow','-b:v','700k','-maxrate','1400k','-bufsize','2800k','-pix_fmt','yuv420p','-movflags','+faststart','-an','assets/auth-gameplay.mp4');
const r=spawnSync('ffmpeg',args,{encoding:'utf8'});if(r.status!==0)throw Error(r.stderr);fs.copyFileSync('test-results/film/walk/0090.jpg','assets/auth-gameplay-poster.jpg');console.log('Film ready');})().catch(e=>{console.error(e);process.exitCode=1;});
