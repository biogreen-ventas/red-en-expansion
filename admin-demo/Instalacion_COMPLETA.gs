/** Red en Expansión – DEMO aislada. No usa SpreadsheetApp ni datos reales. */
const SCHEMA = {
  "agenda": [
    [
      "year",
      "Año comercial",
      "select",
      [
        "2026",
        "2027",
        "2028"
      ],
      true
    ],
    [
      "cycle",
      "Ciclo",
      "select",
      [
        "C1",
        "C2",
        "C3",
        "C4",
        "C5",
        "C6",
        "C7",
        "C8",
        "C9",
        "C10",
        "C11",
        "C12",
        "C13",
        "C14",
        "C15",
        "C16",
        "C17"
      ],
      true
    ],
    [
      "start",
      "Fecha inicio",
      "date",
      null,
      true
    ],
    [
      "end",
      "Fecha término",
      "date"
    ],
    [
      "city",
      "Ciudad / modalidad",
      "text",
      null,
      true
    ],
    [
      "title",
      "Actividad",
      "text",
      null,
      true
    ],
    [
      "category",
      "Línea / tipo",
      "text",
      null,
      true
    ],
    [
      "startTime",
      "Hora inicio",
      "time"
    ],
    [
      "endTime",
      "Hora término",
      "time"
    ],
    [
      "audience",
      "Público",
      "select",
      [
        "Toda la red",
        "Liderazgos",
        "Red e invitados",
        "Por confirmar"
      ],
      true
    ],
    [
      "summary",
      "Descripción para la red",
      "textarea",
      null,
      true
    ],
    [
      "capacity",
      "Cupos",
      "number"
    ],
    [
      "status",
      "Estado inscripción",
      "select",
      [
        "Abiertas",
        "Pendiente habilitación",
        "Próximamente",
        "Cupos agotados",
        "Cerradas",
        "Realizada"
      ],
      true
    ],
    [
      "formUrl",
      "Link de inscripción",
      "url"
    ],
    [
      "visibility",
      "Visibilidad",
      "select",
      [
        "Oculto",
        "Visible",
        "Histórico"
      ],
      true
    ],
    [
      "owner",
      "Responsable",
      "text"
    ],
    [
      "notes",
      "Notas internas",
      "textarea"
    ],
    [
      "source",
      "Fuente / referencia",
      "text"
    ],
    [
      "imageUrl",
      "Imagen de portada (URL)",
      "url"
    ],
    [
      "modality",
      "Modalidad",
      "select",
      [
        "Presencial",
        "Virtual",
        "Mixta"
      ],
      true
    ],
    [
      "detail",
      "Detalle público · ¿Qué encontrarás?",
      "textarea"
    ],
    [
      "capacityText",
      "Cupos visibles · texto público",
      "text"
    ],
    [
      "footerText",
      "Mensaje destacado · pie",
      "text"
    ],
    [
      "participation",
      "Tipo de participación",
      "select",
      [
        "Con inscripción",
        "Acceso directo",
        "Solo informativa"
      ],
      true
    ],
    [
      "accessUrl",
      "Enlace de acceso directo",
      "url"
    ],
    [
      "buttonText",
      "Texto del botón público",
      "text"
    ],
    [
      "badgeText",
      "Texto de estado en portada",
      "text"
    ],
    [
      "pendingText",
      "Mensaje cuando no hay enlace",
      "text"
    ],
    [
      "location",
      "Ubicación / enlace de conexión",
      "text"
    ]
  ],
  "library": [
    [
      "year",
      "Año comercial",
      "select",
      [
        "2026",
        "2027",
        "2028"
      ],
      true
    ],
    [
      "cycle",
      "Ciclo",
      "select",
      [
        "C1",
        "C2",
        "C3",
        "C4",
        "C5",
        "C6",
        "C7",
        "C8",
        "C9",
        "C10",
        "C11",
        "C12",
        "C13",
        "C14",
        "C15",
        "C16",
        "C17"
      ],
      true
    ],
    [
      "line",
      "Línea",
      "select",
      [
        "Línea 1",
        "Línea 2"
      ],
      true
    ],
    [
      "title",
      "Título del material",
      "text",
      null,
      true
    ],
    [
      "type",
      "Tipo",
      "text",
      null,
      true
    ],
    [
      "audience",
      "Público",
      "select",
      [
        "Toda la red",
        "Liderazgos",
        "Red e invitados",
        "Por confirmar"
      ],
      true
    ],
    [
      "description",
      "Descripción",
      "textarea"
    ],
    [
      "url",
      "Enlace Drive",
      "url",
      null,
      true
    ],
    [
      "validation",
      "Estado de validación",
      "select",
      [
        "Pendiente",
        "Validado para la red"
      ],
      true
    ],
    [
      "visibility",
      "Visibilidad",
      "select",
      [
        "No publicar",
        "Publicar"
      ],
      true
    ],
    [
      "notes",
      "Observaciones internas",
      "textarea"
    ]
  ]
};

