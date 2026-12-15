'use strict';
// Read-only provenance and coordinate check on HuBMAP HRA v1.0 files.
// The publisher's Git object or DVC identifier is checked before GLB parsing.
const {createHash}=require('node:crypto'),assert=require('node:assert/strict');
const sources={
  "oralF15": {
    "file": "3d-vh-f-mouth.glb",
    "version": "v1.0",
    "md5": "fe810cf868cfb818e0cbc1fc657a671c",
    "url": "https://cdn.humanatlas.io/dvc/hra-kg/files/md5/fe/810cf868cfb818e0cbc1fc657a671c",
    "doi": "https://doi.org/10.48539/HBM856.VZWZ.422",
    "authors": [
      "Heidi Schlehlein"
    ],
    "license": "CC BY 4.0",
    "sex": "f",
    "layer": "organ"
  },
  "epiploicF15": {
    "file": "3d-vh-f-epiploic-appendage-of-transverse-colon.glb",
    "version": "v1.0",
    "gitBlob": "da77534980fafbae9404cb8d810b8ff3771980a5",
    "url": "https://raw.githubusercontent.com/hubmapconsortium/hra-kg/981d3633e9766f7daedbaf66ee913b2af1ab93aa/digital-objects/ref-organ/epiploic-appendage-of-transverse-colon-female/v1.0/raw/3d-vh-f-epiploic-appendage-of-transverse-colon.glb",
    "doi": "https://doi.org/10.48539/HBM926.ZRGW.252",
    "authors": [
      "Heidi Schlehlein"
    ],
    "license": "CC BY 4.0",
    "sex": "f",
    "layer": "organ"
  },
  "oralM15": {
    "file": "3d-vh-m-mouth.glb",
    "version": "v1.0",
    "gitBlob": "141812bc3200e7f6a637eda77ce8931f6f5909bf",
    "url": "https://raw.githubusercontent.com/hubmapconsortium/hra-kg/981d3633e9766f7daedbaf66ee913b2af1ab93aa/digital-objects/ref-organ/mouth-male/v1.0/raw/3d-vh-m-mouth.glb",
    "doi": "https://doi.org/10.48539/HBM568.RFGM.978",
    "authors": [
      "Heidi Schlehlein"
    ],
    "license": "CC BY 4.0",
    "sex": "m",
    "layer": "organ"
  },
  "epiploicM15": {
    "file": "3d-vh-m-epiploic-appendage-of-transverse-colon.glb",
    "version": "v1.0",
    "gitBlob": "d74dd87eb17aafd5faa2e5e2be82cb5deade9e94",
    "url": "https://raw.githubusercontent.com/hubmapconsortium/hra-kg/981d3633e9766f7daedbaf66ee913b2af1ab93aa/digital-objects/ref-organ/epiploic-appendage-of-transverse-colon-male/v1.0/raw/3d-vh-m-epiploic-appendage-of-transverse-colon.glb",
    "doi": "https://doi.org/10.48539/HBM829.BSRC.927",
    "authors": [
      "Heidi Schlehlein"
    ],
    "license": "CC BY 4.0",
    "sex": "m",
    "layer": "organ"
  }
};
const digest=(bytes,kind='sha256')=>createHash(kind).update(bytes).digest('hex');
async function inspect([key,s]){
 const res=await fetch(s.url,{signal:AbortSignal.timeout(90000)});if(!res.ok)throw Error(key+' HTTP '+res.status);
 const buf=Buffer.from(await res.arrayBuffer());
 if(s.md5)assert.equal(digest(buf,'md5'),s.md5);
 else assert.equal(createHash('sha1').update('blob '+buf.length+'\0').update(buf).digest('hex'),s.gitBlob);
 assert.equal(buf.toString('utf8',0,4),'glTF');
 assert.equal(buf.readUInt32LE(8),buf.length);
 const end=20+buf.readUInt32LE(12),meta=JSON.parse(buf.toString('utf8',20,end)),base=end+8;
 const nodes=meta.nodes;
 console.log('HRA15 '+JSON.stringify({key,sha:digest(buf),size:buf.length,meshes:meta.meshes.length,roots:meta.scenes[meta.scene||0].nodes,extras:meta.scenes[meta.scene||0].extras}));
 function accessor(id,fields){
   const a=meta.accessors[id],v=meta.bufferViews[a.bufferView],T=({5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array})[a.componentType];
   assert(!v.buffer&&!a.sparse&&T);assert.equal(a.type,fields===1?'SCALAR':'VEC3');
   const stride=v.byteStride?v.byteStride/T.BYTES_PER_ELEMENT:fields;
   return {count:a.count,stride,values:new T(buf.buffer,buf.byteOffset+base+(v.byteOffset||0)+(a.byteOffset||0),(a.count-1)*stride+fields)};
 }
 function visit(i,parent){
   const n=nodes[i];assert(!n.matrix&&(!n.rotation||n.rotation.every((x,k)=>x===(k===3?1:0))),'Unexpected rotation or matrix at '+n.name);
   const m=parent.map(([scale,off],k)=>[scale*(n.scale?.[k]??1),off+scale*(n.translation?.[k]??0)]);
   const row={key,i,name:n.name,mesh:n.mesh,extras:n.extras};
   if(n.mesh!=null){
     const primitives=meta.meshes[n.mesh].primitives;assert.equal(primitives.length,1);
     const p=primitives[0];assert.equal(p.mode??4,4);
     const points=accessor(p.attributes.POSITION,3),indices=accessor(p.indices,1);
     const raw=new ArrayBuffer(8+12*points.count+4*indices.count);
     new Uint32Array(raw,0,2).set([points.count,indices.count]);
     const xyz=new Float32Array(raw,8,points.count*3),faces=new Uint32Array(raw,8+points.count*12,indices.count);
     const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
     for(let j=0;j<points.count;j++)for(let axis=0;axis<3;axis++){
       const k=[0,2,1][axis],value=points.values[j*points.stride+k];
       const x=xyz[3*j+axis]=Math.fround(Math.fround(value*m[k][0]+m[k][1])*(axis===1?-1000:1000));
       assert(Number.isFinite(x));lo[axis]=Math.min(x,lo[axis]);hi[axis]=Math.max(x,hi[axis]);
     }
     for(let j=0;j<faces.length;j++){faces[j]=indices.values[j*indices.stride];assert(faces[j]<points.count)}
     row.sha=digest(Buffer.from(raw));row.bounds=[lo,hi].map(arr=>arr.map(x=>+x.toFixed(2)));row.points=points.count;
     if(m.some(([x,y])=>x!==1||y!==0))row.trs=m;
   }
   console.log('NODE15 '+JSON.stringify(row));
   for(const sub of n.children||[])visit(sub,m);
 }
 for(const root of meta.scenes[meta.scene||0].nodes)visit(root,[[1,0],[1,0],[1,0]]);
}
(async()=>{for(const entry of Object.entries(sources))try{await inspect(entry)}catch(e){console.error(entry[0],e.message);process.exitCode=1}})();
