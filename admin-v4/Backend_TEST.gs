/** V4 · Mutaciones exclusivamente sobre réplica TEST con marcador. */
const V4={"name":"Red en Expansión | V4 · ESTRUCTURA TEST","marker":"REE_ADMIN_V4_STRUCTURE_TEST_ONLY","property":"REE_V4_TEST_SHEET_ID","control":"Control V4 TEST","audit":"Historial V4 TEST","limits":{"agenda":303,"library":150},"cycleTabs":["C04-2027","C05-2027"]};
const V4_SCHEMA={"agenda":[["year","Año comercial","select",["2027","2028"],true],["cycle","Ciclo","select",["C1","C2","C3","C4","C5","C6","C7","C8","C9","C10","C11","C12","C13","C14","C15","C16","C17"],true],["start","Fecha inicio","date",null,true],["end","Fecha término","date"],["city","Ciudad / modalidad","select",["Viña del Mar","Santiago","Concepción","Antofagasta","Virtual","Otra"],true],["title","Actividad","text",null,true],["category","Línea / tipo","select",["Línea 1","Línea 2","Proyección comercial","Bioportunidad","Bienestar","Entrenamiento producto","Intervención territorial","Otra","Capacitación comercial","Desarrollo de liderazgo"],true],["startTime","Hora inicio","time"],["endTime","Hora término","time"],["audience","Público","select",["Toda la red","Liderazgos","Red e invitados","Por confirmar"],true],["summary","Descripción para la red","textarea",null,true],["capacity","Cupos","number"],["status","Estado inscripción","select",["Abiertas","Pendiente habilitación","Próximamente","Cupos agotados","Cerradas","Realizada","No aplica"],true],["formUrl","Link de inscripción","url"],["visibility","Visibilidad","select",["Oculto","Visible","Histórico"],true],["owner","Responsable","text"],["notes","Notas internas","textarea"],["source","Fuente / referencia","text"],["imageUrl","Imagen de portada (URL)","url"],["modality","Modalidad","select",["Presencial","Virtual","Mixta"],true],["detail","Detalle público · ¿Qué encontrarás?","textarea"],["capacityText","Cupos visibles · texto público","text"],["footerText","Mensaje destacado · pie","text"],["participation","Tipo de participación","select",["Con inscripción","Acceso directo","Solo informativa"],true],["accessUrl","Enlace de acceso directo","url"],["buttonText","Texto del botón público","select",["Conectarme por Zoom","Inscribirme"]],["badgeText","Texto de estado en portada","text"],["pendingText","Mensaje cuando no hay enlace","text"],["location","Ubicación / enlace de conexión","text"]],"library":[["year","Año comercial","select",["2027","2028"],true],["cycle","Ciclo","select",["C1","C2","C3","C4","C5","C6","C7","C8","C9","C10","C11","C12","C13","C14","C15","C16","C17"],true],["line","Línea","select",["Línea 1","Línea 2"],true],["title","Título del material","text",null,true],["type","Tipo","text",null,true],["audience","Público","select",["Toda la red","Liderazgos","Red e invitados","Por confirmar"],true],["description","Descripción","textarea"],["url","Enlace Drive","url",null,true],["validation","Estado de validación","select",["Pendiente versión pública","Validado para la red","Revisión pendiente"],true],["visibility","Visibilidad","select",["No publicar","Publicar"],true],["notes","Observaciones internas","textarea"]]};

function v4AssertDestination_(b){
 const p=PropertiesService.getScriptProperties(),id=b.getId();
 if(!id||id===p.getProperty("REE_PROD_SHEET_ID")||id===p.getProperty("REE_TEST_SHEET_ID")||b.getName()!==V4.name||b.getSheetByName(V4.control)?.getRange("A1").getDisplayValue()!==V4.marker)throw Error("El destino no es la copia V4 TEST. Operación bloqueada.");
 return b;
}

function v4Book_(){
 const p=PropertiesService.getScriptProperties(),id=p.getProperty(V4.property);
 if(!id)return null;
 if(id===p.getProperty("REE_PROD_SHEET_ID")||id===p.getProperty("REE_TEST_SHEET_ID"))throw Error("Identificador TEST no válido.");
 return v4AssertDestination_(SpreadsheetApp.openById(id));
}

