// Bound drawing-buffer cost independently of CSS size and display pixel density.
(function () {
 const canvas=document.getElementById('unity-canvas');
 const mobile=matchMedia('(pointer: coarse)').matches;
 const budget=mobile?1280*720:1600*900;
 function resize(){
  const rect=canvas.getBoundingClientRect();
  const width=Math.max(1,rect.width),height=Math.max(1,rect.height);
  const scale=Math.min(window.devicePixelRatio||1,Math.sqrt(budget/(width*height)));
  const w=Math.max(1,Math.floor(width*scale)),h=Math.max(1,Math.floor(height*scale));
  if(canvas.width!==w)canvas.width=w;
  if(canvas.height!==h)canvas.height=h;
  window.unityRenderSize={width:w,height:h,pixelBudget:budget,displayPixelRatio:window.devicePixelRatio||1};
 }
 let pending=0;
 addEventListener('resize',()=>{clearTimeout(pending);pending=setTimeout(resize,100);});
 resize();
})();
