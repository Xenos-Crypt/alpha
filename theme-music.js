// The game's theme, "Cedal World" (assets/audio, written for the game: see make-theme.py). It plays on the sign-in
// screen, the menu and while the game loads, goes with you into the world, softer, for the first minute, and fades out.
// Many browsers let a page make sound only after a click or a key. It tries straight away; if the browser says no, it
// starts with your first click or key instead. For most players that click is the one that closes the menu, which is
// why it carries on into the world. It follows the volume in Settings, and the button turns it off for good.
const KEY='themeMusicChoice',hosts=['auth','menu','gameLoading'],CARRY=60;   // (seconds it carries on in the world)
// (a new key: in its first version, clicking "Music on" to hear it switched it off and remembered that)
let on=true;try{on=localStorage.getItem(KEY)!=='off';}catch{}
let audio=null,ready=false,blocked=false,timer=0,level=0,worldAt=0;
const button=document.createElement('button');button.type='button';button.id='themeMusicToggle';
const visible=id=>{const e=document.getElementById(id);return !!e&&!e.hidden&&getComputedStyle(e).display!=='none';};
const volume=()=>{let v=null;try{v=localStorage.getItem('masterVolume');}catch{}v=v==null?80:Number(v);return Math.max(0,Math.min(1,(Number.isFinite(v)?v:80)/100))*.6;};
const playing=()=>!!audio&&!audio.paused;
function label(){const text=!on?'🎵 Music off':blocked?'🎵 Play music':'🎵 Music on';if(button.textContent!==text)button.textContent=text;button.setAttribute('aria-pressed',String(on&&!blocked));}
// how loud it should be now: full on the menus; in the world softer, softer still under a voice, and then gone
function wanted(){
 if(!on||!ready||document.hidden||window.cedalRadio?.playing)return 0;   // (you put your own music on)
 if(hosts.some(visible)){worldAt=0;return volume();}
 worldAt||=performance.now();if(performance.now()-worldAt>(audio&&level<.9&&audio.volume===1?20:CARRY)*1000)return 0;   // (an iPhone can't play it softer, so there it carries on only briefly)
 return volume()*(window.speechSynthesis?.speaking?.2:.5);
}
function start(){if(!audio){audio=new Audio('./assets/audio/another-world-theme.m4a');audio.loop=true;audio.volume=0;}
 audio.play().then(()=>{blocked=false;label();},e=>{if(e.name==='NotAllowedError'){blocked=true;label();}});}
function step(){   // glide towards the right loudness; stop once it's silent
 const target=wanted(),gap=target-level;level=Math.abs(gap)<.008?target:level+Math.sign(gap)*(gap>0?.016:.008);
 if(audio)audio.volume=level;   // (iPhones ignore this and play at the phone's own volume, so silence is a pause, not a zero)
 if(level===0&&target===0){audio?.pause();clearInterval(timer);timer=0;}
}
function update(){
 const host=visible('menu')?document.getElementById('menu'):document.getElementById('auth');if(host&&button.parentElement!==host)host.append(button);
 if(wanted()>0){if(!blocked&&!playing())start();timer||=setInterval(step,50);}
 label();
}
button.addEventListener('click',()=>{on=button.dataset.was==='silent'?true:!on;delete button.dataset.was;try{localStorage.setItem(KEY,on?'on':'off');}catch{}if(!on){level=0;audio?.pause();}update();});
// (the press comes before the click: if nothing was playing, pressing the button means "play it", never "turn it off")
for(const event of ['pointerdown','pointerup','click','keydown'])addEventListener(event,e=>{if(e.target===button&&event==='pointerdown'&&on&&!playing())button.dataset.was='silent';if(on&&ready&&!playing()&&wanted()>0){blocked=false;start();timer||=setInterval(step,50);}},{capture:true,passive:true});
const observer=new MutationObserver(update);for(const id of hosts){const e=document.getElementById(id);if(e)observer.observe(e,{attributes:true,attributeFilter:['style','hidden','class']});}
document.addEventListener('visibilitychange',update);
// the song waits until the game's own files are in, so the two don't fight over a slow connection
const go=()=>{ready=true;update();};if(document.readyState==='complete')go();else{addEventListener('load',go,{once:true});addEventListener('pointerdown',go,{once:true,capture:true});}
label();