function v4Tab_(b,k){
 const d=PROD[k];if(!d)throw Error("Sección inválida.");
 const s=b.getSheetByName(d.tab);if(!s||s.getRange(4,1,1,d.headers.length).getDisplayValues()[0].join("\u001f")!==d.headers.join("\u001f"))throw Error("Estructura TEST incompatible: "+d.tab+".");
 return s;
}

function v4Cal_(b){
 const s=v4Tab_(b,"calendar"),n=s.getLastRow()-4;
 if(n<1||n>100)throw Error("Calendario TEST incompleto.");
 const raw=s.getRange(5,1,n,6).getDisplayValues().filter(r=>r[0]&&r[1]);
 const verified=raw.filter(r=>r[5]==="Verificado").map(r=>({year:r[0],cycle:r[1],start:prodIso_(r[2]),end:prodIso_(r[3])})).sort((a,b)=>a.start.localeCompare(b.start));
 const seen=new Set();verified.forEach((r,i)=>{const key=r.year+"-"+r.cycle;if(!r.start||!r.end||r.start>r.end||seen.has(key)||(i&&r.start<=verified[i-1].end))throw Error("Calendario verificado inconsistente.");seen.add(key);});
 return {verified,all:raw.map(r=>({year:r[0],cycle:r[1],start:prodIso_(r[2]),end:prodIso_(r[3]),status:r[5]}))};
}

function v4Hash_(values,formulas){return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,JSON.stringify([values,formulas])))}

function v4Decode_(k,row,values,formulas,display){
 const keys=PROD[k].keys,r={row,version:v4Hash_(values,formulas),locked:[],rawDates:{}};
 keys.forEach((key,i)=>{
  let value=String(display[i]??"").trim();
  if(key==="start"||key==="end"){r.rawDates[key]=value;value=prodIso_(value)}
  if(key==="startTime"||key==="endTime")value=reeHora_(value);
  if(key==="capacity"&&typeof values[i]==="number")value=String(values[i]);
  r[key]=value;if(formulas[i])r.locked.push(key);
 });
 r.public=prodPublished_(k,r);return r;
}

function v4Records_(b,k){
 const s=v4Tab_(b,k),n=Math.max(0,s.getLastRow()-4);if(n>1000)throw Error("Demasiadas filas en TEST.");
 if(!n)return [];
 const range=s.getRange(5,1,n,PROD[k].keys.length),v=range.getValues(),f=range.getFormulas(),d=range.getDisplayValues();
 return d.map((r,i)=>v4Decode_(k,i+5,v[i],f[i],r)).filter(r=>k==="agenda"?!!(r.id||r.title):!!(r.title||r.url));
}

function v4Load_(email,b){
 if(!b)return {ready:false,email,mode:"TEST_V4"};
 const cal=v4Cal_(b),agenda=v4Records_(b,"agenda"),library=v4Records_(b,"library");
 return {ready:true,email,mode:"TEST_V4",schema:V4_SCHEMA,calendar:cal.verified,calendarAll:cal.all,state:{agenda,library},sheetUrl:b.getUrl(),counter:Number(b.getSheetByName("_Control IDs").getRange("B2").getValue()),formulaCount:agenda.reduce((n,r)=>n+r.locked.length,0)};
}

function adminV4Load(){const email=requireAdmin_();return v4Load_(email,v4Book_())}

function v4RestoreFormulas_(s,formulas,startRow){
 formulas.forEach((r,i)=>r.forEach((f,j)=>{if(f)s.getRange(startRow+i,j+1).setFormula(f)}));
}

function v4DateSerial_(s){if(!assertIso_(s))throw Error("Fecha inválida.");return Date.parse(s+"T00:00:00Z")/86400000+25569}

function v4Value_(key,value){
 if(value==="")return "";
 if(key==="start"||key==="end")return v4DateSerial_(value);
 if(key==="capacity")return Number(value);
 return textCell_(value);
}

