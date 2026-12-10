# Etapa 2 · Administración aislada

**El repositorio y todas sus ramas son públicos. Nunca incluir correos autorizados, IDs privados, credenciales ni registros reales.**

Instalación preferida: usar exclusivamente Instalacion_COMPLETA.gs (incluye el HTML). Code.gs y Admin.html son los componentes de referencia; no instalarlos junto con el archivo completo. Crear un proyecto Apps Script independiente del existente. Propiedad de secuencia de comandos REE_ADMIN_EMAILS: correo(s) autorizado(s), separados por coma. Implementar como app web ejecutada bajo la identidad del usuario que accede y restringida inicialmente al propietario/organización, según opciones de Workspace. Nunca permitir acceso anónimo. Las operaciones comprueban identidad activa, efectiva y lista autorizada.

Alcance: agenda (29 campos editables; ID de demostración generado por el servidor), biblioteca (11 campos), búsqueda, duplicación, edición, previsualización textual, visibilidad y persistencia por cuenta en UserProperties. Límite 8 KB de prueba. No conectado a ninguna planilla. Estados de biblioteca distintos de los confirmados por el lector público requieren validación posterior. No ingresar datos reales.

Pruebas pendientes en Apps Script: cuenta autorizada/no autorizada, sesión anónima, persistencia al recargar, concurrencia, comportamiento del formulario. Solo después conectar una planilla sintética. Para conexión real: respetar validaciones, fórmulas y el control de IDs existente (escrituras de Apps Script no disparan onEdit), mantener notas internas fuera de la salida pública, agregar auditoría y gestión de concurrencia, comprobar límites de filas del lector público. No cambiar main ni el despliegue público hasta validación.
