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
 try{requireAdmin_();return HtmlService.createHtmlOutputFromFile("Admin").setTitle("Red en Expansión · Administración de prueba");}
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