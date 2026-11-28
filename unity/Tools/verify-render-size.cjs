const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const script=fs.readFileSync(path.join(__dirname,'../Assets/WebGLTemplates/AnotherWorld/render-size.js'),'utf8');
for(const [width,height,dpr,mobile] of [[1920,1080,2,false],[3840,2160,1,false],[390,844,3,true],[1280,720,1,false]]){
 let rect={width,height},onResize;const canvas={getBoundingClientRect:()=>rect};const window={devicePixelRatio:dpr};
 vm.runInNewContext(script,{window,document:{getElementById:()=>canvas},matchMedia:()=>({matches:mobile}),addEventListener:(name,fn)=>onResize=fn,setTimeout:fn=>{fn();return 1;},clearTimeout:()=>{}});
 const budget=mobile?1280*720:1600*900;
 assert(canvas.width*canvas.height<=budget);assert(canvas.width<=width*dpr);assert(Math.abs(canvas.width/canvas.height-width/height)<.01);
 rect={width:800,height:600};onResize();assert(canvas.width*canvas.height<=budget);assert(Math.abs(canvas.width/canvas.height-4/3)<.01);
}
console.log('PASS: desktop, high-DPI, mobile, aspect ratio and resize pixel budgets');
