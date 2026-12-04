const APP_VERSION="0.0.34";

"use strict";
const $=q=>document.querySelector(q), E=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])),id=()=>crypto.randomUUID(),N=x=>Number(x)||0,limit=(n,a,b)=>Math.max(a,Math.min(b,n));
const V6ATTR=[["constitution","Constitution","CON"],["agility","Agilité","AGI"],["reaction","Réaction","RÉA"],["strength","Force","FOR"],["willpower","Volonté","VOL"],["logic","Logique","LOG"],["intuition","Intuition","INT"],["charisma","Charisme","CHA"],["edge","Atout","ATO"],["essence","Essence","ESS"],["magic","Magie","MAG"]];
const V6SK=[["Armes à feu","AGI"],["Armes exotiques","AGI"],["Astral","INT/VOL"],["Athlétisme","AGI/FOR"],["Biotech","LOG/INT"],["Combat rapproché","AGI"],["Conjuration","MAG"],["Électronique","LOG/INT"],["Enchantement","MAG"],["Escroquerie","CHA"],["Furtivité","AGI"],["Influence","CHA/LOG"],["Ingénierie","LOG/INT/AGI"],["Perception","INT/LOG"],["Pilotage","RÉA"],["Piratage","LOG"],["Plein air","INT"],["Sorcellerie","MAG"],["Technomancie","RÉS"]];
const AATTR=[["force","Force","FOR"],["agility","Agilité","AGI"],["willpower","Volonté","VOL"],["logic","Logique","LOG"],["charisma","Charisme","CHA"],["anarchy","Anarchie","ANA"],["essence","Essence","ESS"]];
const ASK=[["Générales","Athlétisme","FOR/AGI","Course,Escalade,Natation,Parkour,Défense à distance"],["Générales","Furtivité","AGI/LOG","Discrétion physique,Discrétion astrale,Discrétion matricielle,Escamotage,Crochetage"],["Générales","Perception","LOG","Physique,Sociale,Astrale,Matricielle"],["Générales","Pilotage","AGI","Motos,Voitures,Camions,Véhicules aquatiques,Véhicules volants,Drones terrestres,Drones aquatiques,Drones volants"],["Générales","Survie","LOG/CHA/VOL","Survie en milieu naturel,Orientation,Premiers soins,Dressage,Sang-froid"],["Combat","Armes à distance","AGI","Armes de jet,Armes de trait,Pistolets,Mitraillettes,Fusils,Lance-grenades,Armes lourdes,Armes montées"],["Combat","Combat rapproché","AGI/VOL","Mains nues,Lames,Armes contondantes,Combat astral,Défense"],["Techniques","Électronique","LOG","Appareils personnels,Protection matricielle,Recherche matricielle"],["Techniques","Piratage","LOG/VOL","Backdoor,Force brute,Cybercombat"],["Techniques","Ingénierie","LOG","Armes contrôlées à distance,C&R appareils électroniques,C&R véhicules,C&R drones,C&R engins mécaniques,C&R implants cybernétiques,Explosifs,Guerre électronique"],["Sociales","Influence","CHA","Bluff,Étiquette,Imposture,Négociation,Intimidation"],["Sociales","Réseau","CHA","Corporatiste,Criminel,De la rue,Gouvernemental,Ingénierie,Magique,Matriciel,Médiatique,Médical,Universitaire"],["Magiques","Sorcellerie","VOL","Sorts de combat,Sorts de détection,Sorts de santé,Sorts d’illusion,Sorts de manipulation,Contresort"],["Magiques","Conjuration","LOG/CHA","Esprits de l’air,Esprits de l’eau,Esprits du feu,Esprits de la terre,Esprits des ancêtres,Esprits des bêtes,Esprits des plantes,Bannissement"]];
const ATYPES=[["Trait",0,""],["Éveillé",1,""],["Cyberware",1,"1"],["Bioware",2,"0,5"],["Pouvoir d’adepte",1,""],["Équipement",0,""],["Cyberdeck",1,""],["Véhicule ou drone",1,""],["Contact",0,""]];
const CONDITIONS=[["À terre",1,"Vitesse de déplacement : 2 mètres. Sprinter impossible.\n−2 dés contre les attaques à portée proche.\n−4 dés aux attaques de mêlée ou avec un arc.\n+2 au SD des armes à feu et à projectiles (sauf arcs).\n−2 à la VD subie des attaques explosives.\nAvantage : +2 dés aux tests défensifs contre les attaques à distance (portée moyenne et plus)."],["Assourdi",3,"Niveaux I et II : −3 dés par niveau aux tests liés à l’audition.\nNiveau III : échec automatique des tests liés à l’audition."],["Aveuglé",3,"Niveaux I et II : −3 dés par niveau aux tests liés à la visibilité.\nNiveau III : échec automatique des tests liés à la visibilité."],["Confus",12,"−# dés à toutes les actions."],["Corrodé",12,"Chaque round, résister à (#)P."],["Couvert",4,"Niveau : surface du corps protégée (1/4, 1/2, 3/4 ou totalité).\n+1 par niveau au SD.\n+1 dé par niveau aux tests de défense.\nAction mineure pour Attaquer à couvert.\n−2 dés aux attaques depuis Couvert IV.\nImpossible de gagner de l’Atout en attaquant.\nRègles d’obstacles, p. 116, si le personnage reste caché."],["Désorienté",1,"−4 au score d’initiative.\nPas de gain ni de dépense d’Atout (brûler possible)."],["Effrayé",1,"−4 dés aux tests et résistances contre la source."],["Électrocuté",1,"−2 au score d’initiative.\n−1 dé à toutes ses actions.\nSprinter impossible."],["Embrumé",1,"Déplacement entre mondes physique et astral impossible (projection astrale, manifestation).\nPerception astrale possible."],["Empoisonné",12,"Fin de round : résister à (#)(P ou E selon effet).\nVD −1 par round."],["Enflammé",12,"Chaque round, résister à (#)P.\nAnnulé par action majeure et réussite AGI + RÉA (2).\nAnnulé par Sauter dans l’eau.\nAnnule / est annulé par Trempé et/ou Frigorifié."],["Entravé",1,"Vitesse de déplacement à pied /2 (arrondi au supérieur)."],["Fatigué",3,"−2 dés par niveau aux jets sauf résistance aux dommages.\nVitesse de déplacement : 5 mètres (marche), 10 (sprint)."],["Figé",1,"Déplacement impossible.\n−10 au SD contre les attaques (minimum 0).\nActions possibles : Perception, communication mentale.\nTests de défense impossibles.\nTests de résistance aux dommages possibles.\nPlus de dommages continus ni effets persistants subis."],["Frigorifié",1,"−4 au score d’initiative.\n−1 dé aux jets sauf résistance aux dommages.\nAnnule et est annulé par Enflammé."],["Immobilisé",1,"Déplacement impossible.\n−3 au SD.\n−3 dés aux attaques.\nRéaction 0 pour les tests de défense."],["Invisible",12,"Repéré par les êtres vivants sur réussite de Perception (#).\nLa version supérieure affecte aussi les caméras/détections visuelles inorganiques."],["Nauséeux",1,"Début de round : Constitution + Volonté (2), ou impossible d’agir ce round.\n−1 action mineure si réussite."],["Paniqué",1,"Aucune action possible sauf éviter la source de l’état."],["Pétrifié",1,"Aucune action possible.\n+10 à l’indice d’Armure.\nAnnule tout autre état infligeant des dommages."],["Silencieux",12,"Entendu par les êtres vivants sur réussite de Perception (#).\nLa version supérieure affecte aussi les microphones/détections auditives inorganiques."],["Trempé",1,"−6 dés contre les dommages de froid et d’électricité.\nAnnule / est annulé par Enflammé ; peut affecter Corrodé."]];
const TABS={v6:["Identité","Attributs","Compétences","Combat","Équipement","Contacts"],anarchy:["Identité","Caractéristiques","Atouts","Combat","Équipement"]};
const STATE={format:"shadowrun-companion",version:1,system:"v6",selected:{v6:null,anarchy:null},chars:{v6:[],anarchy:[]},edits:0};let state=STATE,db,pages={v6:"Identité",anarchy:"Identité"},queue=Promise.resolve(),timer,hideUntil=0;
const newV6=()=>({id:id(),name:"Nouveau personnage",alias:"",metatype:"",archetype:"",photo:"",languages:"",knowledge:"",background:"",powers:"",traits:"",nuyen:0,karmaPriorSpent:0,karmaExpenseRate:0,karmaGains:[],karmaExpenses:[],lifestyle:"",address:"",identities:"",notes:"",a:Object.fromEntries(V6ATTR.map(([k])=>[k,k==="essence"?6:k==="magic"?0:1])),b:Object.fromEntries(V6ATTR.map(([k])=>[k,0])),initDice:1,matrix:false,astral:false,matrixData:0,defenseBonus:0,blockBonus:0,dodgeBonus:0,avoidBonus:0,physicalDamage:0,stunDamage:0,painTolerance:false,edgeNow:null,conditions:{},skills:Object.fromEntries(V6SK.map(([k,attrs])=>[k,{rank:0,spec:"",master:"",attr:attrs.split("/")[0]}])),weapons:[],inventory:[],contacts:[],armors:[]});
const newA=()=>({id:id(),name:"Nouveau personnage",alias:"",metatype:"",archetype:"",photo:"",keywords:["","","","",""],behaviors:["","","",""],quotes:["","","",""],a:{force:1,agility:1,willpower:1,logic:1,charisma:1,anarchy:1,essence:6},attributeRR:{},skills:Object.fromEntries(ASK.map(([,k,attr])=>[k,{rank:0,attr:attr.split("/")[0],rr:0,specials:[]}])),assets:[],armors:[],armorPhysicalBonus:0,armorMentalBonus:0,equipment:[],weapons:[],wounds:{light:0,serious:0,incapacitating:0,extraLight:false,extraSerious:false}});
const current=()=>state.chars[state.system].find(c=>c.id===state.selected[state.system])||state.chars[state.system][0];
const prop=(o,p)=>p.split("|").reduce((v,k)=>v?.[k],o);
function put(o,p,value){let keys=p.split("|"),last=keys.pop(),t=o;for(const k of keys){if(t[k]==null)t[k]={};t=t[k];}t[last]=value;}
const wrap=(title,body)=>'<section class="panel"><h2>'+E(title)+'</h2>'+body+'</section>';
const field=(label,path,value)=>'<div class="field"><label>'+E(label)+'</label><input data-path="'+E(path)+'" value="'+E(value)+'" placeholder="'+E(label)+'"></div>';
const number=(label,path,value,step=1)=>'<div class="field"><label>'+E(label)+'</label><input data-path="'+E(path)+'" type="number" step="'+step+'" value="'+E(value)+'"></div>';
const text=(label,path,value)=>'<div class="field"><label>'+E(label)+'</label><textarea rows="3" data-path="'+E(path)+'">'+E(value)+'</textarea></div>';
const options=(list,selected)=>list.map(([v,t])=>'<option value="'+E(v)+'" '+(String(v)===String(selected)?"selected":"")+'>'+E(t)+'</option>').join("");
const combo=(label,path,list,selected)=>'<div class="field"><label>'+E(label)+'</label><select data-path="'+E(path)+'">'+options(list,selected)+'</select></div>';
const button=(act,caption,extra="")=>'<button class="btn small" data-act="'+act+'" '+extra+'>'+caption+'</button>';
const value=x=>'<span class="value">'+E(x)+'</span>';
function openDB(){return new Promise((ok,err)=>{let r=indexedDB.open("shadowrun-companion-web",1);r.onupgradeneeded=()=>r.result.createObjectStore("data");r.onsuccess=()=>ok(r.result);r.onerror=()=>err(r.error);});}
function readDB(){return new Promise((ok,err)=>{const r=db.transaction("data").objectStore("data").get("state");r.onsuccess=()=>ok(r.result);r.onerror=()=>err(r.error);});}
function writeDB(x){return new Promise((ok,err)=>{let t=db.transaction("data","readwrite");t.objectStore("data").put(x,"state");t.oncomplete=ok;t.onerror=()=>err(t.error);});}
function save(redraw=false){state.edits++;persist();if(redraw)render();else banner();}
function persist(){clearTimeout(timer);timer=setTimeout(()=>{let copy=structuredClone(state);queue=queue.then(()=>writeDB(copy)).catch(console.error);},180);}
async function flush(){clearTimeout(timer);await(queue=queue.then(()=>writeDB(structuredClone(state))));}
function photo(c){return '<div class="photo">'+(c.photo?'<img data-act="viewPortrait" tabindex="0" role="button" aria-label="Agrandir le portrait" alt="Portrait" src="'+E(c.photo)+'">':'<div class="portrait-placeholder">▧</div><small>PORTRAIT</small>')+'<label class="btn small">📷 '+(c.photo?"Remplacer":"Ajouter")+' le portrait<input hidden type="file" data-photo accept="image/*"></label></div>';}
function identity(c,a){let head=wrap("Identité",'<div class="fields">'+field("Nom","name",c.name)+field("Alias","alias",c.alias)+field("Métatype","metatype",c.metatype)+field("Archétype","archetype",c.archetype)+'</div>');if(!a)return '<div class="stack"><div class="grid-portrait"><div class="stack">'+head+wrap("Langues et connaissances",text("Langues","languages",c.languages)+text("Connaissances","knowledge",c.knowledge))+'</div>'+photo(c)+'</div>'+wrap("Histoire / Background",text("Histoire","background",c.background))+'</div>';let keys=["Métatype / Statut social","Origine / Lieu de résidence","Rôle / Occupation","Train de vie","Libre"];return '<div class="stack"><div class="grid-portrait anarchy-identity">'+wrap("Identité et mots-clés",'<div class="fields columns anarchy-identity-fields">'+field("Nom","name",c.name)+field("Alias","alias",c.alias)+keys.map((k,i)=>field(k,"keywords|"+i,c.keywords[i])).join("")+'</div>')+photo(c)+'</div>'+'<div class="grid-2">'+wrap("Comportements",c.behaviors.map((v,i)=>'<input aria-label="Comportement '+(i+1)+'" placeholder="Comportement '+(i+1)+'" data-path="behaviors|'+i+'" value="'+E(v)+'">').join(""))+wrap("Répliques",c.quotes.map((v,i)=>'<input aria-label="Réplique '+(i+1)+'" placeholder="Réplique '+(i+1)+'" data-path="quotes|'+i+'" value="'+E(v)+'">').join(""))+'</div></div>';}
const tot=(c,k)=>N(c.a[k])+N(c.b[k]);
function code(c,k){const v=V6ATTR.find(x=>x[2]===k);return v?tot(c,v[0]):0;}
const notTrained=new Set(["Armes exotiques","Astral","Biotech","Conjuration","Enchantement","Piratage","Sorcellerie","Technomancie"]);
function pool(c,name,codeName,extra=0){let s=c.skills[name],rating=N(s?.rank);if(codeName==="RÉS")return "—";if(!rating)return notTrained.has(name)?0:Math.max(0,code(c,codeName)-1);return rating+code(c,codeName)+extra;}
const stat=(name,formula,x,path,readBonus)=>'<div class="statline"><strong>'+E(name)+'</strong><span class="formula">('+E(formula)+')</span>'+(path?'<input type="number" aria-label="Bonus '+E(name)+'" data-path="'+E(path)+'" value="'+E(prop(current(),path))+'">':readBonus?'<span class="formula stat-bonus">'+E(readBonus>0?"+"+readBonus:readBonus)+'</span>':"")+'<span class="value">'+E(x)+'</span></div>';
function initiatives(c,editing){return stat("Physique","Réaction + Intuition",tot(c,"reaction")+tot(c,"intuition")+" + "+c.initDice+"D6")+(editing?combo("Dés d'initiative","initDice",[1,2,3,4,5].map(x=>[x,x+"D6"]),c.initDice):"")+(c.matrix?stat("Matricielle","Intuition + Traitement de données",tot(c,"intuition")+N(c.matrixData)+" + 2D6 / 3D6")+(editing?number("Traitement de données","matrixData",c.matrixData):""):"")+(c.astral?stat("Astrale","Logique + Intuition",tot(c,"logic")+tot(c,"intuition")+" + 2D6"):"")+(editing?'<div class="row"><label><input type="checkbox" data-path="matrix" '+(c.matrix?"checked":"")+'> Matricielle</label><label><input type="checkbox" data-path="astral" '+(c.astral?"checked":"")+'> Astrale</label></div>':"");}
function def(c,editing,showBonus=false){let b=tot(c,"reaction")+tot(c,"intuition"),a=N(c.skills["Athlétisme"]?.rank);return [["Défense","Réaction + Intuition",b+N(c.defenseBonus),"defenseBonus"],["Bloquer","Réaction + Intuition + Combat rapproché",b+N(c.skills["Combat rapproché"]?.rank)+N(c.blockBonus),"blockBonus"],["Esquiver","Réaction + Intuition + Athlétisme",b+a+N(c.dodgeBonus),"dodgeBonus"],["Éviter","Réaction + Athlétisme",tot(c,"reaction")+a+N(c.avoidBonus),"avoidBonus"]].map(([n,f,v,p])=>stat(n,f,v,editing?p:null,showBonus?N(c[p]):0)).join("");}
function characterV6(c){return '<div class="stack">'+wrap("Attributs",'<div class="attr-grid">'+V6ATTR.map(([k,name])=>editingSheet?'<div class="attr-row"><span>'+name+'</span><input aria-label="'+name+' base" type="number" data-path="a|'+k+'" value="'+E(c.a[k])+'"><input aria-label="'+name+' bonus" type="number" data-path="b|'+k+'" value="'+E(c.b[k])+'">'+value(tot(c,k))+'</div>':'<div class="attr-row attr-read-row"><span>'+E(name)+'</span><span class="formula attr-breakdown">'+E(N(c.a[k])+(N(c.b[k])<0?"":"+")+N(c.b[k]))+'</span>'+value(tot(c,k))+'</div>').join("")+'</div>'+(editingSheet?'<p class="muted" style="text-align:right;font-size:11px">Base · Bonus · Total</p>':""))+wrap("Initiatives",initiatives(c,editingSheet))+wrap("Jets dérivés",stat("Jauger les intentions","Volonté + Intuition",tot(c,"willpower")+tot(c,"intuition"))+stat("Mémoire","Logique + Intuition",tot(c,"logic")+tot(c,"intuition"))+stat("Sang-froid","Volonté + Charisme",tot(c,"willpower")+tot(c,"charisma"))+stat("Soulever / Transporter","Constitution + Volonté",tot(c,"constitution")+tot(c,"willpower"))+def(c,editingSheet,!editingSheet))+wrap("Pouvoirs et traits",text("Pouvoirs / sorts","powers",c.powers)+text("Traits","traits",c.traits))+'</div>';}
function v6Specials(c,name,attr){
 const sk=c.skills[name];if(!sk.byAttr){sk.byAttr={};const old=sk.attr||V6SK.find(x=>x[0]===name)?.[1].split("/")[0];if(old)sk.byAttr[old]={spec:sk.spec||"",master:sk.master||""};}
 return sk.byAttr[attr]||{};
}
const expandedV6Skills=new Set();
let v6SpecEdit=null;
function v6SpecEntries(c,name,attr){
 const sp=v6Specials(c,name,attr);
 if(!Array.isArray(sp.entries)){sp.entries=[...(sp.spec?[{kind:"spec",name:sp.spec}]:[]),...(sp.master?[{kind:"master",name:sp.master}]:[])];c.skills[name].byAttr[attr]=sp;}
 return sp.entries;
}
function showV6Spec(name,attr,index=null){
 const c=current();if(!editingSheet||state.system!=="v6"||!c?.skills[name]||!V6SK.find(x=>x[0]===name)?.[1].split("/").includes(attr))return;
 const entries=v6SpecEntries(c,name,attr),entry=index===null?{kind:"spec",name:""}:entries[index];if(!entry)return;
 v6SpecEdit={name,attr,index};$("#v6SpecTitle").textContent=name+" · "+attr;$("#v6SpecKind").value=entry.kind;$("#v6SpecName").value=entry.name;$("#v6SpecDialog").showModal();$("#v6SpecName").focus();
}
function saveV6Spec(){
 const edit=v6SpecEdit,c=current();if(!editingSheet||!edit||state.system!=="v6")return;
 const name=$("#v6SpecName").value.trim(),kind=$("#v6SpecKind").value;if(!name||!["spec","master"].includes(kind))return;
 const entries=v6SpecEntries(c,edit.name,edit.attr),entry={kind,name};if(edit.index===null)entries.push(entry);else entries[edit.index]=entry;
 $("#v6SpecDialog").close();v6SpecEdit=null;save(true);
}
function skillsV6(c){
 const edit=editingSheet;
 const line=(name,attr,rank,total,extra="",action="")=>'<div class="v6-read-skill-line '+extra+'"><span class="v6-read-skill-name">'+name+'</span><span class="v6-read-skill-attr">'+E(attr)+'</span><span class="v6-read-skill-rank">'+rank+'</span>'+value(total)+(edit?'<span class="v6-skill-actions">'+action+'</span>':"")+'</div>';
 return wrap("Compétences",woundPenaltyReminder(c)+'<div class="v6-read-skill-table'+(edit?' v6-skill-edit-table':'')+'"><div class="v6-read-skill-line v6-read-skill-header muted"><span>Compétence</span><span>Attr.</span><span>Rang</span><span>Total</span>'+(edit?'<span></span>':"")+'</div>'+V6SK.map(([name,attrs])=>{
  const sk=c.skills[name],rank=N(sk.rank),choices=attrs.split("/"),na=rank===0&&notTrained.has(name),expandable=na&&choices.length>1,open=expandedV6Skills.has(c.id+"|"+name);
  const title=expandable?'<button class="v6-read-skill-toggle" data-act="toggleV6Skill" data-name="'+E(name)+'" aria-expanded="'+open+'">'+(open?"▾":"▸")+' '+E(name)+'</button>':'<strong>'+E(name)+'</strong>';
  const shown=expandable&&!open&&!edit?choices.slice(0,1):choices;
  return '<div class="v6-read-skill-group">'+shown.map((attr,i)=>{
   const data=' data-name="'+E(name)+'" data-attr="'+E(attr)+'"',entries=v6SpecEntries(c,name,attr);
   const rankCell=edit&&i===0?'<input type="number" min="0" data-path="'+E("skills|"+name+"|rank")+'" aria-label="Rang '+E(name)+'" value="'+rank+'">':E(rank);
   const add=edit?'<button type="button" class="v6-skill-plus" data-act="addV6Spec"'+data+' aria-label="Ajouter une spécialisation ou maîtrise pour '+E(name+" "+attr)+'">+</button>':"";
   const subs=entries.map((sp,index)=>({sp,index})).sort((x,y)=>(x.sp.kind==="master")-(y.sp.kind==="master")).map(({sp,index})=>{
    const action=edit?'<button class="asset-link" data-act="editV6Spec"'+data+' data-index="'+index+'" aria-label="Modifier">✎</button><button class="asset-link asset-delete" data-act="deleteV6Spec"'+data+' data-index="'+index+'" aria-label="Supprimer">✕</button>':"";
    return line("("+(sp.kind==="master"?"Maîtrise : ":"")+E(sp.name)+")","","",na?"NA":pool(c,name,attr,sp.kind==="master"?3:2),"v6-read-special",action);
   }).join("");
   return line(i===0?title:"",attr,rankCell,na?"NA":pool(c,name,attr),na?"v6-read-na":"",add)+(rank>0||edit?subs:"");
  }).join("")+'</div>';
 }).join("")+'</div>');
}
function monitor(c,label,key,max){return '<div class="monitor-title"><span>'+label+'</span><span>'+c[key]+' / '+max+'</span></div><div class="monitor-grid">'+Array.from({length:max},(_,i)=>{let n=i+1;return '<div class="monitor-cell"><small>'+(n%3===0?"−"+n/3:"&nbsp;")+'</small><button data-act="hit" data-key="'+key+'" data-n="'+n+'" class="'+(n<=c[key]?"filled":"")+'">'+(n<=c[key]?"▣":"□")+'</button></div>';}).join("")+'</div>';}
function woundPenalty(c){const physical=Math.floor(Math.max(0,N(c.physicalDamage))/3),stun=Math.floor(Math.max(0,N(c.stunDamage))/3);return {physical,stun,total:Math.max(0,physical+stun-(c.painTolerance?1:0))};}
function woundPenaltyReminder(c){const p=woundPenalty(c);return '<div class="v6-wound-penalty'+(p.total?' has-penalty':'')+'"><strong>Malus de blessures</strong><span class="formula">Physique '+(p.physical?'−'+p.physical:'0')+' · Étourdissement '+(p.stun?'−'+p.stun:'0')+(c.painTolerance?' · Endurance à la douleur':'')+'</span><span class="value">'+(p.total?'−'+p.total:'0')+'</span></div>';}
function monitors(c){return monitor(c,"Physique","physicalDamage",8+Math.ceil(tot(c,"constitution")/2))+monitor(c,"Étourdissement","stunDamage",8+Math.ceil(tot(c,"willpower")/2))+woundPenaltyReminder(c)+(editingSheet?'<label class="v6-pain-toggle"><input type="checkbox" data-act="togglePainTolerance" '+(c.painTolerance?'checked':'')+'> Endurance à la douleur (réduction du malus de 1)</label>':"");}

