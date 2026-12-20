// The game's theme, "Cedal World" (assets/audio, written for the game: see make-theme.py). It plays on the sign-in
// screen, the menu and while the game loads, and goes on softly in the background while you play: the song, a pause, the song
// again. Settings > Sound has a switch and a volume for that. It makes way for the radio, the jukebox and films.
// Many browsers let a page make sound only after a click or a key. It tries straight away; if the browser says no, it
// starts with your first click or key instead. For most players that click is the one that closes the menu, which is
// why it carries on into the world. It follows the volume in Settings, and the button turns it off for good (in the world too,
// unless you have chosen otherwise in Settings).
const KEY='themeMusicChoice',hosts=['auth','menu','gameLoading'],CARRY=20,REST=45;   // (seconds: how long it carries on where it can't be played softer; the pause between two plays in the world)
const WORLD='worldMusicChoice',SOFT='worldMusicVolume',store={get(k){try{return localStorage.getItem(k);}catch{return null;}},set(k,v){try{localStorage.setItem(k,v);}catch{}}};
// (a new key: in its first version, clicking "Music on" to hear it switched it off and remembered that)
let on=true;try{on=localStorage.getItem(KEY)!=='off';}catch{}
let audio=null,ready=false,blocked=false,timer=0,level=0,worldAt=0,restUntil=0;
// in the world: on unless you said no, here or on the menu's button
let world=store.get(WORLD),soft=Number(store.get(SOFT)??50);if(!Number.isFinite(soft))soft=50;
const inWorld=()=>world?world==='on':on;
// an iPhone won't let a page play a song softer (it ignores `volume`), except through the sound mixer: then that is used
const canFade=(()=>{try{const a=new Audio();a.volume=.5;return a.volume===.5;}catch{return true;}})();let mixer=null,gain=null;
function mix(){if(canFade||gain||!audio)return;try{mixer||=new(window.AudioContext||window.webkitAudioContext)();if(mixer.state!=='running'){mixer.resume()?.catch?.(()=>{});return;}const s=mixer.createMediaElementSource(audio);gain=mixer.createGain();gain.gain.value=level;s.connect(gain).connect(mixer.destination);}catch{}}
const film=()=>[...document.querySelectorAll('video')].some(v=>!v.paused&&!v.muted&&v.volume>0);
const button=document.createElement('button');button.type='button';button.id='themeMusicToggle';
const visible=id=>{const e=document.getElementById(id);return !!e&&!e.hidden&&getComputedStyle(e).display!=='none';};
const volume=()=>{let v=null;try{v=localStorage.getItem('masterVolume');}catch{}v=v==null?80:Number(v);return Math.max(0,Math.min(1,(Number.isFinite(v)?v:80)/100))*.6;};
const playing=()=>!!audio&&!audio.paused;
function label(){const text=!on?'🎵 Music off':blocked?'🎵 Play music':'🎵 Music on';if(button.textContent!==text)button.textContent=text;button.setAttribute('aria-pressed',String(on&&!blocked));}
// how loud it should be now: full on the menus; in the world softer, softer still under a voice, and then gone
function wanted(){
 if(!ready||document.hidden||window.cedalRadio?.playing)return 0;   // (you put your own music on)
 if(hosts.some(visible)){worldAt=restUntil=0;return on?volume():0;}
 worldAt||=performance.now();if(!inWorld()||performance.now()<restUntil||film())return 0;
 if(!canFade&&!gain&&performance.now()-worldAt>CARRY*1000)return 0;
 return volume()*soft/100*(window.speechSynthesis?.speaking?.4:1);
}
function start(){if(!audio){audio=new Audio('./assets/audio/another-world-theme.m4a');audio.volume=0;audio.addEventListener('ended',()=>{restUntil=performance.now()+REST*1000;level=0;});}
 audio.loop=hosts.some(visible);mix();
 audio.play().then(()=>{blocked=false;label();},e=>{if(e.name==='NotAllowedError'){blocked=true;label();}});}
function step(){   // glide towards the right loudness; stop once it's silent
 const target=wanted(),gap=target-level;level=Math.abs(gap)<.008?target:level+Math.sign(gap)*(gap>0?.016:.008);
 if(gain)gain.gain.value=level;else if(audio)audio.volume=level;   // (where that is ignored it plays at the phone's own volume, so silence is a pause, not a zero)
 if(level===0&&target===0){audio?.pause();clearInterval(timer);timer=0;}
}
function update(){
 const host=visible('menu')?document.getElementById('menu'):document.getElementById('auth');if(host&&button.parentElement!==host)host.append(button);
 if(audio)audio.loop=hosts.some(visible);
 if(wanted()>0){if(!blocked&&!playing())start();timer||=setInterval(step,50);}
 label();
}
button.addEventListener('click',()=>{on=button.dataset.was==='silent'?true:!on;delete button.dataset.was;try{localStorage.setItem(KEY,on?'on':'off');}catch{}if(!on){level=0;audio?.pause();}update();});
// (the press comes before the click: if nothing was playing, pressing the button means "play it", never "turn it off")
for(const event of ['pointerdown','pointerup','click','keydown'])addEventListener(event,e=>{if(e.target===button&&event==='pointerdown'&&on&&!playing())button.dataset.was='silent';if(!canFade)mix();if(ready&&!playing()&&wanted()>0){blocked=false;start();timer||=setInterval(step,50);}},{capture:true,passive:true});
const observer=new MutationObserver(update);for(const id of hosts){const e=document.getElementById(id);if(e)observer.observe(e,{attributes:true,attributeFilter:['style','hidden','class']});}
document.addEventListener('visibilitychange',update);
setInterval(()=>{if(timer||wanted()>0)update();},1000);   // (after a pause, a film or the radio it comes back by itself)
// Settings > Sound
{const b=document.getElementById('worldMusicBtn'),s=document.getElementById('worldMusicVolume'),v=document.getElementById('worldMusicVal');
 const show=()=>{if(b){b.textContent=inWorld()?'On':'Off';b.classList.toggle('active',inWorld());b.setAttribute('aria-pressed',String(inWorld()));}if(s)s.value=soft;if(v)v.textContent=soft+'%';};
 b?.addEventListener('click',()=>{world=inWorld()?'off':'on';store.set(WORLD,world);restUntil=0;show();update();});
 s?.addEventListener('input',()=>{soft=Number(s.value);store.set(SOFT,soft);show();update();});
 button.addEventListener('click',()=>setTimeout(show));show();}
// the song waits until the game's own files are in, so the two don't fight over a slow connection
const go=()=>{ready=true;update();};if(document.readyState==='complete')go();else{addEventListener('load',go,{once:true});addEventListener('pointerdown',go,{once:true,capture:true});}
label();
