
/** V5: real administration. Never deploy this file in the spreadsheet-bound project. */
const V5={audit:"Historial administrador",headers:["Fecha UTC","Usuario","Sección","Registro","Acción","Estado","Fila","Campos modificados","Antes (JSON)","Después (JSON)"]};
function v5Props_(){return PropertiesService.getScriptProperties()}
function v5Reg_(){const r=v5Props_().getProperty("REE_V5_PROD_TRIGGER");return r?JSON.parse(r):null}
function v5Owner_(email){const r=v42Registration_();if(!r||r.owner!==email||r.sheetId!==v5Props_().getProperty(V4.property))throw Error("Solo la cuenta titular del activador TEST puede gestionar la transición.")}
function v5Real_(b){const p=v5Props_(),id=b&&b.getId();if(!id||id!==p.getProperty("REE_PROD_SHEET_ID")||id===p.getProperty(V4.property)||id===p.getProperty("REE_TEST_SHEET_ID")||b.getName()!=="Red en Expansión | Agenda maestra y ciclos 2027–2028")throw Error("Destino real no verificado.");Object.keys(PROD).forEach(k=>prodTab_(b,k));return b}
function v5Audit_(b){const s=b.getSheetByName(V5.audit);if(!s||s.getRange(1,1,1,10).getDisplayValues()[0].join("\u001f")!==V5.headers.join("\u001f"))throw Error("Historial real no configurado.");return s}
function v5Gate_(b){
 const p=v5Props_(),r=v5Reg_();
 if(p.getProperty("REE_V5_WRITE_ENABLED")!=="SI"||p.getProperty("REE_V5_CUTOVER")!=="ONEDIT_ANTERIOR_DESHABILITADO"||!r||r.sheetId!==b.getId()||r.scriptId!==ScriptApp.getScriptId()||!r.uid||r.backupId!==p.getProperty("REE_V5_BACKUP_ID"))return false;
 const allowed=String(p.getProperty("REE_ADMIN_EMAILS")||"").split(/[,;\n]/).map(x=>x.trim().toLowerCase()).filter(Boolean);
 if(!allowed.includes(r.owner))return false;
 try{v5Audit_(b);return true}catch(e){return false}
}
function v5Writable_(b){v5Real_(b);if(!v5Gate_(b))throw Error("Escritura real bloqueada.");return b}
function v5Integrity_(b){
 const a=prodRows_(b,"agenda"),l=prodRows_(b,"library"),counter=Number(b.getSheetByName("_Control IDs").getRange("B2").getValue()),ids=a.map(r=>r.id),issues=[];
 if(a.some(r=>!/^RE-\d+$/.test(r.id)||!r.title))issues.push("Actividades sin ID válido o título.");
 if(new Set(ids).size!==ids.length)issues.push("IDs duplicados.");
 if(!Number.isSafeInteger(counter)||counter<Math.max(0,...ids.filter(x=>/^RE-\d+$/.test(x)).map(x=>Number(x.slice(3)))))issues.push("Contador inválido.");
 if(a.some(r=>r.row>V4.limits.agenda)||l.some(r=>r.row>V4.limits.library))issues.push("Registros fuera del rango seguro.");
 v4Cal_(b);return {agenda:a.length,library:l.length,counter,issues};
}
function v5Snapshot_(b){
 const defs=[["Agenda maestra",4,303,30],["Biblioteca",4,150,11],["Calendario ciclos",4,100,8],["_Control IDs",1,3,2]];
 return v4Hash_(defs.map(([n,a,z,w])=>{const s=b.getSheetByName(n);if(!s)throw Error("Falta "+n);const r=s.getRange(a,1,z-a+1,w);return [n,r.getValues(),r.getFormulas()]}),[]);
}
function v5Backup_(b){
 const p=v5Props_(),id=p.getProperty("REE_V5_BACKUP_ID");
 if(!id||[b.getId(),p.getProperty(V4.property),p.getProperty("REE_TEST_SHEET_ID")].includes(id))throw Error("Respaldo independiente no configurado.");
 const copy=SpreadsheetApp.openById(id);
 if(!copy.getName().startsWith("Red en Expansión | RESPALDO V5")||v5Snapshot_(copy)!==v5Snapshot_(b))throw Error("Respaldo no coincide con los datos y fórmulas de la Agenda real.");
 return id;
}
function v5Load_(email,b){
 v5Real_(b);const cal=v4Cal_(b),agenda=v4Records_(b,"agenda"),library=v4Records_(b,"library"),integrity=v5Integrity_(b),p=v5Props_(),r=v5Reg_(),owner=v42Registration_()?.owner===email;
 return {ready:true,email,mode:"PROD_V5",schema:V4_SCHEMA,calendar:cal.verified,calendarAll:cal.all,state:{agenda,library},sheetUrl:b.getUrl(),counter:integrity.counter,formulaCount:agenda.reduce((n,r)=>n+r.locked.length,0),writable:v5Gate_(b),canActivate:owner&&p.getProperty("REE_V5_CUTOVER")==="ONEDIT_ANTERIOR_DESHABILITADO"&&!!p.getProperty("REE_V5_BACKUP_ID")&&!integrity.issues.length,canPause:owner,manualIdsRegistered:!!r&&r.sheetId===b.getId(),integrity};
}
function adminV5Load(){return v5Load_(requireAdmin_(),prodBook_())}
function adminV5Activate(phrase){
 const email=requireAdmin_();v5Owner_(email);if(phrase!=="ACTIVAR PRODUCCION")throw Error("Confirmación inválida.");
 const lock=LockService.getScriptLock();lock.waitLock(10000);
 try{
  const b=v5Real_(prodBook_()),p=v5Props_();
  if(v5Gate_(b))return {data:v5Load_(email,b),message:"Producción ya habilitada."};
  if(p.getProperty("REE_V5_CUTOVER")!=="ONEDIT_ANTERIOR_DESHABILITADO")throw Error("Deshabilita primero el onEdit anterior y confirma la transición.");
  const issues=v5Integrity_(b).issues;if(issues.length)throw Error(issues.join(" "));
  const backupId=v5Backup_(b);p.setProperty("REE_V5_WRITE_ENABLED","NO");
  const prior=v5Reg_(),all=ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==="reeV5ManualEdit_"),matching=all.filter(t=>t.getTriggerSourceId()===b.getId()&&t.getEventType()===ScriptApp.EventType.ON_EDIT);
  if(all.length!==matching.length||matching.length>1||(prior&&(prior.owner!==email||prior.sheetId!==b.getId())))throw Error("Activadores incompatibles.");
  let audit=b.getSheetByName(V5.audit);if(!audit){audit=b.insertSheet(V5.audit);audit.getRange(1,1,1,10).setValues([V5.headers]).setBackground("#285b43").setFontColor("#ffffff").setFontWeight("bold");audit.setFrozenRows(1)}v5Audit_(b);
  const t=matching[0]||ScriptApp.newTrigger("reeV5ManualEdit_").forSpreadsheet(b).onEdit().create();
  p.setProperty("REE_V5_PROD_TRIGGER",JSON.stringify({owner:email,sheetId:b.getId(),scriptId:ScriptApp.getScriptId(),uid:String(t.getUniqueId()),backupId}));
  audit.appendRow([new Date().toISOString(),email,"sistema","V5","Activación controlada","CONFIRMADO","","","",""]);
  SpreadsheetApp.flush();p.setProperty("REE_V5_WRITE_ENABLED","SI");
  return {data:v5Load_(email,b),message:"Producción habilitada. Utiliza el administrador para las ediciones habituales."};
 }finally{lock.releaseLock()}
}
function adminV5Pause(){
 const email=requireAdmin_();v5Owner_(email);const lock=LockService.getScriptLock();lock.waitLock(10000);
 try{v5Props_().setProperty("REE_V5_WRITE_ENABLED","NO");return {data:v5Load_(email,prodBook_()),message:"Escritura y activador de producción pausados. No edites manualmente hasta restablecer la numeración."}}finally{lock.releaseLock()}
}
function reeV5ManualEdit_(e){
 if(!e||!e.range||!e.source)return;
 const reg=v5Reg_(),p=v5Props_();
 if(!reg||String(e.triggerUid||"")!==reg.uid||e.source.getId()!==reg.sheetId||reg.sheetId!==p.getProperty("REE_PROD_SHEET_ID")||p.getProperty("REE_V5_WRITE_ENABLED")!=="SI")return;
 if(String(Session.getEffectiveUser().getEmail()||"").trim().toLowerCase()!==reg.owner||e.range.getSheet().getName()!=="Agenda maestra")return;
 const lock=LockService.getScriptLock();lock.waitLock(10000);
 try{const b=prodBook_();if(!b||b.getId()!==e.source.getId()||!v5Gate_(b))return;let actor="Editor manual no identificado";try{const x=e.user?.getEmail();if(x)actor=x}catch(err){}v5AssignRows_(b,e.range.getRow(),e.range.getLastRow(),actor)}finally{lock.releaseLock()}
}
function adminV5RepairIds(){
 const email=requireAdmin_(),lock=LockService.getScriptLock();lock.waitLock(10000);
 try{const b=v5Writable_(prodBook_()),n=v5AssignRows_(b,5,303,email+" · revisión manual");return {data:v5Load_(email,b),message:n+" IDs pendientes asignados."}}finally{lock.releaseLock()}
}