function status(c){return wrap("Moniteurs",monitors(c))+wrap("Atout",'<div class="row between"><b>Atout actuel</b>'+button("edgeMinus","−")+value(limit(c.edgeNow??tot(c,"edge"),0,7))+button("edgePlus","+")+'</div>')+wrap("États actifs",Object.entries(c.conditions).filter(x=>x[1]>0).map(([name,n])=>'<div class="condition"><button class="name" data-act="conditionInfo" data-name="'+E(name)+'">'+E(name)+' ⓘ</button><span class="grow"></span><b>'+n+'</b>'+button("conditionMinus","−",'data-name="'+E(name)+'"')+button("conditionPlus","+",'data-name="'+E(name)+'"')+button("conditionDelete","✕",'data-name="'+E(name)+'"')+'</div>').join("")+'<div class="row" style="margin-top:13px"><select id="new-condition">'+options([["","Choisir un état…"],...CONDITIONS.filter(x=>!c.conditions[x[0]]).map(x=>[x[0],x[0]])],"")+'</select>'+button("conditionAdd","+ Ajouter")+'</div><p class="muted">Touchez le nom pour consulter les effets. Les malus ne sont pas appliqués automatiquement.</p>');}
const V6_LISTS={
 weapons:{label:"arme",defaults:{name:"",skill:"Armes à feu",attr:"AGI",spec:false,master:false,so:"",damage:"",mode:"",ammo:""},fields:[["name","Nom"],["skill","Compétence","skill"],["attr","Caractéristique","attr"],["spec","Spécialisation","check"],["master","Maîtrise","check"],["so","SO"],["damage","Dégâts"],["mode","Mode"],["ammo","Munitions"]]},
 armors:{label:"armure",defaults:{name:"",value:0,notes:""},fields:[["name","Nom"],["value","Indice","number"],["notes","Notes","textarea"]]},
 inventory:{label:"équipement",defaults:{name:"",quantity:1,notes:""},fields:[["name","Nom"],["quantity","Quantité","number"],["notes","Notes","textarea"]]},
 contacts:{label:"contact",defaults:{name:"",role:"",connection:1,loyalty:1,notes:"",photo:""},fields:[["name","Nom"],["role","Rôle"],["connection","Réseau","number"],["loyalty","Loyauté","number"],["notes","Notes","textarea"]]}
};
function v6WeaponAttr(c,w){const choices=(V6SK.find(x=>x[0]===w.skill)?.[1]||"AGI").split("/");return choices.includes(w.attr)?w.attr:choices.includes(c.skills[w.skill]?.attr)?c.skills[w.skill].attr:choices[0];}
function v6List(c,key,title){const cfg=V6_LISTS[key];return wrap(title,(c[key]||[]).map((x,i)=>{let details=key==="weapons"?[x.skill,v6WeaponAttr(c,x),x.so?"SO "+x.so:"",x.damage?"VD "+x.damage:"",x.mode,x.ammo?"Munitions "+x.ammo:"","Dés "+pool(c,x.skill,v6WeaponAttr(c,x),x.master?3:x.spec?2:0)]:key==="armors"?["Indice "+N(x.value),x.notes]:key==="contacts"?[x.role,"Influence "+N(x.connection),"Loyauté "+N(x.loyalty),x.notes]:["Qté "+N(x.quantity),x.notes];return '<div class="equipment-compact-row'+(key==="contacts"?' contact-row':'')+'">'+(key==="contacts"?(x.photo?'<img data-act="viewPortrait" tabindex="0" role="button" aria-label="Agrandir le portrait du contact" class="contact-thumb" src="'+E(x.photo)+'" alt="Portrait">':'<span class="contact-thumb contact-empty">▧</span>'):"")+'<strong class="equipment-name">'+E(x.name||"Sans nom")+'</strong><span class="equipment-gear-note">'+E(details.filter(Boolean).join(" · "))+'</span><span class="equipment-actions"><button class="asset-link" data-act="editV6Item" data-list="'+key+'" data-index="'+i+'">Modifier</button><button class="asset-link asset-delete" data-act="deleteV6Item" data-list="'+key+'" data-index="'+i+'">Supprimer</button></span></div>';}).join("")+'<div class="asset-create">'+button("addV6Item","+ Ajouter "+(key==="weapons"||key==="armors"?"une ":"un ")+cfg.label,'data-list="'+key+'"')+'</div>');}
let v6Edit=null;
function showV6Form(key,index=null){const c=current(),cfg=V6_LISTS[key];if(!c||state.system!=="v6"||!cfg)return;const x=index===null?cfg.defaults:c[key]?.[index];if(!x)return;v6Edit={key,index,photo:x.photo||"",pending:false};$("#v6ItemTitle").textContent=(index===null?"Ajouter : ":"Modifier : ")+cfg.label;$("#v6ItemFields").innerHTML=cfg.fields.map(([k,label,type])=>{const attr=' id="v6f-'+k+'" name="'+k+'"';let control=type==="skill"?'<select'+attr+'>'+options(V6SK.map(([n])=>[n,n]),x.skill)+'</select>':type==="attr"?'<select'+attr+'>'+options((V6SK.find(a=>a[0]===x.skill)?.[1]||"AGI").split("/").map(a=>[a,a]),v6WeaponAttr(c,x))+'</select>':type==="check"?'<input type="checkbox"'+attr+(x[k]?' checked':'')+'>':type==="textarea"?'<textarea'+attr+' rows="3">'+E(x[k])+'</textarea>':'<input'+attr+' type="'+(type==="number"?"number":"text")+'" '+(type==="number"?'min="'+(k==="quantity"?1:0)+'" step="1"':"")+(k==="name"?' required':"")+' value="'+E(x[k]??cfg.defaults[k])+'">';return '<div class="field"><label for="v6f-'+k+'">'+E(label)+'</label>'+control+'</div>';}).join("")+(key==="contacts"?'<div class="field contact-photo-field"><label>Portrait</label><div id="contactPhotoPreview">'+(x.photo?'<img src="'+E(x.photo)+'" alt="Portrait">':'<span class="muted">Aucun portrait</span>')+'</div><label class="btn small">Choisir une image<input id="contactPhotoFile" hidden type="file" accept="image/*"></label><button type="button" class="asset-link" data-act="clearContactPhoto">Retirer le portrait</button></div>':"");$("#v6ItemDialog").showModal();$("#v6f-name").focus();}
function saveV6Form(){const c=current(),edit=v6Edit;if(!c||!edit||state.system!=="v6")return;const cfg=V6_LISTS[edit.key],data={};for(const [k,,type] of cfg.fields){const el=$("#v6f-"+k);data[k]=type==="check"?el.checked:type==="number"?Math.max(k==="quantity"?1:0,N(el.value)):el.value.trim();}if(!data.name||edit.pending)return;if(edit.key==="contacts")data.photo=edit.photo;if(!c[edit.key])c[edit.key]=[];if(edit.index===null)c[edit.key].push(data);else c[edit.key][edit.index]={...c[edit.key][edit.index],...data};$("#v6ItemDialog").close();v6Edit=null;save(true);}
function combatV6(c){return '<div class="stack">'+wrap("Moniteurs d’état",monitors(c))+wrap("Initiatives et défenses",initiatives(c,false)+def(c,false,true))+v6List(c,"weapons","Armes")+v6List(c,"armors","Armures")+'</div>';}

