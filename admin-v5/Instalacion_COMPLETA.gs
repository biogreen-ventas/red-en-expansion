/** REE admin V2: entorno exclusivamente TEST, sin conexión a producción. */
const CONFIG = {"name":"Red en Expansión | Administración TEST V2","marker":"REE_ADMIN_TEST_V2_ONLY","maxRows":500};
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
const PUBLIC_CSS = "\n:root{--green:#114e3d;--deep:#103c35;--teal:#146b64;--leaf:#bfd96f;--ink:#1a4035;--muted:#63786e;--line:#dce9df;--surface:#fff;--bg:#f6f8f5;--soft:#edf4ee}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.5 Arial,Helvetica,sans-serif}a{color:inherit;text-decoration:none}button,select,input{font:inherit}button{cursor:pointer}.topline{height:5px;background:linear-gradient(90deg,#178348,#b9db70)}.wrap{width:min(1200px,calc(100% - 50px));margin:auto}.site-header{position:sticky;top:0;z-index:20;background:#ffffffed;border-bottom:1px solid #dae5dd;backdrop-filter:blur(12px)}.navrow{display:flex;justify-content:space-between;align-items:center;gap:25px;min-height:90px}.brand{display:flex;align-items:center;gap:16px}.brand img{object-fit:contain}.brand .biogreen{width:152px;max-height:60px}.brand .red{width:147px;max-height:63px}.brand i{height:30px;width:1px;background:#d4dfd4}.nav{display:flex;gap:6px}.nav a{padding:11px 13px;border-radius:9px;font-size:13px;font-weight:700;color:#456659}.nav a:hover,.nav a:focus-visible{background:#edf6ed;outline:none}.hero{position:relative;isolation:isolate;overflow:hidden;background:linear-gradient(110deg,#0d4237,#0d675f);color:white}.hero:before,.hero:after{content:\"\";position:absolute;border-radius:50%;background:#ffffff0a;z-index:-1}.hero:before{width:700px;height:700px;right:-180px;top:-390px}.hero:after{width:410px;height:410px;right:130px;bottom:-295px}.hero-grid{display:grid;grid-template-columns:1.35fr .65fr;gap:35px;padding:62px 0 70px;align-items:center}.kicker{font-size:12px;color:#d4e9ab;letter-spacing:1.8px;font-weight:800}.hero h1{font-size:clamp(46px,5vw,67px);letter-spacing:-2px;margin:15px 0 15px;line-height:1.05}.hero h1 span{color:#d0e6a1}.hero p{font-size:17px;line-height:1.65;max-width:580px;color:#e8f4ec;margin:0}.hero-cta{display:flex;gap:12px;flex-wrap:wrap;margin-top:27px}.hero-cta a{padding:13px 18px;border-radius:10px;font-weight:800;font-size:13px}.hero-cta .primary{background:#c4df82;color:#173f2d}.hero-cta .secondary{border:1px solid #bbdad1}.hero-side{background:#ffffff12;border:1px solid #ffffff33;border-radius:17px;padding:25px}.hero-side small{font-size:12px;font-weight:800;letter-spacing:1px;color:#d7e6cf}.hero-side strong{font-size:42px;display:block;margin:9px 0 3px}.hero-side p{font-size:13px;color:#e0ece6}.hero-side hr{border:0;border-top:1px solid #ffffff38;margin:17px 0}.section{scroll-margin-top:105px;padding-top:65px}.section-heading{margin-bottom:25px}.eyebrow{font-size:11px;font-weight:800;letter-spacing:1.6px;color:#1b8664}.section h2{font-size:33px;line-height:1.14;letter-spacing:-.9px;margin:7px 0 10px}.lede{margin:0;color:var(--muted);max-width:780px;font-size:14px;line-height:1.65}.toolbar{background:white;border:1px solid var(--line);box-shadow:0 10px 25px #123f2a0b;border-radius:17px;padding:23px;margin-bottom:17px}.control-row{display:grid;grid-template-columns:1.05fr 1fr 1.25fr;gap:15px}.control label{display:block;font-size:11px;font-weight:800;letter-spacing:.4px;color:#61746a;margin-bottom:7px}.control select,.control input{height:43px;border:1px solid #cddcd2;border-radius:9px;width:100%;background:white;padding:0 12px;color:#204e3c;font-size:13px}.control input::placeholder{color:#91a399}.control select:focus-visible,.control input:focus-visible{outline:2px solid #90ba86;outline-offset:2px}.toolbar-bottom{border-top:1px solid #e6eee8;margin-top:18px;padding-top:17px;display:flex;gap:18px;align-items:center;justify-content:space-between;flex-wrap:wrap}.pills{display:flex;gap:7px;flex-wrap:wrap}.pill{border:0;background:#edf4ee;color:#436d5b;font-weight:700;padding:9px 13px;border-radius:8px;font-size:12px}.pill.active{background:#17694e;color:white}.history{display:flex;align-items:center;gap:8px;color:#61786d;font-size:12px;font-weight:700}.history input{accent-color:#157653}.context{background:#eaf3e9;border-left:3px solid #90be72;border-radius:0 10px 10px 0;padding:12px 16px;color:#4e6b59;font-size:12px;margin-bottom:19px}.result-line{display:flex;justify-content:space-between;align-items:center;margin:17px 1px;gap:14px}.count{font-size:13px;color:#557467}.link-reset{color:#176b51;background:transparent;border:none;font-size:12px;font-weight:800;padding:8px}.grid-events{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.event-card{border:1px solid #dce6dc;overflow:hidden;background:white;border-radius:16px;box-shadow:0 8px 23px #16432b10;display:flex;flex-direction:column}.event-photo{position:relative;height:145px;background:#e3eee5;overflow:hidden}.event-photo img{width:100%;height:100%;object-fit:cover}.card-abstract{position:absolute;inset:0;display:flex;align-items:center;padding:22px 30px;color:white;font-size:23px;font-weight:800;letter-spacing:1.3px;background:linear-gradient(105deg,#11543d,#388a5d)}.card-abstract.proyeccion{background:linear-gradient(110deg,#0d4850,#187d7c)}.card-abstract.preparacion{background:linear-gradient(110deg,#296d6a,#8aac73)}.card-abstract.producto{background:linear-gradient(110deg,#8ca96a,#47755d)}.card-abstract i{position:absolute;right:-70px;top:-140px;width:300px;height:300px;border-radius:50%;background:#ffffff1b}.corner-state{position:absolute;bottom:12px;right:14px;padding:6px 11px;font-size:10px;font-weight:800;border-radius:50px;background:#edf7e9;color:#1b7055;box-shadow:0 3px 15px #103c3320}.corner-state.pending{background:#fbf0d9;color:#8c6529}.corner-state.past{background:#e8ece9;color:#65786a}.event-main{padding:22px 23px 20px;flex:1;display:flex;flex-direction:column}.meta{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:10px;font-weight:800;color:#59856a;letter-spacing:.4px}.meta span:first-child{color:#8b9f35}.event-main h3{font-size:23px;line-height:1.2;letter-spacing:-.55px;margin:14px 0 7px}.who{font-size:12px;color:#327b5c;font-weight:800}.event-main>p{font-size:13px;color:#607768;line-height:1.65;margin:12px 0 15px}.more{font-size:12px;color:#527566;margin:0 0 14px}.more summary{font-weight:700;cursor:pointer}.more p{margin:9px 0 0;line-height:1.55}.card-bottom{margin-top:auto;border-top:1px solid #e9efea;display:flex;justify-content:space-between;align-items:center;gap:12px;padding-top:16px}.card-bottom>span:first-child{color:#6a8072;font-size:11px;max-width:50%}.card-link,.card-off{padding:10px 14px;border-radius:10px;font-weight:800;font-size:12px;white-space:nowrap}.card-link{background:#10563f;color:white}.card-link:hover{background:#19775a}.card-off{background:#eef2ef;color:#6e8376}.empty{border:1px dashed #b6d1be;background:#fff;text-align:center;border-radius:16px;padding:42px 20px;color:#5a7665}.empty strong{font-size:18px;color:#245a45;display:block;margin-bottom:6px}.info-line{margin-top:20px;border-radius:12px;background:#edf4ed;color:#546e59;border-left:3px solid #b6d776;padding:15px 19px;font-size:12px;line-height:1.7}.library-filters{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap;margin:23px 0 19px}.library-filters .control{width:190px}.library-filters .control:first-child{width:160px}.library-filters .control:last-child{width:200px}.resources{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.resource{background:white;border:1px solid var(--line);border-radius:16px;padding:23px;display:flex;flex-direction:column;gap:13px;min-height:267px}.resource-head{display:flex;justify-content:space-between;align-items:center;gap:6px}.resource-icon{display:grid;place-items:center;width:48px;height:48px;border-radius:13px;background:#edf5e9;color:#187754;font-size:24px}.res-tag{font-size:10px;font-weight:800;color:#527e60;background:#ecf6ec;padding:6px 8px;border-radius:30px;white-space:nowrap}.resource small{color:#68927a;font-weight:800;letter-spacing:1px;font-size:10px;text-transform:uppercase}.resource h3{font-size:20px;line-height:1.22;margin:0}.resource p{font-size:13px;line-height:1.62;color:#627b6d;margin:0}.pending-link{font-size:11px;font-weight:800;color:#8c8971;margin-top:auto;border-top:1px solid #ebefea;padding-top:14px}.learning{border:1px solid #dce8df;border-radius:17px;background:white;padding:29px 31px;display:grid;grid-template-columns:1.05fr .95fr;gap:25px}.learning h3{font-size:22px;margin:0 0 12px}.learning p{font-size:14px;color:#64786d;line-height:1.7;margin:0}.learning ul{margin:0;padding-left:19px;color:#3b6353;font-size:13px;line-height:2.1}.footer{background:#103d34;color:#d8e7d8;padding:28px 0;margin-top:75px}.footer-inner{display:flex;justify-content:space-between;gap:18px;font-size:12px}.footer-inner span{color:#b8d0ba}.hidden{display:none!important}@media(max-width:920px){.navrow{min-height:74px}.hero-grid{grid-template-columns:1fr}.hero-side{display:none}.control-row{grid-template-columns:1fr 1fr 1fr}.resources{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:650px){.wrap{width:calc(100% - 34px)}.navrow{flex-wrap:wrap;justify-content:center;padding:8px 0}.brand{gap:9px}.brand .biogreen{width:115px;max-height:44px}.brand .red{width:113px;max-height:45px}.nav{width:100%;justify-content:space-around}.nav a{padding:8px;font-size:12px}.hero-grid{padding:47px 0 54px}.hero h1{font-size:45px}.hero p{font-size:15px}.section{padding-top:49px;scroll-margin-top:140px}.section h2{font-size:28px}.toolbar{padding:17px}.control-row{grid-template-columns:1fr 1fr}.control-row .control:nth-child(3){grid-column:1/-1}.toolbar-bottom{gap:11px}.pills{gap:5px}.pill{font-size:11px;padding:9px 10px}.grid-events,.resources,.learning{grid-template-columns:1fr}.event-photo{height:130px}.library-filters{display:grid;grid-template-columns:1fr 1fr}.library-filters .control,.library-filters .control:first-child,.library-filters .control:last-child{width:auto}.library-filters .control:last-child{grid-column:1/-1}.footer-inner{display:block}.footer-inner span{display:block;margin-top:7px}.card-bottom{gap:7px}}\n\n\n/* Filtros y modalidades — edición v4 */\n.control-row{grid-template-columns:1fr 1fr 1.25fr 1fr;gap:13px}\n.mode-pill{position:absolute;top:12px;left:13px;z-index:2;padding:7px 11px;border-radius:999px;color:#174937;background:#edf7eb;font-size:11px;font-weight:800;border:1px solid #d4e9d5;box-shadow:0 1px 6px #123d2c22}\n.mode-pill.virtual{color:#1a5572;background:#e9f4fb;border-color:#c7e5f7}\n.mode-pill.mixta{color:#694b92;background:#f2ebf9;border-color:#e2d5f5}\n.foot-copy{display:flex;flex-direction:column;gap:2px;color:#557266;font-size:11px;max-width:57%;line-height:1.35}\n.foot-copy strong{color:#336f51;font-weight:800;font-size:12px}\n.foot-copy small{font-size:11px;color:#637b6e}\n.preview-notice{margin:16px 0 0;padding:10px 12px;border-radius:9px;background:#f4f6ee;border-left:3px solid #a7b875;color:#56715f;font-size:12px;line-height:1.6}\n.next-date{padding:4px 0 11px;margin:4px 0 9px;border-bottom:1px solid #ffffff33}\n.next-date strong{display:block;font-size:27px;line-height:1.2}\n.next-date p{margin:4px 0 0}\n@media(max-width:920px){.control-row{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:650px){.control-row{grid-template-columns:repeat(2,minmax(0,1fr))}.control-row .control:nth-child(3){grid-column:auto}.control-row .control:nth-child(4){grid-column:auto}.mode-pill{font-size:10px;top:10px;left:10px}.corner-state{font-size:10px!important}.foot-copy{max-width:55%}}\n@media(max-width:390px){.control-row{grid-template-columns:1fr}.control-row .control:nth-child(3),.control-row .control:nth-child(4){grid-column:auto}}\n.event-place{font-size:0.88rem;font-weight:550;line-height:1.55;color:#355b4c;margin:10px 0 8px}.event-place a{color:#15583f;text-decoration:underline;text-underline-offset:3px}.event-place a:hover{color:#0b3a2c}\n#libraryEmpty.hidden{display:none}\n.cover-fallback{background:linear-gradient(135deg,#125545 0%,#276b4d 52%,#b8d36d 100%)}\n.event-photo:has(.cover-fallback){background:linear-gradient(135deg,#125545,#b8d36d)}\n\n/* Red en Expansión — interfaz alineada con Mi Plan Comercial */\n:root{color-scheme:light;--green:#285b43;--deep:#204b37;--teal:#497c56;--leaf:#d8e8d6;--ink:#25352d;--muted:#607068;--line:#dbe4dc;--surface:#fff;--bg:#f3f6f1;--soft:#e7efe4;--shadow:0 8px 25px #1d39240a}\nbody{font:15px/1.5 system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;background:var(--bg)}\nbutton,a,input,select{touch-action:manipulation}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:3px solid #8cb998;outline-offset:2px}\n.wrap{width:min(1080px,calc(100% - 40px))}.topline{height:3px;background:var(--green)}.site-header{background:#f3f6f1f5;border-color:var(--line);backdrop-filter:blur(12px)}.navrow{min-height:82px;gap:16px}.brand{gap:13px;flex-shrink:0}.brand .biogreen{width:120px;max-height:48px}.brand .red{width:154px;max-height:48px}.brand i{height:27px}.nav{background:#e4ebe3;padding:4px;gap:3px;border-radius:11px}.nav a{color:var(--green);padding:10px 15px;font-size:14px;font-weight:650;white-space:nowrap;display:flex;align-items:center;justify-content:center}.nav a:hover,.nav a:focus-visible{background:#fff}.nav .nav-plan{background:var(--green);color:white}.nav .nav-plan:hover,.nav .nav-plan:focus-visible{background:var(--deep);color:white}\n.hero{width:min(1080px,calc(100% - 40px));margin:24px auto 0;background:var(--green);border-radius:18px;overflow:hidden}.hero .wrap{width:auto;margin:0}.hero-grid{padding:30px 28px;grid-template-columns:minmax(0,1.4fr) minmax(0,.7fr);gap:26px}.hero:before{width:340px;height:340px;top:-160px;right:-110px;border:1px solid #ffffff30;background:transparent;box-shadow:0 0 0 26px #ffffff0a,0 0 0 55px #ffffff08}.hero:after{display:none}.hero .kicker{font-size:11px;font-weight:700;letter-spacing:.13em;color:#d8e8d6}.hero h1{font-size:clamp(32px,5vw,46px);letter-spacing:-.035em;line-height:1.12;margin:12px 0 8px}.hero p{color:#e0eddf;font-size:16px;line-height:1.55}.hero-cta{margin-top:22px;gap:8px}.hero-cta a{min-height:43px;display:inline-flex;align-items:center;gap:8px;font-weight:650;padding:10px 14px;font-size:14px;border-radius:9px}.hero-cta .primary{background:#fff;color:var(--green)}.hero-cta .secondary{border-color:#ffffff75;color:white}.hero-side{background:#ffffff0d;border:1px solid #ffffff30;border-radius:13px;padding:16px 18px;min-width:0}.hero-side small{font-size:11px;letter-spacing:.1em;color:#d8e8d6}.hero-side strong,.next-date strong{font-size:19px;line-height:1.25;margin:6px 0 2px}.hero-side p,.next-date p{font-size:12px}.next-date{padding:5px 0 8px;margin:0 0 5px}.next-date:last-child{margin-bottom:0;padding-bottom:0;border:0}\n.section{padding-top:35px;scroll-margin-top:100px}.section-heading{margin-bottom:17px}.eyebrow{font-size:11px;font-weight:700;letter-spacing:.13em;color:var(--accent,#497c56)}.section h2{font-size:clamp(24px,3vw,30px);letter-spacing:-.03em;margin:5px 0 6px}.lede{color:var(--muted);font-size:14px}.tools-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.tool-card{display:flex;align-items:flex-start;gap:14px;background:white;border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow);padding:20px;min-width:0}.tool-plan{border-color:#b5cdb7}.tool-icon{display:grid;place-items:center;flex:0 0 46px;height:46px;border-radius:11px;color:var(--green);background:var(--soft)}.tool-icon svg{width:24px;height:24px}.tool-content{display:flex;flex-direction:column;align-items:flex-start;min-width:0;flex:1;height:100%}.tool-content h3{font-size:19px;letter-spacing:-.02em;margin:0 0 6px}.tool-content p{margin:0 0 15px;color:var(--muted);font-size:13px;line-height:1.6}.tool-button{display:inline-flex;justify-content:center;align-items:center;gap:10px;margin-top:auto;min-height:43px;padding:10px 14px;background:var(--green);color:white;border:1px solid var(--green);border-radius:9px;font-size:14px;font-weight:650;line-height:1.35}.tool-button:hover{background:var(--deep)}.outline-button{background:white;color:var(--green);border-color:#aebfb1}.outline-button:hover{background:var(--soft)}\n.toolbar,.event-card,.resource,.empty{border-color:var(--line);border-radius:14px;box-shadow:var(--shadow)}.toolbar{padding:20px}.control-row{grid-template-columns:repeat(4,minmax(0,1fr))}.control label{font-size:11px;letter-spacing:.06em;font-weight:650;color:#46584c}.control select,.control input{height:45px;min-width:0;background:#fbfcfa;border:1px solid #cad7cd;border-radius:9px;color:var(--ink);font-size:14px}.control select:focus-visible,.control input:focus-visible{outline:3px solid #8cb998}.pill{background:var(--soft);color:var(--green);font-size:12px;border-radius:8px;min-height:39px}.pill.active{background:var(--green);color:#fff}.history{font-size:13px}.context,.info-line,.preview-notice{background:var(--soft);border-left-color:#91b395;color:#46614e;border-radius:9px}.preview-notice{margin-top:10px}.grid-events{gap:16px}.event-main{padding:20px}.event-main h3{font-size:20px;letter-spacing:-.02em}.event-main>p,.resource p{font-size:14px;color:var(--muted)}.meta,.who{color:#497c56}.meta span:first-child{color:#497c56}.card-link{background:var(--green);font-size:13px;min-height:43px;display:inline-flex;align-items:center;justify-content:center;white-space:normal;text-align:center}.card-link:hover{background:var(--deep)}.resource{min-width:0;padding:20px}.resource-icon,.res-tag{background:var(--soft);color:var(--green)}.footer{margin-top:48px;background:var(--deep)}.footer-inner{font-size:12px}.library-filters{background:white;padding:17px 20px;border:1px solid var(--line);border-radius:14px;box-shadow:var(--shadow)}.library-filters .control{flex:1;min-width:0}.library-filters .control:first-child,.library-filters .control:last-child{width:auto}.event-main,.resource,.tool-content{overflow-wrap:anywhere}\n@media(max-width:920px){.hero-grid{grid-template-columns:minmax(0,1fr)}.hero-side{display:block}.hero-side #nextDates{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.next-date{border:0;margin:0}.control-row{grid-template-columns:repeat(2,minmax(0,1fr))}.nav a{padding:10px 11px}}\n@media(max-width:720px){.navrow{flex-wrap:wrap;justify-content:center;padding:10px 0;gap:9px}.brand{justify-content:center}.nav{width:100%}.nav a{flex:1;min-width:0;font-size:13px;padding:10px 5px;text-align:center;white-space:normal}.section{scroll-margin-top:145px}}\n@media(max-width:650px){.wrap,.hero{width:calc(100% - 32px)}.hero{margin-top:16px}.hero-grid{padding:24px 20px;gap:20px}.hero h1{font-size:33px}.hero p{font-size:15px}.hero-side{padding:13px 14px}.hero-side #nextDates{grid-template-columns:1fr;gap:5px}.hero-cta a{font-size:13px}.section{padding-top:29px}.tools-grid{grid-template-columns:1fr;gap:12px}.tool-card{padding:17px;gap:12px}.tool-icon{flex-basis:40px;height:40px}.tool-content h3{font-size:18px}.tool-button{font-size:13px;min-height:44px}.toolbar{padding:16px}.control-row .control:nth-child(3),.control-row .control:nth-child(4){grid-column:auto}.control select,.control input{font-size:16px;padding:0 9px}.library-filters{padding:15px}.library-filters .control:last-child{grid-column:1/-1}.card-bottom{flex-wrap:wrap}.card-bottom .foot-copy,.card-bottom>span:first-child{max-width:100%}.card-link{flex-shrink:0}.footer{margin-top:35px}}\n@media(max-width:390px){.control-row{grid-template-columns:1fr}.hero-cta a{width:100%;justify-content:center}.tool-button{width:100%}.tool-card{gap:10px}.nav a{font-size:12px}}\n@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}\n\n";

