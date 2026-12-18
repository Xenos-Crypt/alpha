// The game's theme, "Another World" (assets/audio, written for the game: see make-theme.py). It plays on the sign-in
// screen, the menu and while the game loads, and fades away as you step into the world.
// Browsers only let a page make sound after a click or a key, so it starts with your first one.
// It downloads only then, after the game's own files, and follows the volume in Settings. The button turns it off for good.
const KEY='themeMusic',hosts=['auth','menu','gameLoading'];
let on=true;try{on=localStorage.getItem(KEY)!=='off';}catch{}
let audio=null,touched=false,timer=0,level=0;
const button=document.createElement('button');button.type='button';button.id='themeMusicToggle';
const visible=id=>{const e=document.getElementById(id);return !!e&&!e.hidden&&getComputedStyle(e).display!=='none';};
const volume=()=>{let v=null;try{v=localStorage.getItem('masterVolume');}catch{}v=v==null?80:Number(v);return Math.max(0,Math.min(1,(Number.isFinite(v)?v:80)/100))*.55;};
function label(){button.textContent=on?'🎵 Music on':'🎵 Music off';button.setAttribute('aria-pressed',String(on));}
function want(){return on&&touched&&!document.hidden&&hosts.some(visible);}
function step(){   // a few times a second, glide towards the right loudness; stop once it's silent
 const target=want()?volume():0,gap=target-level;level=Math.abs(gap)<.012?target:level+Math.sign(gap)*.012;
 audio.volume=level;   // (iPhones ignore this and always play at the phone's own volume, so silence is a pause, not a zero)
 if(target>0&&audio.paused)audio.play().catch(()=>{});if(level===0){audio.pause();clearInterval(timer);timer=0;}
}
function update(){
 const host=visible('menu')?document.getElementById('menu'):document.getElementById('auth');if(host&&button.parentElement!==host)host.append(button);label();
 if(want()&&!audio){audio=new Audio('./assets/audio/another-world-theme.m4a');audio.loop=true;audio.volume=0;}
 if(audio&&!timer&&(want()||!audio.paused))timer=setInterval(step,50);
}
button.addEventListener('click',()=>{on=!on;touched=true;try{localStorage.setItem(KEY,on?'on':'off');}catch{}update();});
for(const event of ['pointerdown','keydown'])addEventListener(event,()=>{if(!touched){touched=true;update();}},{capture:true,passive:true});
const observer=new MutationObserver(update);for(const id of hosts){const e=document.getElementById(id);if(e)observer.observe(e,{attributes:true,attributeFilter:['style','hidden','class']});}
document.addEventListener('visibilitychange',update);update();
