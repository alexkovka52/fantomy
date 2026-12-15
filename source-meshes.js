"use strict";
// Only versioned data from the two manifests is fetched. No profile data leaves the app.
const lowerLimbFiles9 = {
  "13": {
    "url": "https://raw.githubusercontent.com/slorksmo/Human-Atlas/5bb5713aab18d7fe9380c3339eb09f173491ea06/public/models/female-13.bin.gz",
    "sha": "b1639a6cc6a9f5066681b26550e693f1c0010c1263f0f9b00d78a216bafcb8e8"
  },
  "14": {
    "url": "https://raw.githubusercontent.com/slorksmo/Human-Atlas/5bb5713aab18d7fe9380c3339eb09f173491ea06/public/models/female-14.bin.gz",
    "sha": "f7fe49c1b2d4858e37ef14caa17563f923b57d111f972c4f7c1d0531b8c07d1d"
  }
};
const lowerLimbViews9 = {"VHF0000":[13,0,22052,1225,7338],"VHF0001":[13,51404,76064,1370,8208],"VHF0002":[13,108896,171304,3467,20790],"VHF0003":[13,254464,289708,1958,11736],"VHF0004":[13,336652,360916,1348,8076],"VHF0005":[13,393220,432568,2186,13104],"VHF0006":[13,484984,511464,1471,8814],"VHF0007":[13,546720,555396,482,2880],"VHF0008":[13,566916,576332,523,3126],"VHF0009":[13,588836,621112,1793,10746],"VHF0010":[13,664096,701536,2080,12468],"VHF0011":[13,751408,792252,2269,13602],"VHF0012":[13,846660,873660,1500,8988],"VHF0013":[13,909612,983468,4103,24606],"VHF0014":[13,1081892,1165376,4638,27816],"VHF0015":[13,1276640,1330732,3005,18018],"VHF0016":[13,1402804,1420356,975,5838],"VHF0017":[13,1443708,1451772,448,2676],"VHF0018":[13,1462476,1474916,691,4134],"VHF0019":[13,1491452,1509724,1015,6078],"VHF0020":[13,1534036,1556464,1246,7464],"VHF0021":[13,1586320,1618452,1785,10698],"VHF0022":[13,1661244,1717604,3131,18774],"VHF0023":[13,1792700,1817324,1368,8196],"VHF0024":[13,1850108,1871168,1170,7008],"VHF0025":[13,1899200,1989868,5037,30210],"VHF0026":[13,2110708,2170272,3309,19842],"VHF0027":[13,2249640,2283320,1871,11214],"VHF0028":[13,2328176,2372420,2458,14736],"VHF0029":[13,2431364,2437880,362,2160],"VHF0030":[13,2446520,2475376,1603,9606],"VHF0031":[13,2513800,2549980,2010,12048],"VHF0032":[13,2598172,2686228,4892,29340],"VHF0033":[13,2803588,2816460,715,4278],"VHF0034":[13,2833572,2872596,2168,12996],"VHF0035":[13,2924580,2940512,885,5298],"VHF0036":[13,2961704,2967536,324,1932],"VHF0037":[13,2975264,2993680,1023,6126],"VHF0038":[13,3018184,3039876,1205,7218],"VHF0039":[13,3068748,3094220,1415,8478],"VHF0040":[13,3128132,3190792,3481,20874],"VHF0041":[13,3274288,3308832,1919,11502],"VHF0042":[13,3354840,3376836,1222,7320],"VHF0043":[13,3406116,3443916,2100,12588],"VHF0044":[13,3494268,3520064,1433,8586],"VHF0045":[13,3554408,3563788,521,3114],"VHF0046":[13,3576244,3585352,506,3024],"VHF0047":[13,3597448,3627760,1684,10092],"VHF0048":[13,3668128,3706812,2149,12882],"VHF0049":[13,3758340,3797708,2187,13110],"VHF0050":[13,3850148,3877328,1510,9048],"VHF0051":[13,3913520,3984172,3925,23538],"VHF0052":[14,0,80676,4482,26880],"VHF0053":[14,188196,236456,2681,16074],"VHF0054":[14,300752,320428,1093,6546],"VHF0055":[14,346612,354424,434,2592],"VHF0056":[14,364792,377268,693,4146],"VHF0057":[14,393852,411852,1000,5988],"VHF0058":[14,435804,459672,1326,7944],"VHF0059":[14,491448,524156,1817,10890],"VHF0060":[14,567716,624292,3143,18846],"VHF0061":[14,699676,723240,1309,7842],"VHF0062":[14,754608,774336,1096,6564],"VHF0063":[14,800592,896516,5329,31962],"VHF0064":[14,1024364,1076188,2879,17262],"VHF0065":[14,1145236,1176772,1752,10500],"VHF0066":[14,1218772,1259452,2260,13548],"VHF0067":[14,1313644,1321980,463,2766],"VHF0068":[14,1333044,1363644,1700,10188],"VHF0069":[14,1404396,1454924,2807,16830],"VHF0070":[14,1522244,1535512,737,4410],"VHF0071":[14,1553152,1566420,737,4410],"VHF0072":[14,1584060,1619252,1955,11718],"VHF0073":[14,1666124,1803068,7608,45636],"VHF0074":[14,1985612,1992040,357,2130],"VHF0075":[14,2000560,2019064,1028,6156]};
const files9 = new Map(), transfers9 = new Map();
async function verifyDigest9(data,expected){
  const hash=await crypto.subtle.digest('SHA-256',data);
  const actual=Array.from(new Uint8Array(hash),x=>x.toString(16).padStart(2,'0')).join('');
  if(actual!==expected)throw Error('Model checksum mismatch');
  return data;
}
const controllers10=new Map();
function cancelUnused10(objects){
 const used=new Set(objects.map(e=>e.detached?lowerLimbFiles9[lowerLimbViews9[e.id][0]].sha:hra9[0][e.g]?.sha));
 for(const [id,controller] of controllers10)if(!used.has(id)){
   controller.abort();transfers9.delete(id);controllers10.delete(id);
 }
}
async function getVerified9({url,sha},signal){
  if(!url.startsWith('https://raw.githubusercontent.com/')&&url!=='https://cdn.humanatlas.io/dvc/hra-kg/files/md5/fe/810cf868cfb818e0cbc1fc657a671c')throw Error('Unexpected data source');
  let cache;
  try{
    if(location.protocol==='https:'||['localhost','127.0.0.1'].includes(location.hostname))cache=await caches.open('fantomy-models-v9');
    const cached=await cache?.match(url);
    if(cached)return await verifyDigest9(await cached.arrayBuffer(),sha);
  }catch{await cache?.delete(url).catch(()=>{})}
  const response=await fetch(url,{credentials:'omit',referrerPolicy:'no-referrer',signal});
  if(!response.ok)throw Error('Model source '+response.status);
  const bytes=await verifyDigest9(await response.arrayBuffer(),sha);
  if(cache)try{await cache.put(url,new Response(bytes))}catch{}
  return bytes;
}
async function source9(file,gz){
  if(files9.has(file.sha)){
    const item=files9.get(file.sha);
    files9.delete(file.sha);files9.set(file.sha,item);return item;
  }
  if(!transfers9.has(file.sha)){
    const control=new AbortController(),timer=setTimeout(()=>control.abort(),90000);
    controllers10.set(file.sha,control);
    const request=(async()=>{
      const source=await getVerified9(file,control.signal);
      control.signal.throwIfAborted();
      let obj;
      if(gz)obj=await new Response(new Blob([source]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      else{
        const header=new DataView(source),n=header.getUint32(12,true);
        if(header.getUint32(0,true)!==0x46546c67||header.getUint32(4,true)!==2||
          header.getUint32(8,true)!==source.byteLength||header.getUint32(24+n,true)!==0x004e4942)throw Error('Invalid glTF');
        obj={data:source,base:28+n,meta:JSON.parse(new TextDecoder().decode(new Uint8Array(source,20,n)))};
      }
      files9.set(file.sha,obj);
      while(files9.size>(constrained10?2:3))files9.delete(files9.keys().next().value);
      return obj;
    })().finally(()=>{
      clearTimeout(timer);
      if(controllers10.get(file.sha)===control){transfers9.delete(file.sha);controllers10.delete(file.sha)}
    });
    transfers9.set(file.sha,request);
  }
  return transfers9.get(file.sha);
}
function accessor9(obj,index,fields){
  const a=obj.meta.accessors[index],b=obj.meta.bufferViews[a.bufferView];
  const T=({5121:Uint8Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array})[a.componentType];
  if(!T||a.sparse||b.buffer||a.type!==(fields===1?'SCALAR':'VEC3'))throw Error('Unsupported mesh');
  const stride=b.byteStride?b.byteStride/T.BYTES_PER_ELEMENT:fields;
  const offset=obj.base+(b.byteOffset||0)+(a.byteOffset||0);
  return {array:new T(obj.data,offset,(a.count-1)*stride+fields),stride,count:a.count};
}
async function officialMesh9(e){
  let positions,indices;
  if(e.detached){
    const [part,a,b,v,n]=lowerLimbViews9[e.id];
    const data=await source9(lowerLimbFiles9[part],true);
    positions={array:new Float32Array(data,a,v*3),stride:3,count:v};
    indices={array:new Uint32Array(data,b,n),stride:1,count:n};
  }else{
    const obj=await source9(hra9[0][e.g],false);
    const meshIndex=Number(e.id.split('_').at(-1));
    const p=obj.meta.meshes[meshIndex].primitives[0];
    positions=accessor9(obj,p.attributes.POSITION,3);
    indices=accessor9(obj,p.indices,1);
  }
  const v=positions.count,n=indices.count,raw=new ArrayBuffer(8+12*v+4*n);
  new Uint32Array(raw,0,2).set([v,n]);
  const xyz=new Float32Array(raw,8,3*v),src=positions.array;
  for(let i=0;i<v;i++){
    const j=i*positions.stride;
    if(e.nativeTRS){
      const matrix=e.nativeTRS;
      const mm=k=>Math.fround(matrix[k][0]*src[j]+matrix[k][1]*src[j+1]+matrix[k][2]*src[j+2]+matrix[k][3])*1000;
      xyz[3*i]=mm(0);xyz[3*i+1]=-mm(2);xyz[3*i+2]=mm(1);
      continue;
    }
    xyz[3*i]=src[j]*1000;
    xyz[3*i+1]=-src[j+2]*1000;
    xyz[3*i+2]=src[j+1]*1000;
  }
  const faces=new Uint32Array(raw,8+12*v,n);
  for(let i=0;i<n;i++)faces[i]=indices.array[i*indices.stride];
  return verifyDigest9(raw,e.sha);
}