function requireAdmin_(){
 const active=String(Session.getActiveUser().getEmail()||"").trim().toLowerCase();
 const effective=String(Session.getEffectiveUser().getEmail()||"").trim().toLowerCase();
 const allowed=String(PropertiesService.getScriptProperties().getProperty("REE_ADMIN_EMAILS")||"").split(/[,;\n]/).map(x=>x.trim().toLowerCase()).filter(Boolean);
 if(!active||active!==effective||!allowed.includes(active))throw new Error("Acceso no autorizado. Usa una cuenta habilitada.");
 return active;
}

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

function assertIso_(s){return typeof s==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s}

function deriveCycle_(date,calendar){
 if(!assertIso_(date))throw Error("Ingresa una fecha de inicio válida.");
 const hits=calendar.filter(c=>date>=c.start&&date<=c.end);
 if(hits.length!==1)throw Error("Fecha fuera del calendario de prueba o con ciclos superpuestos.");
 return {year:hits[0].year,cycle:hits[0].cycle};
}

function headers_(kind){return ["ID de prueba","Revisión","Fecha de modificación","Usuario","Acción",...SCHEMA[kind].map(x=>x[1])]}

function sheetName_(kind){if(kind==="agenda")return "Agenda TEST";if(kind==="library")return "Biblioteca TEST";throw Error("Sección inválida.")}

