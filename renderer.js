"use strict";
// Only discard geometry outside the orthographic view. No re-tessellation of
// the source surface or relocation of the original vertex anchors.
const constrained10=(navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<5;
let markerBuffer10,gestureFrame10=0,pickBox10=null,contextLost10=false;
function outside10(g,w,h,s){
 const cx=g.cx-origin[0],cy=g.cy-origin[1],cz=g.cz-origin[2],a=Math.cos(yaw),b=Math.sin(yaw);
 const pixels=Math.min(w,h)*s*.5,r=16+g.radius*pixels;
 const x=w*.5+(cx*a-cy*b)*pixels;
 const y=h*.5+(cz*Math.cos(pitch)-(cx*b+cy*a)*Math.sin(pitch))*pixels;
 return pickBox10?Math.abs(x-pickBox10.x)>r+pickBox10.r||Math.abs(y-pickBox10.y)>r+pickBox10.r:
   x+r<0||x-r>w||y+r<0||y-r>h;
}
// A rotation changes the uniforms, not the marker coordinates. Rebuild only
// after visibility, context selection or resource residency changed.
let markerState10;
function drawMarkers10(){
 if(!state4.showDots||!visible.length)return;
 const overview=state4.mode==='overview'||state4.key==='limbsF12';
 if(overview&&!state4.id)return;
 const selected=overview||state4.mode==='body'?state4.id:null;
 markerBuffer10??=gl.createBuffer();
 gl.bindBuffer(gl.ARRAY_BUFFER,markerBuffer10);
 if(markerState10?.objects!==visible||markerState10.selected!==selected||markerState10.loaded!==geo.size){
   const data=new Float32Array(visible.length*6);
   let count=0;
   for(const [i,e] of visible.entries()){
     const g=geo.get(e.id);
     if(!g||e.officialOnly15||(selected&&e.id!==selected))continue;
     const j=count++*6;
     data.set(g.labelAnchors[0],j);
     data[j+3]=((i+1)&255)/255;data[j+4]=((i+1)>>8)/255;
   }
   gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);
   markerState10={objects:visible,selected,loaded:geo.size,count};
 }
 if(!markerState10.count)return;
 gl.uniform1i(uni.marker,1);
 gl.vertexAttribPointer(attr.pos,3,gl.FLOAT,false,24,0);
 gl.vertexAttribPointer(attr.normal,3,gl.FLOAT,false,24,12);
 gl.drawArrays(gl.POINTS,0,markerState10.count);
 gl.uniform1i(uni.marker,0);
}
function pickRegion10(x,y){
 if(!gl||!visible.length||contextLost10)return;
 const rect=canvas.getBoundingClientRect(),ratio=pixel4(),w=Math.round(rect.width*ratio),h=Math.round(rect.height*ratio);
 const px=Math.floor((x-rect.left)*ratio),py=h-1-Math.floor((y-rect.top)*ratio);
 if(px<0||py<0||px>=w||py>=h)return;
 const radius=state4.quiz?0:matchMedia('(pointer:coarse)').matches?Math.ceil(10*ratio):2;
 const left=Math.max(0,px-radius),bottom=Math.max(0,py-radius),width=Math.min(w,px+radius+1)-left,height=Math.min(h,py+radius+1)-bottom;
 const out=new Uint8Array(width*height*4);
 pickBox10={x:px,y:py,r:radius};
 gl.enable(gl.SCISSOR_TEST);gl.scissor(left,bottom,width,height);
 try{draw(true);gl.readPixels(left,bottom,width,height,gl.RGBA,gl.UNSIGNED_BYTE,out)}
 finally{gl.disable(gl.SCISSOR_TEST);pickBox10=null;draw()}
 let best=Infinity,result;
 for(let n=0;n<out.length;n+=4){
   const obj=visible[out[n]+out[n+1]*256-1];if(!obj)continue;
   const distance=(left+(n/4)%width-px)**2+(bottom+Math.floor(n/4/width)-py)**2;
   if(distance<best){best=distance;result=obj}
 }
 return result;
}
function requestGesture10(){
 if(gestureFrame10||contextLost10||document.hidden)return;
 gestureFrame10=requestAnimationFrame(t=>{
   gestureFrame10=0;if(resting8||document.hidden)return;
   adapt4(t);draw();
 });
}
function budget10(){
 return constrained10||adaptive4<.9?2:4;
}
canvas.addEventListener('webglcontextlost',ev=>{
 ev.preventDefault();contextLost10=true;state4.run++;markerState10=null;markerBuffer10=null;geo.clear();
 cancelUnused10([]);storeQuiz8();setMsg4(tr('nogl'));
});
canvas.addEventListener('webglcontextrestored',async()=>{
 contextLost10=false;initGL10();
 if(!resting8){await render4(false);if(state4.quiz)showQuestion9()}
});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){cancelAnimationFrame(inertia8);cancelAnimationFrame(motion8);remember8();storeQuiz8()}
 else if(!resting8)draw();
});
function releaseMarkers10(){
 if(markerBuffer10)gl.deleteBuffer(markerBuffer10);markerState10=null;markerBuffer10=null;
}
// Keep original picking indices even when translucent layers draw last.
// Non-transparent camera motion does not change the submission order.
let submitted11;
function order11(objects,transparent,picking){
 const fade=!picking&&(state4.mode==='overview'||state4.key==='limbsF12')&&window.fadeKey11?.();
 if(!transparent&&submitted11?.objects===objects&&submitted11.skin===window.skinFade8&&submitted11.fade===fade&&submitted11.order.length===objects.length)return submitted11.order;
 const order=objects.map((e,i)=>({e,i}));
 if(!transparent){
   if(fade||window.skinFade8){
     const rank=e=>window.skinFade8&&isSkin9(e)?2:fade&&window.faded11(e.id)?1:0;
     order.sort((a,b)=>rank(a.e)-rank(b.e));
   }
   submitted11={objects,order,skin:window.skinFade8,fade};
 }
 return order;
}

// Fit the projected source bounds to the actual viewport once, on an explicit
// refit. Opening the mobile drawer must not reset the camera or its origin.
function fitExtent12(lo,hi,fallback){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h||resting8||state4.quiz||!(state4.mode==='overview'||state4.key==='limbsF12'))return fallback;
 const [x,y,z]=hi.map((v,i)=>v-lo[i]);
 const a=Math.abs(Math.cos(yaw)),b=Math.abs(Math.sin(yaw));
 const width=x*a+y*b;
 const height=z*Math.abs(Math.cos(pitch))+(x*b+y*a)*Math.abs(Math.sin(pitch));
 const inset=h>440?64:42;
 const scale=Math.max(width/(w*.91),height/Math.max(1,h-2*inset));
 return Math.max(1,scale*Math.min(w,h)/2);
}
