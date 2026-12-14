"use strict";
// Local records remain usable with a static host. The durable index stores
// revision + dirty flag, not another copy of the complete study history.
labels10({
 online10:'Синхронизировано|Sincronizat|Synced',offline10:'Нет сети · данные на устройстве|Offline · date locale|Offline · saved locally',
 local10:'Гостевой режим|Mod vizitator|Guest mode',pending10:'Ожидает синхронизации|În așteptare|Pending sync',
 sync10:'Синхронизация|Sincronizare|Sync',conflict10:'Изменено на двух устройствах|Modificat pe două dispozitive|Changed on both devices',
 remote10:'Использовать серверную версию|Folosește versiunea de pe server|Use server copy',
 device10:'Оставить локальную версию|Păstrează versiunea locală|Keep local copy',
 expired:'Войдите ещё раз|Autentifică-te din nou|Sign in again',
 capacity10:'Не удалось сохранить на устройстве|Nu s-a putut salva local|Local save failed',
 unavailable:'Сервер недоступен|Server indisponibil|Server unavailable',
 import10:'Перенести гостевые результаты и избранное?|Importezi rezultatele locale și favoritele?|Import guest results and favorites?'
});
const settingKeys10=['atlas4-language','body10','theme10','latin10'];
const lists10={exam:'atlas5-results',view:'atlas8-views',event:'events10',collection:'collections10',favorite:'atlas4-favorites'};
let account10=json8('account10'),csrf10='',server10=false,busy10=false,status10='local10',syncHandle10;
let revision10=json8('revision10')||{},outbox10=json8('outbox10')||{},conflicts10=json8('conflicts10')||{};
const syncBadge10=el10('small');syncBadge10.id='status10';gear5.before(syncBadge10);
syncBadge10.setAttribute('role','status');
function statusView10(state=status10){
 status10=state;
 const label=tr(!navigator.onLine&&state!=='capacity10'?'offline10':state);
 syncBadge10.textContent=label;syncBadge10.hidden=state==='local10'&&navigator.onLine;
 const status=$('syncState10');if(status)status.textContent=label;
}
function storageError10(){statusView10('capacity10')}
function persist10(k,v){try{localStorage.setItem(storageKey10(k),JSON.stringify(v))}catch{storageError10()}}
function stable10(v){
 if(!v.uid)v.uid=uid10();
 return v.uid;
}
function records10(field,value){
 const rows=new Map(),kind=Object.keys(lists10).find(k=>lists10[k]===field);
 if(kind){
   for(const row of value||[]){
     if(kind==='favorite')rows.set('favorite/'+row,{id:row});
     else rows.set(kind+'/'+stable10(row),row);
   }
 }else if(settingKeys10.includes(field))rows.set('setting/'+field,{v:value});
 else if(field==='atlas8-quiz')rows.set('draft/current',value);
 else if(field==='atlas8-last')rows.set('last/current',value);
 return rows;
}
function localRows10(){
 const rows=new Map();
 for(const field of [...settingKeys10,...Object.values(lists10),'atlas8-quiz','atlas8-last']){
   const value=settingKeys10.includes(field)?read4(field,null):json8(field);
   if(value!=null)for(const pair of records10(field,value))rows.set(...pair);
 }
 return rows;
}
for(const list of [history5,userViews8,events10,collections10])for(const row of list)stable10(row);
for(const [field,arr] of [['atlas5-results',history5],['atlas8-views',userViews8],['events10',events10],['collections10',collections10]])if(arr.length)persist10(field,arr);
let snapshot10=localRows10();
function queue10(){
 if(!account10)return;
 const current=localRows10();
 for(const key of new Set([...snapshot10.keys(),...current.keys()])){
   if(JSON.stringify(snapshot10.get(key))!==JSON.stringify(current.get(key)))outbox10[key]=uid10();
 }
 snapshot10=current;persist10('outbox10',outbox10);
 if(Object.keys(outbox10).length){
   statusView10('pending10');clearTimeout(syncHandle10);syncHandle10=setTimeout(synchronize10,600);
 }
}
function changed10(k){
 if(!account10||!['atlas8-last','atlas8-quiz',...Object.values(lists10),...settingKeys10].includes(k))return;
 queue10();
}
async function api10(action,data){
 if(location.protocol==='file:')throw Error('unavailable');
 const r=await fetch('api/'+action,{method:data?'POST':'GET',credentials:'same-origin',cache:'no-store',
  headers:{'X-CSRFToken':csrf10,'Content-Type':'application/json'},body:data?JSON.stringify(data):undefined});
 if(!r.headers.get('content-type')?.includes('application/json'))throw Error('unavailable');
 const result=await r.json();if(!r.ok)throw Error(result.error||'invalid');
 if(result.csrf)csrf10=result.csrf;
 return result;
}
function updateLocal10(rows){
 const touched=new Set();
 for(const {kind,key,value} of rows){
   if(kind==='setting'){
     if(value)saveRaw10(key,value.v);
   }else if(kind==='draft'||kind==='last'){
     if(kind==='draft'&&state4.quiz)continue;
     persist10(kind==='draft'?'atlas8-quiz':'atlas8-last',value);
   }else if(lists10[kind]){
     const field=lists10[kind],arr=json8(field)||[];
     const i=arr.findIndex(r=>kind==='favorite'?r===key:r.uid===key);
     if(i>=0)arr.splice(i,1);
     if(value)arr.push(kind==='favorite'?key:{...value,uid:key});
     if(kind==='exam'||kind==='event')arr.sort((a,b)=>String(a.date).localeCompare(String(b.date)));
     persist10(field,arr);touched.add(kind);
   }
 }
 if(touched.has('favorite'))favorites4=new Set(json8('atlas4-favorites')||[]);
 if(touched.has('exam'))history5=json8('atlas5-results')||[];
 if(touched.has('view'))userViews8=json8('atlas8-views')||[];
 if(touched.has('event')){events10=json8('events10')||[];studied10=events10.find(e=>e.uid===studied10?.uid)}
 if(touched.has('collection'))collections10=json8('collections10')||[];
 if(!state4.quiz&&rows.length){
   if(resting8)window.body10=read4('body10','m');
   lang4=read4('atlas4-language',lang4);locale4();refresh5();window.theme10?.();
 }
 snapshot10=localRows10();
}
function saveRaw10(k,v){try{localStorage.setItem(storageKey10(k),v)}catch{storageError10()}}
async function synchronize10(){
 if(busy10||!navigator.onLine||!account10)return;
 if(!csrf10)return connect10();
 busy10=true;statusView10('sync10');
 const account=account10.id;
 try{
   let more=true;
   while(more){
     const versions={...outbox10},ops=[];
     let bytes=0;
     for(const id of Object.keys(versions)){
       if(conflicts10[id])continue;
       const [kind,key]=id.split('/'),value=snapshot10.get(id)??null;
       bytes+=JSON.stringify(value).length;
       if(ops.length&&(bytes>550000||ops.length>=100))break;
       ops.push({kind,key,value,revision:revision10[id]||0});
     }
     const result=await api10('sync',{account,cursor:Number(read4('cursor10',0)),ops});
     if(account!==account10?.id||account!==localStorage.getItem('fantomy-user'))return;
     for(const row of result.conflicts)conflicts10[row.kind+'/'+row.key]=row;
     const applied=[];
     for(const row of result.rows){
       const id=row.kind+'/'+row.key;
       revision10[id]=row.revision;
       if(!outbox10[id]&&!conflicts10[id])applied.push(row);
     }
     for(const op of ops){
       const id=op.kind+'/'+op.key;
       if(!conflicts10[id]&&outbox10[id]===versions[id])delete outbox10[id];
     }
     if(applied.length)updateLocal10(applied);
     persist10('revision10',revision10);persist10('outbox10',outbox10);persist10('conflicts10',conflicts10);
     saveRaw10('cursor10',String(result.cursor));
     more=result.more||Object.keys(outbox10).some(id=>!conflicts10[id]);
   }
   statusView10(Object.keys(conflicts10).length?'conflict10':'online10');
 }catch(e){statusView10(['expired','csrf'].includes(e.message)?'expired':'pending10')}
 finally{busy10=false}
}
function migrateGuest10(){
 const exists=Object.values(lists10).some(k=>JSON.parse(localStorage.getItem(k)||'[]').length);
 if(!exists||!confirm(tr('import10')))return;
 for(const key of Object.values(lists10)){
   const source=JSON.parse(localStorage.getItem(key)||'[]'),dest=json8(key)||[];
   const seen=new Set(dest.map(x=>x.uid||x));
   persist10(key,[...dest,...source.filter(x=>!seen.has(x.uid||x))]);
 }
 for(const k of ['atlas8-quiz','atlas8-last'])if(!json8(k)&&localStorage.getItem(k))saveRaw10(k,localStorage.getItem(k));
 for(const k of settingKeys10)if(!read4(k,null)&&localStorage.getItem(k))saveRaw10(k,localStorage.getItem(k));
 const dirty=json8('outbox10')||{};
 for(const key of localRows10().keys())if(!revision10[key])dirty[key]=uid10();
 persist10('outbox10',dirty);
}
function changeUser10(user,transfer=false,erase=false){
 stopStudy10();remember8();storeQuiz8();
 const old=localStorage.getItem('fantomy-user');
 if(erase&&old)for(const key of Object.keys(localStorage))if(key.startsWith('user:'+old+':'))localStorage.removeItem(key);
 if(user){
   localStorage.setItem('fantomy-user',user.id);persist10('account10',user);
   revision10=json8('revision10')||{};
   if(transfer&&!old)migrateGuest10();
 }else localStorage.removeItem('fantomy-user');
 // Never let old pagehide callbacks write into the newly selected namespace.
 resting8=true;state4.quiz=null;account10=null;location.reload();
}
async function connect10(){
 if(location.protocol==='file:'||!navigator.onLine){statusView10();return}
 try{
   const data=await api10('session');server10=true;
   if(data.user&&data.user.id!==account10?.id)return changeUser10(data.user);
   if(data.user){account10=data.user;persist10('account10',account10);await synchronize10()}
   else statusView10(account10?'expired':'local10');
 }catch{server10=false;statusView10(account10?'pending10':'local10');if(account10&&navigator.onLine){clearTimeout(syncHandle10);syncHandle10=setTimeout(connect10,4500)}}
}
addEventListener('storage',ev=>{if(ev.key==='fantomy-user'){resting8=true;state4.quiz=null;studied10=null;location.reload()}});
addEventListener('online',()=>{setTimeout(connect10,350)});addEventListener('offline',()=>statusView10());
setInterval(()=>{if(account10&&!document.hidden&&navigator.onLine)synchronize10()},45000);
