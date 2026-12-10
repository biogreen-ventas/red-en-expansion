# Red en Expansión — transición a GitHub Pages

Estado: portal V2 publicado por su administradora en Google Apps Script; Mi Plan Comercial validado previamente en acceso público. Este repositorio permanece privado durante el desarrollo.

## Alcance de la migración

- Preservar la URL vigente y el QR de Mi Plan Comercial durante la transición.
- Alojar únicamente la interfaz pública en GitHub Pages, sin exponer planillas, datos personales, credenciales ni lógica de administración.
- Reutilizar la Agenda maestra y la Biblioteca como fuentes de datos. La interfaz actual depende de plantillas de Apps Script; debe adaptarse y probarse la lectura de datos públicos antes de publicar.
- Mantener el simulador oficial mediante enlace, sin duplicar cálculos.
- Mantener el guardado de Mi Plan Comercial en el dispositivo. El almacenamiento local depende del origen web; no se transfiere automáticamente entre Apps Script y GitHub Pages.
- Administración privada y autenticación: etapa posterior, con autorización del lado del servidor.

## Condiciones para publicar

1. Verificar agenda, biblioteca, filtros, inscripciones y enlaces con datos reales.
2. Validar el plan comercial y su persistencia en móvil y escritorio.
3. Revisar que el repositorio de publicación no incluya datos internos o secretos, incluso en su historial.
4. Confirmar autorización corporativa y configuración de Pages antes de cambiar visibilidad o distribuir una URL nueva.

No sustituir el portal operativo hasta completar estas verificaciones.