function v4Seed_(s,k,row,record,formulas){
 const keys=PROD[k].keys;
 const out=keys.map((key,i)=>formulas?.[i]||v4Value_(key,String(record[key]??"")));
 s.getRange(row,1,1,out.length).setValues([out]);
}

function v4CopyTab_(src,dest,name){
 const original=src.getSheetByName(name);if(!original)throw Error("Falta pestaña "+name);
 const copied=original.copyTo(dest);copied.setName(name);if(copied.isSheetHidden())copied.showSheet();return copied;
}

function setupAdminV4(){
 const email=requireAdmin_(),lock=LockService.getScriptLock();lock.waitLock(10000);
 try{
  const existing=v4Book_();if(existing)return v4Load_(email,existing);
  const source=prodBook_();if(!source)throw Error("Primero configura la Agenda maestra real.");
  const b=SpreadsheetApp.create(V4.name);if(b.getId()===source.getId())throw Error("Destino incorrecto.");
  b.setSpreadsheetLocale("es_CL");b.setSpreadsheetTimeZone("America/Santiago");
  const control=b.getSheets()[0];control.setName(V4.control);control.getRange("A1:A4").setValues([[V4.marker],["SOLO PRUEBAS. NO ES LA AGENDA REAL."],["Se copiaron estructura, validaciones, calendario y fórmulas. Las actividades y materiales son ficticios."],["No compartir ni conectar al portal público."]]);control.setColumnWidth(1,750);
  v4AssertDestination_(b);
  v4CopyTab_(source,b,"Listas");v4CopyTab_(source,b,"Calendario ciclos");
  const original=source.getSheetByName("Agenda maestra"),range=original.getRange(5,1,Math.max(1,original.getLastRow()-4),30),forms=range.getFormulas(),shown=range.getDisplayValues();
  const a=v4CopyTab_(source,b,"Agenda maestra");
  // Clear copied content and notes immediately. No original event record remains.
  a.getRange(5,1,a.getMaxRows()-4,30).clearContent().clearNote();
  const lib=v4CopyTab_(source,b,"Biblioteca");lib.getRange(5,1,lib.getMaxRows()-4,lib.getMaxColumns()).clearContent().clearNote();
  const idTab=b.insertSheet("_Control IDs");const sourceId=source.getSheetByName("_Control IDs");
  const sourceCounter=Number(sourceId.getRange("B2").getValue());if(!Number.isInteger(sourceCounter)||sourceCounter<0)throw Error("Contador de origen no válido.");
  idTab.getRange("A1:B3").setValues([["Parámetro","Valor"],["Último número asignado",sourceCounter],["Regla","Contador aislado TEST V4"]]);idTab.hideSheet();
  const audit=b.insertSheet(V4.audit);audit.getRange(1,1,1,10).setValues([["Fecha UTC","Usuario","Sección","Registro","Acción","Estado","Fila","Campos modificados","Antes (JSON)","Después (JSON)"]]).setBackground("#285b43").setFontColor("#ffffff").setFontWeight("bold");audit.setFrozenRows(1);
  let seq=0;
  const fixture={year:"2027",cycle:"C4",start:"2026-12-15",end:"2026-12-15",city:"Virtual",title:"Actividad manual TEST V4",category:"Capacitación comercial",startTime:"18:00",endTime:"19:00",audience:"Toda la red",summary:"Registro ficticio para probar edición y publicación.",status:"No aplica",visibility:"Oculto",modality:"Virtual",participation:"Solo informativa"};
  let firstRow=5;while(forms[firstRow-5]?.some(Boolean))firstRow++;
  v4Seed_(a,"agenda",firstRow,{...fixture,id:"RE-"+String(++seq).padStart(3,"0")});
  // Restore every original agenda formula, with only synthetic row content and the original cycle keys.
  forms.forEach((f,i)=>{
   if(!f.some(Boolean))return;
   if(f.some((v,j)=>v&&j!==3&&j!==4))throw Error("Fórmula nueva no prevista en Agenda; revisar la estructura antes de continuar.");
   const row=i+5;if(row>V4.limits.agenda)throw Error("Fila de fórmula fuera de rango TEST.");
   v4Seed_(a,"agenda",row,{...fixture,id:"RE-"+String(++seq).padStart(3,"0"),year:shown[i][1],cycle:shown[i][2],start:"",end:"",title:"Actividad con fecha calculada TEST · "+shown[i][2]+"-"+shown[i][1],summary:"Registro ficticio con las fórmulas de fecha originales."},f);
  });
  idTab.getRange("B2").setValue(Math.max(sourceCounter,seq));
  v4Seed_(lib,"library",5,{year:"2027",cycle:"C4",line:"Línea 1",title:"Material ficticio TEST V4",type:"PDF",audience:"Toda la red",description:"Contenido ficticio.",url:"https://example.com/material.pdf",validation:"Pendiente versión pública",visibility:"No publicar"});
  V4.cycleTabs.forEach(name=>{
    const orig=source.getSheetByName(name),f=orig.getRange(1,1,Math.max(orig.getLastRow(),9),30).getFormulas();
    const dest=v4CopyTab_(source,b,name);dest.getRange(9,1,dest.getMaxRows()-8,30).clearContent().clearNote();
    v4RestoreFormulas_(dest,f,1);
  });
  SpreadsheetApp.flush();
  const check=v4Load_(email,b);
  if(check.formulaCount!==forms.flat().filter(Boolean).length||!check.state.agenda.some(r=>r.locked.includes("start")&&r.start)||!check.state.agenda.some(r=>r.title===fixture.title))throw Error("La copia no conserva las fórmulas esperadas. No quedó habilitada.");
  const c4=b.getSheetByName("C04-2027");
  if(!c4.getRange("A9").getFormula()||!c4.getRange("A9:AD30").getDisplayValues().flat().includes(fixture.title))throw Error("La vista por ciclo no muestra los datos TEST. No quedó habilitada.");
  PropertiesService.getScriptProperties().setProperty(V4.property,b.getId());
  return check;
 }finally{lock.releaseLock()}
}