function textCell_(x){const s=String(x??"");return /^[=+\-@']/.test(s)?"'"+s:s}

function book_(){
 const id=PropertiesService.getScriptProperties().getProperty("REE_TEST_SHEET_ID");
 if(!id)return null;
 const b=SpreadsheetApp.openById(id);
 const meta=b.getSheetByName("Control TEST");
 if(b.getName()!==CONFIG.name||!meta||meta.getRange("A1").getDisplayValue()!==CONFIG.marker)throw Error("La planilla configurada no es el entorno TEST V2. Operación bloqueada.");
 return b;
}

function initTab_(s,headers){
 const missing=headers.length-s.getMaxColumns();if(missing>0)s.insertColumnsAfter(s.getMaxColumns(),missing);
 s.getRange(1,1,1,headers.length).setValues([headers]).setBackground("#285b43").setFontColor("#ffffff").setFontWeight("bold");
 s.setFrozenRows(1);
}

function readCalendar_(b){
 const s=b.getSheetByName("Calendario TEST");
 if(!s||s.getLastRow()<2||s.getLastRow()>100)throw Error("Calendario TEST no disponible.");
 const rows=s.getRange(2,1,s.getLastRow()-1,4).getDisplayValues().filter(r=>r.some(Boolean));
 const list=rows.map(r=>({year:r[0],cycle:r[1],start:r[2],end:r[3]}));
 const seen=new Set();
 list.forEach(c=>{
  const key=c.year+"-"+c.cycle;
  if(!SCHEMA.agenda[0][3].includes(c.year)||!SCHEMA.agenda[1][3].includes(c.cycle)||!assertIso_(c.start)||!assertIso_(c.end)||c.end<c.start||seen.has(key))throw Error("Calendario TEST inválido.");
  seen.add(key);
 });
 list.sort((a,b)=>a.start.localeCompare(b.start));
 for(let i=1;i<list.length;i++)if(list[i].start<=list[i-1].end)throw Error("Ciclos superpuestos en calendario TEST.");
 return list;
}

function tab_(b,kind){
 const s=b.getSheetByName(sheetName_(kind)),h=headers_(kind);
 if(!s||s.getRange(1,1,1,h.length).getDisplayValues()[0].join("\u001f")!==h.join("\u001f"))throw Error("Encabezados TEST modificados; se bloqueó la operación.");
 return s;
}

function latest_(b,kind){
 const s=tab_(b,kind),n=s.getLastRow()-1;
 if(n<0||n>CONFIG.maxRows)throw Error("Límite del historial TEST superado.");
 const byId=new Map();
 if(n){const rows=s.getRange(2,1,n,headers_(kind).length).getDisplayValues();
 rows.forEach(r=>{
   if(!r[0])return;
   const rev=Number(r[1]),prior=byId.get(r[0]);
   if(!/^TEST-[AB]-[0-9a-f-]{36}$/.test(r[0])||!Number.isInteger(rev)||rev!==(prior?prior.revision+1:1))throw Error("Historial TEST inconsistente; se bloqueó la operación.");
   const obj={id:r[0],revision:rev,modifiedAt:r[2],modifiedBy:r[3],action:r[4]};
   SCHEMA[kind].forEach(([key],i)=>obj[key]=r[5+i]);
   byId.set(obj.id,obj);
 });}
 return Array.from(byId.values()).sort((a,b)=>String(b.modifiedAt).localeCompare(String(a.modifiedAt))||a.id.localeCompare(b.id));
}

function load_(email,b){
 return {email,schema:SCHEMA,mode:"TEST_V2",ready:!!b,calendar:b?readCalendar_(b):[],state:b?{agenda:latest_(b,"agenda"),library:latest_(b,"library")}:{agenda:[],library:[]},sheetUrl:b?b.getUrl():""};
}

function adminLoad(){const email=requireAdmin_();return load_(email,book_())}

function setupAdminTest(){
 const email=requireAdmin_(),lock=LockService.getScriptLock();lock.waitLock(10000);
 try{
  const existing=book_();if(existing)return load_(email,existing);
  const b=SpreadsheetApp.create(CONFIG.name);
  b.setSpreadsheetTimeZone("America/Santiago");b.setSpreadsheetLocale("es_CL");
  const control=b.getSheets()[0];control.setName("Control TEST");
  control.getRange("A1:A4").setValues([[CONFIG.marker],["SOLO DATOS FICTICIOS · no conectar a producción"],["Historial por revisión; el panel muestra solo la última versión de cada ID."],["Calendario ficticio para comprobar el cálculo de ciclos."]]);
  control.setColumnWidth(1,720);
  const a=b.insertSheet("Agenda TEST"),l=b.insertSheet("Biblioteca TEST"),c=b.insertSheet("Calendario TEST");
  initTab_(a,headers_("agenda"));initTab_(l,headers_("library"));initTab_(c,["Año comercial","Ciclo","Fecha inicio ISO","Fecha término ISO"]);
  c.getRange(2,1,4,4).setNumberFormat("@").setValues([["2027","C4","2026-12-10","2027-01-06"],["2027","C5","2027-01-07","2027-01-27"],["2027","C6","2027-01-28","2027-02-17"],["2027","C7","2027-02-18","2027-03-10"]]);
  c.autoResizeColumns(1,4);
  SpreadsheetApp.flush();
  const seed=cleanRecord_("agenda",{year:"2027",cycle:"C5",start:"2027-01-20",end:"2027-01-20",city:"Virtual",title:"Taller de planificación TEST",category:"Línea 1",startTime:"18:00",endTime:"19:00",audience:"Toda la red",summary:"Actividad ficticia para probar el administrador.",status:"Próximamente",visibility:"Oculto",modality:"Virtual",participation:"Solo informativa"});
  append_(b,"agenda",seed,"TEST-A-"+Utilities.getUuid(),1,email,"Creación inicial TEST");
  const resource=cleanRecord_("library",{year:"2027",cycle:"C5",line:"Línea 1",title:"Material de ejemplo TEST",type:"PDF",audience:"Toda la red",description:"Contenido ficticio para probar la biblioteca.",url:"https://example.com/demo.pdf",validation:"Pendiente",visibility:"No publicar"});
  append_(b,"library",resource,"TEST-B-"+Utilities.getUuid(),1,email,"Creación inicial TEST");
  const result=load_(email,b);
  PropertiesService.getScriptProperties().setProperty("REE_TEST_SHEET_ID",b.getId());
  return result;
 }finally{lock.releaseLock()}
}

function normalize_(kind,input,cal){
 if(!input||typeof input!=="object")throw Error("Registro inválido.");
 if(kind==="agenda")return cleanRecord_(kind,{...input,...deriveCycle_(String(input.start||""),cal)});
 if(kind==="library"){const record=cleanRecord_(kind,input);if(!cal.some(c=>c.year===record.year&&c.cycle===record.cycle))throw Error("Selecciona un ciclo del calendario TEST.");return record;}
 throw Error("Sección inválida.");
}

function append_(b,kind,record,id,rev,email,action){
 const s=tab_(b,kind),row=s.getLastRow()+1;
 if(row>CONFIG.maxRows+1)throw Error("Límite de revisiones TEST alcanzado.");
 if(row>s.getMaxRows())s.insertRowsAfter(s.getMaxRows(),20);
 const cells=[id,rev,new Date().toISOString(),email,action,...SCHEMA[kind].map(([k])=>record[k]||"")].map(textCell_);
 s.getRange(row,1,1,cells.length).setNumberFormat("@").setValues([cells]);
 SpreadsheetApp.flush();
}

function adminSave(kind,input,expectedRevision){
 const email=requireAdmin_(),lock=LockService.getScriptLock();lock.waitLock(10000);
 try{
  const b=book_();if(!b)throw Error("Crea el entorno TEST primero.");
  const record=normalize_(kind,input,readCalendar_(b));
  const id=String(input.id||"");const current=id?latest_(b,kind).find(r=>r.id===id):null;
  if(id&&(!current||current.revision!==expectedRevision))throw Error("El registro cambió o no existe. Recarga antes de editar.");
  if(!id&&expectedRevision!==0)throw Error("Revisión inválida.");
  let action=id?"Edición":"Creación";
  if(!current||current.visibility!==record.visibility)action+=" · "+record.visibility;
  const nextId=id||("TEST-"+(kind==="agenda"?"A":"B")+"-"+Utilities.getUuid());
  append_(b,kind,record,nextId,current?current.revision+1:1,email,action);
  return {data:load_(email,b),selectedId:nextId};
 }finally{lock.releaseLock()}
}

function isoDisplay_(s){return s?s.slice(8,10)+"/"+s.slice(5,7)+"/"+s.slice(0,4):""}

function previewCard_(kind,r){
 if(kind==="agenda")return reeTarjeta_({...r,id:"PREVIEW",start:isoDisplay_(r.start),end:isoDisplay_(r.end)});
 return reeRecurso_({...r,line:r.line==="Línea 1"?"1":"2"});
}

function adminPreview(kind,input){
 requireAdmin_();const b=book_();if(!b)throw Error("Crea el entorno TEST primero.");
 const r=normalize_(kind,input,readCalendar_(b));const card=previewCard_(kind,r);
 return "<!doctype html><html lang='es-CL'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><meta name='referrer' content='no-referrer'><style>"+PUBLIC_CSS+"\nbody{padding:12px;background:#f6f8f5}.grid-events,.resources{display:block;max-width:380px;margin:auto}a{pointer-events:none}</style></head><body><div class='"+(kind==="agenda"?"grid-events":"resources")+"'>"+card+"</div></body></html>";
}

function reeEsc_(x) {
  return String(x == null ? '' : x).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function reeUrl_(x) {
  const s = String(x || '').trim();
  return /^https:\/\/[^\s"'<>]+$/i.test(s) ? s : '';
}
function reeHora_(x) {
  const s = String(x == null ? '' : x).trim();
  const m=s.match(/^([01]?\d|2[0-3]):([0-5]\d)(?::[0-5]\d)?$/);
  if(m)return ('0'+m[1]).slice(-2)+':'+m[2];
  // Fallback if the cell has a numeric time display rather than an HH:mm display.
  if(/^0[,.]\d+$/.test(s)) {
    const n=Number(s.replace(',','.')); const mins=Math.round(n*1440)%1440;
    return ('0'+Math.floor(mins/60)).slice(-2)+':'+('0'+(mins%60)).slice(-2);
  }
  return '';
}
function reeSortDate_(s) {const m=String(s||'').match(/^(\d{2})\/(\d{2})\/(\d{4})$/);return m?m[3]+'-'+m[2]+'-'+m[1]:'9999-99-99';}
function reeCalendarYear_(s) {const m=String(s||'').match(/^(\d{2})\/(\d{2})\/(\d{4})$/);return m?m[3]:'';}
function reeShortDate_(s) {const m=String(s||'').match(/^(\d{2})\/(\d{2})\/(\d{4})$/);if(!m)return 'Fecha por confirmar';return Number(m[1])+' '+['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'][Number(m[2])-1]+' '+m[3];}
function reeSlug_(s) {return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');}
const REE_PORTADAS_DEFAULT = {};
function reeImagen_(url, activityId) {
  const s=reeUrl_(url);if(!s)return REE_PORTADAS_DEFAULT[activityId] || '';
  const m=s.match(/^https:\/\/drive\.google\.com\/file\/d\/([\w-]+)/i);
  if(m)return 'https://drive.google.com/thumbnail?id='+encodeURIComponent(m[1])+'&sz=w1200';
  const m2=s.match(/^https:\/\/drive\.google\.com\/(?:open|uc)\?[^#]*\bid=([\w-]+)/i);
  if(m2)return 'https://drive.google.com/thumbnail?id='+encodeURIComponent(m2[1])+'&sz=w1200';
  return s;
}
function reeParticipacion_(e) {
  if(['Con inscripción','Acceso directo','Solo informativa'].includes(e.participation))return e.participation;
  if(reeUrl_(e.accessUrl)||e.modality==='Virtual' && /bioencuentro/i.test(e.title))return 'Acceso directo';
  return reeUrl_(e.formUrl)?'Con inscripción':'Solo informativa';
}
function reeTarjeta_(e) {
  const E=reeEsc_,typ=reeParticipacion_(e),historic=e.visibility==='Histórico'||e.status==='Realizada';
  const modality=e.modality||'Presencial',cat=e.category||'Actividad';
  const clock=e.startTime && e.endTime ? e.startTime+'–'+e.endTime : (e.startTime || e.endTime);
  const date=e.end && e.end!==e.start ? reeShortDate_(e.start)+' – '+reeShortDate_(e.end) : reeShortDate_(e.start);
  const dateLine=date+(clock?' · '+clock:'');
  const img=reeImagen_(e.imageUrl, e.id);
  const visual=img?'<img src="'+E(img)+'" alt="" loading="lazy" referrerpolicy="no-referrer">':
    '<div class="card-abstract liderazgo"><span>'+E(cat.toUpperCase())+'</span><i></i></div>';
  const direct=reeUrl_(e.location) && modality!=='Presencial' ? reeUrl_(e.location) : reeUrl_(e.accessUrl);
  const form=reeUrl_(e.formUrl);
  let state='', stateClass='pending', cta='';
  if(historic){state='Realizada';stateClass='past';cta='<span class="card-off">Encuentro realizado</span>';}
  else if(typ==='Acceso directo'){
    state=e.badgeText||'No requiere inscripción';stateClass='open';
    cta=direct?'<a class="card-link" target="_blank" rel="noopener noreferrer" href="'+E(direct)+'">'+E(e.buttonText||'Conectarme')+' ↗</a>':
      '<span class="card-off">'+E(e.pendingText||'Enlace de conexión próximamente')+'</span>';
  } else if(typ==='Con inscripción'){
    const open=e.status==='Abiertas' && !!form;
    state=e.badgeText||(open?'Inscripciones abiertas':e.status==='Cupos agotados'?'Cupos agotados':e.status==='Cerradas'?'Inscripciones cerradas':'Próximamente');
    stateClass=open?'open':'pending';
    cta=open?'<a class="card-link" target="_blank" rel="noopener noreferrer" href="'+E(form)+'">'+E(e.buttonText||'Inscribirme')+' ↗</a>':
      '<span class="card-off">'+E(e.pendingText||(e.status==='Cupos agotados'?'Cupos agotados':e.status==='Cerradas'?'Inscripciones cerradas':'Inscripción aún no disponible'))+'</span>';
  } else {state=e.badgeText||'Información de la actividad';cta=e.pendingText?'<span class="card-off">'+E(e.pendingText)+'</span>':'';}
  let location=''; const place=String(e.location||e.accessUrl||'').trim();
  if(place) {
    const u=reeUrl_(place);
    if(modality==='Virtual'||modality==='Mixta'){
      if(u){const name=u.indexOf('zoom.us')>-1?'Zoom':u.indexOf('meet.google.com')>-1?'Google Meet':'En línea';location='<div class="event-place">◉ '+E(name)+' · Enlace de conexión disponible</div>';}
      else location='<div class="event-place">◉ En línea · '+E(place)+'</div>';
    } else if(u){location='<div class="event-place">● <a href="'+E(u)+'" target="_blank" rel="noopener noreferrer">Cómo llegar / Ver ubicación ↗</a></div>';}
    else location='<div class="event-place">● Ubicación · '+E(place)+'</div>';
  }
  const details=e.detail?'<details class="more"><summary>¿Qué encontrarás?</summary><p>'+E(e.detail)+'</p></details>':'';
  const foot='<div class="foot-copy">'+(e.capacityText?'<strong>'+E(e.capacityText)+'</strong>':'')+(e.footerText?'<small>'+E(e.footerText)+'</small>':'')+'</div>';
  const aud=e.audience==='Liderazgos'?'Líderes · Coordinadoras · Directoras':e.audience==='Toda la red'?'Toda la red Biogreen':(e.audience||'Por confirmar');
  const audienceCode=e.audience==='Liderazgos'?'liderazgo':/invitad/i.test(e.audience)?'mixto':'red';
  return '<article class="event-card" data-entry="1" data-id="'+E(e.id)+'" data-year="'+E(reeCalendarYear_(e.start))+'" data-cycle="'+E(e.cycle.replace(/^C/,''))+'" data-city="'+E(reeSlug_(e.city))+'" data-city-text="'+E(e.city)+'" data-modality="'+E(modality)+'" data-audience="'+E(audienceCode)+'" data-archived="'+(historic?'true':'false')+'" data-search="'+E([e.title,e.summary,e.detail,e.city,e.location,cat,modality].join(' '))+'">'+
    '<div class="event-photo">'+visual+'<span class="mode-pill '+E(reeSlug_(modality))+'">'+(modality==='Virtual'?'◉':'●')+' '+E(modality)+'</span><div class="corner-state '+stateClass+'">'+E(state)+'</div></div>'+
    '<div class="event-main"><div class="meta"><span>'+E(cat.toUpperCase())+' · '+E(e.cycle)+'-'+E(e.year)+'</span><span>'+E(dateLine)+'</span></div><h3>'+E(e.title)+'</h3><div class="who">'+E(aud)+'</div><p>'+E(e.summary||'Información por confirmar')+'</p>'+location+details+
    '<div class="card-bottom">'+foot+cta+'</div></div></article>';
}
function reeRecurso_(r) {
  const E=reeEsc_;
  return '<article class="resource" data-resource="1" data-year="'+E(r.year)+'" data-cycle="'+E(r.cycle.replace(/^C/,''))+'" data-line="'+E(r.line)+'"><div class="resource-head"><span class="resource-icon">'+(r.line==='1'?'▤':'◎')+'</span><span class="res-tag">'+E(r.cycle)+'-'+E(r.year)+' · '+(r.line==='1'?'NEGOCIO':'LIDERAZGO')+'</span></div><small>'+E(r.type)+'</small><h3>'+E(r.title)+'</h3><p>'+E(r.description)+'</p><a class="card-link" target="_blank" rel="noopener noreferrer" href="'+E(reeUrl_(r.url))+'">Ver material ↗</a></article>';
}

function doGetTest_(){
 try{requireAdmin_();return HtmlService.createHtmlOutput("<!doctype html>\n<html lang=\"es-CL\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Red en Expansión | Administración TEST V2</title>\n<style>\n:root{--green:#285b43;--ink:#22382e;--muted:#64756c;--paper:#f4f6f3;--line:#d8e2da;--soft:#eaf1eb}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.5 system-ui,Arial,sans-serif}header{background:var(--green);color:white;padding:25px 4vw}header h1{font-size:26px;margin:0;font-weight:680}header p{margin:3px 0 0;color:#e1eee5}main{max-width:1440px;margin:auto;padding:24px 3vw}h2,h3{margin:0 0 10px;font-weight:680}h2{font-size:20px}h3{font-size:16px}p{margin:7px 0 12px}button,input,select,textarea{font:inherit}button{cursor:pointer;background:#fff;color:var(--green);border:1px solid var(--line);border-radius:8px;padding:9px 13px;font-weight:630}button.primary,button.active{background:var(--green);color:#fff;border-color:var(--green)}button:disabled{opacity:.5;cursor:default}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible{outline:2px solid #51785e;outline-offset:2px}.notice{border:1px solid #dfc68b;background:#fff9eb;border-radius:10px;padding:12px 15px;margin-bottom:14px;font-size:14px}.bar,.actions,.filters{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:12px 0}.bar .spacer{flex:1}.panel{background:#fff;border:1px solid var(--line);border-radius:13px;padding:18px;min-width:0}.layout{display:grid;grid-template-columns:minmax(240px,.8fr) minmax(0,1.7fr);gap:20px;align-items:start}.muted{color:var(--muted);font-size:13px}.error{color:#a12c23}.success{color:var(--green)}#message{min-height:23px;overflow-wrap:anywhere}#sheetLink{font-size:13px;color:var(--green);font-weight:630}.list{max-height:680px;overflow:auto}.record{display:block;text-align:left;width:100%;margin-bottom:7px;padding:12px}.record.selected{background:var(--soft);border-color:#88aa91}.record small{display:block;color:var(--muted);font-size:12px;font-weight:400;margin-top:4px}.tag{font-size:12px;background:var(--soft);color:var(--green);padding:4px 8px;border-radius:6px}.fields{display:grid;grid-template-columns:1fr 1fr;gap:12px}.group{margin:0 0 16px;border:1px solid var(--line);border-radius:10px;padding:14px}.group summary{cursor:pointer;font-weight:680}.group[open] summary{margin-bottom:14px}.group h3{margin:0 0 12px}.group .muted{margin:0 0 10px}.field{display:block;font-size:13px;font-weight:630;min-width:0}.field span{display:block;margin:0 0 5px}input,select,textarea{display:block;width:100%;min-width:0;border:1px solid var(--line);border-radius:7px;padding:9px;color:var(--ink);background:#fff}textarea{min-height:82px;resize:vertical}select:disabled{opacity:1;background:#f1f4f1;color:#52655a}.wide{grid-column:1/-1}.filters select{flex:1}.previewFrame{width:100%;height:610px;border:1px solid var(--line);border-radius:10px;background:var(--paper)}#previewWrap{margin-top:17px}#cycleInfo{margin:0 0 13px;padding:9px 11px;background:var(--soft);border-radius:7px;font-size:13px}#discardBox{padding:12px;background:#fff9eb;border:1px solid #dfc68b;border-radius:8px;margin:10px 0}#recordMeta{font-size:12px;color:var(--muted);overflow-wrap:anywhere;margin-top:7px}.divider{height:1px;background:var(--line);margin:14px 0}[hidden]{display:none!important}@media(max-width:840px){.layout{grid-template-columns:1fr}.list{max-height:320px}}@media(max-width:520px){main{padding:14px}.panel{padding:12px}.fields{grid-template-columns:1fr}.bar .spacer{display:none}header h1{font-size:22px}}\n</style></head><body>\n<header><h1>Red en Expansión</h1><p>Administración · Biogreen Chile</p></header>\n<main><div class=\"notice\"><strong>TEST V2 · Entorno aislado.</strong> Trabaja únicamente con información ficticia. Guardar o simular una publicación aquí no modifica el portal público ni la Agenda maestra.</div>\n<div id=\"message\" role=\"status\" aria-live=\"polite\">Validando acceso…</div>\n<div id=\"setup\" class=\"panel\" hidden><h2>Crear planilla de prueba</h2><p>Se creará una planilla nueva en tu Google Drive, con Agenda TEST, Biblioteca TEST, calendario de ejemplo e historial de cambios por registro. No se copiarán datos reales.</p><button class=\"primary\" id=\"create\">Crear entorno TEST V2</button><p class=\"muted\">La planilla no se comparte automáticamente. Si ya existe, se reutilizará.</p></div>\n<div id=\"app\" hidden><div class=\"bar\"><span class=\"muted\" id=\"identity\"></span><span class=\"spacer\"></span><a id=\"sheetLink\" href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir planilla TEST ↗</a><button id=\"reload\">Recargar</button></div>\n<div class=\"bar\"><button id=\"agenda\">Agenda</button><button id=\"library\">Biblioteca</button></div>\n<div id=\"discardBox\" hidden><strong>Tienes cambios sin guardar.</strong><div class=\"actions\"><button id=\"discard\">Descartar y continuar</button><button id=\"keep\" class=\"primary\">Seguir editando</button></div></div>\n<div class=\"layout\"><section class=\"panel\"><h2 id=\"listTitle\">Actividades</h2><input id=\"search\" type=\"search\" placeholder=\"Buscar título, ciclo o ciudad\"><div class=\"filters\"><select id=\"filter\" aria-label=\"Filtrar por visibilidad\"></select><button id=\"new\" class=\"primary\">Nuevo</button></div><p class=\"muted\" id=\"count\"></p><div class=\"list\" id=\"records\"></div></section>\n<section class=\"panel\"><div class=\"bar\" style=\"margin-top:0\"><h2 id=\"editorTitle\" style=\"margin:0\">Nuevo registro</h2><span class=\"spacer\"></span><span id=\"dirtyTag\" class=\"tag\" hidden>Sin guardar</span></div>\n<p id=\"recordMeta\"></p><div id=\"cycleInfo\" hidden></div><form id=\"form\"><div id=\"fields\"></div><div class=\"actions\"><button class=\"primary\" id=\"save\" type=\"submit\">Guardar prueba</button><button id=\"previewButton\" type=\"button\">Previsualizar</button><button id=\"duplicate\" type=\"button\">Duplicar</button></div><div class=\"divider\"></div><div class=\"actions\"><button id=\"publish\" type=\"button\">Simular publicar</button><button id=\"hide\" type=\"button\">Ocultar</button><button id=\"archive\" type=\"button\">Archivar</button></div><p class=\"muted\">Estos estados se guardan exclusivamente en la planilla TEST.</p></form>\n<div id=\"previewWrap\" hidden><h3>Vista de la tarjeta pública · Simulación</h3><p class=\"muted\">Se utiliza el renderizador y los estilos del portal. Los enlaces no se activan en esta vista.</p><iframe id=\"preview\" title=\"Previsualización de tarjeta\" class=\"previewFrame\" sandbox=\"\" referrerpolicy=\"no-referrer\"></iframe></div></section></div></div>\n</main><script>\n'use strict';\nconst $=id=>document.getElementById(id);\nconst GROUPS={\nagenda:[\n {title:'Información general',keys:['title','category','start','end','startTime','endTime','year','cycle','modality','city','audience','location']},\n {title:'Convocatoria y publicación',keys:['participation','status','visibility','formUrl','accessUrl','capacity','capacityText','buttonText','badgeText','pendingText']},\n {title:'Contenido para la red',keys:['summary','detail','imageUrl','footerText']},\n {title:'Información interna',keys:['owner','notes','source'],advanced:true}\n],\nlibrary:[\n {title:'Identificación del material',keys:['title','year','cycle','line','type','audience','url']},\n {title:'Contenido y publicación',keys:['description','validation','visibility']},\n {title:'Información interna',keys:['notes'],advanced:true}\n]};\nconst ADVANCED=new Set(['buttonText','badgeText','pendingText','capacityText','footerText']);\nlet schema,calendar=[],state,kind='agenda',selectedId='',revision=0,busy=false,dirty=false,pending=null;\nfunction msg(s,error=false){$('message').textContent=s;$('message').className=error?'error':'success'}\nfunction setDirty(v){dirty=v;$('dirtyTag').hidden=!v;if(v)$('previewWrap').hidden=true}\nfunction lock(v){busy=v;['create','reload','agenda','library','new','save','previewButton','duplicate','publish','hide','archive','discard','keep','search','filter'].forEach(k=>$(k).disabled=v);$('fields').inert=v}\nfunction failure(e){lock(false);msg(e&&e.message?e.message:'No se pudo completar la operación.',true)}\nfunction guard(fn){if(busy)return;if(!dirty){fn();return}pending=fn;$('discardBox').hidden=false}\n$('discard').onclick=()=>{const f=pending;pending=null;$('discardBox').hidden=true;setDirty(false);if(f)f()};\n$('keep').onclick=()=>{pending=null;$('discardBox').hidden=true};\nfunction accept(data,keepId=''){\n schema=data.schema;calendar=data.calendar;state=data.state;\n $('identity').textContent='Sesión autorizada · '+data.email;\n $('setup').hidden=data.ready;$('app').hidden=!data.ready;\n if(!data.ready){msg('Acceso autorizado. Falta crear la planilla TEST.');return}\n $('sheetLink').href=data.sheetUrl;\n setFilterOptions();renderList();\n const r=state[kind].find(x=>x.id===keepId);\n edit(r||{});\n msg('Entorno TEST disponible. El portal público permanece sin cambios.');\n}\nfunction load(keepId=''){lock(true);msg('Consultando planilla TEST…');google.script.run.withSuccessHandler(d=>{lock(false);accept(d,keepId)}).withFailureHandler(failure).adminLoad()}\n$('create').onclick=()=>{lock(true);msg('Creando una planilla independiente…');google.script.run.withSuccessHandler(d=>{lock(false);accept(d);msg('Planilla TEST creada y conectada.')}).withFailureHandler(failure).setupAdminTest()};\nfunction setFilterOptions(){const f=$('filter');f.replaceChildren();const opts=['Todas',...(kind==='agenda'?['Oculto','Visible','Histórico']:['No publicar','Publicar'])];opts.forEach(v=>{const o=document.createElement('option');o.textContent=v;o.value=v;f.append(o)});$('agenda').classList.toggle('active',kind==='agenda');$('library').classList.toggle('active',kind==='library');$('listTitle').textContent=kind==='agenda'?'Actividades':'Materiales';$('hide').textContent=kind==='agenda'?'Ocultar':'No publicar';$('archive').hidden=kind!=='agenda'}\nfunction renderList(){const root=$('records');root.replaceChildren();const q=$('search').value.trim().toLowerCase(),filter=$('filter').value;const rows=state[kind].filter(r=>(filter==='Todas'||r.visibility===filter)&&[r.title,r.cycle,r.city,r.status,r.visibility].join(' ').toLowerCase().includes(q));$('count').textContent=rows.length+' de '+state[kind].length+' registros';if(!rows.length){root.textContent='No hay registros que coincidan.';return}rows.forEach(r=>{const b=document.createElement('button');b.type='button';b.className='record'+(selectedId===r.id?' selected':'');b.textContent=r.title;const m=document.createElement('small');m.textContent=[r.cycle+'-'+r.year,r.visibility,r.start||r.type].filter(Boolean).join(' · ');b.append(m);b.onclick=()=>guard(()=>edit(r));root.append(b)})}\nfunction el(key){return $('form').elements.namedItem(key)}\nfunction fieldValue(key,r){if(r[key]!==undefined)return r[key];const defaults=kind==='agenda'?{visibility:'Oculto',status:'Próximamente',modality:'Presencial',participation:'Con inscripción',audience:'Toda la red'}:{visibility:'No publicar',validation:'Pendiente',audience:'Toda la red',year:calendar[0]?.year||'',cycle:calendar[0]?.cycle||''};return defaults[key]||''}\nfunction buildField(def,r){\n const [key,label,type,options,required]=def,l=document.createElement('label'),s=document.createElement('span');l.className='field'+(type==='textarea'||key==='title'?' wide':'');l.dataset.key=key;s.textContent=label+(required?' *':'');l.append(s);const e=document.createElement(options?'select':type==='textarea'?'textarea':'input');e.name=key;e.required=!!required;\n if(options){const blank=document.createElement('option');blank.value='';blank.textContent='Seleccionar';e.append(blank);options.forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;e.append(o)})}\n else if(type!=='textarea'){e.type=type;if(type==='number'){e.min=0;e.max=100000;e.step=1}}\n e.value=fieldValue(key,r);if(kind==='agenda'&&['year','cycle'].includes(key)){e.disabled=true;e.required=false}\n l.append(e);return l;\n}\nfunction edit(r){\n selectedId=r.id||'';revision=r.revision||0;setDirty(false);$('discardBox').hidden=true;pending=null;\n $('editorTitle').textContent=(selectedId?'Editar ':'Nuevo ')+(kind==='agenda'?'actividad':'material');$('recordMeta').textContent=selectedId?'ID '+selectedId+' · Rev. '+revision+' · '+(r.modifiedAt||'')+' · '+(r.modifiedBy||''):'';\n $('duplicate').hidden=!selectedId;$('fields').replaceChildren();\n const defs=new Map(schema[kind].map(d=>[d[0],d]));\n GROUPS[kind].forEach(g=>{const panel=document.createElement(g.advanced?'details':'section');panel.className='group';const title=document.createElement(g.advanced?'summary':'h3');title.textContent=g.title;panel.append(title);const grid=document.createElement('div');grid.className='fields';let extra=null,extraGrid=null;\n g.keys.forEach(key=>{const field=buildField(defs.get(key),r);if(kind==='agenda'&&ADVANCED.has(key)){if(!extra){extra=document.createElement('details');extra.className='wide';const s=document.createElement('summary');s.textContent='Personalizar mensajes y botones';extra.append(s);extraGrid=document.createElement('div');extraGrid.className='fields';extra.append(extraGrid)}extraGrid.append(field)}else grid.append(field)});\n if(extra)grid.append(extra);panel.append(grid);$('fields').append(panel)});\n $('previewWrap').hidden=true;updateDerived();renderList();\n}\nfunction updateDerived(){\n $('cycleInfo').hidden=kind!=='agenda';\n if(kind!=='agenda')return;\n const date=el('start').value,hit=calendar.filter(c=>date&&date>=c.start&&date<=c.end);\n el('year').value=hit.length===1?hit[0].year:'';el('cycle').value=hit.length===1?hit[0].cycle:'';\n $('cycleInfo').textContent=hit.length===1?'Ciclo calculado: '+hit[0].cycle+'-'+hit[0].year+' · '+hit[0].start+' al '+hit[0].end+' (calendario TEST)':date?'Fecha fuera del calendario de ejemplo.':'Selecciona una fecha para calcular el año comercial y el ciclo.';\n const participation=el('participation').value;\n ['formUrl','capacity','accessUrl'].forEach(k=>{const visible=k==='accessUrl'?participation==='Acceso directo':participation==='Con inscripción';const control=el(k);control.disabled=!visible;control.closest('label').hidden=!visible});\n}\nfunction data(){return Object.fromEntries(new FormData($('form')).entries())}\n$('form').addEventListener('input',e=>{if(kind==='agenda'&&e.target.name==='modality'&&el('modality').value==='Virtual'&&!el('city').value)el('city').value='Virtual';updateDerived();setDirty(true)});\n$('form').addEventListener('change',()=>{updateDerived();setDirty(true)});\nfunction validate(){if(!$('form').reportValidity())return false;if(kind==='agenda'&&!el('cycle').value){msg('La fecha no pertenece a un ciclo del calendario TEST.',true);return false}return true}\nfunction save(){if(busy||!validate())return;const input={...data(),id:selectedId};const exp=revision;lock(true);msg('Guardando revisión en la planilla TEST…');google.script.run.withSuccessHandler(r=>{lock(false);accept(r.data,r.selectedId);msg('Guardado correctamente. No se publicó en el portal público.')}).withFailureHandler(failure).adminSave(kind,input,exp)}\n$('form').onsubmit=e=>{e.preventDefault();save()};\n$('previewButton').onclick=()=>{if(busy||!validate())return;lock(true);msg('Generando tarjeta de previsualización…');google.script.run.withSuccessHandler(h=>{lock(false);$('preview').srcdoc=h;$('previewWrap').hidden=false;msg('Previsualización lista.');$('previewWrap').scrollIntoView({block:'nearest',behavior:'smooth'})}).withFailureHandler(failure).adminPreview(kind,data())};\n$('duplicate').onclick=()=>{if(busy)return;const r=data();r.title=(r.title||'')+' (copia)';r.visibility=kind==='agenda'?'Oculto':'No publicar';edit(r);setDirty(true);msg('Copia preparada como borrador TEST. Presiona Guardar prueba.')};\nfunction visibility(value){if(busy)return;el('visibility').value=value;setDirty(true);save()}\n$('publish').onclick=()=>visibility(kind==='agenda'?'Visible':'Publicar');$('hide').onclick=()=>visibility(kind==='agenda'?'Oculto':'No publicar');$('archive').onclick=()=>visibility('Histórico');\nfunction switchTo(k){if(k===kind)return;guard(()=>{kind=k;$('search').value='';setFilterOptions();edit({})})}\n$('agenda').onclick=()=>switchTo('agenda');$('library').onclick=()=>switchTo('library');$('search').oninput=renderList;$('filter').onchange=renderList;$('new').onclick=()=>guard(()=>edit({}));$('reload').onclick=()=>guard(()=>load(selectedId));load();\n</script></body></html>").setTitle('Red en Expansión · Administración TEST V2');}
 catch(e){return HtmlService.createHtmlOutput('<h2>Acceso restringido</h2><p>Usa una cuenta Google autorizada.</p>');}
}


/** V3: adaptador de producción exclusivamente de lectura. ID en propiedades privadas, nunca en GitHub. */
const PROD={
  "agenda": {
    "tab": "Agenda maestra",
    "gid": 1001,
    "headers": [
      "ID",
      "Año comercial",
      "Ciclo",
      "Fecha inicio",
      "Fecha término",
      "Ciudad / modalidad",
      "Actividad",
      "Línea / tipo",
      "Hora inicio",
      "Hora término",
      "Público",
      "Descripción para la red",
      "Cupos",
      "Estado inscripción",
      "Link de inscripción",
      "Visibilidad",
      "Responsable",
      "Notas internas",
      "Fuente / referencia",
      "Imagen de portada (URL)",
      "Modalidad",
      "Detalle público · ¿Qué encontrarás?",
      "Cupos visibles · texto público",
      "Mensaje destacado · pie",
      "Tipo de participación",
      "Enlace de acceso directo (Zoom / transmisión)",
      "Texto del botón público",
      "Texto de estado en portada",
      "Mensaje cuando no hay enlace",
      "Ubicación / enlace de conexión"
    ],
    "keys": [
      "id",
      "year",
      "cycle",
      "start",
      "end",
      "city",
      "title",
      "category",
      "startTime",
      "endTime",
      "audience",
      "summary",
      "capacity",
      "status",
      "formUrl",
      "visibility",
      "owner",
      "notes",
      "source",
      "imageUrl",
      "modality",
      "detail",
      "capacityText",
      "footerText",
      "participation",
      "accessUrl",
      "buttonText",
      "badgeText",
      "pendingText",
      "location"
    ],
    "limit": 304
  },
  "library": {
    "tab": "Biblioteca",
    "gid": 1003,
    "headers": [
      "Año comercial",
      "Ciclo",
      "Línea",
      "Título del material",
      "Tipo",
      "Público",
      "Descripción",
      "Enlace Drive",
      "Estado de validación",
      "Visibilidad",
      "Observaciones internas"
    ],
    "keys": [
      "year",
      "cycle",
      "line",
      "title",
      "type",
      "audience",
      "description",
      "url",
      "validation",
      "visibility",
      "notes"
    ],
    "limit": 150
  },
  "calendar": {
    "tab": "Calendario ciclos",
    "gid": 1002,
    "headers": [
      "Año comercial",
      "Ciclo",
      "Desde",
      "Hasta",
      "Semanas",
      "Estado",
      "Fuente oficial",
      "Observación"
    ],
    "keys": [
      "year",
      "cycle",
      "start",
      "end",
      "weeks",
      "status",
      "source",
      "note"
    ]
  }
};

function prodBook_(){
 const p=PropertiesService.getScriptProperties(),id=String(p.getProperty("REE_PROD_SHEET_ID")||"").trim();
 if(!id)return null;
 if(!/^[A-Za-z0-9_-]{20,100}$/.test(id)||id===p.getProperty("REE_TEST_SHEET_ID"))throw Error("Identificador de planilla real inválido o coincide con TEST.");
 const b=SpreadsheetApp.openById(id);
 if(b.getName()!=="Red en Expansión | Agenda maestra y ciclos 2027–2028")throw Error("La planilla no coincide con la Agenda maestra esperada. Lectura bloqueada.");
 Object.keys(PROD).forEach(k=>prodTab_(b,k));
 return b;
}

function prodTab_(b,k){
 if(!Object.prototype.hasOwnProperty.call(PROD,k))throw Error("Sección inválida.");
 const def=PROD[k],s=b.getSheetByName(def.tab);
 if(!s||s.getSheetId()!==def.gid||s.getRange(4,1,1,def.headers.length).getDisplayValues()[0].join("\u001f")!==def.headers.join("\u001f"))throw Error("Estructura modificada en "+def.tab+". Lectura bloqueada.");
 return s;
}

function prodRows_(b,k){
 const s=prodTab_(b,k),def=PROD[k],n=s.getLastRow()-4;
 if(n<=0)return [];
 if(n>2000)throw Error("Se superó el límite de lectura segura de "+def.tab+".");
 return s.getRange(5,1,n,def.keys.length).getDisplayValues().map((values,i)=>{
   const r={row:i+5};def.keys.forEach((key,j)=>r[key]=String(values[j]??"").trim());
   return r;
 }).filter(r=>k==="agenda"?!!(r.id||r.title):k==="library"?!!(r.title||r.url):!!(r.year||r.cycle));
}

function prodIso_(s){
 const match=String(s||"").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
 if(!match)return "";
 const iso=match[3]+"-"+match[2].padStart(2,"0")+"-"+match[1].padStart(2,"0");
 return assertIso_(iso)?iso:"";
}

function prodPublished_(kind,r){
 return kind==="agenda"?!!(r.id&&r.title&&["Visible","Histórico"].includes(r.visibility)&&r.row<=PROD.agenda.limit):!!(r.title&&reeUrl_(r.url)&&r.validation==="Validado para la red"&&r.visibility==="Publicar"&&["Línea 1","Línea 2"].includes(r.line)&&r.row<=PROD.library.limit);
}

function prodDiagnostics_(agenda,library,calendar){
 const verified=calendar.filter(c=>c.status==="Verificado").map(c=>({...c,isoStart:prodIso_(c.start),isoEnd:prodIso_(c.end)}));
 const counts={};agenda.forEach(r=>{if(r.id)counts[r.id]=(counts[r.id]||0)+1});
 const warnings=[];
 verified.forEach(c=>{if(!c.isoStart||!c.isoEnd||c.isoEnd<c.isoStart)warnings.push({kind:"calendar",row:c.row,label:c.year+" "+c.cycle,message:"Fechas verificadas inválidas."})});
 const ordered=verified.filter(c=>c.isoStart&&c.isoEnd).sort((a,b)=>a.isoStart.localeCompare(b.isoStart));
 for(let i=1;i<ordered.length;i++)if(ordered[i].isoStart<=ordered[i-1].isoEnd)warnings.push({kind:"calendar",row:ordered[i].row,label:ordered[i].cycle+"-"+ordered[i].year,message:"Períodos superpuestos."});
 agenda.forEach(r=>{
  const add=message=>warnings.push({kind:"agenda",row:r.row,label:r.id||r.title,message});
  if(!r.id)add("Sin ID asignado.");else if(counts[r.id]>1)add("ID duplicado.");
  if(!r.title)add("Sin título.");
  if(r.row>PROD.agenda.limit&&["Visible","Histórico"].includes(r.visibility))add("Fila fuera del límite de lectura del portal público.");
  const date=prodIso_(r.start);
  if(r.start&&!date)add("Fecha de inicio no reconocida.");
  if(date){const hit=verified.filter(c=>c.isoStart&&c.isoEnd&&date>=c.isoStart&&date<=c.isoEnd);
    if(hit.length===1&&(r.year!==hit[0].year||r.cycle!==hit[0].cycle))add("Fecha corresponde a "+hit[0].cycle+"-"+hit[0].year+"; se conserva "+r.cycle+"-"+r.year+".");
    else if(hit.length!==1)add("Fecha sin correspondencia única en el calendario verificado.");
  }
  if(r.end&&(!prodIso_(r.end)||(date&&prodIso_(r.end)<date)))add("Revisar fecha término.");
 });
 library.forEach(r=>{if(r.visibility==="Publicar"&&!prodPublished_("library",r))warnings.push({kind:"library",row:r.row,label:r.title,message:"Marcado para publicar, pero no cumple las condiciones de lectura pública."})});
 return warnings;
}

function adminProdLoad(){
 const email=requireAdmin_(),b=prodBook_();
 if(!b)return {ready:false,email};
 const agenda=prodRows_(b,"agenda"),library=prodRows_(b,"library"),calendar=prodRows_(b,"calendar");
 return {ready:true,email,mode:"PROD_READ_ONLY",sheetUrl:b.getUrl(),agenda:agenda.map(r=>({...r,public:prodPublished_("agenda",r)})),library:library.map(r=>({...r,public:prodPublished_("library",r)})),calendar,warnings:prodDiagnostics_(agenda,library,calendar),fields:{agenda:PROD.agenda.keys.map((key,i)=>[key,PROD.agenda.headers[i]]),library:PROD.library.keys.map((key,i)=>[key,PROD.library.headers[i]])}};
}

function adminProdPreview(kind,row,label){
 requireAdmin_();if(!["agenda","library"].includes(kind)||!Number.isInteger(row)||row<5)throw Error("Registro inválido.");
 const b=prodBook_();if(!b)throw Error("Conexión de lectura no configurada.");
 const r=prodRows_(b,kind).find(x=>x.row===row);
 if(!r||(kind==="agenda"?r.id:r.title)!==label)throw Error("El registro cambió. Recarga antes de previsualizar.");
 const card=kind==="agenda"?reeTarjeta_({...r,startTime:reeHora_(r.startTime),endTime:reeHora_(r.endTime),participation:r.participation||(r.formUrl?"Con inscripción":"Solo informativa")}):reeRecurso_({...r,line:r.line==="Línea 1"?"1":"2"});
 return "<!doctype html><html lang='es-CL'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><meta name='referrer' content='no-referrer'><style>"+PUBLIC_CSS+"\nbody{padding:12px;background:#f6f8f5}.grid-events,.resources{display:block;max-width:380px;margin:auto}a{pointer-events:none}</style></head><body><div class='"+(kind==="agenda"?"grid-events":"resources")+"'>"+card+"</div></body></html>";
}

function doGet(e){
 if(e&&e.parameter&&e.parameter.modo==='produccion-v5')return doGetV5_();
 if(e&&e.parameter&&e.parameter.modo==='test-v4')return doGetV4Test_();
 if(e&&e.parameter&&e.parameter.modo==='test')return doGetTest_();
 try{requireAdmin_();return HtmlService.createHtmlOutput("<!doctype html><html lang=\"es-CL\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Red en Expansión | Administración V3</title><style>\n:root{--green:#285b43;--ink:#22382e;--muted:#65776c;--line:#d8e2da;--paper:#f4f6f3;--soft:#eaf1eb}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.5 system-ui,Arial,sans-serif}header{background:var(--green);color:white;padding:22px 4vw}header h1{font-size:25px;margin:0}header p{color:#e0eee3;margin:4px 0}main{max-width:1440px;margin:auto;padding:23px 3vw}h2{font-size:19px;margin:0 0 12px}h3{font-size:15px;margin:0 0 10px}p{margin:5px 0 12px}.notice{padding:12px 15px;border:1px solid #ddc68d;background:#fff9e9;border-radius:8px;margin-bottom:15px}.bar{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:12px 0}.spacer{flex:1}.muted{font-size:13px;color:var(--muted)}.error{color:#a12c23}button,input,select{font:inherit}button{cursor:pointer;color:var(--green);background:white;border:1px solid var(--line);border-radius:8px;padding:9px 13px;font-weight:640}button.active{background:var(--green);color:white}button:disabled{opacity:.55;cursor:default}input,select{min-width:0;width:100%;border:1px solid var(--line);background:white;color:var(--ink);border-radius:7px;padding:9px}.panel{background:white;border:1px solid var(--line);border-radius:12px;padding:17px;min-width:0}.layout{display:grid;grid-template-columns:minmax(220px,.85fr) minmax(0,1.7fr);gap:18px;align-items:start}.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:16px 0}.metric{background:white;border:1px solid var(--line);border-radius:10px;padding:13px}.metric strong{display:block;font-size:24px;line-height:1.2;color:var(--green)}.metric small{font-size:12px;color:var(--muted)}.list{max-height:680px;overflow:auto}.record{display:block;text-align:left;width:100%;margin-bottom:7px;padding:11px}.record.selected{background:var(--soft);border-color:#83a48c}.record small{display:block;color:var(--muted);font-weight:400;margin-top:3px}.fields{display:grid;grid-template-columns:1fr 1fr;gap:13px}.field{overflow-wrap:anywhere;border-bottom:1px solid var(--line);padding:0 0 9px;white-space:pre-wrap}.field label{display:block;color:var(--muted);font-size:12px;font-weight:650;margin-bottom:3px}.wide{grid-column:1/-1}.group{border:1px solid var(--line);border-radius:9px;padding:13px;margin:12px 0}.group summary{cursor:pointer;font-weight:650}.group[open] summary{margin-bottom:12px}#previewWrap{margin:12px 0 18px;border:1px solid var(--line);border-radius:10px}#previewStatus{min-height:20px;font-size:13px;margin:4px 0 10px}.tableWrap{overflow:auto}table{border-collapse:collapse;width:100%;font-size:13px;text-align:left}th,td{padding:9px;border-bottom:1px solid var(--line);vertical-align:top}th{color:var(--muted);font-weight:650}a{color:var(--green);font-weight:650}.tag{color:var(--green);background:var(--soft);border-radius:6px;padding:4px 8px;font-size:12px}.warn{background:#fff9e9;border-radius:6px;padding:7px 9px;margin:4px 0;font-size:13px}#message{min-height:23px}[hidden]{display:none!important}@media(max-width:800px){.layout{grid-template-columns:1fr}.list{max-height:300px}.stats{grid-template-columns:1fr 1fr}}@media(max-width:480px){.fields{grid-template-columns:1fr}main{padding:13px}.panel{padding:12px}}\n</style></head><body><header><h1>Red en Expansión</h1><p>Administración · Biogreen Chile</p></header><main>\n<div class=\"notice\"><strong>V3.1 · Datos reales en modo solo lectura.</strong> Puedes consultar, filtrar y previsualizar información. No hay acciones de edición ni publicación sobre la Agenda maestra.</div><div id=\"message\" role=\"status\" aria-live=\"polite\">Validando acceso…</div>\n<div id=\"setup\" class=\"panel\" hidden><h2>Falta configurar la conexión</h2><p>En las propiedades del proyecto administrativo, agrega REE_PROD_SHEET_ID con el identificador de la Agenda maestra vigente. No ingreses el ID en GitHub. Después recarga esta página.</p></div>\n<div id=\"app\" hidden><div class=\"bar\"><span class=\"muted\" id=\"identity\"></span><span class=\"spacer\"></span><a id=\"sheet\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir Agenda maestra ↗</a><button id=\"reload\">Recargar</button></div>\n<div class=\"stats\" id=\"stats\"></div><div class=\"bar\"><button data-section=\"agenda\">Agenda</button><button data-section=\"library\">Biblioteca</button><button data-section=\"calendar\">Calendario oficial</button><button data-section=\"warnings\">Revisión de datos</button></div>\n<div id=\"recordsView\" class=\"layout\"><section class=\"panel\"><h2 id=\"listTitle\">Actividades</h2><input id=\"search\" type=\"search\" placeholder=\"Buscar título, ID, ciclo o ciudad\"><div class=\"bar\"><select id=\"filter\" aria-label=\"Estado de visibilidad\"></select></div><p id=\"count\" class=\"muted\"></p><div class=\"list\" id=\"records\"></div></section><section class=\"panel\"><div class=\"bar\" style=\"margin-top:0\"><h2 id=\"title\" style=\"margin:0\">Selecciona un registro</h2><span class=\"spacer\"></span><span class=\"tag\">Solo lectura</span></div><p id=\"meta\" class=\"muted\"></p><div id=\"recordWarnings\"></div><div id=\"previewActions\" hidden><button id=\"previewButton\" type=\"button\">Previsualizar tarjeta pública</button><p class=\"muted\">Simulación de diseño. Los enlaces no se activan. Si el registro está oculto, no se publica.</p><div id=\"previewStatus\" role=\"status\" aria-live=\"polite\"></div></div><div id=\"previewWrap\" hidden><div id=\"preview\" aria-label=\"Vista de tarjeta pública\"></div></div><div id=\"detail\"></div></section></div>\n<section class=\"panel\" id=\"tableView\" hidden><h2 id=\"tableTitle\"></h2><p class=\"muted\" id=\"tableNote\"></p><div class=\"tableWrap\"><table id=\"table\"></table></div></section></div></main><script>\n'use strict';const $=id=>document.getElementById(id);\nlet data=null,section='agenda',selected=null,busy=false,request=0;\nconst groups={agenda:[['Información general',['id','title','year','cycle','start','end','city','modality','category','startTime','endTime','audience','location']],['Convocatoria y visibilidad',['participation','status','visibility','formUrl','accessUrl','capacity','capacityText','buttonText','badgeText','pendingText']],['Contenido para la red',['summary','detail','imageUrl','footerText']],['Información interna',['owner','notes','source']]],library:[['Identificación y contenido',['title','year','cycle','line','type','audience','description','url']],['Validación y visibilidad',['validation','visibility']],['Información interna',['notes']]]};\nfunction message(t,error=false){$('message').textContent=t;$('message').className=error?'error':'muted'}\nfunction lock(v){busy=v;$('reload').disabled=v;$('previewButton').disabled=v;document.querySelectorAll('[data-section]').forEach(b=>b.disabled=v)}\nfunction load(){lock(true);request++;message('Consultando la Agenda maestra…');google.script.run.withSuccessHandler(d=>{lock(false);data=d;$('setup').hidden=d.ready;$('app').hidden=!d.ready;if(!d.ready){message('Acceso autorizado. Configura la planilla real.');return}$('identity').textContent='Sesión autorizada · '+d.email;$('sheet').href=d.sheetUrl;metrics();openSection(section);message('Conexión real disponible · Escritura deshabilitada.');}).withFailureHandler(e=>{lock(false);$('app').hidden=true;$('setup').hidden=true;message(e.message||'No se pudo consultar la planilla.',true)}).adminProdLoad()}\nfunction metrics(){const root=$('stats');root.replaceChildren();[[data.agenda.length,'Actividades registradas'],[data.agenda.filter(x=>x.public).length,'Actividades que cumplen lectura pública'],[data.library.length,'Materiales registrados'],[data.warnings.length,'Observaciones para revisar']].forEach(([n,label])=>{const d=document.createElement('div');d.className='metric';const s=document.createElement('strong');s.textContent=n;const l=document.createElement('small');l.textContent=label;d.append(s,l);root.append(d)})}\nfunction openSection(k){section=k;selected=null;request++;document.querySelectorAll('[data-section]').forEach(b=>b.classList.toggle('active',b.dataset.section===k));const records=k==='agenda'||k==='library';$('recordsView').hidden=!records;$('tableView').hidden=records;if(records){$('listTitle').textContent=k==='agenda'?'Actividades':'Materiales';$('filter').replaceChildren();['Todos','Cumple lectura pública','No cumple lectura pública',...(k==='agenda'?['Visible','Histórico','Oculto']:['Publicar','No publicar'])].forEach(v=>{const o=document.createElement('option');o.value=o.textContent=v;$('filter').append(o)});$('search').value='';showRecord(null);renderList()}else if(k==='calendar'){makeTable('Calendario comercial oficial','Se muestran las fechas guardadas; los períodos pendientes no se estiman.',['Año','Ciclo','Desde','Hasta','Semanas','Estado'],data.calendar.map(c=>[c.year,c.cycle,c.start||'—',c.end||'—',c.weeks||'—',c.status]))}else{makeTable('Observaciones de integridad','No se ha modificado ningún registro. Las diferencias entre fechas y ciclos deben revisarse antes de automatizar la escritura.',['Sección','Fila','Registro','Observación'],data.warnings.map(w=>[w.kind==='agenda'?'Agenda':w.kind==='library'?'Biblioteca':'Calendario',w.row,w.label,w.message]))}}\nfunction makeTable(title,note,headers,rows){$('tableTitle').textContent=title;$('tableNote').textContent=note;const t=$('table');t.replaceChildren();const thead=document.createElement('thead'),hr=document.createElement('tr');headers.forEach(h=>{const th=document.createElement('th');th.textContent=h;hr.append(th)});thead.append(hr);t.append(thead);const body=document.createElement('tbody');if(!rows.length){const tr=document.createElement('tr'),td=document.createElement('td');td.colSpan=headers.length;td.textContent='Sin registros.';tr.append(td);body.append(tr)}rows.forEach(r=>{const tr=document.createElement('tr');r.forEach(v=>{const td=document.createElement('td');td.textContent=v??'';tr.append(td)});body.append(tr)});t.append(body)}\nfunction renderList(){const root=$('records');root.replaceChildren();const q=$('search').value.trim().toLowerCase(),f=$('filter').value;const rows=data[section].filter(r=>[r.title,r.id,r.year,r.cycle,r.city,r.category,r.type].join(' ').toLowerCase().includes(q)&&(f==='Todos'||(f==='Cumple lectura pública'?r.public:f==='No cumple lectura pública'?!r.public:r.visibility===f)));$('count').textContent=rows.length+' de '+data[section].length+' registros';if(!rows.length){root.textContent='No hay registros que coincidan.';return}rows.forEach(r=>{const b=document.createElement('button');b.type='button';b.className='record'+(selected?.row===r.row?' selected':'');b.textContent=r.title||'(Sin título)';const m=document.createElement('small');m.textContent=[r.id,r.cycle+'-'+r.year,r.visibility,r.start||r.type].filter(Boolean).join(' · ');b.append(m);b.onclick=()=>{if(!busy){showRecord(r);renderList()}};root.append(b)})}\nfunction showRecord(r){selected=r;request++;$('previewWrap').hidden=true;clearPreview();$('previewActions').hidden=!r;$('detail').replaceChildren();$('recordWarnings').replaceChildren();$('title').textContent=r?r.title||'(Sin título)':'Selecciona un registro';$('meta').textContent=r?'Fila '+r.row+' · '+(r.public?'Cumple lectura pública':'No cumple lectura pública')+' · '+(r.visibility||'Sin visibilidad'):'';if(!r)return;data.warnings.filter(w=>w.kind===section&&w.row===r.row).forEach(w=>{const p=document.createElement('div');p.className='warn';p.textContent=w.message;$('recordWarnings').append(p)});const labels=new Map(data.fields[section]);groups[section].forEach(([name,keys])=>{const d=document.createElement('details');d.className='group';d.open=name!=='Información interna';const s=document.createElement('summary');s.textContent=name;d.append(s);const grid=document.createElement('div');grid.className='fields';keys.forEach(k=>{const f=document.createElement('div');f.className='field'+(['title','summary','detail','description','notes','source','location','imageUrl','url','formUrl','accessUrl'].includes(k)?' wide':'');const l=document.createElement('label');l.textContent=labels.get(k)||k;const v=document.createElement('div');v.textContent=r[k]||'—';f.append(l,v);grid.append(f)});d.append(grid);$('detail').append(d)})}\nlet previewRoot=null;\nfunction clearPreview(){if(previewRoot)previewRoot.replaceChildren();$('previewStatus').textContent='';$('previewStatus').className='muted'}\nfunction renderPreview(payload){\n if(!payload||typeof payload.html!=='string'||typeof payload.css!=='string'||payload.html.length>600000||payload.css.length>100000)throw Error('Respuesta de previsualización inválida.');\n const t=document.createElement('template');t.innerHTML=payload.html;\n const tags=new Set(['ARTICLE','DIV','SPAN','IMG','I','H3','P','DETAILS','SUMMARY','A','STRONG','SMALL']);\n const attrs=new Set(['class','alt','loading','referrerpolicy','data-entry','data-id','data-year','data-cycle','data-city','data-city-text','data-modality','data-audience','data-archived','data-search','data-resource','data-line','href','src','target','rel']);\n for(const el of t.content.querySelectorAll('*')){\n  if(!tags.has(el.tagName))throw Error('Contenido no reconocido en la tarjeta.');\n  for(const a of Array.from(el.attributes)){\n   if(!attrs.has(a.name))throw Error('Atributo no permitido en la tarjeta.');\n   if(a.name==='src'&&(el.tagName!=='IMG'||!/^https:\\/\\//i.test(a.value)))el.removeAttribute('src');\n  }\n  if(el.tagName==='A'){el.removeAttribute('href');el.removeAttribute('target');el.removeAttribute('rel');el.setAttribute('aria-disabled','true');el.tabIndex=-1}\n  if(el.tagName==='IMG'){el.loading='eager';el.referrerPolicy='no-referrer';el.addEventListener('error',()=>{const parent=el.parentElement;if(!parent)return;const fallback=document.createElement('div');fallback.className='card-abstract liderazgo';const label=document.createElement('span');label.textContent='Imagen no disponible';fallback.append(label,document.createElement('i'));el.replaceWith(fallback)},{once:true})}\n }\n const node=t.content.querySelector('.event-card,.resource');if(!node)throw Error('No se recibió una tarjeta válida.');\n if(!previewRoot)previewRoot=$('preview').attachShadow({mode:'open'});\n const style=document.createElement('style');\n style.textContent=payload.css.replace(/:root\\b/g,':host')+'\\n:host{display:block;font:15px/1.5 Arial,Helvetica,sans-serif;color:var(--ink,#20392d)}.grid-events,.resources{display:block;max-width:380px;margin:0 auto}.event-card,.resource{display:flex;flex-direction:column;width:100%;min-width:0}a{pointer-events:none}.preview-surface{padding:12px;background:#f6f8f5;border-radius:10px}';\n const surface=document.createElement('div');surface.className='preview-surface';const wrapper=document.createElement('div');wrapper.className=payload.kind==='agenda'?'grid-events':'resources';wrapper.append(t.content);surface.append(wrapper);previewRoot.replaceChildren(style,surface);\n $('previewWrap').hidden=false;\n}\nfunction previewError(e){lock(false);const m=e&&e.message?e.message:'No se pudo previsualizar.';$('previewStatus').textContent=m;$('previewStatus').className='error';message(m,true)}\n$('previewButton').onclick=()=>{if(!selected||busy)return;const r=selected,k=section,n=++request;clearPreview();$('previewWrap').hidden=true;lock(true);$('previewStatus').textContent='Generando tarjeta…';message('Generando vista previa…');google.script.run.withSuccessHandler(payload=>{lock(false);if(n!==request)return;try{renderPreview(payload);$('previewStatus').textContent='Vista previa disponible.';message('Vista previa disponible · Solo lectura.')}catch(e){previewError(e)}}).withFailureHandler(previewError).adminProdPreviewCardV31(k,r.row,k==='agenda'?r.id:r.title)};\n$('reload').onclick=load;$('search').oninput=renderList;$('filter').onchange=renderList;document.querySelectorAll('[data-section]').forEach(b=>b.onclick=()=>{if(!busy)openSection(b.dataset.section)});load();\n</script></body></html>").setTitle('Red en Expansión · Administración V3');}
 catch(err){return HtmlService.createHtmlOutput('<h2>Acceso restringido</h2><p>Usa una cuenta Google autorizada.</p>');}
}


function adminProdPreviewCardV31(kind,row,label){
 requireAdmin_();if(!["agenda","library"].includes(kind)||!Number.isInteger(row)||row<5)throw Error("Registro inválido.");
 const b=prodBook_();if(!b)throw Error("Conexión de lectura no configurada.");
 const r=prodRows_(b,kind).find(x=>x.row===row);
 if(!r||(kind==="agenda"?r.id:r.title)!==label)throw Error("El registro cambió. Recarga antes de previsualizar.");
 const card=kind==="agenda"?reeTarjeta_({...r,startTime:reeHora_(r.startTime),endTime:reeHora_(r.endTime),participation:r.participation||(r.formUrl?"Con inscripción":"Solo informativa")}):reeRecurso_({...r,line:r.line==="Línea 1"?"1":"2"});
 return {kind,html:card,css:PUBLIC_CSS};
}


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
 return {ready:true,email,mode:"TEST_V4",schema:V4_SCHEMA,calendar:cal.verified,calendarAll:cal.all,state:{agenda,library},sheetUrl:b.getUrl(),counter:Number(b.getSheetByName("_Control IDs").getRange("B2").getValue()),formulaCount:agenda.reduce((n,r)=>n+r.locked.length,0),manualIdsRegistered:v42Registration_()?.sheetId===b.getId()};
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
 // El filtro original compara el año con texto, no con un número.
 if(key==="year")return "'"+value;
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
  for(const k of ["agenda","library"]){const s=v4Tab_(b,k),col=PROD[k].keys.indexOf("year")+1;for(const r of check.state[k])if(typeof s.getRange(r.row,col).getValue()!=="string")throw Error("El año comercial TEST no se guardó como texto.");}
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
  if(isNew&&(before.some(x=>x!==""&&x!==null)||forms.some(Boolean)))throw Error("La fila libre cambió. Recarga y vuelve a guardar.");
  const current=isNew?null:v4Decode_(kind,target,before,forms,display);
  if(current&&(!current.title||current.version!==expected))throw Error("El registro cambió. Recarga antes de guardar.");
  const clean=v4Clean_(kind,input,current,v4Cal_(b));
  const counter=b.getSheetByName("_Control IDs").getRange("B2");let next=null;
  if(kind==="agenda"){if(isNew){next=v42NextForSheet_(s,counter);clean.id=next.id}else{if(!current.id)throw Error("Registro sin ID. Revisa IDs pendientes TEST antes de editar.");clean.id=current.id}}
  const changed=keys.map((k,i)=>i).filter(i=>!forms[i]&&(isNew?String(clean[keys[i]]??"")!=="":String(clean[keys[i]]??"")!==String(current[keys[i]]??"")||(keys[i]==="year"&&typeof before[i]!=="string")));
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
   if(typeof range.getValues()[0][keys.indexOf("year")]!=="string")throw Error("El año comercial debe guardarse como texto.");
   const actual=v4Decode_(kind,target,range.getValues()[0],range.getFormulas()[0],range.getDisplayValues()[0]);
   if(changed.some(i=>String(actual[keys[i]]??"")!==String(clean[keys[i]]??"")))throw Error("El valor guardado no coincide con el solicitado.");
   audit.getRange(ar,6).setValue("CONFIRMADO");SpreadsheetApp.flush();
  }catch(err){
   let restored=true;
   try{completed.forEach(g=>s.getRange(target,g[0]+1,1,g.length).setValues([g.map(i=>typeof before[i]==="string"?(keys[i]==="year"&&before[i]?"'"+before[i]:textCell_(before[i])):before[i])]));SpreadsheetApp.flush();restored=v4Hash_(range.getValues()[0],range.getFormulas()[0])===v4Hash_(before,forms)}catch(e){restored=false}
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

function doGetV4Test_(){try{requireAdmin_();return HtmlService.createHtmlOutput("<!doctype html>\n<html lang=\"es-CL\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Red en Expansión | Administración TEST V4</title>\n<style>\n:root{--green:#285b43;--ink:#22382e;--muted:#64756c;--paper:#f4f6f3;--line:#d8e2da;--soft:#eaf1eb}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.5 system-ui,Arial,sans-serif}header{background:var(--green);color:white;padding:25px 4vw}header h1{font-size:26px;margin:0;font-weight:680}header p{margin:3px 0 0;color:#e1eee5}main{max-width:1440px;margin:auto;padding:24px 3vw}h2,h3{margin:0 0 10px;font-weight:680}h2{font-size:20px}h3{font-size:16px}p{margin:7px 0 12px}button,input,select,textarea{font:inherit}button{cursor:pointer;background:#fff;color:var(--green);border:1px solid var(--line);border-radius:8px;padding:9px 13px;font-weight:630}button.primary,button.active{background:var(--green);color:#fff;border-color:var(--green)}button:disabled{opacity:.5;cursor:default}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible{outline:2px solid #51785e;outline-offset:2px}.notice{border:1px solid #dfc68b;background:#fff9eb;border-radius:10px;padding:12px 15px;margin-bottom:14px;font-size:14px}.bar,.actions,.filters{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:12px 0}.bar .spacer{flex:1}.panel{background:#fff;border:1px solid var(--line);border-radius:13px;padding:18px;min-width:0}.layout{display:grid;grid-template-columns:minmax(240px,.8fr) minmax(0,1.7fr);gap:20px;align-items:start}.muted{color:var(--muted);font-size:13px}.error{color:#a12c23}.success{color:var(--green)}#message{min-height:23px;overflow-wrap:anywhere}#sheetLink{font-size:13px;color:var(--green);font-weight:630}.list{max-height:680px;overflow:auto}.record{display:block;text-align:left;width:100%;margin-bottom:7px;padding:12px}.record.selected{background:var(--soft);border-color:#88aa91}.record small{display:block;color:var(--muted);font-size:12px;font-weight:400;margin-top:4px}.tag{font-size:12px;background:var(--soft);color:var(--green);padding:4px 8px;border-radius:6px}.fields{display:grid;grid-template-columns:1fr 1fr;gap:12px}.group{margin:0 0 16px;border:1px solid var(--line);border-radius:10px;padding:14px}.group summary{cursor:pointer;font-weight:680}.group[open] summary{margin-bottom:14px}.group h3{margin:0 0 12px}.group .muted{margin:0 0 10px}.field{display:block;font-size:13px;font-weight:630;min-width:0}.field span{display:block;margin:0 0 5px}input,select,textarea{display:block;width:100%;min-width:0;border:1px solid var(--line);border-radius:7px;padding:9px;color:var(--ink);background:#fff}textarea{min-height:82px;resize:vertical}select:disabled{opacity:1;background:#f1f4f1;color:#52655a}.wide{grid-column:1/-1}.filters select{flex:1}.previewFrame{width:100%;height:610px;border:1px solid var(--line);border-radius:10px;background:var(--paper)}#previewWrap{margin-top:17px}#cycleInfo{margin:0 0 13px;padding:9px 11px;background:var(--soft);border-radius:7px;font-size:13px}#discardBox{padding:12px;background:#fff9eb;border:1px solid #dfc68b;border-radius:8px;margin:10px 0}#recordMeta{font-size:12px;color:var(--muted);overflow-wrap:anywhere;margin-top:7px}.divider{height:1px;background:var(--line);margin:14px 0}[hidden]{display:none!important}@media(max-width:840px){.layout{grid-template-columns:1fr}.list{max-height:320px}}@media(max-width:520px){main{padding:14px}.panel{padding:12px}.fields{grid-template-columns:1fr}.bar .spacer{display:none}header h1{font-size:22px}}\n</style></head><body>\n<header><h1>Red en Expansión</h1><p>Administración · Biogreen Chile</p></header>\n<main><div class=\"notice\"><strong>TEST V4.2 · Réplica de estructura real.</strong> Toda edición o publicación es simulada en la copia. La Agenda maestra y el portal público permanecen en solo lectura.</div>\n<div id=\"message\" role=\"status\" aria-live=\"polite\">Validando acceso…</div>\n<div id=\"setup\" class=\"panel\" hidden><h2>Crear copia de estructura real TEST V4</h2><p>Se creará un archivo independiente en Google Drive con las validaciones de Agenda y Biblioteca, el calendario oficial, las fórmulas de fecha y las vistas C4 y C5. Las actividades y materiales serán ficticios.</p><button class=\"primary\" id=\"create\">Crear copia TEST V4</button><p class=\"muted\">No se comparte automáticamente. Si ya existe y fue verificada, se reutiliza.</p></div>\n<div id=\"app\" hidden><div class=\"bar\"><span class=\"muted\" id=\"identity\"></span><span class=\"spacer\"></span><a id=\"sheetLink\" href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir copia V4 TEST ↗</a><button id=\"reload\">Recargar</button></div>\n<div class=\"bar\"><button id=\"agenda\">Agenda</button><button id=\"library\">Biblioteca</button><span class=\"spacer\"></span><span class=\"tag\" id=\"formulaCount\"></span><span class=\"tag\" id=\"counter\"></span></div><div class=\"bar\"><button id=\"manualIds\" type=\"button\">Activar IDs manuales TEST</button><button id=\"repairIds\" type=\"button\">Revisar IDs pendientes TEST</button><span class=\"muted\" id=\"manualStatus\"></span></div>\n<div id=\"discardBox\" hidden><strong>Tienes cambios sin guardar.</strong><div class=\"actions\"><button id=\"discard\">Descartar y continuar</button><button id=\"keep\" class=\"primary\">Seguir editando</button></div></div>\n<div class=\"layout\"><section class=\"panel\"><h2 id=\"listTitle\">Actividades</h2><input id=\"search\" type=\"search\" placeholder=\"Buscar título, ciclo o ciudad\"><div class=\"filters\"><select id=\"filter\" aria-label=\"Filtrar por visibilidad\"></select><button id=\"new\" class=\"primary\">Nuevo</button></div><p class=\"muted\" id=\"count\"></p><div class=\"list\" id=\"records\"></div></section>\n<section class=\"panel\"><div class=\"bar\" style=\"margin-top:0\"><h2 id=\"editorTitle\" style=\"margin:0\">Nuevo registro</h2><span class=\"spacer\"></span><span id=\"dirtyTag\" class=\"tag\" hidden>Sin guardar</span></div>\n<p id=\"recordMeta\"></p><div id=\"cycleInfo\" hidden></div><form id=\"form\"><div id=\"fields\"></div><div class=\"actions\"><button class=\"primary\" id=\"save\" type=\"submit\">Guardar prueba</button><button id=\"previewButton\" type=\"button\">Previsualizar</button><button id=\"duplicate\" type=\"button\">Duplicar</button></div><div class=\"divider\"></div><div class=\"actions\"><button id=\"publish\" type=\"button\">Simular publicar</button><button id=\"hide\" type=\"button\">Ocultar</button><button id=\"archive\" type=\"button\">Archivar</button></div><p class=\"muted\">Estos estados se guardan exclusivamente en la copia V4 TEST. El historial registra los campos modificados.</p></form>\n<div id=\"previewWrap\" hidden><h3>Vista de la tarjeta pública · Simulación</h3><p class=\"muted\">Se utiliza el renderizador y los estilos del portal. Los enlaces no se activan en esta vista.</p><div id=\"previewStatus\" role=\"status\" class=\"muted\"></div><div id=\"preview\" aria-label=\"Vista de tarjeta pública\"></div></div></section></div></div>\n</main><script>\n'use strict';\nconst $=id=>document.getElementById(id);\nconst GROUPS={\nagenda:[\n {title:'Información general',keys:['title','category','start','end','startTime','endTime','year','cycle','modality','city','audience','location']},\n {title:'Convocatoria y publicación',keys:['participation','status','visibility','formUrl','accessUrl','capacity','capacityText','buttonText','badgeText','pendingText']},\n {title:'Contenido para la red',keys:['summary','detail','imageUrl','footerText']},\n {title:'Información interna',keys:['owner','notes','source'],advanced:true}\n],\nlibrary:[\n {title:'Identificación del material',keys:['title','year','cycle','line','type','audience','url']},\n {title:'Contenido y publicación',keys:['description','validation','visibility']},\n {title:'Información interna',keys:['notes'],advanced:true}\n]};\nconst ADVANCED=new Set(['buttonText','badgeText','pendingText','capacityText','footerText']);\nlet schema,calendar=[],state,kind='agenda',selectedId='',revision='',locked=[],original={},busy=false,dirty=false,pending=null;\nfunction msg(s,error=false){$('message').textContent=s;$('message').className=error?'error':'success'}\nfunction setDirty(v){dirty=v;$('dirtyTag').hidden=!v;if(v)$('previewWrap').hidden=true}\nfunction lock(v){busy=v;['create','reload','agenda','library','new','save','previewButton','duplicate','publish','hide','archive','discard','keep','search','filter','manualIds','repairIds'].forEach(k=>$(k).disabled=v);$('fields').inert=v}\nfunction failure(e){lock(false);msg(e&&e.message?e.message:'No se pudo completar la operación.',true)}\nfunction guard(fn){if(busy)return;if(!dirty){fn();return}pending=fn;$('discardBox').hidden=false}\n$('discard').onclick=()=>{const f=pending;pending=null;$('discardBox').hidden=true;setDirty(false);if(f)f()};\n$('keep').onclick=()=>{pending=null;$('discardBox').hidden=true};\nfunction accept(data,keepId=''){\n schema=data.schema;calendar=data.calendar;state=data.state;\n $('identity').textContent='Sesión autorizada · '+data.email;\n $('setup').hidden=data.ready;$('app').hidden=!data.ready;\n if(!data.ready){msg('Acceso autorizado. Falta crear la copia V4 TEST.');return}\n $('sheetLink').href=data.sheetUrl;$('formulaCount').textContent=data.formulaCount+' fórmulas de Agenda protegidas';$('counter').textContent='Último ID: '+data.counter;$('manualStatus').textContent=data.manualIdsRegistered?'Activador registrado en esta copia TEST. Falta comprobarlo mediante una edición manual.':'Activador manual aún no registrado.';\n setFilterOptions();renderList();\n const r=state[kind].find(x=>String(x.row)===String(keepId));\n edit(r||{});\n msg('Copia V4 TEST disponible. El portal público permanece sin cambios.');\n}\nfunction load(keepId=''){lock(true);msg('Consultando copia V4 TEST…');google.script.run.withSuccessHandler(d=>{lock(false);accept(d,keepId)}).withFailureHandler(failure).adminV4Load()}\n$('create').onclick=()=>{lock(true);msg('Creando la copia, restaurando fórmulas y comprobando la vista por ciclo…');google.script.run.withSuccessHandler(d=>{lock(false);accept(d);msg('Copia V4 TEST creada y fórmulas verificadas.')}).withFailureHandler(failure).setupAdminV4()};\nfunction setFilterOptions(){const f=$('filter');f.replaceChildren();const opts=['Todas',...(kind==='agenda'?['Oculto','Visible','Histórico']:['No publicar','Publicar'])];opts.forEach(v=>{const o=document.createElement('option');o.textContent=v;o.value=v;f.append(o)});$('agenda').classList.toggle('active',kind==='agenda');$('library').classList.toggle('active',kind==='library');$('listTitle').textContent=kind==='agenda'?'Actividades':'Materiales';$('hide').textContent=kind==='agenda'?'Ocultar':'No publicar';$('archive').hidden=kind!=='agenda'}\nfunction renderList(){const root=$('records');root.replaceChildren();const q=$('search').value.trim().toLowerCase(),filter=$('filter').value;const rows=state[kind].filter(r=>(filter==='Todas'||r.visibility===filter)&&[r.title,r.cycle,r.city,r.status,r.visibility].join(' ').toLowerCase().includes(q));$('count').textContent=rows.length+' de '+state[kind].length+' registros';if(!rows.length){root.textContent='No hay registros que coincidan.';return}rows.forEach(r=>{const b=document.createElement('button');b.type='button';b.className='record'+(selectedId===String(r.row)?' selected':'');b.textContent=r.title;const m=document.createElement('small');m.textContent=[r.id||('Fila '+r.row),r.cycle+'-'+r.year,r.visibility,r.start||r.type,r.locked?.length?'Fecha calculada':''].filter(Boolean).join(' · ');b.append(m);b.onclick=()=>guard(()=>edit(r));root.append(b)})}\nfunction el(key){return $('form').elements.namedItem(key)}\nfunction fieldValue(key,r){if(r[key]!==undefined)return r[key];const defaults=kind==='agenda'?{visibility:'Oculto',status:'Próximamente',modality:'Presencial',participation:'Con inscripción',audience:'Toda la red'}:{visibility:'No publicar',validation:'Pendiente versión pública',audience:'Toda la red',year:calendar[0]?.year||'',cycle:calendar[0]?.cycle||''};return defaults[key]||''}\nfunction buildField(def,r){\n const [key,label,type,options,required]=def,l=document.createElement('label'),s=document.createElement('span');l.className='field'+(type==='textarea'||key==='title'?' wide':'');l.dataset.key=key;s.textContent=label+(required?' *':'');l.append(s);const e=document.createElement(options?'select':type==='textarea'?'textarea':'input');e.name=key;e.required=!!required;\n if(options){const blank=document.createElement('option');blank.value='';blank.textContent='Seleccionar';e.append(blank);options.forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;e.append(o)})}\n else if(type!=='textarea'){e.type=type;if(type==='number'){e.min=0;e.max=100000;e.step=1}}\n if(options&&r[key]&&!options.includes(r[key])){const o=document.createElement('option');o.value=o.textContent=r[key];e.append(o)}e.value=fieldValue(key,r);if((kind==='agenda'&&['year','cycle'].includes(key))||locked.includes(key)){e.disabled=true;e.required=false;if(locked.includes(key))s.textContent=label+' · Fórmula protegida'}\n l.append(e);return l;\n}\nfunction edit(r){\n selectedId=r.row?String(r.row):'';revision=r.version||'';locked=Array.isArray(r.locked)?r.locked.slice():[];original=r;setDirty(false);$('discardBox').hidden=true;pending=null;\n $('editorTitle').textContent=selectedId?(kind==='agenda'?'Editar actividad':'Editar material'):(kind==='agenda'?'Nueva actividad':'Nuevo material');$('recordMeta').textContent=selectedId?[r.id||('Fila '+r.row),'Fila '+r.row,locked.length?'Campos calculados protegidos: '+locked.map(k=>k==='start'?'Fecha inicio':k==='end'?'Fecha término':k).join(', '):''].filter(Boolean).join(' · '):'';\n $('duplicate').hidden=!selectedId;$('fields').replaceChildren();\n const defs=new Map(schema[kind].map(d=>[d[0],d]));\n GROUPS[kind].forEach(g=>{const panel=document.createElement(g.advanced?'details':'section');panel.className='group';const title=document.createElement(g.advanced?'summary':'h3');title.textContent=g.title;panel.append(title);const grid=document.createElement('div');grid.className='fields';let extra=null,extraGrid=null;\n g.keys.forEach(key=>{const field=buildField(defs.get(key),r);if(kind==='agenda'&&ADVANCED.has(key)){if(!extra){extra=document.createElement('details');extra.className='wide';const s=document.createElement('summary');s.textContent='Personalizar mensajes y botones';extra.append(s);extraGrid=document.createElement('div');extraGrid.className='fields';extra.append(extraGrid)}extraGrid.append(field)}else grid.append(field)});\n if(extra)grid.append(extra);panel.append(grid);$('fields').append(panel)});\n $('previewWrap').hidden=true;clearPreview();updateDerived();renderList();\n}\nfunction updateDerived(){\n $('cycleInfo').hidden=kind!=='agenda';\n if(kind!=='agenda')return;\n const date=el('start').value,hit=calendar.filter(c=>date&&date>=c.start&&date<=c.end);\n el('year').value=hit.length===1?hit[0].year:(locked.includes('start')?original.year:'');el('cycle').value=hit.length===1?hit[0].cycle:(locked.includes('start')?original.cycle:'');\n $('cycleInfo').textContent=hit.length===1?'Ciclo calculado: '+hit[0].cycle+'-'+hit[0].year+' · '+hit[0].start+' al '+hit[0].end+(locked.includes('start')?' · Fecha vinculada al calendario':' · Calendario oficial copiado'):locked.includes('start')?'Fecha oficial pendiente; conserva el ciclo '+original.cycle+'-'+original.year+' y la actividad oculta.':date?'Fecha fuera del calendario verificado.':'Selecciona una fecha para calcular el año comercial y el ciclo.';\n const participation=el('participation').value;\n ['formUrl','capacity','accessUrl'].forEach(k=>{const visible=k==='accessUrl'?participation==='Acceso directo':participation==='Con inscripción';const control=el(k);control.disabled=!visible;control.closest('label').hidden=!visible});\n}\nfunction data(){return Object.fromEntries(new FormData($('form')).entries())}\n$('form').addEventListener('input',e=>{if(kind==='agenda'&&e.target.name==='modality'&&el('modality').value==='Virtual'&&!el('city').value)el('city').value='Virtual';updateDerived();setDirty(true)});\n$('form').addEventListener('change',()=>{updateDerived();setDirty(true)});\nfunction validate(){if(!$('form').reportValidity())return false;if(kind==='agenda'&&!el('cycle').value){msg('La fecha no pertenece a un ciclo del calendario verificado.',true);return false}return true}\nfunction save(){if(busy||!validate())return;const input=data(),row=Number(selectedId)||0,exp=revision;lock(true);msg('Guardando en la copia V4 TEST…');google.script.run.withSuccessHandler(r=>{lock(false);accept(r.data,r.row);msg(r.message||'Guardado en copia TEST. Producción intacta.')}).withFailureHandler(failure).adminV4Save(kind,input,row,exp)}\n$('form').onsubmit=e=>{e.preventDefault();save()};\nlet previewRoot=null;\nfunction clearPreview(){if(previewRoot)previewRoot.replaceChildren();$('previewStatus').textContent='';$('previewStatus').className='muted'}\nfunction renderPreview(payload){\n if(!payload||typeof payload.html!=='string'||typeof payload.css!=='string'||payload.html.length>600000||payload.css.length>100000)throw Error('Respuesta de previsualización inválida.');\n const t=document.createElement('template');t.innerHTML=payload.html;\n const tags=new Set(['ARTICLE','DIV','SPAN','IMG','I','H3','P','DETAILS','SUMMARY','A','STRONG','SMALL']);\n const attrs=new Set(['class','alt','loading','referrerpolicy','data-entry','data-id','data-year','data-cycle','data-city','data-city-text','data-modality','data-audience','data-archived','data-search','data-resource','data-line','href','src','target','rel']);\n for(const el of t.content.querySelectorAll('*')){\n  if(!tags.has(el.tagName))throw Error('Contenido no reconocido en la tarjeta.');\n  for(const a of Array.from(el.attributes)){\n   if(!attrs.has(a.name))throw Error('Atributo no permitido en la tarjeta.');\n   if(a.name==='src'&&(el.tagName!=='IMG'||!/^https:\\/\\//i.test(a.value)))el.removeAttribute('src');\n  }\n  if(el.tagName==='A'){el.removeAttribute('href');el.removeAttribute('target');el.removeAttribute('rel');el.setAttribute('aria-disabled','true');el.tabIndex=-1}\n  if(el.tagName==='IMG'){el.loading='eager';el.referrerPolicy='no-referrer';el.addEventListener('error',()=>{const parent=el.parentElement;if(!parent)return;const fallback=document.createElement('div');fallback.className='card-abstract liderazgo';const label=document.createElement('span');label.textContent='Imagen no disponible';fallback.append(label,document.createElement('i'));el.replaceWith(fallback)},{once:true})}\n }\n const node=t.content.querySelector('.event-card,.resource');if(!node)throw Error('No se recibió una tarjeta válida.');\n if(!previewRoot)previewRoot=$('preview').attachShadow({mode:'open'});\n const style=document.createElement('style');\n style.textContent=payload.css.replace(/:root\\b/g,':host')+'\\n:host{display:block;font:15px/1.5 Arial,Helvetica,sans-serif;color:var(--ink,#20392d)}.grid-events,.resources{display:block;max-width:380px;margin:0 auto}.event-card,.resource{display:flex;flex-direction:column;width:100%;min-width:0}a{pointer-events:none}.preview-surface{padding:12px;background:#f6f8f5;border-radius:10px}';\n const surface=document.createElement('div');surface.className='preview-surface';const wrapper=document.createElement('div');wrapper.className=payload.kind==='agenda'?'grid-events':'resources';wrapper.append(t.content);surface.append(wrapper);previewRoot.replaceChildren(style,surface);\n $('previewWrap').hidden=false;\n}\n$('previewButton').onclick=()=>{if(busy||!validate())return;clearPreview();$('previewWrap').hidden=true;lock(true);msg('Generando tarjeta…');google.script.run.withSuccessHandler(payload=>{lock(false);try{renderPreview(payload);$('previewStatus').textContent='Vista previa disponible.';msg('Previsualización lista.');$('previewWrap').scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){failure(e)}}).withFailureHandler(failure).adminV4Preview(kind,data(),Number(selectedId)||0,revision)};\n$('duplicate').onclick=()=>{if(busy)return;const r={};schema[kind].forEach(([key])=>{r[key]=el(key).value});r.title=(r.title||'')+' (copia)';r.visibility=kind==='agenda'?'Oculto':'No publicar';edit(r);setDirty(true);msg('Copia preparada. Las fechas calculadas se copian como fechas independientes; no se copian fórmulas ni ID. Presiona Guardar prueba.')};\nfunction visibility(value){if(busy)return;el('visibility').value=value;setDirty(true);save()}\n$('publish').onclick=()=>visibility(kind==='agenda'?'Visible':'Publicar');$('hide').onclick=()=>visibility(kind==='agenda'?'Oculto':'No publicar');$('archive').onclick=()=>visibility('Histórico');\nfunction switchTo(k){if(k===kind)return;guard(()=>{kind=k;$('search').value='';setFilterOptions();edit({})})}\n$('manualIds').onclick=()=>guard(()=>{lock(true);msg('Registrando activador de edición en la copia TEST…');google.script.run.withSuccessHandler(r=>{lock(false);accept(r.data,selectedId);msg(r.message)}).withFailureHandler(failure).adminV42InstallManualIds()});\n$('repairIds').onclick=()=>guard(()=>{lock(true);msg('Revisando filas sin ID en la copia TEST…');google.script.run.withSuccessHandler(r=>{lock(false);accept(r.data,selectedId);msg(r.message)}).withFailureHandler(failure).adminV42RepairManualIds()});\n$('agenda').onclick=()=>switchTo('agenda');$('library').onclick=()=>switchTo('library');$('search').oninput=renderList;$('filter').onchange=renderList;$('new').onclick=()=>guard(()=>edit({}));$('reload').onclick=()=>guard(()=>load(selectedId));load();\n</script></body></html>").setTitle('Red en Expansión · Administración TEST V4');}catch(err){return HtmlService.createHtmlOutput('<h2>Acceso restringido</h2><p>Usa una cuenta Google autorizada.</p>');}}


/** V4.2 · Activador instalable únicamente para TEST, mismo ScriptLock que el administrador. */
function v42Registration_(){
 const raw=PropertiesService.getScriptProperties().getProperty("REE_V42_TEST_MANUAL_TRIGGER");
 if(!raw)return null;
 try{return JSON.parse(raw)}catch(e){throw Error("Registro del activador TEST inválido.")}
}

function v42NextForSheet_(s,counter){
 const n=Math.max(0,s.getLastRow()-4);if(n>5000)throw Error("Demasiadas filas para revisar IDs TEST.");
 const ids=n?s.getRange(5,1,n,1).getValues().flat().map(x=>String(x||"").trim()):[];
 const present=ids.filter(Boolean);
 if(new Set(present).size!==present.length)throw Error("Hay IDs duplicados. No se asignarán nuevos IDs hasta revisar la Agenda TEST.");
 return v4NextId_(Number(counter.getValue()),ids);
}

function v42Eligible_(values,forms){
 return !String(values[0]||"").trim()&&!forms[0]&&[1,2,6].every(i=>String(values[i]??"").trim()!=="");
}

function v42AssignRows_(b,start,end,actor){
 // Caller MUST hold this project's ScriptLock (also used by adminV4Save).
 v4AssertDestination_(b);
 const s=v4Tab_(b,"agenda"),counter=b.getSheetByName("_Control IDs")?.getRange("B2");
 if(!counter)throw Error("Falta control de IDs TEST.");
 const first=Math.max(5,start),last=Math.min(end,V4.limits.agenda,s.getMaxRows());
 if(last<first)return 0;
 let count=0;
 for(let row=first;row<=last;row++){
  const range=s.getRange(row,1,1,7),v=range.getValues()[0],f=range.getFormulas()[0];
  if(!v42Eligible_(v,f))continue;
  const next=v42NextForSheet_(s,counter),audit=b.getSheetByName(V4.audit),ar=audit.getLastRow()+1;
  const from={id:"",year:String(v[1]??"")},to={id:next.id,year:String(v[1]??"").trim()};
  // If a user has changed this row meanwhile, do not assign the old snapshot.
  const current=range.getValues()[0],cf=range.getFormulas()[0];
  if(v4Hash_(v,f)!==v4Hash_(current,cf))continue;
  audit.getRange(ar,1,1,10).setValues([[new Date().toISOString(),textCell_(actor),"agenda",next.id,"Asignación ID manual TEST","PENDIENTE",row,"id"+(typeof v[1]==="number"&&!f[1]?", year":""),JSON.stringify(from),JSON.stringify(to)]]);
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

function adminV42InstallManualIds(){
 const email=requireAdmin_(),lock=LockService.getScriptLock();lock.waitLock(10000);
 try{
  const b=v4Book_();if(!b)throw Error("Primero crea o conecta la copia TEST.");
  const p=PropertiesService.getScriptProperties(),old=v42Registration_();
  if(old&&(old.owner!==email||old.sheetId!==b.getId()))throw Error("Ya existe un registro de activador para otra cuenta o copia. No se creó otro.");
  const all=ScriptApp.getProjectTriggers().filter(t=>t.getHandlerFunction()==="reeV42ManualEdit_");
  const matching=all.filter(t=>t.getTriggerSourceId()===b.getId()&&t.getEventType()===ScriptApp.EventType.ON_EDIT);
  if(all.length!==matching.length||matching.length>1)throw Error("Hay activadores TEST incompatibles o duplicados. Revísalos antes de continuar.");
  const t=matching[0]||ScriptApp.newTrigger("reeV42ManualEdit_").forSpreadsheet(b).onEdit().create();
  p.setProperty("REE_V42_TEST_MANUAL_TRIGGER",JSON.stringify({owner:email,sheetId:b.getId(),uid:String(t.getUniqueId())}));
  return {data:v4Load_(email,b),message:"Activador de edición manual registrado. Prueba creando una actividad en la copia TEST."};
 }finally{lock.releaseLock()}
}

function reeV42ManualEdit_(e){
 if(!e||!e.range||!e.source)return;
 const reg=v42Registration_(),p=PropertiesService.getScriptProperties();
 if(!reg||String(e.triggerUid||"")!==reg.uid||e.source.getId()!==reg.sheetId||reg.sheetId!==p.getProperty(V4.property))return;
 const owner=String(Session.getEffectiveUser().getEmail()||"").trim().toLowerCase();
 const allowed=String(p.getProperty("REE_ADMIN_EMAILS")||"").split(/[,;\n]/).map(x=>x.trim().toLowerCase()).filter(Boolean);
 if(!owner||owner!==reg.owner||!allowed.includes(owner))throw Error("Titular del activador TEST no autorizado.");
 if(e.range.getSheet().getName()!=="Agenda maestra")return;
 const lock=LockService.getScriptLock();lock.waitLock(10000);
 try{
  const b=v4Book_();if(!b||b.getId()!==e.source.getId())throw Error("Copia TEST distinta.");
  let actor="Editor manual no identificado";try{const email=e.user?.getEmail();if(email)actor=email}catch(err){}
  v42AssignRows_(b,e.range.getRow(),e.range.getLastRow(),actor);
 }finally{lock.releaseLock()}
}

function adminV42RepairManualIds(){
 const email=requireAdmin_(),lock=LockService.getScriptLock();lock.waitLock(10000);
 try{
  const b=v4Book_();if(!b)throw Error("Primero conecta la copia TEST.");
  const n=v42AssignRows_(b,5,V4.limits.agenda,email+" · revisión manual de IDs");
  return {data:v4Load_(email,b),message:n+" IDs pendientes asignados en la copia TEST. No se alteró producción."};
 }finally{lock.releaseLock()}
}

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

function doGetV5_(){try{requireAdmin_();return HtmlService.createHtmlOutput("<!doctype html>\n<html lang=\"es-CL\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>Red en Expansión | Administración V5</title>\n<style>\n:root{--green:#285b43;--ink:#22382e;--muted:#64756c;--paper:#f4f6f3;--line:#d8e2da;--soft:#eaf1eb}*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:15px/1.5 system-ui,Arial,sans-serif}header{background:var(--green);color:white;padding:25px 4vw}header h1{font-size:26px;margin:0;font-weight:680}header p{margin:3px 0 0;color:#e1eee5}main{max-width:1440px;margin:auto;padding:24px 3vw}h2,h3{margin:0 0 10px;font-weight:680}h2{font-size:20px}h3{font-size:16px}p{margin:7px 0 12px}button,input,select,textarea{font:inherit}button{cursor:pointer;background:#fff;color:var(--green);border:1px solid var(--line);border-radius:8px;padding:9px 13px;font-weight:630}button.primary,button.active{background:var(--green);color:#fff;border-color:var(--green)}button:disabled{opacity:.5;cursor:default}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible{outline:2px solid #51785e;outline-offset:2px}.notice{border:1px solid #dfc68b;background:#fff9eb;border-radius:10px;padding:12px 15px;margin-bottom:14px;font-size:14px}.bar,.actions,.filters{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:12px 0}.bar .spacer{flex:1}.panel{background:#fff;border:1px solid var(--line);border-radius:13px;padding:18px;min-width:0}.layout{display:grid;grid-template-columns:minmax(240px,.8fr) minmax(0,1.7fr);gap:20px;align-items:start}.muted{color:var(--muted);font-size:13px}.error{color:#a12c23}.success{color:var(--green)}#message{min-height:23px;overflow-wrap:anywhere}#sheetLink{font-size:13px;color:var(--green);font-weight:630}.list{max-height:680px;overflow:auto}.record{display:block;text-align:left;width:100%;margin-bottom:7px;padding:12px}.record.selected{background:var(--soft);border-color:#88aa91}.record small{display:block;color:var(--muted);font-size:12px;font-weight:400;margin-top:4px}.tag{font-size:12px;background:var(--soft);color:var(--green);padding:4px 8px;border-radius:6px}.fields{display:grid;grid-template-columns:1fr 1fr;gap:12px}.group{margin:0 0 16px;border:1px solid var(--line);border-radius:10px;padding:14px}.group summary{cursor:pointer;font-weight:680}.group[open] summary{margin-bottom:14px}.group h3{margin:0 0 12px}.group .muted{margin:0 0 10px}.field{display:block;font-size:13px;font-weight:630;min-width:0}.field span{display:block;margin:0 0 5px}input,select,textarea{display:block;width:100%;min-width:0;border:1px solid var(--line);border-radius:7px;padding:9px;color:var(--ink);background:#fff}textarea{min-height:82px;resize:vertical}select:disabled{opacity:1;background:#f1f4f1;color:#52655a}.wide{grid-column:1/-1}.filters select{flex:1}.previewFrame{width:100%;height:610px;border:1px solid var(--line);border-radius:10px;background:var(--paper)}#previewWrap{margin-top:17px}#cycleInfo{margin:0 0 13px;padding:9px 11px;background:var(--soft);border-radius:7px;font-size:13px}#discardBox{padding:12px;background:#fff9eb;border:1px solid #dfc68b;border-radius:8px;margin:10px 0}#recordMeta{font-size:12px;color:var(--muted);overflow-wrap:anywhere;margin-top:7px}.divider{height:1px;background:var(--line);margin:14px 0}[hidden]{display:none!important}@media(max-width:840px){.layout{grid-template-columns:1fr}.list{max-height:320px}}@media(max-width:520px){main{padding:14px}.panel{padding:12px}.fields{grid-template-columns:1fr}.bar .spacer{display:none}header h1{font-size:22px}}\n</style></head><body>\n<header><h1>Red en Expansión</h1><p>Administración · Biogreen Chile</p></header>\n<main><div class=\"notice\" id=\"modeNotice\"><strong>V5 · Agenda maestra real.</strong> Consultando estado de escritura…</div>\n<div id=\"message\" role=\"status\" aria-live=\"polite\">Validando acceso…</div>\n<div id=\"setup\" hidden><button id=\"create\" hidden disabled>Sin configuración de copia</button></div>\n<div id=\"app\" hidden><div class=\"bar\"><span class=\"muted\" id=\"identity\"></span><span class=\"spacer\"></span><a id=\"sheetLink\" href=\"#\" target=\"_blank\" rel=\"noopener noreferrer\">Abrir Agenda maestra real ↗</a><button id=\"reload\">Recargar</button></div>\n<div class=\"bar\"><button id=\"agenda\">Agenda</button><button id=\"library\">Biblioteca</button><span class=\"spacer\"></span><span class=\"tag\" id=\"formulaCount\"></span><span class=\"tag\" id=\"counter\"></span></div><div class=\"bar\"><button id=\"manualIds\" type=\"button\" hidden>Habilitar escritura real</button><button id=\"pause\" type=\"button\" hidden>Pausar escritura real</button><button id=\"repairIds\" type=\"button\" hidden>Revisar IDs pendientes</button><span class=\"muted\" id=\"manualStatus\"></span></div>\n<div id=\"discardBox\" hidden><strong>Tienes cambios sin guardar.</strong><div class=\"actions\"><button id=\"discard\">Descartar y continuar</button><button id=\"keep\" class=\"primary\">Seguir editando</button></div></div>\n<div class=\"layout\"><section class=\"panel\"><h2 id=\"listTitle\">Actividades</h2><input id=\"search\" type=\"search\" placeholder=\"Buscar título, ciclo o ciudad\"><div class=\"filters\"><select id=\"filter\" aria-label=\"Filtrar por visibilidad\"></select><button id=\"new\" class=\"primary\">Nuevo</button></div><p class=\"muted\" id=\"count\"></p><div class=\"list\" id=\"records\"></div></section>\n<section class=\"panel\"><div class=\"bar\" style=\"margin-top:0\"><h2 id=\"editorTitle\" style=\"margin:0\">Nuevo registro</h2><span class=\"spacer\"></span><span id=\"dirtyTag\" class=\"tag\" hidden>Sin guardar</span></div>\n<p id=\"recordMeta\"></p><div id=\"cycleInfo\" hidden></div><form id=\"form\"><div id=\"fields\"></div><div class=\"actions\"><button class=\"primary\" id=\"save\" type=\"submit\">Guardar</button><button id=\"previewButton\" type=\"button\">Previsualizar</button><button id=\"duplicate\" type=\"button\">Duplicar</button></div><div class=\"divider\"></div><div class=\"actions\"><button id=\"publish\" type=\"button\">Publicar</button><button id=\"hide\" type=\"button\">Ocultar</button><button id=\"archive\" type=\"button\">Archivar</button></div><p class=\"muted\">Con la escritura habilitada, los cambios afectan la Agenda maestra y pueden aparecer en el portal público. El historial registra los campos modificados.</p></form>\n<div id=\"previewWrap\" hidden><h3>Vista de la tarjeta pública</h3><p class=\"muted\">Se utiliza el renderizador y los estilos del portal. Los enlaces no se activan en esta vista.</p><div id=\"previewStatus\" role=\"status\" class=\"muted\"></div><div id=\"preview\" aria-label=\"Vista de tarjeta pública\"></div></div></section></div></div>\n</main><script>\n'use strict';\nconst $=id=>document.getElementById(id);\nconst GROUPS={\nagenda:[\n {title:'Información general',keys:['title','category','start','end','startTime','endTime','year','cycle','modality','city','audience','location']},\n {title:'Convocatoria y publicación',keys:['participation','status','visibility','formUrl','accessUrl','capacity','capacityText','buttonText','badgeText','pendingText']},\n {title:'Contenido para la red',keys:['summary','detail','imageUrl','footerText']},\n {title:'Información interna',keys:['owner','notes','source'],advanced:true}\n],\nlibrary:[\n {title:'Identificación del material',keys:['title','year','cycle','line','type','audience','url']},\n {title:'Contenido y publicación',keys:['description','validation','visibility']},\n {title:'Información interna',keys:['notes'],advanced:true}\n]};\nconst ADVANCED=new Set(['buttonText','badgeText','pendingText','capacityText','footerText']);\nlet schema,calendar=[],state,kind='agenda',selectedId='',revision='',locked=[],original={},busy=false,dirty=false,pending=null,writable=false,canActivate=false,canPause=false;\nfunction msg(s,error=false){$('message').textContent=s;$('message').className=error?'error':'success'}\nfunction setDirty(v){dirty=v;$('dirtyTag').hidden=!v;if(v)$('previewWrap').hidden=true}\nfunction lock(v){busy=v;['reload','agenda','library','previewButton','discard','keep','search','filter'].forEach(k=>$(k).disabled=v);['new','save','duplicate','publish','hide','archive','repairIds'].forEach(k=>$(k).disabled=v||!writable);$('manualIds').disabled=v||!canActivate||writable;$('pause').disabled=v||!writable||!canPause;$('fields').inert=v||!writable}\nfunction failure(e){writable=false;canActivate=false;lock(false);$('modeNotice').textContent='V5 · Operación no confirmada. Recarga antes de continuar.';msg(e&&e.message?e.message:'No se pudo completar la operación.',true)}\nfunction guard(fn){if(busy)return;if(!dirty){fn();return}pending=fn;$('discardBox').hidden=false}\n$('discard').onclick=()=>{const f=pending;pending=null;$('discardBox').hidden=true;setDirty(false);if(f)f()};\n$('keep').onclick=()=>{pending=null;$('discardBox').hidden=true};\nfunction accept(data,keepId=''){\n schema=data.schema;calendar=data.calendar;state=data.state;writable=data.writable===true;canActivate=data.canActivate===true;canPause=data.canPause===true;\n $('identity').textContent='Sesión autorizada · '+data.email;\n $('setup').hidden=data.ready;$('app').hidden=!data.ready;\n if(!data.ready){msg('Falta conectar la Agenda maestra real.');return}\n $('sheetLink').href=data.sheetUrl;$('formulaCount').textContent=data.formulaCount+' fórmulas de Agenda protegidas';$('counter').textContent='Último ID: '+data.counter;$('manualStatus').textContent=data.integrity.issues.length?data.integrity.issues.join(' · '):data.manualIdsRegistered?'Activador real registrado.':'Activador real aún no registrado.';$('manualIds').hidden=!canActivate||writable;$('pause').hidden=!writable||!canPause;$('repairIds').hidden=!writable;$('modeNotice').textContent=writable?'V5 · PRODUCCIÓN: escritura habilitada. Los cambios afectan la Agenda maestra real.':'V5 · PRODUCCIÓN: SOLO LECTURA. Escritura y activador real bloqueados hasta completar la transición.';\n setFilterOptions();renderList();\n const r=state[kind].find(x=>String(x.row)===String(keepId));\n edit(r||{});\n lock(false);msg(writable?'Agenda maestra real disponible para edición.':'Agenda maestra real conectada en solo lectura.');\n}\nfunction load(keepId=''){lock(true);msg('Consultando Agenda maestra real…');google.script.run.withSuccessHandler(d=>{lock(false);accept(d,keepId)}).withFailureHandler(failure).adminV5Load()}\n$('create').disabled=true;\nfunction setFilterOptions(){const f=$('filter');f.replaceChildren();const opts=['Todas',...(kind==='agenda'?['Oculto','Visible','Histórico']:['No publicar','Publicar'])];opts.forEach(v=>{const o=document.createElement('option');o.textContent=v;o.value=v;f.append(o)});$('agenda').classList.toggle('active',kind==='agenda');$('library').classList.toggle('active',kind==='library');$('listTitle').textContent=kind==='agenda'?'Actividades':'Materiales';$('hide').textContent=kind==='agenda'?'Ocultar':'No publicar';$('archive').hidden=kind!=='agenda'}\nfunction renderList(){const root=$('records');root.replaceChildren();const q=$('search').value.trim().toLowerCase(),filter=$('filter').value;const rows=state[kind].filter(r=>(filter==='Todas'||r.visibility===filter)&&[r.title,r.cycle,r.city,r.status,r.visibility].join(' ').toLowerCase().includes(q));$('count').textContent=rows.length+' de '+state[kind].length+' registros';if(!rows.length){root.textContent='No hay registros que coincidan.';return}rows.forEach(r=>{const b=document.createElement('button');b.type='button';b.className='record'+(selectedId===String(r.row)?' selected':'');b.textContent=r.title;const m=document.createElement('small');m.textContent=[r.id||('Fila '+r.row),r.cycle+'-'+r.year,r.visibility,r.start||r.type,r.locked?.length?'Fecha calculada':''].filter(Boolean).join(' · ');b.append(m);b.onclick=()=>guard(()=>edit(r));root.append(b)})}\nfunction el(key){return $('form').elements.namedItem(key)}\nfunction fieldValue(key,r){if(r[key]!==undefined)return r[key];const defaults=kind==='agenda'?{visibility:'Oculto',status:'Próximamente',modality:'Presencial',participation:'Con inscripción',audience:'Toda la red'}:{visibility:'No publicar',validation:'Pendiente versión pública',audience:'Toda la red',year:calendar[0]?.year||'',cycle:calendar[0]?.cycle||''};return defaults[key]||''}\nfunction buildField(def,r){\n const [key,label,type,options,required]=def,l=document.createElement('label'),s=document.createElement('span');l.className='field'+(type==='textarea'||key==='title'?' wide':'');l.dataset.key=key;s.textContent=label+(required?' *':'');l.append(s);const e=document.createElement(options?'select':type==='textarea'?'textarea':'input');e.name=key;e.required=!!required;\n if(options){const blank=document.createElement('option');blank.value='';blank.textContent='Seleccionar';e.append(blank);options.forEach(v=>{const o=document.createElement('option');o.value=v;o.textContent=v;e.append(o)})}\n else if(type!=='textarea'){e.type=type;if(type==='number'){e.min=0;e.max=100000;e.step=1}}\n if(options&&r[key]&&!options.includes(r[key])){const o=document.createElement('option');o.value=o.textContent=r[key];e.append(o)}e.value=fieldValue(key,r);if((kind==='agenda'&&['year','cycle'].includes(key))||locked.includes(key)){e.disabled=true;e.required=false;if(locked.includes(key))s.textContent=label+' · Fórmula protegida'}\n l.append(e);return l;\n}\nfunction edit(r){\n selectedId=r.row?String(r.row):'';revision=r.version||'';locked=Array.isArray(r.locked)?r.locked.slice():[];original=r;setDirty(false);$('discardBox').hidden=true;pending=null;\n $('editorTitle').textContent=selectedId?(kind==='agenda'?'Editar actividad':'Editar material'):(kind==='agenda'?'Nueva actividad':'Nuevo material');$('recordMeta').textContent=selectedId?[r.id||('Fila '+r.row),'Fila '+r.row,locked.length?'Campos calculados protegidos: '+locked.map(k=>k==='start'?'Fecha inicio':k==='end'?'Fecha término':k).join(', '):''].filter(Boolean).join(' · '):'';\n $('duplicate').hidden=!selectedId;$('fields').replaceChildren();\n const defs=new Map(schema[kind].map(d=>[d[0],d]));\n GROUPS[kind].forEach(g=>{const panel=document.createElement(g.advanced?'details':'section');panel.className='group';const title=document.createElement(g.advanced?'summary':'h3');title.textContent=g.title;panel.append(title);const grid=document.createElement('div');grid.className='fields';let extra=null,extraGrid=null;\n g.keys.forEach(key=>{const field=buildField(defs.get(key),r);if(kind==='agenda'&&ADVANCED.has(key)){if(!extra){extra=document.createElement('details');extra.className='wide';const s=document.createElement('summary');s.textContent='Personalizar mensajes y botones';extra.append(s);extraGrid=document.createElement('div');extraGrid.className='fields';extra.append(extraGrid)}extraGrid.append(field)}else grid.append(field)});\n if(extra)grid.append(extra);panel.append(grid);$('fields').append(panel)});\n $('previewWrap').hidden=true;clearPreview();updateDerived();renderList();\n}\nfunction updateDerived(){\n $('cycleInfo').hidden=kind!=='agenda';\n if(kind!=='agenda')return;\n const date=el('start').value,hit=calendar.filter(c=>date&&date>=c.start&&date<=c.end);\n el('year').value=hit.length===1?hit[0].year:(locked.includes('start')?original.year:'');el('cycle').value=hit.length===1?hit[0].cycle:(locked.includes('start')?original.cycle:'');\n $('cycleInfo').textContent=hit.length===1?'Ciclo calculado: '+hit[0].cycle+'-'+hit[0].year+' · '+hit[0].start+' al '+hit[0].end+(locked.includes('start')?' · Fecha vinculada al calendario':' · Calendario oficial'):locked.includes('start')?'Fecha oficial pendiente; conserva el ciclo '+original.cycle+'-'+original.year+' y la actividad oculta.':date?'Fecha fuera del calendario verificado.':'Selecciona una fecha para calcular el año comercial y el ciclo.';\n const participation=el('participation').value;\n ['formUrl','capacity','accessUrl'].forEach(k=>{const visible=k==='accessUrl'?participation==='Acceso directo':participation==='Con inscripción';const control=el(k);control.disabled=!visible;control.closest('label').hidden=!visible});\n}\nfunction data(){return Object.fromEntries(new FormData($('form')).entries())}\n$('form').addEventListener('input',e=>{if(kind==='agenda'&&e.target.name==='modality'&&el('modality').value==='Virtual'&&!el('city').value)el('city').value='Virtual';updateDerived();setDirty(true)});\n$('form').addEventListener('change',()=>{updateDerived();setDirty(true)});\nfunction validate(){if(!$('form').reportValidity())return false;if(kind==='agenda'&&!el('cycle').value){msg('La fecha no pertenece a un ciclo del calendario verificado.',true);return false}return true}\nfunction save(){if(busy||!writable||!validate())return;const input=data(),row=Number(selectedId)||0,exp=revision;lock(true);msg('Guardando en la Agenda maestra real…');google.script.run.withSuccessHandler(r=>{lock(false);accept(r.data,r.row);msg(r.message||'Guardado en Agenda maestra real.')}).withFailureHandler(failure).adminV5Save(kind,input,row,exp)}\n$('form').onsubmit=e=>{e.preventDefault();save()};\nlet previewRoot=null;\nfunction clearPreview(){if(previewRoot)previewRoot.replaceChildren();$('previewStatus').textContent='';$('previewStatus').className='muted'}\nfunction renderPreview(payload){\n if(!payload||typeof payload.html!=='string'||typeof payload.css!=='string'||payload.html.length>600000||payload.css.length>100000)throw Error('Respuesta de previsualización inválida.');\n const t=document.createElement('template');t.innerHTML=payload.html;\n const tags=new Set(['ARTICLE','DIV','SPAN','IMG','I','H3','P','DETAILS','SUMMARY','A','STRONG','SMALL']);\n const attrs=new Set(['class','alt','loading','referrerpolicy','data-entry','data-id','data-year','data-cycle','data-city','data-city-text','data-modality','data-audience','data-archived','data-search','data-resource','data-line','href','src','target','rel']);\n for(const el of t.content.querySelectorAll('*')){\n  if(!tags.has(el.tagName))throw Error('Contenido no reconocido en la tarjeta.');\n  for(const a of Array.from(el.attributes)){\n   if(!attrs.has(a.name))throw Error('Atributo no permitido en la tarjeta.');\n   if(a.name==='src'&&(el.tagName!=='IMG'||!/^https:\\/\\//i.test(a.value)))el.removeAttribute('src');\n  }\n  if(el.tagName==='A'){el.removeAttribute('href');el.removeAttribute('target');el.removeAttribute('rel');el.setAttribute('aria-disabled','true');el.tabIndex=-1}\n  if(el.tagName==='IMG'){el.loading='eager';el.referrerPolicy='no-referrer';el.addEventListener('error',()=>{const parent=el.parentElement;if(!parent)return;const fallback=document.createElement('div');fallback.className='card-abstract liderazgo';const label=document.createElement('span');label.textContent='Imagen no disponible';fallback.append(label,document.createElement('i'));el.replaceWith(fallback)},{once:true})}\n }\n const node=t.content.querySelector('.event-card,.resource');if(!node)throw Error('No se recibió una tarjeta válida.');\n if(!previewRoot)previewRoot=$('preview').attachShadow({mode:'open'});\n const style=document.createElement('style');\n style.textContent=payload.css.replace(/:root\\b/g,':host')+'\\n:host{display:block;font:15px/1.5 Arial,Helvetica,sans-serif;color:var(--ink,#20392d)}.grid-events,.resources{display:block;max-width:380px;margin:0 auto}.event-card,.resource{display:flex;flex-direction:column;width:100%;min-width:0}a{pointer-events:none}.preview-surface{padding:12px;background:#f6f8f5;border-radius:10px}';\n const surface=document.createElement('div');surface.className='preview-surface';const wrapper=document.createElement('div');wrapper.className=payload.kind==='agenda'?'grid-events':'resources';wrapper.append(t.content);surface.append(wrapper);previewRoot.replaceChildren(style,surface);\n $('previewWrap').hidden=false;\n}\n$('previewButton').onclick=()=>{if(busy||!validate())return;clearPreview();$('previewWrap').hidden=true;lock(true);msg('Generando tarjeta…');google.script.run.withSuccessHandler(payload=>{lock(false);try{renderPreview(payload);$('previewStatus').textContent='Vista previa disponible.';msg('Previsualización lista.');$('previewWrap').scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){failure(e)}}).withFailureHandler(failure).adminV5Preview(kind,data(),Number(selectedId)||0,revision)};\n$('duplicate').onclick=()=>{if(busy||!writable)return;const r={};schema[kind].forEach(([key])=>{r[key]=el(key).value});r.title=(r.title||'')+' (copia)';r.visibility=kind==='agenda'?'Oculto':'No publicar';edit(r);setDirty(true);msg('Copia preparada. Las fechas calculadas se copian como fechas independientes; no se copian fórmulas ni ID. Presiona Guardar.')};\nfunction visibility(value){if(busy||!writable)return;if((value==='Visible'||value==='Publicar')&&!window.confirm('¿Publicar este registro real en el portal?'))return;el('visibility').value=value;setDirty(true);save()}\n$('publish').onclick=()=>visibility(kind==='agenda'?'Visible':'Publicar');$('hide').onclick=()=>visibility(kind==='agenda'?'Oculto':'No publicar');$('archive').onclick=()=>visibility('Histórico');\nfunction switchTo(k){if(k===kind)return;guard(()=>{kind=k;$('search').value='';setFilterOptions();edit({})})}\n$('manualIds').onclick=()=>guard(()=>{if(!canActivate||writable)return;const phrase=window.prompt('Escritura real: confirma que se respaldó la Agenda, se deshabilitó el onEdit original y no hay ediciones simultáneas. Escribe ACTIVAR PRODUCCION.');if(phrase!=='ACTIVAR PRODUCCION')return;lock(true);msg('Verificando respaldo y registrando activador real…');google.script.run.withSuccessHandler(r=>{lock(false);accept(r.data,selectedId);msg(r.message)}).withFailureHandler(failure).adminV5Activate(phrase)});\n$('pause').onclick=()=>guard(()=>{if(!canPause||!writable||!window.confirm('¿Pausar escritura y generación automática real? No edites manualmente hasta restablecer la numeración.'))return;lock(true);google.script.run.withSuccessHandler(r=>{lock(false);accept(r.data,selectedId);msg(r.message)}).withFailureHandler(failure).adminV5Pause()});\n$('repairIds').onclick=()=>guard(()=>{if(!writable)return;lock(true);msg('Revisando filas reales sin ID…');google.script.run.withSuccessHandler(r=>{lock(false);accept(r.data,selectedId);msg(r.message)}).withFailureHandler(failure).adminV5RepairIds()});\nlock(false);$('agenda').onclick=()=>switchTo('agenda');$('library').onclick=()=>switchTo('library');$('search').oninput=renderList;$('filter').onchange=renderList;$('new').onclick=()=>guard(()=>edit({}));$('reload').onclick=()=>guard(()=>load(selectedId));load();\n</script></body></html>").setTitle('Red en Expansión · Administración V5')}catch(err){return HtmlService.createHtmlOutput('<h2>Acceso restringido</h2><p>Usa una cuenta Google autorizada.</p>')}}
