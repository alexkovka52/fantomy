Object.assign(i18n4,{regional7:'Топографическая анатомия|Anatomie regională|Regional anatomy|Anatomia regionalis',system7:'Систематическая анатомия|Anatomie sistematică|Systematic anatomy|Anatomia systematica',regions7:'Область тела|Regiune corporală|Body region|Regio corporis',back7:'Спина|Spate|Back|Dorsum',neck7:'Шея|Gât|Neck|Collum',pelvis7:'Таз и промежность|Pelvis și perineu|Pelvis and perineum|Pelvis et perineum',thorax7:'Грудь|Torace|Thorax|Thorax',abd7:'Живот|Abdomen|Abdomen|Abdomen',head7:'Голова|Cap|Head|Caput'});
const optic7=[
 ['FJ1772','Левый зрительный нерв','Nervul optic stâng','Nervus opticus sinister'],
 ['FJ1819','Правый зрительный нерв','Nervul optic drept','Nervus opticus dexter'],
 ['FJ1771','Зрительный перекрёст','Chiasma optică','Chiasma opticum'],
 ['FJ1818','Зрительный перекрёст','Chiasma optică','Chiasma opticum'],
 ['FJ1773','Левый зрительный тракт','Tractul optic stâng','Tractus opticus sinister'],
 ['FJ1820','Правый зрительный тракт','Tractul optic drept','Tractus opticus dexter']
];
for(const [id,ru,ro,la] of optic7){const e=index.get(id);detailItems[id]={...e,ru,ro,la,en:e.original,ontology:e.fma,g:'optic7',layer:'nerve'};insert5('nerve',e)}
detailGroups.optic7={title:'Зрительные нервы, перекрёст и тракты',file:'BodyParts3D IS-A',ids:optic7.map(e=>e[0]),ref:'https://www.ncbi.nlm.nih.gov/mesh/68065866'};
title4.optic7='Nervii optici, chiasma și tracturile optice|Optic nerves, chiasm and tracts|Nervi optici, chiasma et tractus optici';taxonomy6.neuro6.unshift('optic7');
const regions7={head7:['optic7','eye','nerves','brain','muscleHead'],neck7:['muscleNeck'],back7:['back','muscleBack','spine'],thorax7:['heart','lung','muscleThorax','stern','aortaMain'],abd7:['liver','kidney','small','pancreas','muscleAbdomen'],pelvis7:['ovary','uterus','tube','male','musclePelvis'],upper:['wristR','wristL','cuffR','cuffL','muscleUpper','forearm','tricepsR','tricepsL','biceps'],lower:['knee','femur','tarsusR','tarsusL','calf','glut','muscleLower','foot']};
const route7=document.createElement('select'),region7=document.createElement('select');sys5.before(route7,region7);let regional7=false;
const oldFiltered7=filtered5;
filtered5=function(go=false){
 const route=regional7?'regional7':'system7';route7.replaceChildren(...['system7','regional7'].map(k=>new Option(tr(k),k)));route7.value=route;route7.ariaLabel=tr(route);
 const selected=region7.value||'head7';region7.replaceChildren(...Object.keys(regions7).map(k=>new Option(tr(k),k)));region7.value=selected;region7.ariaLabel=tr('regions7');sys5.hidden=regional7;region7.hidden=!regional7;
 if(!regional7){oldFiltered7(go);return}
 window.circ6.hidden=true;const keys=regions7[selected].filter(k=>!examMenu5||dCandidates(detailGroups[k],lang4).length);
 $('scene4').replaceChildren(...keys.map(k=>new Option(sceneTitle4(k),k)));$('scene4').disabled=!keys.length;
 if(go&&keys.length&&!keys.includes(state4.key))scene4(keys[0]);$('scene4').value=keys.includes(state4.key)?state4.key:'';
 $('exam4').disabled=!keys.includes(state4.key)||!dCandidates(detailGroups[state4.key],lang4).length
};
route7.onchange=()=>{regional7=route7.value==='regional7';filtered5(true)};region7.onchange=()=>filtered5(true);
// Refresh the search index after adding terms to previously catalogued geometry.
for(let i=0;i<universe4.length;i++)universe4[i]=model4(universe4[i].id);
refresh5();