function adminV5Save(kind,input,row,expected){
 const email=requireAdmin_(),lock=LockService.getScriptLock();lock.waitLock(10000);
 try{
  const b=v5Writable_(prodBook_());
  if(!["agenda","library"].includes(kind))throw Error("Sección inválida.");
  const s=v4Tab_(b,kind),keys=PROD[kind].keys,isNew=row===0;
  if(!isNew&&(!Number.isInteger(row)||row<5||row>V4.limits[kind]))throw Error("Fila fuera del rango seguro.");
  if(isNew&&expected)throw Error("Versión inválida para creación.");
  const target=isNew?v4FreeRow_(s,kind):row;
  const range=s.getRange(target,1,1,keys.length),before=range.getValues()[0],forms=range.getFormulas()[0],display=range.getDisplayValues()[0];
  if(isNew&&(before.some(x=>x!==""&&x!==null)||forms.some(Boolean)))throw Error("La fila libre cambió. Recarga y vuelve a guardar.");
  const current=isNew?null:v4Decode_(kind,target,before,forms,display);
  if(current&&(!current.title||current.version!==expected))throw Error("El registro cambió. Recarga antes de guardar.");
  const clean=v4Clean_(kind,input,current,v4Cal_(b));
  const counter=b.getSheetByName("_Control IDs").getRange("B2");let next=null;
  if(kind==="agenda"){if(isNew){next=v42NextForSheet_(s,counter);clean.id=next.id}else{if(!current.id)throw Error("Registro sin ID. Revisa IDs pendientes antes de editar.");clean.id=current.id}}
  const changed=keys.map((k,i)=>i).filter(i=>!forms[i]&&(isNew?String(clean[keys[i]]??"")!=="":String(clean[keys[i]]??"")!==String(current[keys[i]]??"")||(keys[i]==="year"&&typeof before[i]!=="string")));
  if(!changed.length)return {data:v5Load_(email,b),row:target,message:"Sin cambios."};
  changed.forEach(i=>v4CheckRule_(s.getRange(target,i+1),String(clean[keys[i]]??"")));
  if(v4Hash_(range.getValues()[0],range.getFormulas()[0])!==v4Hash_(before,forms))throw Error("La fila cambió durante la revisión. Recarga.");
  const audit=v5Audit_(b),ar=audit.getLastRow()+1,action=isNew?"Creación":"Edición";
  const from={},to={};changed.forEach(i=>{from[keys[i]]=display[i];to[keys[i]]=clean[keys[i]]??""});
  audit.getRange(ar,1,1,10).setValues([[new Date().toISOString(),email,kind,kind==="agenda"?clean.id:"Biblioteca fila "+target,action+" · "+clean.visibility,"PENDIENTE",target,changed.map(i=>keys[i]).join(", "),JSON.stringify(from),JSON.stringify(to)]]);
  SpreadsheetApp.flush();const completed=[];
  try{
   if(next){counter.setValue(next.number);SpreadsheetApp.flush()}
   const runs=v4Runs_(changed);
   runs.forEach(g=>{const rg=s.getRange(target,g[0]+1,1,g.length);completed.push(g);rg.setValues([g.map(i=>v4Value_(keys[i],String(clean[keys[i]]??"")))])});
   SpreadsheetApp.flush();
   if(range.getFormulas()[0].some((f,i)=>f!==forms[i]))throw Error("Se alteró una fórmula.");
   if(typeof range.getValues()[0][keys.indexOf("year")]!=="string")throw Error("El año comercial debe guardarse como texto.");
   const actual=v4Decode_(kind,target,range.getValues()[0],range.getFormulas()[0],range.getDisplayValues()[0]);
   if(changed.some(i=>String(actual[keys[i]]??"")!==String(clean[keys[i]]??"")))throw Error("El valor guardado no coincide con el solicitado.");
   audit.getRange(ar,6).setValue("CONFIRMADO");SpreadsheetApp.flush();
  }catch(err){
   v5Props_().setProperty("REE_V5_WRITE_ENABLED","NO");
   audit.getRange(ar,6).setValue("ERROR · REVISAR");SpreadsheetApp.flush();
   throw Error("Guardado no confirmado. Escritura pausada para revisar fila e historial. "+String(err.message||err));
  }
  return {data:v5Load_(email,b),row:target,message:"Guardado en Agenda maestra real."};
 }finally{lock.releaseLock()}
}