function v4Clean_(kind,input,current,calendar){
 if(!Object.prototype.hasOwnProperty.call(V4_SCHEMA,kind)||!input||typeof input!=="object")throw Error("Registro inválido.");
 const out={};
 V4_SCHEMA[kind].forEach(([key,label,type,opts,required])=>{
  let raw=Object.prototype.hasOwnProperty.call(input,key)?input[key]:current?.[key]??"";
  if(current?.locked.includes(key)){if(Object.prototype.hasOwnProperty.call(input,key)&&String(input[key]??"").trim()!==String(current[key]??""))throw Error(label+": es una fórmula y no se puede editar.");raw=current[key]}
  const value=String(raw??"").trim();
  if(value.length>(type==="textarea"?1200:500))throw Error(label+": texto demasiado largo.");
  const derived=kind==="agenda"&&["year","cycle"].includes(key);
  const pendingDate=kind==="agenda"&&key==="start"&&current?.locked.includes("start")&&!current.start;
  if(required&&!value&&!derived&&!pendingDate)throw Error("Completa "+label+".");
  if(value&&opts&&!opts.includes(value)&&value!==current?.[key]&&!derived)throw Error(label+": opción no válida.");
  if(value&&type==="url"&&!reeUrl_(value))throw Error(label+": utiliza un enlace HTTPS.");
  if(value&&type==="date"&&!assertIso_(value))throw Error(label+": fecha inválida.");
  if(value&&type==="time"&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(value))throw Error(label+": hora inválida.");
  if(value&&type==="number"&&(!/^\d+$/.test(value)||Number(value)>100000))throw Error(label+": número inválido.");
  out[key]=value;
 });
 if(kind==="agenda"){
  if(out.start){const hit=deriveCycle_(out.start,calendar.verified);
    if(current?.locked.includes("start")&&(current.year!==hit.year||current.cycle!==hit.cycle))throw Error("La fecha calculada y el ciclo guardado no coinciden. Revisa el calendario.");
    out.year=hit.year;out.cycle=hit.cycle;
  }else{if(!current?.locked.includes("start"))throw Error("Completa Fecha inicio.");out.year=current.year;out.cycle=current.cycle;if(out.visibility!=="Oculto")throw Error("No se puede publicar una actividad sin fecha oficial.")}
  if(out.end&&out.start&&out.end<out.start)throw Error("Fecha término anterior a inicio.");
  if(out.startTime&&out.endTime&&(!out.end||out.end===out.start)&&out.endTime<=out.startTime)throw Error("Hora término anterior a inicio.");
  if(out.visibility==="Visible"&&out.participation==="Con inscripción"&&out.status==="Abiertas"&&!reeUrl_(out.formUrl))throw Error("Falta enlace de inscripción.");
  if(out.visibility==="Visible"&&out.participation==="Acceso directo"&&!reeUrl_(out.accessUrl)&&!reeUrl_(out.location))throw Error("Falta enlace de acceso directo.");
 }else{
   if(!calendar.all.some(c=>c.year===out.year&&c.cycle===out.cycle))throw Error("El ciclo no existe en el calendario.");
   if(out.visibility==="Publicar"&&out.validation!=="Validado para la red")throw Error("Valida el material antes de publicar.");
 }
 return out;
}