function requireAdmin_(){
 const active=String(Session.getActiveUser().getEmail()||"").trim().toLowerCase();
 const effective=String(Session.getEffectiveUser().getEmail()||"").trim().toLowerCase();
 const allowed=String(PropertiesService.getScriptProperties().getProperty("REE_ADMIN_EMAILS")||"").split(/[,;\n]/).map(x=>x.trim().toLowerCase()).filter(Boolean);
 if(!active||active!==effective||!allowed.includes(active))throw new Error("Acceso no autorizado. Usa una cuenta habilitada.");
 return active;
}

function doGet(){
 try{requireAdmin_();return HtmlService.createHtmlOutput("<!doctype html><html lang=\"es-CL\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Red en Expansión · Administración</title><style>\n*{box-sizing:border-box}body{margin:0;background:#f5f7f3;color:#20392d;font:15px/1.5 system-ui,sans-serif}header{background:#285b43;color:#fff;padding:24px 5vw}header h1{margin:0;font-size:25px}header p{margin:4px 0 0;color:#dcebe0}main{max-width:1200px;margin:auto;padding:24px}h2{font-size:19px;margin:0 0 14px}.banner{background:#fff9e9;border:1px solid #ddc68d;border-radius:8px;padding:12px;margin-bottom:14px}.toolbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0}.layout{display:grid;grid-template-columns:minmax(240px,1fr) minmax(0,1.8fr);gap:16px}.panel{background:#fff;border:1px solid #d9e2da;border-radius:12px;padding:18px}.fields{display:grid;grid-template-columns:1fr 1fr;gap:12px}button,input,select,textarea{font:inherit}button{cursor:pointer;color:#285b43;background:white;border:1px solid #d9e2da;border-radius:8px;padding:9px 13px;font-weight:650}button.primary,button.active{background:#285b43;color:#fff}button:disabled{opacity:.5;cursor:default}.record{width:100%;text-align:left;margin-bottom:8px}.record small{display:block;color:#61736a;font-weight:400}label{display:block;font-size:13px;font-weight:650}label span{display:block;margin-bottom:5px}input,select,textarea{display:block;width:100%;border:1px solid #d9e2da;border-radius:6px;padding:9px;color:#20392d;background:#fff}textarea{min-height:74px;resize:vertical}.wide{grid-column:1/-1}.preview{white-space:pre-wrap;overflow-wrap:anywhere;background:#f5f7f3;border-radius:8px;padding:14px}.muted{font-size:13px;color:#61736a}.error{color:#a32d24}#message{min-height:24px}[hidden]{display:none!important}@media(max-width:760px){.layout{grid-template-columns:1fr}main{padding:14px}}@media(max-width:460px){.fields{grid-template-columns:1fr}}</style></head><body><header><h1>Red en Expansión</h1><p>Administración · Biogreen Chile</p></header><main><div class=\"banner\"><strong>Entorno de prueba.</strong> Datos ficticios guardados por cuenta. No modifica la Agenda maestra ni publica en la red.</div><div id=\"message\" role=\"status\">Validando acceso…</div><div id=\"app\" hidden><div class=\"muted\" id=\"identity\"></div><div class=\"toolbar\"><button id=\"agenda\">Agenda</button><button id=\"library\">Biblioteca</button><button id=\"reload\">Recargar</button></div><div class=\"layout\"><section class=\"panel\"><h2 id=\"listTitle\">Actividades</h2><input id=\"search\" type=\"search\" placeholder=\"Buscar título, ciclo o estado\"><div class=\"toolbar\"><button class=\"primary\" id=\"new\">Nuevo registro</button></div><div id=\"records\"></div></section><section class=\"panel\"><h2 id=\"editorTitle\">Nuevo registro</h2><form id=\"form\"><div class=\"fields\" id=\"fields\"></div><div class=\"toolbar\"><button id=\"save\" class=\"primary\" type=\"submit\">Guardar prueba</button><button id=\"duplicate\" type=\"button\">Duplicar</button><button id=\"previewButton\" type=\"button\">Previsualizar</button></div></form><div id=\"preview\" class=\"preview\" hidden></div></section></div></div></main><script>\n'use strict';\nconst $=id=>document.getElementById(id);let schema,state,kind='agenda',id='',busy=false;\nfunction message(s,error=false){$('message').textContent=s;$('message').classList.toggle('error',error)}\nfunction lock(v){busy=v;['save','new','duplicate','reload','agenda','library','previewButton'].forEach(k=>$(k).disabled=v)}\nfunction load(){lock(true);google.script.run.withSuccessHandler(data=>{schema=data.schema;state=data.state;$('identity').textContent='Sesión autorizada · '+data.email;$('app').hidden=false;lock(false);switchKind(kind);message('Entorno de prueba disponible.');}).withFailureHandler(e=>{lock(false);$('app').hidden=true;message(e.message||'No fue posible validar el acceso.',true)}).adminLoad()}\nfunction switchKind(k){kind=k;$('agenda').classList.toggle('active',k==='agenda');$('library').classList.toggle('active',k==='library');$('listTitle').textContent=k==='agenda'?'Actividades':'Materiales';$('search').value='';renderList();edit({})}\nfunction renderList(){const root=$('records');root.replaceChildren();const q=$('search').value.toLowerCase();const rows=state[kind].filter(r=>[r.title,r.cycle,r.status,r.visibility].join(' ').toLowerCase().includes(q));if(!rows.length){root.textContent='No hay registros que coincidan.';return}rows.forEach(r=>{const b=document.createElement('button');b.type='button';b.className='record';b.textContent=r.title;const m=document.createElement('small');m.textContent=[r.cycle,r.visibility,r.start||r.type].filter(Boolean).join(' · ');b.append(m);b.onclick=()=>{if(!busy)edit(r)};root.append(b)})}\nfunction edit(r){id=r.id||'';$('editorTitle').textContent=id?'Editar registro':'Nuevo registro';$('fields').replaceChildren();$('preview').hidden=true;$('duplicate').hidden=!id;schema[kind].forEach(([key,label,type,options,required])=>{const l=document.createElement('label'),s=document.createElement('span');s.textContent=label+(required?' *':'');l.append(s);const el=document.createElement(options?'select':type==='textarea'?'textarea':'input');el.name=key;el.required=!!required;if(options){const blank=document.createElement('option');blank.value='';blank.textContent='Seleccionar';el.append(blank);options.forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;el.append(o)})}else if(type!=='textarea'){el.type=type;if(type==='number'){el.min=0;el.step=1}}el.value=r[key]??(key==='visibility'?(kind==='agenda'?'Oculto':'No publicar'):'');if(type==='textarea')l.className='wide';l.append(el);$('fields').append(l)})}\nfunction data(){return Object.fromEntries(new FormData($('form')).entries())}\nfunction preview(){const r=data();$('preview').hidden=false;const t=kind==='agenda'?[r.title,[r.start,r.startTime,r.city,r.modality].filter(Boolean).join(' · '),r.audience,r.summary,r.detail,r.capacityText,r.footerText,r.badgeText||r.status,r.buttonText||'Acceso según configuración']:[r.title,[r.cycle,r.line,r.type].join(' · '),r.description];$('preview').textContent='VISTA PREVIA SIMPLIFICADA · NO PUBLICADA\\n\\n'+t.filter(Boolean).join('\\n\\n')}\n$('form').onsubmit=e=>{e.preventDefault();if(busy)return;const input={...data(),id};lock(true);message('Guardando…');google.script.run.withSuccessHandler(s=>{state=s;lock(false);renderList();edit({});message('Registro de prueba guardado. El portal público no cambió.')}).withFailureHandler(e=>{lock(false);message(e.message||'No se guardó.',true)}).adminSave(kind,input,state.version)};\n$('agenda').onclick=()=>switchKind('agenda');$('library').onclick=()=>switchKind('library');$('search').oninput=renderList;$('new').onclick=()=>edit({});$('reload').onclick=load;$('previewButton').onclick=preview;$('duplicate').onclick=()=>{const r=data();r.title+=' (copia)';r.visibility=kind==='agenda'?'Oculto':'No publicar';edit(r)};load();\n</script></body></html>").setTitle("Red en Expansión · Administración de prueba");}
 catch(e){return HtmlService.createHtmlOutput("<h2>Acceso restringido</h2><p>Usa una cuenta Google autorizada. Si el problema persiste, consulta a la administradora.</p>");}
}