function gearV6(c){let living=[["","Choisir"],["La rue","La rue (0 ¥/mois)"],["Squatter","Squatter (500 ¥/mois)"],["Bas","Bas (2 000 ¥/mois)"],["Moyen","Moyen (5 000 ¥/mois)"],["Élevé","Élevé (10 000 ¥/mois)"],["Luxueux","Luxueux (100 000 ¥/mois)"]];return '<div class="stack">'+wrap("Finances et identité",'<div class="fields columns">'+number("Nuyens","nuyen",c.nuyen)+combo("Train de vie","lifestyle",living,c.lifestyle)+field("Adresse","address",c.address)+'</div>'+text("Faux SIN","identities",c.identities))+v6List(c,"inventory","Inventaire")+wrap("Notes libres",text("Notes","notes",c.notes))+'</div>';}
function contactsV6(c){return '<div class="stack">'+wrap("Contacts",(c.contacts||[]).map((x,i)=>'<article class="contact-card">'+(x.photo?'<img data-act="viewPortrait" tabindex="0" role="button" aria-label="Agrandir le portrait du contact" class="contact-thumb" src="'+E(x.photo)+'" alt="Portrait">':'<span class="contact-thumb contact-empty">▧</span>')+'<div class="contact-info"><strong class="contact-name">'+E(x.name||"Sans nom")+'</strong><span class="contact-role">'+E(x.role||"—")+'</span><span class="contact-ratings">Réseau <b>'+N(x.connection)+'</b> / Loyauté <b>'+N(x.loyalty)+'</b></span></div><div class="equipment-actions"><button class="asset-link" data-act="editV6Item" data-list="contacts" data-index="'+i+'">Modifier</button><button class="asset-link asset-delete" data-act="deleteV6Item" data-list="contacts" data-index="'+i+'">Supprimer</button></div>'+(x.notes?'<div class="contact-notes">'+E(x.notes)+'</div>':"")+'</article>').join("")+'<div class="asset-create">'+button("addV6Item","+ Ajouter un contact",'data-list="contacts"')+'</div>')+'</div>';}
function aValue(c,codeName){let item=AATTR.find(x=>x[2]===codeName);return N(c.a[item?.[0]]);}
function RR(n,path){return '<div class="rr">'+[1,2,3].map(i=>'<button data-act="rr" data-n="'+i+'" data-path="'+E(path)+'">'+(i<=N(n)?"●":"○")+'</button>').join("")+'</div>';}
const A_SPECIAL_ATTR={"Parkour":"AGI","Défense à distance":"AGI","Discrétion matricielle":"LOG","Sang-froid":"VOL","Dressage":"CHA","Combat astral":"VOL","Cybercombat":"VOL"};
function aSkillAttrs(c,name){const all=(ASK.find(x=>x[1]===name)?.[2]||"").split("/").filter(Boolean);if(name==="Conjuration")return [all.includes(c.skills[name]?.attr)?c.skills[name].attr:all[0]];return all;}
function aSpecialAttr(c,name,sp){if(name==="Conjuration")return aSkillAttrs(c,name)[0];return A_SPECIAL_ATTR[sp.name]||ASK.find(x=>x[1]===name)?.[2].split("/")[0]||sp.attr;}
function aPoolLabel(c,name,sp=null){const sk=c.skills[name];if(!sk)return "—";const attrs=sp?[aSpecialAttr(c,name,sp)]:aSkillAttrs(c,name);return attrs.map(attr=>attr+" "+(N(sk.rank)+aValue(c,attr)+(sp?2:0))).join(" · ");}
let aSpecialSkill=null;
function showASpecial(name){const c=current(),sk=c?.skills[name],entry=ASK.find(x=>x[1]===name);if(!sk||!entry)return;const choices=entry[3].split(",").filter(x=>!sk.specials.some(sp=>sp.name===x));if(!choices.length)return;aSpecialSkill=name;$("#aSpecialTitle").textContent=name+" : spécialisation";$("#aSpecialChoice").innerHTML=options(choices.map(x=>[x,x]),choices[0]);$("#aSpecialDialog").showModal();}
function saveASpecial(){const c=current(),name=aSpecialSkill,sk=c?.skills[name],choice=$("#aSpecialChoice").value;if(!sk||!choice||sk.specials.some(x=>x.name===choice))return;const sp={name:choice,rr:0};sp.attr=aSpecialAttr(c,name,sp);sk.specials.push(sp);$("#aSpecialDialog").close();aSpecialSkill=null;save(true);}
function aAttributeRR(c,attr){return c.attributeRR?.[attr]?1:0;}
function aEffectiveRR(c,base,attr,special=0){return limit(aAttributeRR(c,attr)+limit(N(base),0,3)+limit(N(special),0,3),0,3);}
function aRRDisplay(c,base,attr,path,parent=0){
 const inherited=limit(aAttributeRR(c,attr)+N(parent),0,3),total=limit(inherited+N(base),0,3);
 return '<div class="rr a-rr-cell" aria-label="'+total+' réductions de risque">'+[1,2,3].map(i=>{
 const dot=i<=total?"●":"○";
 if(!editingSheet||i<=inherited)return '<span class="sheet-rr-dot" title="'+(i<=inherited?"RR héritée":"RR")+'">'+dot+'</span>';
 return '<button data-act="rr" data-n="'+(i-inherited)+'" data-path="'+E(path)+'" title="RR propre">'+dot+'</button>';
 }).join("")+'</div>';
}
function characterA(c){
 const attributes=wrap("Attributs",'<div class="anarchy-attrs">'+AATTR.map(([key,name,attr])=>'<div class="a-attribute-with-rr">'+number(name,"a|"+key,c.a[key])+(editingSheet?'<button class="a-attribute-rr a-attribute-rr-toggle" data-act="toggleAttributeRR" data-attr="'+attr+'" aria-pressed="'+!!aAttributeRR(c,attr)+'">'+(aAttributeRR(c,attr)?'● RR':'○ RR')+'</button>':'<span class="a-attribute-rr'+(aAttributeRR(c,attr)?' active':'')+'">'+(aAttributeRR(c,attr)?'● RR':'○ RR')+'</span>')+'</div>').join("")+'</div>');
 const rows=[...ASK].sort((a,b)=>a[1].localeCompare(b[1],"fr")).map(([,name,,specials])=>{
 const sk=c.skills[name],attrs=aSkillAttrs(c,name),remaining=specials.split(",").some(x=>!sk.specials.some(sp=>sp.name===x)),path="skills|"+name;
 return '<div class="a-skill-group">'+attrs.map((attr,i)=>{
 const title=i===0?'<div class="a-skill-name"><b>'+E(name)+'</b>'+(remaining&&editingSheet?'<button class="a-special-add" data-act="addASpecial" data-name="'+E(name)+'" aria-label="Ajouter une spécialisation">+</button>':"")+'</div>':'<span></span>';
 const rank=i===0&&editingSheet?'<input type="number" min="0" data-path="'+E(path+"|rank")+'" value="'+N(sk.rank)+'">':'<span class="a-rank-value">'+N(sk.rank)+'</span>';
 const attrCell=name==="Conjuration"&&editingSheet?'<select aria-label="Attribut de tradition" data-path="skills|Conjuration|attr">'+options([["LOG","LOG"],["CHA","CHA"]],attr)+'</select>':'<span class="muted">'+E(attr)+'</span>';
 return '<div class="a-skillrow a-multi-skill">'+title+rank+attrCell+'<span class="a-pool-values">'+(N(sk.rank)+aValue(c,attr))+'</span>'+aRRDisplay(c,sk.rr,attr,path+"|rr")+'</div>'+sk.specials.map((sp,j)=>({sp,j})).filter(({sp})=>aSpecialAttr(c,name,sp)===attr).map(({sp,j})=>'<div class="a-skillrow a-multi-skill"><span class="sub">'+(editingSheet?button("removeSpecial","✕",'data-name="'+E(name)+'" data-index="'+j+'"')+' ':"")+E(sp.name)+' (+2)</span><span></span><span></span><span class="a-pool-values">'+(N(sk.rank)+aValue(c,attr)+2)+'</span>'+aRRDisplay(c,sp.rr,attr,path+"|specials|"+j+"|rr",sk.rr)+'</div>').join("");
 }).join("")+'</div>';
 }).join("");
 return '<div class="stack">'+attributes+wrap("Compétences",'<div class="a-skillrow a-multi-skill muted"><span>COMPÉTENCE</span><span>RANG</span><span>ATTR.</span><span>GROUPEMENTS</span><span>RR</span></div>'+rows)+'</div>';
}
let assetEditIndex=null;