function adminV5Preview(kind,input,row,expected){
 requireAdmin_();const b=v5Real_(prodBook_());
 const current=row?v4Records_(b,kind).find(r=>r.row===row):null;
 if(row&&(!current||current.version!==expected))throw Error("El registro cambió. Recarga.");
 const r=v4Clean_(kind,input,current,v4Cal_(b));
 const card=kind==="agenda"?reeTarjeta_({...r,id:current?.id||"PREVIEW",start:isoDisplay_(r.start),end:isoDisplay_(r.end)}):reeRecurso_({...r,line:r.line==="Línea 1"?"1":"2"});
 return {kind,html:card,css:PUBLIC_CSS};
}

function v5AssignRows_(b,start,end,actor){
 // Caller MUST hold this project's ScriptLock (also used by adminV4Save).
 v5Writable_(b);
 const s=v4Tab_(b,"agenda"),counter=b.getSheetByName("_Control IDs")?.getRange("B2");
 if(!counter)throw Error("Falta control de IDs real.");
 const first=Math.max(5,start),last=Math.min(end,V4.limits.agenda,s.getMaxRows());
 if(last<first)return 0;
 let count=0;
 for(let row=first;row<=last;row++){
  const range=s.getRange(row,1,1,7),v=range.getValues()[0],f=range.getFormulas()[0];
  if(!v42Eligible_(v,f))continue;
  const next=v42NextForSheet_(s,counter),audit=v5Audit_(b),ar=audit.getLastRow()+1;
  const from={id:"",year:String(v[1]??"")},to={id:next.id,year:String(v[1]??"").trim()};
  // If a user has changed this row meanwhile, do not assign the old snapshot.
  const current=range.getValues()[0],cf=range.getFormulas()[0];
  if(v4Hash_(v,f)!==v4Hash_(current,cf))continue;
  audit.getRange(ar,1,1,10).setValues([[new Date().toISOString(),textCell_(actor),"agenda",next.id,"Asignación ID manual","PENDIENTE",row,"id"+(typeof v[1]==="number"&&!f[1]?", year":""),JSON.stringify(from),JSON.stringify(to)]]);
  SpreadsheetApp.flush();
  try{
   // Reserve the number first. A failure may leave a gap but must never reuse an ID.
   counter.setValue(next.number);SpreadsheetApp.flush();
   if(v4Hash_(range.getValues()[0],range.getFormulas()[0])!==v4Hash_(v,f))throw Error("La fila cambió durante la asignación. Revisa IDs pendientes.");
   if(typeof v[1]==="number"&&!f[1])s.getRange(row,2).setValue("'"+String(v[1]));
   s.getRange(row,1).setValue(next.id);
   SpreadsheetApp.flush();
   if(String(s.getRange(row,1).getValue())!==next.id)throw Error("No se pudo verificar el ID asignado.");
   if(!f[1]&&typeof v[1]==="number"&&typeof s.getRange(row,2).getValue()!=="string")throw Error("Revisar el tipo de año comercial.");
   audit.getRange(ar,6).setValue("CONFIRMADO");SpreadsheetApp.flush();count++;
  }catch(err){
   // No rollback of manual content: the user may still be editing. Preserve the counter.
   audit.getRange(ar,6).setValue("ERROR · REVISAR");SpreadsheetApp.flush();throw err;
  }
 }
 return count;
}