function v4NextId_(counter,ids){
 if(!Number.isInteger(counter)||counter<0)throw Error("Contador de IDs inválido.");
 const max=ids.reduce((n,id)=>{const m=String(id||"").match(/^RE-(\d+)$/);return m?Math.max(n,Number(m[1])):n},counter);
 if(!Number.isSafeInteger(max)||max>=99999999)throw Error("Contador fuera de rango.");
 return {number:max+1,id:"RE-"+String(max+1).padStart(3,"0")};
}

function v4FreeRow_(s,kind){
 const max=Math.min(V4.limits[kind],s.getMaxRows()),r=s.getRange(5,1,max-4,PROD[kind].keys.length),v=r.getValues(),f=r.getFormulas();
 const i=v.findIndex((row,j)=>row.every(x=>x===""||x===null)&&f[j].every(x=>!x));
 if(i<0)throw Error("No hay fila disponible dentro del rango público. No se guardó.");
 return i+5;
}

function v4CheckRule_(cell,value){
 if(value==="")return;
 const rule=cell.getDataValidation();if(!rule||rule.getAllowInvalid())return;
 const type=rule.getCriteriaType(),args=rule.getCriteriaValues(),C=SpreadsheetApp.DataValidationCriteria;
 if(type===C.VALUE_IN_LIST||type===C.VALUE_IN_RANGE){const vals=type===C.VALUE_IN_LIST?args[0]:args[0].getDisplayValues().flat();if(!vals.map(String).includes(String(value)))throw Error("Valor no permitido por la validación de la planilla: "+cell.getA1Notation());}
}

function v4Runs_(indices){
 const groups=[];indices.forEach(i=>{const last=groups[groups.length-1];if(last&&last[last.length-1]===i-1)last.push(i);else groups.push([i])});return groups;
}