function assetsA(c){
 const entries=c.assets.map((a,i)=>'<article class="asset-view"><div class="asset-title-row"><strong>'+E(a.name||"Atout sans nom")+'</strong><span class="asset-type">'+E(a.type||"Trait")+'</span><span class="asset-head-values"><span>Essence <b>'+E(a.essence===""||a.essence==null?"—":a.essence)+'</b></span><span>Rang <b>'+E(a.level===""||a.level==null?"—":a.level)+'</b></span></span></div>'
 +'<p class="asset-description">'+(a.desc?E(a.desc):'<span class="muted">Aucune description</span>')+'</p>'
 +'<div class="asset-actions"><button class="asset-link" data-act="editAsset" data-index="'+i+'">Modifier</button><button class="asset-link asset-delete" data-act="deleteAsset" data-index="'+i+'">Supprimer</button></div></article>').join("");
 return wrap("Atouts",entries+(!entries?'<p class="muted">Aucun atout pour ce personnage.</p>':'')+'<div class="asset-create">'+button("openAsset","+ Créer un atout")+'</div>');
}
function showAssetForm(index=null){
 const c=current();if(!c||state.system!=="anarchy")return;
 assetEditIndex=index;
 const a=index===null?{name:"",type:"Trait",desc:"",essence:"",level:0}:c.assets[index];
 if(!a)return;
 $("#assetFormTitle").textContent=index===null?"Créer un atout":"Modifier un atout";
 $("#assetName").value=a.name??"";
 $("#assetType").innerHTML=options(ATYPES.map(x=>[x[0],x[0]]),a.type||"Trait");
 $("#assetDesc").value=a.desc??"";
 $("#assetEssence").value=a.essence??"";
 $("#assetLevel").value=a.level??0;
 $("#assetDialog").showModal();
 $("#assetName").focus();
}
function saveAssetForm(){
 const name=$("#assetName").value.trim();
 if(!name){$("#assetName").reportValidity();$("#assetName").focus();return;}
 const data={name,type:$("#assetType").value,desc:$("#assetDesc").value,essence:$("#assetEssence").value.trim(),level:N($("#assetLevel").value)};
 const c=current();
 if(assetEditIndex===null)c.assets.push(data);
 else c.assets[assetEditIndex]={...c.assets[assetEditIndex],...data};
 $("#assetDialog").close();assetEditIndex=null;save(true);
}

/* Anarchy wounds and armor thresholds. */
function aWounds(c){if(!c.wounds)c.wounds={light:0,serious:0,incapacitating:0,extraLight:false,extraSerious:false};return c.wounds;}
function woundCapacity(w,key){return key==="light"?(w.extraLight?3:2):key==="serious"?(w.extraSerious?2:1):1;}
function woundCircles(c,key){
 const w=aWounds(c),max=woundCapacity(w,key),count=limit(N(w[key]),0,max);
 return '<span class="wound-circles" role="group" aria-label="'+E(key)+'">'+Array.from({length:max},(_,i)=>
 '<button class="wound-circle '+(i<count?'marked':'')+'" type="button" data-act="toggleWound" data-kind="'+key+'" data-step="'+(i+1)+'" aria-label="'+E(key)+' '+(i+1)+'" aria-pressed="'+(i<count)+'">'+(i<count?'●':'○')+'</button>').join('')+'</span>';
}
function woundTrack(c,allowExtra=false){
 const w=aWounds(c);
 return '<div class="wound-row"><strong>Blessures</strong><div class="wound-categories">'+
 '<div><small>Légères</small>'+woundCircles(c,"light")+'</div>'+
 '<div><small>Graves</small>'+woundCircles(c,"serious")+'</div>'+
 '<div><small>Incapacitantes</small>'+woundCircles(c,"incapacitating")+'</div></div></div>'+
 (allowExtra?'<div class="wound-extensions"><label><input type="checkbox" data-act="extraWound" data-kind="light" '+(w.extraLight?'checked':'')+'> +1 case légère (atout)</label><label><input type="checkbox" data-act="extraWound" data-kind="serious" '+(w.extraSerious?'checked':'')+'> +1 case grave (atout)</label></div>':'');
}
function anarchyThresholds(c){
 const strength=N(c.a?.force)+N(c.armorPhysicalBonus),will=N(c.a?.willpower)+N(c.armorMentalBonus);
 const rows=[["Sans armure",strength],...(c.armors||[]).map(x=>[x.name||"Armure sans nom",strength+N(x.value)]),["Mentale",will]];
 return '<div class="wound-table-wrap"><table class="wound-thresholds"><thead><tr><th>Seuils</th><th>Légère</th><th>Grave</th><th>Incapacitante</th></tr></thead><tbody>'+
 rows.map(([name,base])=>'<tr><th scope="row">'+E(name)+'</th><td>'+base+'</td><td>'+(base+3)+'</td><td>'+(base+6)+'</td></tr>').join('')+'</tbody></table></div>';
}

/* Anarchy V2: weapon dice pools use the chosen character skill, its assigned
   attribute and an optional existing specialization (+2). */
function anarchyWeaponPool(c,weapon){
 const skill=c.skills?.[weapon.skill];
 if(!skill)return "—";
 const specialization=(skill.specials||[]).find(x=>x.name===weapon.specialization);
 return aPoolLabel(c,weapon.skill,specialization||null);
}

