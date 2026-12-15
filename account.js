"use strict";
labels10({
 profile10:'Профиль|Profil|Profile',account10:'Аккаунт и безопасность|Cont și securitate|Account and security',
 theme10:'Оформление|Aspect|Appearance',saved10:'Сохранённые данные|Date salvate|Saved data',
 cache10:'Офлайн-модели|Modele offline|Offline models',privacy10:'Конфиденциальность|Confidențialitate|Privacy',
 dark10:'Тёмная|Întunecată|Dark',light10:'Светлая|Luminoasă|Light',auto10:'Как в системе|Ca în sistem|System',
 avatar10:'Аватар · JPEG, PNG, WebP до 1 МБ|Avatar · JPEG, PNG, WebP până la 1 MB|Avatar · JPEG, PNG, WebP up to 1 MB',
 registration10:'Регистрация|Înregistrare|Register',login10:'Войти|Autentificare|Sign in',logout10:'Выйти|Deconectare|Sign out',
 email10:'Электронная почта|E-mail|Email',password10:'Пароль|Parolă|Password',new10pw:'Новый пароль|Parolă nouă|New password',
 forgot10:'Сбросить пароль|Resetează parola|Reset password',change10:'Изменить почту|Schimbă adresa|Change email',
 update10:'Изменить пароль|Schimbă parola|Change password',delete10:'Удалить аккаунт|Șterge contul|Delete account',
 verify10:'Подтвердить почту|Confirmă adresa|Verify email',confirm10:'Подтвердить|Confirmă|Confirm',
 mail10:'Если запрос принят, проверьте почту. Ссылка действует 30 минут.|Dacă cererea a fost acceptată, verifică e-mailul. Linkul expiră în 30 de minute.|If accepted, check your email. The link expires in 30 minutes.',
 savedOk10:'Сохранено|Salvat|Saved',loginNow10:'Готово. Войдите в аккаунт.|Gata. Autentifică-te.|Done. Sign in.',
 credentials:'Проверьте почту и пароль. Подтвердите адрес перед входом.|Verifică adresa și parola. Confirmă adresa înainte de autentificare.|Check email and password. Verify your email before signing in.',
 limit:'Слишком много попыток. Попробуйте через 10 минут.|Prea multe încercări. Reîncearcă în 10 minute.|Too many attempts. Retry in 10 minutes.',
 link:'Ссылка недействительна или пароль неверен|Link invalid sau parolă incorectă|Invalid link or password',
 invalid:'Проверьте введённые данные и сложность пароля|Verifică datele și complexitatea parolei|Check your details and password strength',
 csrf:'Обновите страницу и повторите вход|Reîncarcă pagina și autentifică-te din nou|Reload and sign in again',
 rule10:'Не менее 10 символов. Избегайте простых паролей и личных данных.|Cel puțin 10 caractere. Evită parolele simple și datele personale.|At least 10 characters. Avoid common passwords and personal information.',
 joined10:'Дата регистрации|Înregistrat la|Joined',noServer10:'На этом адресе сервер аккаунтов недоступен. Обучение и экзамены работают локально.|Serverul de conturi nu este disponibil aici. Studiul și examenele funcționează local.|Account server unavailable here. Study and exams are available locally.',
 export10:'Экспорт данных|Exportă datele|Export my data',exportExams10:'Экспорт экзаменов|Exportă examenele|Export exams',
 erase10:'Очистить историю обучения и экзаменов|Șterge istoricul studiului și al examenelor|Clear study and exam history',
 clearCache10:'Удалить локальные модели|Șterge modelele locale|Remove cached models',
 offlineNote10:'Без сети доступны только уже сохранённые файлы. Браузер может очистить кэш.|Offline sunt disponibile doar fișierele salvate. Browserul poate șterge memoria cache.|Only cached files work offline. The browser may clear storage.',
 legal10:'Конфиденциальность и условия|Confidențialitate și condiții|Privacy and terms',
 analytics10:'Сторонняя аналитика отключена. Прогресс гостя хранится на устройстве.|Analiza externă este dezactivată. Progresul vizitatorului rămâne pe dispozitiv.|External analytics is off. Guest progress stays on this device.',
 upload10:'После входа данные обучения синхронизируются с сервером. На общем устройстве выходите из аккаунта.|După autentificare datele de studiu se sincronizează cu serverul. Deconectează-te pe dispozitive comune.|Signing in syncs learning data to the server. Sign out on shared devices.',
 cacheSize10:'Файлов в кэше|Fișiere salvate|Cached files',default10:'Стандартный аватар|Avatar implicit|Default avatar',
 settingsSave10:'Сохранить|Salvează|Save',again10:'Проверить подключение|Verifică conexiunea|Retry connection',
 note10:'Для обучения. Точки обозначают поверхность сегментов. Часть образцов упрощена поставщиком. Совмещение разных образцов не предполагается.|Pentru studiu. Punctele indică suprafața segmentelor. Unele modele au fost simplificate de furnizor. Nu se presupune alinierea între exemplare.|For education. Pointers mark segment surfaces. Some samples were simplified by the provider. Alignment between specimens is not assumed.',
 modified10:'Преобразование координат, единиц измерения и формата сеток. В модели мозга одно полушарие отражено авторами.|Conversie de coordonate, unități și format. Pentru creier, autorii au oglindit o emisferă.|Coordinates, units and mesh format converted. The brain source mirrors one hemisphere.',
 syncNow10:'Синхронизировать|Sincronizează|Sync now',install10:'Установить|Instalează|Install',privacyErase10:'Удалить данные без возможности отмены?|Ștergi definitiv datele?|Permanently delete these data?',
 conflictNote10:'Выберите версию для сохранения|Alege versiunea de păstrat|Select a version to keep'
});
const dialog10=$('settings5'),tabs10=el10('select'),page10=el10('div'),output10=el10('output');
tabs10.id='tab10';page10.id='page10';output10.setAttribute('aria-live','polite');
const old10=el10('div');old10.hidden=true;helpSettings8.hidden=true;
old10.append($('nickLabel5'),$('language5'),dialog10.querySelector('h3'),dialog10.querySelector('.stats'));
dialog10.append(old10,tabs10,page10,output10);
const allTabs10=['profile10','account10','language','theme10','stats10','history10','map10','review10','saved10','sync10','cache10','guide8','privacy10','source10'];
let ticket10,install10;
function theme10(){
 const setting=read4('theme10','dark');
 const light=setting==='light'||setting==='auto'&&matchMedia('(prefers-color-scheme:light)').matches;
 document.documentElement.dataset.theme=light?'light':'dark';
 document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
}
theme10();matchMedia('(prefers-color-scheme:light)').addEventListener('change',theme10);
function action10(key,fn){
 const b=button4(tr(key),async()=>{
   output10.textContent='';b.disabled=true;
   try{await fn()}catch(e){output10.textContent=tr(['invalid','limit','link','csrf','credentials','expired'].includes(e.message)?e.message:'unavailable')}
   finally{b.disabled=false}
 });b.type='button';return b;
}
function field10(key,type='text',value=''){
 const label=el10('label',tr(key)),input=el10('input');
 input.type=type;input.name=key;input.value=value;input.required=true;
 input.maxLength=type==='email'?150:type==='password'?256:48;
 if(type==='password')input.autocomplete=key==='new10pw'?'new-password':'current-password';
 label.append(input);page10.append(label);return input;
}
function actions10(...items){
 const div=el10('div',null,'actions');div.append(...items);page10.append(div);
}
function link10(label,url){
 const a=el10('a',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
}
function download10(data,name){
 const a=el10('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
 a.download='fantomy-'+name+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
}
function showAccount10(mode){
 if(!server10){
   page10.append(el10('p',tr('noServer10')),action10('again10',async()=>{await connect10();settings10('account10')}));return;
 }
 const signed=account10&&status10!=='expired';
 mode=mode||(signed?'password':'login');
 const reset=mode==='redeem',signup=mode==='register';
 page10.append(el10('small',tr('upload10')),link10(tr('legal10'),'privacy.html?theme='+document.documentElement.dataset.theme+'#'+lang4));
 if(!reset){
   if(signed)actions10(...['password','email','delete'].map((m,i)=>action10(['update10','change10','delete10'][i],()=>settings10('account10',m))));
   else actions10(...['login','register','forgot'].map((m,i)=>action10(['login10','registration10','forgot10'][i],()=>settings10('account10',m))));
 }
 const title=reset?(ticket10.action==='reset'?'forgot10':'verify10'):({login:'login10',register:'registration10',forgot:'forgot10',password:'update10',email:'change10',delete:'delete10'})[mode];
 page10.append(el10('h3',tr(title)));
 const email=['login','register','forgot','email'].includes(mode)?field10('email10','email'):null;
 const nick=signup?field10('nick','text',read4('atlas5-name','')):null;
 const pass=mode!=='forgot'?field10(reset&&ticket10.action==='reset'?'new10pw':'password10','password'):null;
 if(signup)pass.autocomplete='new-password';
 const next=mode==='password'?field10('new10pw','password'):null;
 if(signup||next||reset)page10.append(el10('small',tr('rule10')));
 const submit=action10(reset?'confirm10':title,async()=>{
   for(const field of [email,nick,pass,next])if(field&&!field.reportValidity())return;
   if(mode==='delete'&&!confirm(tr('privacyErase10')))return;
   const r=await api10(mode,{email:email?.value.trim(),nick:nick?.value,password:pass?.value,new:next?.value,lang:lang4,...(reset?ticket10:{})});
   if(mode==='login')return changeUser10(r.user,true);
   if(mode==='delete')return changeUser10(null,false,true);
   if(pass)pass.value='';if(next)next.value='';
   if(reset){ticket10=null;settings10('account10','login')}
   output10.textContent=tr(reset?'loginNow10':mode==='password'?'savedOk10':'mail10');
 });
 if(mode==='delete')submit.className='danger';
 page10.append(submit);
 if(account10)page10.append(action10('logout10',async()=>{
   await synchronize10();
   if(Object.keys(outbox10).length&&!confirm(tr('pending10')+'. '+tr('logout10')+'?'))return;
   if(status10!=='expired')await api10('logout',{});
   changeUser10(null);
 }));
}
function profile10(){
 const img=el10('img');img.width=img.height=56;img.alt='Fantomy';
 img.src=account10?.avatar?'data:image/jpeg;base64,'+account10.avatar:'fantomy.svg';page10.append(img);
 if(account10)page10.append(el10('small',account10.email),row10(tr('joined10'),date10(account10.joined)));
 else page10.append(el10('small',tr('local10')));
 const nick=field10('nick','text',account10?.nick||read4('atlas5-name',''));
 let file,reset=false;
 if(account10){
   file=field10('avatar10','file');file.required=false;file.accept='image/jpeg,image/png,image/webp';
   page10.append(action10('default10',()=>{reset=true;file.value='';img.src='fantomy.svg'}));
 }
 actions10(action10('settingsSave10',async()=>{
   if(!nick.reportValidity())return;
   if(account10){
     let avatar=reset?'':undefined;
     if(file.files.length){
       const f=file.files[0];if(f.size>1048576||!['image/png','image/jpeg','image/webp'].includes(f.type))throw Error('invalid');
       avatar=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result.split(',')[1]);reader.onerror=reject;reader.readAsDataURL(f)});
     }
     account10=(await api10('profile',{nick:nick.value,avatar})).user;persist10('account10',account10);
   }
   save4('atlas5-name',nick.value);settings10('profile10');output10.textContent=tr('savedOk10');
 }),action10(account10?'account10':'login10',()=>settings10('account10')));
 results10(page10,history5.slice(-3));
}
async function cache10(){
 page10.append(el10('p',tr('offlineNote10')));
 if(install10)page10.append(action10('install10',()=>install10.prompt()));
 if(!window.caches)return;
 const names=['fantomy-models-v9','fantomy-local-models'];
 let count=0;for(const name of names)count+=(await (await caches.open(name)).keys()).length;
 if(tabs10.value!=='cache10')return;
 page10.append(row10(tr('cacheSize10'),count),action10('clearCache10',async()=>{
   if(confirm(tr('privacyErase10'))){for(const name of names)await caches.delete(name);files9.clear();packs9.clear();settings10('cache10')}
 }));
}
function sources10(){
 page10.append(el10('p',tr('note10')),el10('p',tr('modified10')),
  link10('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'),
  link10('BodyParts3D © The Database Center for Life Science','https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html'),
  link10('Visible Human Female · Andreassen et al. 2023 · CC BY 4.0','https://doi.org/10.1038/s41597-022-01905-2'),
  link10('slorksmo / Human-Atlas · CC BY 4.0','https://github.com/slorksmo/Human-Atlas/tree/5bb5713aab18d7fe9380c3339eb09f173491ea06'),
  link10('FIPAT · Terminologia Anatomica 2','https://fipat.library.dal.ca/ta2/'),
  link10('HuBMAP · Human Reference Atlas','https://humanatlas.io/3d-reference-library'));
 const seen=new Set();
 for(const [key,g] of Object.entries(detailGroups)){
   const url=g.doi||g.ref;if(!url||!url.startsWith('https:')||seen.has(url))continue;seen.add(url);
   page10.append(link10([sceneTitle4(key),g.version,g.authors?.join(', ')||'K. Browne, H. Schlehlein',g.license||'CC BY 4.0'].filter(Boolean).join(' · '),url));
 }
 page10.append(link10($('classic4').textContent,'atlas-classic.html'));
}
function settings10(tab='profile10',mode){
 options9(tabs10,allTabs10,'settings');tabs10.value=tab;page10.replaceChildren();output10.textContent='';dialog10.scrollTop=0;
 const logo=el10('img');logo.src='fantomy.svg';logo.alt='Fantomy';dialog10.querySelector('h2').replaceChildren(logo,tr('settings'));
 if(tab==='profile10')profile10();
 if(tab==='account10')showAccount10(mode);
 if(tab==='language'){
   const select=$('locale4').cloneNode(true);select.hidden=false;select.removeAttribute('id');select.value=lang4;
   select.onchange=()=>{const original=$('locale4');original.value=select.value;original.onchange({target:original});settings10(tab);statusView10()};
   const show=el10('label',tr('latin10')),checkbox=el10('input');checkbox.type='checkbox';checkbox.checked=read4('latin10','yes')==='yes';
   checkbox.onchange=()=>{save4('latin10',checkbox.checked?'yes':'no');list4();panel4()};show.prepend(checkbox);page10.append(select,show);
 }
 if(tab==='theme10'){
   const select=el10('select');options9(select,['dark10','light10','auto10'],'theme10');select.value=read4('theme10','dark')+'10';
   select.onchange=()=>{save4('theme10',select.value.slice(0,-2));theme10()};page10.append(select);
 }
 if(tab==='stats10'){
   const period=el10('select');options9(period,['ever10','week10','month10'],'stats10');
   period.onchange=()=>{page10.replaceChildren(period);stats10(page10,[0,7,30][period.selectedIndex])};period.onchange();
 }
 if(tab==='history10')results10(page10,history5);
 if(tab==='map10')knowledge10(page10);
 if(tab==='review10')review10(page10);
 if(tab==='guide8')page10.append(el10('p',tr('how8')),el10('p',tr('helpLayers8')),el10('p',tr('helpCube8')));
 if(tab==='saved10'){
   if(!favorites4.size&&!userViews8.length&&!collections10.length)page10.append(el10('p',tr('notYet10')));
   const go=id=>{dialog10.close();if(resting8)enter8(false);open10(resolve10(byMesh10.get(id)))};
   for(const id of favorites4)if(byMesh10.has(id))page10.append(button4(name4(model4(id)),()=>go(id)));
   for(const v of userViews8)page10.append(button4(v.name,()=>{dialog10.close();restore8(v.state)}));
   for(const c of collections10){
     const box=el10('details');box.append(el10('summary',c.name));
     for(const id of c.ids)if(model4(id))box.append(button4(name4(model4(id)),()=>go(id)));
     box.append(action10('delete8',()=>{collections10=collections10.filter(x=>x.uid!==c.uid);save4('collections10',JSON.stringify(collections10));settings10(tab)}));page10.append(box);
   }
 }
 if(tab==='sync10'){
   const p=el10('p');p.id='syncState10';page10.append(p);statusView10();
   if(account10)page10.append(action10('syncNow10',async()=>{await connect10();settings10(tab)}));
   else page10.append(action10('login10',()=>settings10('account10')));
   for(const [id,remote] of Object.entries(conflicts10)){
     const local=snapshot10.get(id);page10.append(el10('small',tr('conflictNote10')+' · '+(local?.name||local?.scene||local?.date||tr('sync10'))));
     const resolve=async useRemote=>{
       revision10[id]=remote.revision;delete conflicts10[id];
       if(useRemote){delete outbox10[id];updateLocal10([remote])}
       persist10('conflicts10',conflicts10);persist10('revision10',revision10);persist10('outbox10',outbox10);
       await synchronize10();settings10(tab);
     };
     actions10(action10('remote10',()=>resolve(true)),action10('device10',()=>resolve(false)));
   }
 }
 if(tab==='cache10')cache10().catch(()=>{output10.textContent=tr('unavailable')});
 if(tab==='privacy10'){
   page10.append(el10('p',tr('analytics10')),el10('p',tr('upload10')),link10(tr('legal10'),'privacy.html#'+lang4));
   actions10(action10('export10',()=>download10({profile:account10,nick:read4('atlas5-name',''),...Object.fromEntries(localRows10())},'data')),
    action10('exportExams10',()=>download10(history5,'exams')));
   const erase=action10('erase10',()=>{
     if(!confirm(tr('privacyErase10')))return;
     stopStudy10();history5=[];events10=[];state4.quiz=null;home8();
     for(const key of ['atlas5-results','events10'])save4(key,'[]');
     for(const key of ['atlas8-last','atlas8-quiz'])save4(key,'null');
     refresh5();settings10(tab);
   });erase.className='danger';page10.append(erase);
 }
 if(tab==='source10')sources10();
 if(!dialog10.open)dialog10.showModal();
}
tabs10.onchange=()=>settings10(tabs10.value);
const personal14=['profile10','stats10','history10','map10','review10','saved10','account10','sync10'];
const profileNav14=el10('nav');profileNav14.id='profileNav14';tabs10.before(profileNav14);
const openSection14=settings10;
settings10=function(tab='profile10',mode){
 const personal=personal14.includes(tab);
 dialog10.classList.toggle('personal14',personal);
 openSection14(tab,mode);
 tabs10.hidden=personal;profileNav14.hidden=!personal;
 if(!personal){
   options9(tabs10,allTabs10.filter(k=>!personal14.includes(k)),'settings');tabs10.value=tab;return;
 }
 const heading=dialog10.querySelector('h2');
 heading.replaceChildren(heading.firstElementChild,tr('profile10'));
 profileNav14.replaceChildren();
 for(const k of personal14){
   const b=button4('',()=>settings10(k));icon9(b,k,tr(k));b.setAttribute('aria-pressed',String(tab===k));profileNav14.append(b);
 }
 if(tab==='profile10'){
   const total=history5.length,mean=total?Math.round(history5.reduce((s,x)=>s+100*x.score/Math.max(1,x.total),0)/total):null;
   const recent=[...history5,...events10].map(x=>x.date).filter(Boolean).sort().at(-1);
   const metrics=el10('section');metrics.id='metrics14';
   const labels=['Экзамены|Examene|Exams|Examina','Средний результат|Media|Average|Media','Активность|Activitate|Last active|Activitas'];
   [total,mean===null?'—':mean+'%',recent?date10(recent):'—'].forEach((v,i)=>{
     const cell=el10('div');cell.append(el10('small',labels[i].split('|')[languages4.indexOf(lang4)]),el10('strong',String(v)));metrics.append(cell);
   });
   page10.prepend(metrics);
 }
};
const profile14=button4('',()=>settings10('profile10'));profile14.id='profile14';
profile14.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/></svg>';
gear5.before(profile14);
const label14=()=>profile14.title=profile14.ariaLabel=tr('profile10');
label14();const localeProfile14=locale8;locale8=function(){localeProfile14();label14()};
gear5.onclick=()=>settings10('language');
dialog10.addEventListener('close',()=>{page10.replaceChildren();output10.textContent=''});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();install10=e});
if('serviceWorker' in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>statusView10('unavailable'));
const mail10=/^#(verify|reset|change)=(.+)$/.exec(location.hash);
if(mail10){ticket10={action:mail10[1],token:mail10[2]};window.history.replaceState(null,'',location.pathname)}
connect10().then(()=>{if(ticket10)settings10('account10','redeem')});
