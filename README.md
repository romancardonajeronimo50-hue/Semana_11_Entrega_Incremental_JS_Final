# Semana 11 - Entrega incremental JS

## Proyecto
Inscripcion a talleres comunitarios.

## Estado final
Deje el incremento funcionando como entrega final de la Semana 11. El formulario valida la informacion, guarda registros validos, evita duplicados, muestra una tabla de inscritos, actualiza indicadores superiores y conserva los datos en el navegador mediante `localStorage`.

## Proposito de mi entrega
En esta entrega corregi los errores principales de JavaScript, mejore la presentacion visual y complete la documentacion de evidencia solicitada. Mi objetivo fue dejar un proyecto claro, usable y comprobable desde Visual Studio Code y el navegador.

## Como ejecutar el proyecto
1. Abro la carpeta completa en Visual Studio Code.
2. Ejecuto `index.html` con Live Server o lo abro directamente en el navegador.
3. Pruebo el formulario con datos validos e invalidos.
4. Abro `tests.html` para verificar que las pruebas automaticas esten aprobadas.
5. Reviso la consola del navegador y confirmo que no aparezcan errores rojos.

## Funcionalidades terminadas
- Registro de participantes en talleres comunitarios.
- Validacion de nombre, edad, telefono, correo, taller, jornada y confirmacion.
- Rechazo de datos invalidos antes de guardar.
- Control de duplicados por telefono o correo dentro del mismo taller.
- Tabla dinamica de inscripciones.
- Eliminacion individual de registros.
- Borrado completo de registros.
- Carga de datos de ejemplo.
- Exportacion CSV de las inscripciones.
- Resumen automatico de total, validos, pendientes y taller con mayor demanda.
- Persistencia local con `localStorage`.
- Interfaz responsive con soporte visual para modo claro y oscuro.

## Archivos principales
```txt
index.html                         Interfaz principal del incremento
css/styles.css                     Estilos visuales finales
js/app.js                          Logica JavaScript corregida
tests.html                         Pagina de pruebas automaticas
js/tests.js                        Pruebas basicas de aceptacion
docs/03_checklist_requisitos.md    Checklist diligenciado
docs/04_matriz_pruebas.md          Matriz de pruebas diligenciada
docs/05_bitacora_depuracion.md     Bitacora de depuracion diligenciada
CHANGELOG_INCREMENTO.md            Registro final de cambios
evidencias/                        Evidencias y capturas generadas
```

## Validaciones aplicadas
- El nombre debe tener minimo 3 caracteres.
- La edad debe ser un numero entero entre 12 y 100 anos.
- El telefono debe tener exactamente 10 digitos numericos.
- El correo debe tener un formato valido.
- El taller debe existir dentro de las opciones permitidas.
- La jornada debe existir dentro de las opciones permitidas.
- La confirmacion de datos debe estar marcada.
- No se permite duplicar el mismo telefono o correo en el mismo taller.

## Resultado de pruebas
Al finalizar, comprobe que el archivo `js/app.js` no tiene errores de sintaxis y que `tests.html` ejecuta las pruebas esperadas. Tambien deje documentadas las pruebas manuales en la matriz correspondiente.

## Nota de entrega
Este paquete quedo limpio de archivos de configuracion de control de versiones para poder iniciar una publicacion nueva desde cero.