function anarchyWeaponRR(c,weapon){
 const skill=c.skills?.[weapon.skill];if(!skill)return null;
 const specialization=(skill.specials||[]).find(x=>x.name===weapon.specialization);
 const attrs=specialization?[aSpecialAttr(c,weapon.skill,specialization)]:aSkillAttrs(c,weapon.skill);const totals=attrs.map(attr=>aEffectiveRR(c,skill.rr,attr,specialization?.rr));return totals.every(n=>n===totals[0])?totals[0]:attrs.map((attr,i)=>attr+" "+totals[i]).join(" · ");
}
let weaponEditIndex=null;
function anarchyWeapons(c){
 if(!c.weapons)c.weapons=[];
 const rows=c.weapons.map((w,i)=>{
  const details=[w.skill||"",w.specialization||"",w.profile||""].filter(Boolean).join(" · "),rr=anarchyWeaponRR(c,w);
  return '<article class="anarchy-weapon-compact"><div class="weapon-compact-line">'+
  '<strong class="weapon-compact-name">'+E(w.name||"Sans nom")+'</strong>'+
  (details?'<span class="weapon-compact-detail">'+E(details)+'</span>':'')+
  '<span class="weapon-compact-type">'+E(w.type||"Arme")+'</span>'+
  '<span class="weapon-compact-pool" title="Valeur de dégâts">VD '+E(w.vd||"—")+'</span>'+
  '<span class="weapon-compact-pool" title="Groupement de dés">Dés '+E(anarchyWeaponPool(c,w))+'</span>'+
  '<span class="weapon-compact-rr" title="Réductions de risque">RR '+(rr===null?"—":typeof rr==="number"?rr+" · "+"●".repeat(rr)+"○".repeat(Math.max(0,3-rr)):E(rr))+'</span>'+
  '<span class="weapon-compact-actions"><button class="asset-link" data-act="editAWeapon" data-index="'+i+'">Modifier</button>'+
  '<button class="asset-link asset-delete" data-act="deleteAWeapon" data-index="'+i+'">Supprimer</button></span></div></article>';
 }).join("");
 return wrap("Armes et sorts",rows+'<div class="asset-create">'+button("addAWeapon","+ Ajouter une arme ou un sort")+'</div>');
}
function showWeaponForm(index=null){
 const c=current();if(!c||state.system!=="anarchy")return;
 if(!c.weapons)c.weapons=[];
 const w=index===null?{name:"",vd:"",profile:"",type:"Arme",skill:"",specialization:""}:c.weapons[index];
 if(!w)return;
 weaponEditIndex=index;
 $("#weaponFormTitle").textContent=index===null?"Créer une arme ou un sort":"Modifier une arme ou un sort";
 $("#weaponName").value=w.name??"";
 $("#weaponVD").value=w.vd??"";
 $("#weaponProfile").value=w.profile??"";
 $("#weaponType").innerHTML=options([["Arme","Arme"],["Sort","Sort"],["Autre","Autre"]],w.type||"Arme");
 $("#weaponSkill").innerHTML=options([["","Aucune compétence"],...ASK.map(([,name])=>[name,name])],w.skill||"");
 syncWeaponSpecializations(w.specialization||"");
 $("#weaponDialog").showModal();
 $("#weaponName").focus();
}
function syncWeaponSpecializations(selected=""){
 const skillName=$("#weaponSkill").value;
 const skill=current()?.skills?.[skillName];
 const choices=[["","Aucune"],...(skill?.specials||[]).map(x=>[x.name,x.name])];
 $("#weaponSpecialization").innerHTML=options(choices,selected);
}
function saveWeaponForm(){
 const name=$("#weaponName").value.trim();
 if(!name){$("#weaponName").reportValidity();$("#weaponName").focus();return;}
 const c=current();if(!c)return;
 if(!c.weapons)c.weapons=[];
 const data={name,vd:$("#weaponVD").value.trim(),profile:$("#weaponProfile").value.trim(),
 type:$("#weaponType").value,skill:$("#weaponSkill").value,specialization:$("#weaponSpecialization").value};
 if(weaponEditIndex===null)c.weapons.push(data);
 else c.weapons[weaponEditIndex]={...c.weapons[weaponEditIndex],...data};
 $("#weaponDialog").close();weaponEditIndex=null;save(true);
}
function injurySummary(c){return '<div class="stack">'+wrap("Blessures et seuils",woundTrack(c,false)+anarchyThresholds(c))+anarchyWeapons(c)+anarchyArmors(c,false)+'</div>';}

