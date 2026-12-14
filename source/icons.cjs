const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{
 const root=path.resolve(__dirname,'..'),svg=fs.readFileSync(path.join(root,'fantomy.svg'),'utf8');
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
  const p=await b.newPage();
  for(const size of [16,24,32,180,192,512,'maskable']){
   const png=await p.evaluate(async({svg,size})=>{
    const width=Number(size)||512,margin=size==='maskable'?width*.19:width>=180?width*.11:0;
    const c=document.createElement('canvas');c.width=c.height=width;
    const ctx=c.getContext('2d'),img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await img.decode();
    ctx.fillStyle='#0e191e';ctx.fillRect(0,0,width,width);ctx.drawImage(img,margin,margin,width-margin*2,width-margin*2);
    return c.toDataURL().split(',')[1];
   },{svg,size});
   fs.writeFileSync(path.join(root,'icon-'+size+'.png'),Buffer.from(png,'base64'));
  }
 }finally{await b.close()}
})();