function initialState_(){
 return {version:0,agenda:[{id:"DEMO-001",year:"2027",cycle:"C5",start:"2027-01-20",end:"2027-01-20",city:"Ciudad de ejemplo",title:"Taller de planificación (prueba)",category:"Línea 1",startTime:"18:00",endTime:"19:00",audience:"Toda la red",summary:"Actividad ficticia para probar el panel.",status:"Próximamente",visibility:"Oculto",modality:"Virtual",participation:"Solo informativa"}],library:[]};
}

function getState_(){const value=PropertiesService.getUserProperties().getProperty("REE_DEMO_V1");return value?JSON.parse(value):initialState_();}

function adminLoad(){const email=requireAdmin_();return {email,schema:SCHEMA,state:getState_(),mode:"DEMO"};}

function cleanRecord_(kind,input){
 if(!Object.prototype.hasOwnProperty.call(SCHEMA,kind)||!input||typeof input!=="object")throw Error("Registro inválido.");
 const out={};
 SCHEMA[kind].forEach(([key,label,type,options,required])=>{
   const value=String(input[key]??"").trim();
   if(value.length>(type==="textarea"?1200:500))throw Error(label+": texto demasiado largo.");
   if(required&&!value)throw Error("Completa "+label+".");
   if(value&&options&&!options.includes(value))throw Error(label+": opción no válida.");
   if(value&&type==="url"&&!/^https:\/\/[^\s]+$/i.test(value))throw Error(label+": utiliza un enlace HTTPS.");
   if(value&&type==="date"&&(!/^\d{4}-\d{2}-\d{2}$/.test(value)||!Number.isFinite(Date.parse(value))||new Date(value).toISOString().slice(0,10)!==value))throw Error(label+": fecha inválida.");
   if(value&&type==="time"&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(value))throw Error(label+": hora inválida.");
   if(value&&type==="number"&&(!/^\d+$/.test(value)||Number(value)>100000))throw Error(label+": número inválido.");
   out[key]=value;
 });
 if(kind==="agenda"){
   if(out.end&&out.end<out.start)throw Error("La fecha término no puede ser anterior al inicio.");
   if(out.startTime&&out.endTime&&(!out.end||out.end===out.start)&&out.endTime<=out.startTime)throw Error("La hora término debe ser posterior al inicio.");
   if(out.visibility==="Visible"&&out.status==="Abiertas"&&out.participation==="Con inscripción"&&!out.formUrl)throw Error("Falta enlace de inscripción.");
   if(out.visibility==="Visible"&&out.participation==="Acceso directo"&&!out.accessUrl&&!/^https:\/\//i.test(out.location))throw Error("Falta enlace de acceso directo.");
 }
 if(kind==="library"&&out.visibility==="Publicar"&&out.validation!=="Validado para la red")throw Error("Valida el material antes de publicar.");
 return out;
}

function adminSave(kind,input,expectedVersion){
 requireAdmin_();
 const record=cleanRecord_(kind,input),lock=LockService.getUserLock();
 lock.waitLock(5000);
 try{
   const state=getState_();if(state.version!==expectedVersion)throw Error("La información cambió en otra pestaña. Recarga antes de guardar.");
   const id=String(input.id||"");const index=id?state[kind].findIndex(r=>r.id===id):-1;
   if(id&&index<0)throw Error("El registro ya no existe.");
   record.id=id||("DEMO-"+Utilities.getUuid().slice(0,8));
   if(index>=0)state[kind][index]=record;else state[kind].push(record);
   state.version++;
   const value=JSON.stringify(state);if(Utilities.newBlob(value).getBytes().length>8000)throw Error("Límite del entorno de prueba alcanzado. No se guardaron cambios.");
   PropertiesService.getUserProperties().setProperty("REE_DEMO_V1",value);
   return state;
 }finally{lock.releaseLock();}
}