let armorEditIndex=null, equipmentEditIndex=null;
function anarchyArmors(c,editable){
 const armors=(c.armors||[]).map((a,i)=>'<div class="equipment-compact-row"><strong class="equipment-name">'+E(a.name||"Armure sans nom")+'</strong><span class="equipment-amount">Valeur <b>'+E(a.value??0)+'</b></span>'+ (editable?'<span class="equipment-actions"><button class="asset-link" data-act="editArmor" data-index="'+i+'">Modifier</button><button class="asset-link asset-delete" data-act="deleteArmor" data-index="'+i+'">Supprimer</button></span>':"")+'</div>').join("");

 const bonus=(label,key)=>editable?number(label,key,N(c[key])):'<div class="field"><label>'+E(label)+'</label><span class="sheet-read-value sheet-read-number">'+N(c[key])+'</span></div>';
 return wrap("Armures",'<div class="fields columns armor-bonuses">'+bonus("Bonus physique","armorPhysicalBonus")+bonus("Bonus mental","armorMentalBonus")+'</div>'+armors+(editable?'<div class="asset-create">'+button("addArmor","+ Ajouter une armure")+'</div>':""));
}
function equipmentA(c){
 if(!c.armors)c.armors=[];
 if(!c.equipment)c.equipment=[];
 const gear=c.equipment.map((x,i)=>'<div class="equipment-compact-row"><strong class="equipment-name">'+E(x.name||"Équipement sans nom")+'</strong><span class="equipment-gear-note">'+E(x.notes||"")+'</span><span class="equipment-amount">Qté <b>'+E(x.quantity??1)+'</b></span><span class="equipment-actions"><button class="asset-link" data-act="editEquipment" data-index="'+i+'">Modifier</button><button class="asset-link asset-delete" data-act="deleteEquipment" data-index="'+i+'">Supprimer</button></span></div>').join("");

 return '<div class="stack">'+anarchyArmors(c,true)+wrap("Équipements",gear+'<div class="asset-create">'+button("addEquipment","+ Ajouter un équipement")+'</div>')+'</div>';
}
function showArmorForm(index=null){
 const c=current();if(!c||state.system!=="anarchy")return;
 if(!c.armors)c.armors=[];
 const a=index===null?{name:"",value:0}:c.armors[index];if(!a)return;
 armorEditIndex=index;$("#armorFormTitle").textContent=index===null?"Ajouter une armure":"Modifier une armure";
 $("#armorName").value=a.name??"";$("#armorValue").value=a.value??0;
 $("#armorDialog").showModal();$("#armorName").focus();
}
function saveArmorForm(){
 const name=$("#armorName").value.trim();
 if(!name){$("#armorName").reportValidity();$("#armorName").focus();return;}
 const c=current();if(!c)return;
 if(!c.armors)c.armors=[];
 const data={name,value:Math.max(0,Math.floor(N($("#armorValue").value)))};
 if(armorEditIndex===null)c.armors.push(data);else c.armors[armorEditIndex]={...c.armors[armorEditIndex],...data};
 $("#armorDialog").close();armorEditIndex=null;save(true);
}
function showEquipmentForm(index=null){
 const c=current();if(!c||state.system!=="anarchy")return;
 if(!c.equipment)c.equipment=[];
 const x=index===null?{name:"",quantity:1,notes:""}:c.equipment[index];if(!x)return;
 equipmentEditIndex=index;$("#equipmentFormTitle").textContent=index===null?"Ajouter un équipement":"Modifier un équipement";
 $("#equipmentName").value=x.name??"";$("#equipmentQuantity").value=x.quantity??1;$("#equipmentNotes").value=x.notes??"";
 $("#equipmentDialog").showModal();$("#equipmentName").focus();
}
function saveEquipmentForm(){
 const name=$("#equipmentName").value.trim();
 if(!name){$("#equipmentName").reportValidity();$("#equipmentName").focus();return;}
 const c=current();if(!c)return;
 if(!c.equipment)c.equipment=[];
 const data={name,quantity:Math.max(1,Math.floor(N($("#equipmentQuantity").value))),notes:$("#equipmentNotes").value.trim()};
 if(equipmentEditIndex===null)c.equipment.push(data);else c.equipment[equipmentEditIndex]={...c.equipment[equipmentEditIndex],...data};
 $("#equipmentDialog").close();equipmentEditIndex=null;save(true);
}
function blank(name){return wrap(name,'<div class="blank"><strong>'+E(name)+'</strong>À construire pour Anarchy V2.</div>');}
const karmaInt=x=>Math.max(0,Math.floor(N(x)));
const karmaRate=c=>limit(N(c.karmaExpenseRate),0,100);
const karmaNet=(gross,rate)=>Math.round(karmaInt(gross)*(1-limit(N(rate),0,100)/100));
const karmaMoney=x=>N(x).toLocaleString("fr-FR")+" ¥";
function karmaTotals(c){
 const gains=c.karmaGains||[],expenses=c.karmaExpenses||[];
 const total=gains.reduce((n,x)=>n+karmaInt(x.karma),0),spent=karmaInt(c.karmaPriorSpent)+expenses.reduce((n,x)=>n+karmaInt(x.cost),0);
 const gross=gains.reduce((n,x)=>n+karmaInt(x.nuyen),0),net=gains.reduce((n,x)=>n+karmaNet(x.nuyen,karmaRate(c)),0);
 return {total,spent,available:total-spent,gross,net};
}
function karmaV6(c){
 const t=karmaTotals(c);
 const actions=(kind,i)=>editingSheet?'<span class="equipment-actions"><button class="asset-link" data-act="editKarmaEntry" data-kind="'+kind+'" data-index="'+i+'">Modifier</button><button class="asset-link asset-delete" data-act="deleteKarmaEntry" data-kind="'+kind+'" data-index="'+i+'">Supprimer</button></span>':"";
 const add=(kind,label)=>editingSheet?'<div class="asset-create">'+button("addKarmaEntry",label,'data-kind="'+kind+'"')+'</div>':"";
 const summary='<div class="karma-summary">'+[["Karma total",t.total],["Karma dépensé",t.spent],["Karma disponible",t.available]].map(([label,n])=>'<div class="field"><label>'+label+'</label>'+value(n)+'</div>').join("")+'</div>'+(editingSheet?'<div class="fields columns karma-settings"><div class="field"><label>Karma dépensé (hors liste)</label><input type="number" min="0" step="1" data-path="karmaPriorSpent" value="'+karmaInt(c.karmaPriorSpent)+'"></div><div class="field"><label>Dépense systématique (%)</label><input type="number" min="0" max="100" step="0.1" data-path="karmaExpenseRate" value="'+karmaRate(c)+'"></div></div>':"");
 const gains='<div class="karma-gain-row karma-heading"><span>Mission</span><span>Karma</span><span>Nuyens (net)</span>'+(editingSheet?'<span></span>':"")+'</div>'+(c.karmaGains||[]).map((x,i)=>'<div class="karma-gain-row"><strong>'+E(x.mission)+'</strong><span class="value">'+karmaInt(x.karma)+'</span><span>'+karmaMoney(x.nuyen)+' <small class="muted">('+karmaMoney(karmaNet(x.nuyen,karmaRate(c)))+')</small></span>'+actions("gain",i)+'</div>').join("")+'<div class="karma-gain-row karma-total"><strong>Total des gains</strong>'+value(t.total)+'<span>'+karmaMoney(t.gross)+' <small class="muted">('+karmaMoney(t.net)+')</small></span>'+(editingSheet?'<span></span>':"")+'</div>'+add("gain","+ Ajouter une mission");
 const expenses='<div class="karma-expense-row karma-heading"><span>Dépense</span><span>Coût</span>'+(editingSheet?'<span></span>':"")+'</div>'+(c.karmaExpenses||[]).map((x,i)=>'<div class="karma-expense-row"><strong>'+E(x.description)+'</strong>'+value(karmaInt(x.cost))+actions("expense",i)+'</div>').join("")+add("expense","+ Ajouter une dépense");
 return '<div class="stack karma-page">'+wrap("Bilan de karma",summary)+wrap("Gains",gains)+wrap("Dépenses de karma",expenses)+'</div>';
}
let karmaEdit=null;
function showKarmaEntry(kind,index=null){
 const c=current();if(!editingSheet||state.system!=="v6"||!c||!["gain","expense"].includes(kind))return;
 const gain=kind==="gain",list=gain?c.karmaGains||[]:c.karmaExpenses||[],x=index===null?{}:list[index];if(!x)return;
 karmaEdit={kind,index};
 $("#karmaEntryTitle").textContent=(index===null?"Ajouter ":"Modifier ")+(gain?"une mission":"une dépense");
 $("#karmaEntryFields").innerHTML='<div class="field"><label for="karmaEntryName">'+(gain?"Mission":"Dépense")+'</label><input id="karmaEntryName" required value="'+E(gain?x.mission:x.description)+'"></div><div class="field"><label for="karmaEntryCost">'+(gain?"Karma":"Coût")+'</label><input id="karmaEntryCost" type="number" min="0" step="1" required value="'+karmaInt(gain?x.karma:x.cost)+'"></div>'+(gain?'<div class="field"><label for="karmaEntryNuyen">Nuyens</label><input id="karmaEntryNuyen" type="number" min="0" step="1" required value="'+karmaInt(x.nuyen)+'"></div>':"");
 $("#karmaEntryDialog").showModal();$("#karmaEntryName").focus();
}
function saveKarmaEntry(){
 const c=current(),edit=karmaEdit;if(!editingSheet||state.system!=="v6"||!c||!edit)return;
 const name=$("#karmaEntryName").value.trim(),cost=karmaInt($("#karmaEntryCost").value);if(!name)return;
 if(edit.kind==="gain"){
  if(!c.karmaGains)c.karmaGains=[];
  const gross=karmaInt($("#karmaEntryNuyen").value),entry={mission:name,karma:cost,nuyen:gross};
  if(edit.index===null){
   const net=karmaNet(gross,karmaRate(c));if(net>0&&confirm("Ajouter "+karmaMoney(net)+" nets aux nuyens de l’onglet Équipement ?")){c.nuyen=N(c.nuyen)+net;entry.creditedNuyen=net;}
   c.karmaGains.push(entry);
  }else{
   const previous=c.karmaGains[edit.index];if(!previous)return;
   c.karmaGains[edit.index]={...previous,...entry};
  }
 }else{
  if(!c.karmaExpenses)c.karmaExpenses=[];
  const entry={description:name,cost};
  if(edit.index===null)c.karmaExpenses.push(entry);else c.karmaExpenses[edit.index]=entry;
 }
 $("#karmaEntryDialog").close();karmaEdit=null;save(true);
}
function main(c){if(state.system==="v6"){switch(pages.v6){case"Identité":return identity(c,false);case"Attributs":return characterV6(c);case"Compétences":return skillsV6(c);case"Combat":return combatV6(c);case"Équipement":return gearV6(c);case"Contacts":return contactsV6(c);}}switch(pages.anarchy){case"Identité":return identity(c,true);case"Caractéristiques":return characterA(c);case"Atouts":return assetsA(c);case"Combat":return injurySummary(c);case"Équipement":return equipmentA(c);default:return blank(pages.anarchy);}}
function banner(){const b=$("#backup-banner");if(!b)return;b.innerHTML=state.edits>=5&&Date.now()>hideUntil?'<div class="notice"><span>ⓘ Pensez à sauvegarder régulièrement vos personnages.</span><span class="grow"></span>'+button("export","Sauvegarder")+button("later","Plus tard")+'</div>':"";}
let editingSheet=false;
const sheetEditActions=new Set(["addKarmaEntry","editKarmaEntry","deleteKarmaEntry","togglePainTolerance","toggleAttributeRR","addV6Spec","editV6Spec","deleteV6Spec","deleteChar","addArmor","editArmor","deleteArmor","addEquipment","editEquipment","deleteEquipment","addAWeapon","editAWeapon","deleteAWeapon","addV6Item","editV6Item","deleteV6Item","addWeapon","addInventory","addContact","remove","rr","addASpecial","removeSpecial","openAsset","editAsset","deleteAsset"]);
function applyReadOnly(root){
 const main=root.querySelector("main");if(!main)return;
 for(const el of main.querySelectorAll("input[data-path],textarea[data-path],select[data-path]")){
  const span=document.createElement("span");span.className="sheet-read-value"+(el.type==="number"?" sheet-read-number":"")+(el.tagName==="TEXTAREA"?" sheet-read-text":"");
  const val=el.type==="checkbox"?(el.checked?"Oui":"Non"):el.tagName==="SELECT"?(el.selectedOptions[0]?.textContent||el.value):el.value;
  span.textContent=val===""?"—":val;
  if(val==="")span.classList.add("sheet-read-empty");
  const aria=el.getAttribute("aria-label");if(aria)span.setAttribute("aria-label",aria+": "+span.textContent);
  el.replaceWith(span);
 }
 for(const el of main.querySelectorAll("[data-act]")){
  if(el.dataset.act==="rr"){const span=document.createElement("span");span.className="sheet-rr-dot";span.textContent=el.textContent;el.replaceWith(span);}
  else if(sheetEditActions.has(el.dataset.act))el.remove();
 }
 for(const el of main.querySelectorAll(".asset-actions,.equipment-actions,.weapon-compact-actions,.asset-create"))if(!el.children.length)el.remove();
 for(const el of main.querySelectorAll("label:has(input[data-photo])"))el.remove();
}
function render(){const karmaWasOpen=!!$("#karmaDialog")?.open;const c=current(),s=state.system;document.documentElement.dataset.ruleset=s;document.documentElement.classList.toggle("v6-active-condition",s==="v6"&&!!c&&Object.values(c.conditions||{}).some(x=>x>0));document.querySelector('meta[name="theme-color"]').content=s==="v6"?"#191d27":"#f1bf16";const markup='<div class="app '+s+(editingSheet?' sheet-editing':' sheet-reading')+'"><header class="topbar"><div class="brand">'+(s==="v6"?'SHADOWRUN <em>//</em>':'<small>SHADOWRUN</small>ANARCHY')+'</div><div class="system-selector"><button data-act="system" data-system="v6" class="'+(s==="v6"?"selected":"")+'">V6</button><button data-act="system" data-system="anarchy" class="'+(s==="anarchy"?"selected":"")+'">Anarchy V2</button></div><span class="grow"></span><select id="runner">'+options(state.chars[s].map(x=>[x.id,x.alias||x.name]),c?.id)+'</select>'+button("new","＋")+ (c?button("toggleSheetEdit",editingSheet?"Terminer":"Modifier",'aria-pressed="'+editingSheet+'"')+(editingSheet?button("deleteChar","⋯"):""):"")+(s==="anarchy"?button("risk","Risque")+(c?button("wounds","Blessures"):""):"")+(s==="v6"&&c?button("openKarma","Karma")+button("status","♥")+(Object.values(c.conditions||{}).some(x=>x>0)?'<span style="color:orange">⚠</span>':""):"")+'</header><div class="toolbar">'+button("export","⬇ Sauvegarder JSON")+button("import","⬆ Restaurer JSON")+'<span class="grow"></span><span class="save-note">● Enregistrement local automatique</span></div><div id="backup-banner"></div><nav class="tabs">'+TABS[s].map(t=>'<button data-act="tab" data-tab="'+E(t)+'" class="'+(pages[s]===t?"active":"")+'">'+t+'</button>').join("")+'</nav><main>'+(c?main(c):'<div class="blank"><strong>Aucun personnage</strong>'+button("new","Créer un personnage")+'</div>')+'</main><footer class="app-version">Shadowrun Companion · v'+APP_VERSION+'</footer></div><dialog id="statusDialog"><button class="btn small close" data-act="close">Fermer ✕</button><h2>Moniteurs et états</h2><div id="statusBody"></div></dialog><dialog id="infoDialog"><button class="btn small close" data-act="closeInfo">Fermer ✕</button><h2 id="infoTitle"></h2><p id="infoBody"></p></dialog><dialog id="riskDialog" class="asset-dialog risk-dialog"><button class="btn small close" data-act="closeRisk">Fermer ✕</button><h2>Niveau de risque</h2><table class="wound-thresholds risk-table"><thead><tr><th>RR</th><th>Faible</th><th>Normal</th><th>Fort</th><th>Extrême</th></tr></thead><tbody><tr><th>0</th><td>1 dé</td><td>2 dés</td><td>4 dés</td><td>6+ dés</td></tr><tr><th>1</th><td>3 dés</td><td>5 dés</td><td>7 dés</td><td>10+ dés</td></tr><tr><th>2</th><td>5 dés</td><td>8 dés</td><td>11 dés</td><td>13+ dés</td></tr><tr><th>3</th><td>8 dés</td><td>12 dés</td><td>15 dés</td><td>N/A</td></tr></tbody></table><p><strong>1 non ignorés :</strong> 0 = aucun effet ; 1 = complication mineure ; 2 = c. critique ; 3+ = désastre</p></dialog><dialog id="woundsDialog" class="asset-dialog wound-dialog"><button class="btn small close" data-act="closeWounds">Fermer ✕</button><h2>Blessures</h2><div id="woundsBody"></div></dialog><dialog id="armorDialog" class="asset-dialog"><button class="btn small close" data-act="cancelArmor">Fermer ✕</button><h2 id="armorFormTitle">Ajouter une armure</h2><form id="armorForm"><div class="fields"><div class="field"><label for="armorName">Nom de l’armure</label><input id="armorName" maxlength="200" required></div><div class="field"><label for="armorValue">Valeur d’armure</label><input id="armorValue" type="number" min="0" step="1" required></div></div><div class="asset-form-actions"><button type="button" class="btn" data-act="cancelArmor">Annuler</button><button type="submit" class="btn primary">Enregistrer</button></div></form></dialog><dialog id="equipmentDialog" class="asset-dialog"><button class="btn small close" data-act="cancelEquipment">Fermer ✕</button><h2 id="equipmentFormTitle">Ajouter un équipement</h2><form id="equipmentForm"><div class="fields"><div class="field"><label for="equipmentName">Nom</label><input id="equipmentName" maxlength="200" required></div><div class="field"><label for="equipmentQuantity">Quantité</label><input id="equipmentQuantity" type="number" min="1" step="1" required></div><div class="field"><label for="equipmentNotes">Notes</label><textarea id="equipmentNotes" rows="3"></textarea></div></div><div class="asset-form-actions"><button type="button" class="btn" data-act="cancelEquipment">Annuler</button><button type="submit" class="btn primary">Enregistrer</button></div></form></dialog><dialog id="weaponDialog" class="asset-dialog weapon-dialog"><button class="btn small close" data-act="cancelAWeapon">Fermer ✕</button><h2 id="weaponFormTitle">Créer une arme ou un sort</h2><form id="weaponForm"><div class="fields"><div class="field"><label for="weaponName">Nom</label><input id="weaponName" required maxlength="200"></div><div class="fields columns"><div class="field"><label for="weaponType">Type</label><select id="weaponType"></select></div><div class="field"><label for="weaponVD">VD (facultatif)</label><input id="weaponVD"></div></div><div class="field"><label for="weaponProfile">Effets / profil</label><textarea id="weaponProfile" rows="3"></textarea></div><div class="fields columns"><div class="field"><label for="weaponSkill">Compétence</label><select id="weaponSkill"></select></div><div class="field"><label for="weaponSpecialization">Spécialisation (facultative)</label><select id="weaponSpecialization"></select></div></div></div><div class="asset-form-actions"><button type="button" class="btn" data-act="cancelAWeapon">Annuler</button><button type="submit" class="btn primary">Enregistrer</button></div></form></dialog><dialog id="assetDialog" class="asset-dialog"><button class="btn small close" data-act="cancelAsset">Fermer ✕</button><h2 id="assetFormTitle">Créer un atout</h2><form id="assetForm"><div class="fields"><div class="field"><label for="assetName">Titre</label><input id="assetName" required maxlength="200"></div><div class="field"><label for="assetType">Type</label><select id="assetType"></select></div><div class="field"><label for="assetDesc">Description technique</label><textarea id="assetDesc" rows="5"></textarea></div><div class="fields columns"><div class="field"><label for="assetEssence">Essence</label><input id="assetEssence" inputmode="decimal" placeholder="Facultatif"></div><div class="field"><label for="assetLevel">Niveau</label><input id="assetLevel" type="number" min="0" step="1"></div></div></div><div class="asset-form-actions"><button type="button" class="btn" data-act="cancelAsset">Annuler</button><button type="submit" class="btn primary">Enregistrer</button></div></form></dialog><dialog id="v6ItemDialog" class="v6-item-dialog"><button class="btn small close" data-act="cancelV6Item">Fermer ✕</button><h2 id="v6ItemTitle"></h2><form id="v6ItemForm"><div class="fields columns" id="v6ItemFields"></div><div class="asset-form-actions"><button type="button" class="btn" data-act="cancelV6Item">Annuler</button><button type="submit" class="btn primary">Enregistrer</button></div></form></dialog><dialog id="aSpecialDialog" class="asset-dialog"><button class="btn small close" data-act="cancelASpecial">Fermer ✕</button><h2 id="aSpecialTitle"></h2><form id="aSpecialForm"><div class="field"><label for="aSpecialChoice">Spécialisation</label><select id="aSpecialChoice"></select></div><div class="asset-form-actions"><button type="button" class="btn" data-act="cancelASpecial">Annuler</button><button type="submit" class="btn primary">Ajouter</button></div></form></dialog><dialog id="v6SpecDialog" class="v6-item-dialog"><button class="btn small close" data-act="cancelV6Spec">Fermer ✕</button><h2 id="v6SpecTitle"></h2><form id="v6SpecForm"><div class="fields"><div class="field"><label for="v6SpecKind">Type</label><select id="v6SpecKind"><option value="spec">Spécialisation</option><option value="master">Maîtrise</option></select></div><div class="field"><label for="v6SpecName">Nom</label><input id="v6SpecName" required></div></div><div class="asset-form-actions"><button type="button" class="btn" data-act="cancelV6Spec">Annuler</button><button type="submit" class="btn primary">Valider</button></div></form></dialog><dialog id="karmaDialog" class="karma-dialog"><button class="btn small close" data-act="closeKarma">Fermer ✕</button><button class="btn small" data-act="toggleKarmaEdit">'+(editingSheet?'Terminer':'Modifier')+'</button><h2>Évolution du personnage</h2><div id="karmaBody"></div></dialog><dialog id="karmaEntryDialog" class="v6-item-dialog"><button class="btn small close" data-act="cancelKarmaEntry">Fermer ✕</button><h2 id="karmaEntryTitle"></h2><form id="karmaEntryForm"><div class="fields" id="karmaEntryFields"></div><div class="asset-form-actions"><button type="button" class="btn" data-act="cancelKarmaEntry">Annuler</button><button type="submit" class="btn primary">Enregistrer</button></div></form></dialog><dialog id="portraitViewer" aria-label="Portrait agrandi"><button type="button" class="portrait-viewer-close" data-act="closePortrait" aria-label="Fermer">✕</button><img id="portraitViewerImage" alt="Portrait agrandi"></dialog>';
const root=$("#app"), existing=root.querySelector(".app"), header=existing?.querySelector(".topbar");
if(!header){root.innerHTML=markup;}else{
 const template=document.createElement("template");template.innerHTML=markup;
 const fresh=template.content.querySelector(".app"), nextHeader=fresh.querySelector(".topbar");
 existing.className=fresh.className;
 header.innerHTML=nextHeader.innerHTML;
 nextHeader.remove();
 while(header.nextSibling)header.nextSibling.remove();
 existing.append(...fresh.childNodes);
 fresh.remove();
 while(existing.nextSibling)existing.nextSibling.remove();
 root.append(template.content);
}
if(!editingSheet)applyReadOnly(root);
if(karmaWasOpen&&s==="v6"&&c)openKarma();
banner();}
function openKarma(){const c=current(),d=$("#karmaDialog");if(!c||state.system!=="v6")return;d.classList.toggle("sheet-editing",editingSheet);$("#karmaBody").innerHTML=karmaV6(c);if(!d.open)d.showModal();}
function refreshStatus(){let d=$("#statusDialog");if(d.open)$("#statusBody").innerHTML=status(current());}
async function exportJSON(){
  const data={format:"shadowrun-companion",version:1,exportedAt:new Date().toISOString(),characters:structuredClone(state.chars)};
  const filename="shadowrun-"+new Date().toISOString().slice(0,10)+".json";
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const complete=()=>{state.edits=0;persist();render();};
  const appleMobile=/iPad|iPhone|iPod/i.test(navigator.userAgent||"")||((navigator.platform==="MacIntel"||/Macintosh/i.test(navigator.userAgent||""))&&navigator.maxTouchPoints>1);
  let file,canShare=false;
  try{file=new File([blob],filename,{type:"application/json"});canShare=appleMobile&&typeof navigator.share==="function"&&typeof navigator.canShare==="function"&&navigator.canShare({files:[file]});}catch(e){}
  if(canShare){
    try{
      // Invoke share before any asynchronous storage operation: iOS requires the original user gesture.
      await navigator.share({files:[file]});
      complete();
    }catch(e){
      if(e.name!=="AbortError"&&confirm("Le partage a échoué. Télécharger la sauvegarde à la place ?")){try{downloadBackup(blob,filename);complete();}catch(err){alert("Téléchargement impossible : "+err.message);}}
    }
    return;
  }
  try{downloadBackup(blob,filename);complete();}catch(e){alert("Téléchargement impossible : "+e.message);}
}
function downloadBackup(blob,filename){
 const url=URL.createObjectURL(blob);
 try{const link=document.createElement("a");link.href=url;link.download=filename;link.style.display="none";document.body.appendChild(link);link.click();link.remove();}
 finally{setTimeout(()=>URL.revokeObjectURL(url),120000);}
}
function mergeBackup(existing,incoming){
 const merged=new Map(existing.map(c=>[c.id,c]));
 for(const c of incoming){
  if(!c||typeof c.id!=="string"||!c.id.trim())throw Error("Identifiant de personnage invalide.");
  merged.set(c.id,c);
 }
 return [...merged.values()];
}
async function importJSON(file){
 if(!file)return;
 try{
  const data=JSON.parse(await file.text());
  if(data.format!=="shadowrun-companion"||data.version!==1||!Array.isArray(data.characters?.v6)||!Array.isArray(data.characters?.anarchy))throw Error("Fichier incompatible");
  const next={v6:mergeBackup(state.chars.v6,data.characters.v6),anarchy:mergeBackup(state.chars.anarchy,data.characters.anarchy)};
  state.chars=next;
  save(true);
  await flush();
 }catch(e){alert("Import impossible : "+e.message);}
}
function act(el){let name=el.dataset.act,c=current(),s=state.system;const woundsWasOpen=!!$("#woundsDialog")?.open,statusWasOpen=!!$("#statusDialog")?.open;if(!editingSheet&&sheetEditActions.has(name))return;switch(name){
case"openKarma":openKarma();return;
case"closeKarma":$("#karmaDialog").close();return;
case"toggleKarmaEdit":editingSheet=!editingSheet;if(!editingSheet)persist();render();return;
case"addKarmaEntry":showKarmaEntry(el.dataset.kind);return;
case"editKarmaEntry":showKarmaEntry(el.dataset.kind,N(el.dataset.index));return;
case"cancelKarmaEntry":$("#karmaEntryDialog").close();karmaEdit=null;return;
case"deleteKarmaEntry":{const gain=el.dataset.kind==="gain",list=gain?c.karmaGains:c.karmaExpenses;if(!list||!confirm(gain?"Supprimer cette mission du suivi ? Les nuyens déjà crédités ne seront pas retirés.":"Supprimer cette dépense de karma ?"))return;list.splice(N(el.dataset.index),1);break;}
case"toggleSheetEdit":editingSheet=!editingSheet;if(!editingSheet)persist();render();return;
case"viewPortrait":{const d=$("#portraitViewer");$("#portraitViewerImage").src=el.currentSrc||el.src;d.showModal();return;}
case"closePortrait":$("#portraitViewer").close();return;
case"addV6Spec":showV6Spec(el.dataset.name,el.dataset.attr);return;
case"editV6Spec":showV6Spec(el.dataset.name,el.dataset.attr,N(el.dataset.index));return;
case"cancelV6Spec":$("#v6SpecDialog").close();v6SpecEdit=null;return;
case"deleteV6Spec":{if(!confirm("Supprimer cette spécialisation ou maîtrise ?"))return;v6SpecEntries(c,el.dataset.name,el.dataset.attr).splice(N(el.dataset.index),1);break;}
case"toggleV6Skill":{if(s!=="v6"||!c)return;const key=c.id+"|"+el.dataset.name;if(expandedV6Skills.has(key))expandedV6Skills.delete(key);else expandedV6Skills.add(key);render();return;}
case"system":if(state.system!==el.dataset.system)editingSheet=false;state.system=el.dataset.system;render();return;
case"tab":pages[s]=el.dataset.tab;render();return;
case"new":editingSheet=true;c=s==="v6"?newV6():newA();state.chars[s].push(c);state.selected[s]=c.id;pages[s]="Identité";break;
case"deleteChar":if(!confirm("Supprimer cette fiche de l’iPad ?"))return;state.chars[s]=state.chars[s].filter(x=>x.id!==c.id);state.selected[s]=state.chars[s][0]?.id||null;break;
case"export":exportJSON();return;
case"import":$("#import-file").click();return;
case"later":hideUntil=Date.now()+3600000;banner();return;
case"status":$("#statusBody").innerHTML=status(c);$("#statusDialog").showModal();return;
case"risk":$("#riskDialog").showModal();return;
case"closeRisk":$("#riskDialog").close();return;
case"wounds":$("#woundsBody").innerHTML=woundTrack(c,editingSheet)+anarchyThresholds(c);$("#woundsDialog").showModal();return;
case"closeWounds":$("#woundsDialog").close();return;
case"toggleWound":{const w=aWounds(c),k=el.dataset.kind,n=N(el.dataset.step);w[k]=N(w[k])===n?n-1:n;break;}
case"addArmor":showArmorForm();return;
case"editArmor":showArmorForm(N(el.dataset.index));return;
case"cancelArmor":$("#armorDialog").close();armorEditIndex=null;return;
case"deleteArmor":{const i=N(el.dataset.index);if(!confirm("Supprimer cette armure ?"))return;c.armors.splice(i,1);break;}
case"addEquipment":showEquipmentForm();return;
case"editEquipment":showEquipmentForm(N(el.dataset.index));return;
case"cancelEquipment":$("#equipmentDialog").close();equipmentEditIndex=null;return;
case"deleteEquipment":{const i=N(el.dataset.index);if(!confirm("Supprimer cet équipement ?"))return;c.equipment.splice(i,1);break;}
case"addAWeapon":showWeaponForm();return;
case"editAWeapon":showWeaponForm(N(el.dataset.index));return;
case"cancelAWeapon":$("#weaponDialog").close();weaponEditIndex=null;return;
case"deleteAWeapon":{const i=N(el.dataset.index);if(!confirm("Supprimer cette arme ou ce sort ?"))return;c.weapons.splice(i,1);break;}

case"close":$("#statusDialog").close();return;
case"closeInfo":$("#infoDialog").close();return;
case"edgeMinus":c.edgeNow=limit((c.edgeNow??tot(c,"edge"))-1,0,7);break;
case"edgePlus":c.edgeNow=limit((c.edgeNow??tot(c,"edge"))+1,0,7);break;
case"togglePainTolerance":c.painTolerance=!c.painTolerance;break;
case"hit":c[el.dataset.key]=N(c[el.dataset.key])===N(el.dataset.n)?N(el.dataset.n)-1:N(el.dataset.n);break;
case"conditionAdd":{let v=$("#new-condition").value;if(!v)return;c.conditions[v]=1;break;}
case"conditionMinus":c.conditions[el.dataset.name]=Math.max(1,c.conditions[el.dataset.name]-1);break;
case"conditionPlus":c.conditions[el.dataset.name]=Math.min(CONDITIONS.find(x=>x[0]===el.dataset.name)?.[1]||1,c.conditions[el.dataset.name]+1);break;
case"conditionDelete":delete c.conditions[el.dataset.name];break;
case"conditionInfo":{let x=CONDITIONS.find(x=>x[0]===el.dataset.name);$("#infoTitle").textContent=x[0];$("#infoBody").textContent=x[2].replaceAll("#",String(c.conditions[x[0]]));$("#infoDialog").showModal();return;}
case"addV6Item":showV6Form(el.dataset.list);return;
case"editV6Item":showV6Form(el.dataset.list,N(el.dataset.index));return;
case"clearContactPhoto":if(v6Edit?.key==="contacts"){v6Edit.photo="";v6Edit.pending=false;v6Edit.photoToken=null;$("#contactPhotoFile").value="";$("#contactPhotoPreview").textContent="Aucun portrait";}return;
case"cancelV6Item":$("#v6ItemDialog").close();v6Edit=null;return;
case"deleteV6Item":{const k=el.dataset.list;if(!V6_LISTS[k]||!confirm("Supprimer cet élément ?"))return;c[k].splice(N(el.dataset.index),1);break;}
case"addWeapon":c.weapons.push({name:"",skill:"Armes à feu",spec:false,master:false,so:"",damage:"",mode:"",ammo:""});break;
case"addInventory":c.inventory.push({name:"",quantity:1,notes:""});break;
case"addContact":c.contacts.push({name:"",role:"",connection:1,loyalty:1,notes:""});break;
case"remove":c[el.dataset.list].splice(N(el.dataset.index),1);break;
case"toggleAttributeRR":{if(!c.attributeRR)c.attributeRR={};c.attributeRR[el.dataset.attr]=!c.attributeRR[el.dataset.attr];break;}
case"rr":{let p=el.dataset.path,n=N(el.dataset.n);put(c,p,N(prop(c,p))>=n?n-1:n);break;}
case"addASpecial":showASpecial(el.dataset.name);return;
case"cancelASpecial":$("#aSpecialDialog").close();aSpecialSkill=null;return;
case"removeSpecial":c.skills[el.dataset.name].specials.splice(N(el.dataset.index),1);break;
case"openAsset":showAssetForm();return;
case"editAsset":showAssetForm(N(el.dataset.index));return;
case"cancelAsset":$("#assetDialog").close();assetEditIndex=null;return;
case"deleteAsset":{let i=N(el.dataset.index);if(!confirm("Supprimer cet atout ?"))return;c.assets.splice(i,1);break;}
default:return;
}save(true);if(name==="toggleWound"&&woundsWasOpen){const d=$("#woundsDialog");d.showModal();$("#woundsBody").innerHTML=woundTrack(current(),editingSheet)+anarchyThresholds(current());}if(statusWasOpen&&["togglePainTolerance","hit","edgeMinus","edgePlus","conditionAdd","conditionMinus","conditionPlus","conditionDelete"].includes(name)){let d=$("#statusDialog");if(!d.open)d.showModal();refreshStatus();}}
document.addEventListener("submit",ev=>{if(ev.target.id==="karmaEntryForm"){ev.preventDefault();saveKarmaEntry();return;}if(ev.target.id==="v6SpecForm"){ev.preventDefault();saveV6Spec();return;}if(ev.target.id==="aSpecialForm"){ev.preventDefault();saveASpecial();return;}if(ev.target.id==="v6ItemForm"){ev.preventDefault();saveV6Form();return;}if(ev.target.id==="assetForm"){ev.preventDefault();saveAssetForm();}if(ev.target.id==="weaponForm"){ev.preventDefault();saveWeaponForm();}if(ev.target.id==="armorForm"){ev.preventDefault();saveArmorForm();}if(ev.target.id==="equipmentForm"){ev.preventDefault();saveEquipmentForm();}});
document.addEventListener("change",ev=>{if(ev.target.id==="contactPhotoFile"){const edit=v6Edit,file=ev.target.files?.[0];if(!edit||!file)return;if(file.size>8000000){alert("Portrait trop volumineux (8 Mo max).");ev.target.value="";return;}const token={};edit.photoToken=token;edit.pending=true;const reader=new FileReader();reader.onload=()=>{if(v6Edit!==edit||edit.photoToken!==token)return;edit.photo=reader.result;edit.pending=false;$("#contactPhotoPreview").innerHTML='<img src="'+E(edit.photo)+'" alt="Portrait">';};reader.onerror=()=>{if(v6Edit===edit&&edit.photoToken===token){edit.pending=false;alert("Impossible de lire le portrait.");}};reader.readAsDataURL(file);return;}if(ev.target.id==="assetType"){const type=ATYPES.find(x=>x[0]===ev.target.value);if(type){$("#assetEssence").value=type[2];$("#assetLevel").value=type[1];}}if(ev.target.id==="weaponSkill")syncWeaponSpecializations();if(ev.target.id==="v6f-skill"){const attr=$("#v6f-attr"),choices=(V6SK.find(x=>x[0]===ev.target.value)?.[1]||"AGI").split("/");attr.innerHTML=options(choices.map(x=>[x,x]),choices[0]);}});
document.addEventListener("keydown",ev=>{if((ev.key==="Enter"||ev.key===" ")&&ev.target.dataset?.act==="viewPortrait"){ev.preventDefault();act(ev.target);}});
document.addEventListener("click",ev=>{if(ev.target.id==="portraitViewer"){$("#portraitViewer").close();return;}let el=ev.target.closest("[data-act]");if(el&&el.dataset.act!=="extraWound"){ev.preventDefault();act(el);}});
document.addEventListener("input",ev=>{let el=ev.target,c=current();if(!editingSheet||!c||!el.dataset.path||el.type==="checkbox")return;put(c,el.dataset.path,el.type==="number"?N(el.value):el.value);persist();});
document.addEventListener("change",ev=>{let el=ev.target,c=current();if(el.dataset.act==="extraWound"){
 if(!c||!editingSheet)return;const w=aWounds(c),key=el.dataset.kind,field=key==="light"?"extraLight":"extraSerious";
 w[field]=el.checked;w[key]=Math.min(N(w[key]),woundCapacity(w,key));save(true);const d=$("#woundsDialog");d.showModal();$("#woundsBody").innerHTML=woundTrack(c,true)+anarchyThresholds(c);return;
}if(el.id==="runner"){editingSheet=false;state.selected[state.system]=el.value;render();return;}if(el.id==="import-file"){importJSON(el.files?.[0]);el.value="";return;}if(el.dataset.photo!==undefined){let f=el.files?.[0];if(!f)return;if(f.size>8000000){alert("Portrait trop volumineux (8 Mo max).");return;}let reader=new FileReader();reader.onload=()=>{current().photo=reader.result;save(true);};reader.readAsDataURL(f);return;}if(!editingSheet||!el.dataset.path)return;if(state.system==="v6"&&/^skills\|[^|]+\|rank$/.test(el.dataset.path)&&N(el.value)===0)expandedV6Skills.delete(c.id+"|"+el.dataset.path.split("|")[1]);put(c,el.dataset.path,el.type==="checkbox"?el.checked:el.type==="number"?N(el.value):el.value);if(state.system==="anarchy"&&el.dataset.path.startsWith("weapons|")&&el.dataset.path.endsWith("|skill")){const index=N(el.dataset.path.split("|")[1]);if(c.weapons[index])c.weapons[index].specialization="";}save(true);});
// Touch navigation, restricted to the consultation sheet.
let tabSwipe=null, suppressSwipeClickUntil=0;
function swipeDirection(dx,dy,elapsed){
 return elapsed<=1200&&Math.abs(dx)>=75&&Math.abs(dx)>=1.6*Math.abs(dy)?(dx<0?1:-1):0;
}
function swipeAllowed(){return !editingSheet&&!!current()&&!document.querySelector("dialog[open]");}
document.addEventListener("touchstart",ev=>{
 tabSwipe=null;
 if(ev.touches.length!==1||!swipeAllowed()||!ev.target.closest(".app main")||ev.target.closest("input,textarea,select,button,a,[data-act],[contenteditable]"))return;
 const t=ev.touches[0];
 if(t.clientX<24||t.clientX>window.innerWidth-24)return;
 tabSwipe={id:t.identifier,x:t.clientX,y:t.clientY,time:Date.now(),system:state.system,tab:pages[state.system],axis:null};
},{passive:true});
document.addEventListener("touchmove",ev=>{
 if(!tabSwipe)return;
 if(ev.touches.length!==1||!swipeAllowed()){tabSwipe=null;return;}
 const t=ev.touches[0];if(t.identifier!==tabSwipe.id){tabSwipe=null;return;}
 const dx=Math.abs(t.clientX-tabSwipe.x),dy=Math.abs(t.clientY-tabSwipe.y);
 if(!tabSwipe.axis&&Math.max(dx,dy)>12){
  if(dy>=dx*.8){tabSwipe=null;return;}
  if(dx>dy*1.6)tabSwipe.axis="horizontal";
 }
 if(tabSwipe.axis==="horizontal"&&ev.cancelable)ev.preventDefault();
},{passive:false});
document.addEventListener("touchcancel",()=>{tabSwipe=null;},{passive:true});
document.addEventListener("touchend",ev=>{
 const g=tabSwipe;tabSwipe=null;
 if(!g||ev.touches.length||!swipeAllowed()||g.system!==state.system||g.tab!==pages[state.system])return;
 const t=Array.from(ev.changedTouches).find(t=>t.identifier===g.id);if(!t)return;
 const direction=swipeDirection(t.clientX-g.x,t.clientY-g.y,Date.now()-g.time);
 if(!direction)return;
 const tabs=TABS[state.system],index=tabs.indexOf(g.tab),next=index+direction;
 if(index<0||next<0||next>=tabs.length)return;
 if(ev.cancelable)ev.preventDefault();
 suppressSwipeClickUntil=Date.now()+350;
 pages[state.system]=tabs[next];render();window.scrollTo(0,0);
},{passive:false});
document.addEventListener("click",ev=>{if(Date.now()<suppressSwipeClickUntil&&ev.detail!==0){ev.preventDefault();ev.stopImmediatePropagation();}},{capture:true});
async function boot(){try{db=await openDB();let saved=await readDB();if(saved?.format===STATE.format){state={...STATE,...saved,chars:{v6:saved.chars?.v6||[],anarchy:saved.chars?.anarchy||[]}};}render();if("serviceWorker"in navigator)navigator.serviceWorker.register("./sw.js").catch(console.error);if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(()=>{});}catch(err){$("#app").innerHTML='<div class="loading">Impossible d’utiliser le stockage local.<p>'+E(err.message)+'</p></div>';console.error(err);}}
boot();
