# CHANGELOG - Incremento Semana 11

## Nombre del proyecto
Inscripcion a talleres comunitarios.

## Integrantes
Juan Esteban Rendon Arroyave.

## Version entregada
v1.0-semana11-final

## Funcionalidad agregada o ajustada
Corregi el incremento semanal para que el formulario registre participantes de manera funcional. Tambien mejore la presentacion visual, agregue control de duplicados, persistencia con `localStorage`, carga de datos de ejemplo, exportacion CSV y mensajes claros para el usuario.

## Archivos modificados
- [x] `index.html`
- [x] `css/styles.css`
- [x] `js/app.js`
- [x] `js/tests.js`
- [x] `docs/03_checklist_requisitos.md`
- [x] `docs/04_matriz_pruebas.md`
- [x] `docs/05_bitacora_depuracion.md`
- [x] `README.md`
- [x] `evidencias/plantilla_evidencias.md`

## Validaciones implementadas
- [x] Nombre obligatorio y minimo de caracteres.
- [x] Edad numerica y mayor o igual a 12.
- [x] Telefono de 10 digitos.
- [x] Correo con formato valido.
- [x] Seleccion de taller.
- [x] Seleccion de jornada.
- [x] Confirmacion de datos.
- [x] Control de duplicados por telefono o correo dentro del mismo taller.

## Errores corregidos durante la depuracion
Corregi referencias incorrectas del DOM, eventos mal conectados, falta de `preventDefault`, validacion de edad invertida, lectura incorrecta del telefono, condicion principal invertida, guardado incorrecto en `localStorage`, ciclo de tabla con una posicion adicional y descripcion incorrecta del taller web.

## Pruebas realizadas
Probe carga inicial, formulario vacio, nombre corto, edad menor, telefono corto, telefono con letras, correo invalido, falta de taller, falta de confirmacion, registro valido, actualizacion de resumen, taller popular, boton limpiar, boton borrar registros, persistencia local, exportacion CSV, vista movil y pruebas automaticas en `tests.html`.

## Reflexion tecnica
Aprendi que depurar no es solo quitar errores visibles, sino revisar la logica completa del flujo. En este proyecto confirme que los ids del HTML deben coincidir con JavaScript, que las validaciones deben bloquear datos incorrectos antes de guardar y que las pruebas ayudan a comprobar que cada cambio funciona. Tambien entendi que una interfaz clara mejora la experiencia del usuario y hace mas facil verificar si el sistema esta respondiendo bien.