function adminV4Save(kind,input,row,expected){
 const email=requireAdmin_(),lock=LockService.getScriptLock();lock.waitLock(10000);
 try{
  const b=v4Book_();if(!b)throw Error("Crea la copia TEST primero.");
  if(!["agenda","library"].includes(kind))throw Error("Sección inválida.");
  const s=v4Tab_(b,kind),keys=PROD[kind].keys,isNew=row===0;
  if(!isNew&&(!Number.isInteger(row)||row<5||row>V4.limits[kind]))throw Error("Fila fuera del rango seguro.");
  if(isNew&&expected)throw Error("Versión inválida para creación.");
  const target=isNew?v4FreeRow_(s,kind):row;
  const range=s.getRange(target,1,1,keys.length),before=range.getValues()[0],forms=range.getFormulas()[0],display=range.getDisplayValues()[0];
  const current=isNew?null:v4Decode_(kind,target,before,forms,display);
  if(current&&(!current.title||current.version!==expected))throw Error("El registro cambió. Recarga antes de guardar.");
  const clean=v4Clean_(kind,input,current,v4Cal_(b));
  const counter=b.getSheetByName("_Control IDs").getRange("B2");let next=null;
  if(kind==="agenda"){if(isNew){next=v4NextId_(Number(counter.getValue()),v4Records_(b,"agenda").map(r=>r.id));clean.id=next.id}else clean.id=current.id}
  const changed=keys.map((k,i)=>i).filter(i=>!forms[i]&&(isNew?String(clean[keys[i]]??"")!=="":String(clean[keys[i]]??"")!==String(current[keys[i]]??"")));
  if(!changed.length)return {data:v4Load_(email,b),row:target,message:"Sin cambios."};
  changed.forEach(i=>v4CheckRule_(s.getRange(target,i+1),String(clean[keys[i]]??"")));
  if(v4Hash_(range.getValues()[0],range.getFormulas()[0])!==v4Hash_(before,forms))throw Error("La fila cambió durante la revisión. Recarga.");
  const audit=b.getSheetByName(V4.audit),ar=audit.getLastRow()+1,action=isNew?"Creación":"Edición";
  const from={},to={};changed.forEach(i=>{from[keys[i]]=display[i];to[keys[i]]=clean[keys[i]]??""});
  audit.getRange(ar,1,1,10).setValues([[new Date().toISOString(),email,kind,kind==="agenda"?clean.id:"Biblioteca fila "+target,action+" · "+clean.visibility,"PENDIENTE",target,changed.map(i=>keys[i]).join(", "),JSON.stringify(from),JSON.stringify(to)]]);
  SpreadsheetApp.flush();const completed=[];
  try{
   if(next){counter.setValue(next.number);SpreadsheetApp.flush()}
   const runs=v4Runs_(changed);
   runs.forEach(g=>{const rg=s.getRange(target,g[0]+1,1,g.length);completed.push(g);rg.setValues([g.map(i=>v4Value_(keys[i],String(clean[keys[i]]??"")))])});
   SpreadsheetApp.flush();
   if(range.getFormulas()[0].some((f,i)=>f!==forms[i]))throw Error("Se alteró una fórmula.");
   const actual=v4Decode_(kind,target,range.getValues()[0],range.getFormulas()[0],range.getDisplayValues()[0]);
   if(changed.some(i=>String(actual[keys[i]]??"")!==String(clean[keys[i]]??"")))throw Error("El valor guardado no coincide con el solicitado.");
   audit.getRange(ar,6).setValue("CONFIRMADO");SpreadsheetApp.flush();
  }catch(err){
   let restored=true;
   try{completed.forEach(g=>s.getRange(target,g[0]+1,1,g.length).setValues([g.map(i=>typeof before[i]==="string"?textCell_(before[i]):before[i])]));SpreadsheetApp.flush();restored=v4Hash_(range.getValues()[0],range.getFormulas()[0])===v4Hash_(before,forms)}catch(e){restored=false}
   audit.getRange(ar,6).setValue(restored?"ERROR REVERTIDO":"ERROR · REVISAR");SpreadsheetApp.flush();
   throw Error("No se confirmó el guardado TEST. "+(restored?"Se restauró la fila. ":"Revisa el historial antes de continuar. ")+String(err.message||err));
  }
  return {data:v4Load_(email,b),row:target,message:"Guardado en copia TEST. Producción intacta."};
 }finally{lock.releaseLock()}
}

function adminV4Preview(kind,input,row,expected){
 requireAdmin_();const b=v4Book_();if(!b)throw Error("Crea la copia TEST primero.");
 const current=row?v4Records_(b,kind).find(r=>r.row===row):null;
 if(row&&(!current||current.version!==expected))throw Error("El registro cambió. Recarga.");
 const r=v4Clean_(kind,input,current,v4Cal_(b));
 const card=kind==="agenda"?reeTarjeta_({...r,id:current?.id||"PREVIEW",start:isoDisplay_(r.start),end:isoDisplay_(r.end)}):reeRecurso_({...r,line:r.line==="Línea 1"?"1":"2"});
 return {kind,html:card,css:PUBLIC_CSS};
}
