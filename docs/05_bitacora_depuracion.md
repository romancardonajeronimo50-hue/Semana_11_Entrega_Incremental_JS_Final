# Bitacora de depuracion

Registre los errores corregidos y la forma en que los comprobe.

| No. | Error encontrado | Tipo de error | Archivo/linea aproximada | Como lo detecte | Solucion aplicada | Prueba posterior |
|---|---|---|---|---|---|---|
| 1 | El formulario se buscaba con un id que no existia. | Referencia | `js/app.js`, inicio del archivo | Revise el HTML y compare los ids reales con los usados en JavaScript. | Cambie la referencia a `form-inscripcion` y centralice la lectura del DOM. | La pagina cargo sin romper el flujo inicial. |
| 2 | El contenedor de mensajes se buscaba como `mensajes`, pero el HTML usa `mensaje`. | Referencia | `js/app.js`, variables DOM | La consola mostraba errores al intentar escribir mensajes. | Use el id correcto y agregue validacion antes de escribir. | Los mensajes de exito, error e informacion se muestran correctamente. |
| 3 | El boton limpiar ejecutaba la funcion inmediatamente. | Evento | `js/app.js`, inicio de aplicacion | Al revisar el evento note que se pasaba `limpiarFormulario()` en vez de la funcion. | Cambie el listener para entregar la referencia correcta. | El boton limpia solo cuando el usuario hace clic. |
| 4 | El formulario podia recargar la pagina al enviar. | Flujo | `manejarEnvio` | Detecte que faltaba `preventDefault()`. | Agregue `evento.preventDefault()` al inicio del envio. | El registro se procesa sin recargar la pagina. |
| 5 | La validacion de edad estaba invertida. | Logica | `validarInscripcion` | Las pruebas indicaban que una edad valida podia marcarse como error. | Valide edad como numero entero entre 12 y 100 anos. | El sistema acepta edades validas y rechaza menores de 12. |
| 6 | El telefono se leia desde un id incorrecto y la validacion permitia errores. | Referencia / logica | `leerFormulario` y `validarInscripcion` | Compare el id real `telefono` y probe numeros cortos y letras. | Use el id correcto y aplique la expresion regular `^\d{10}$`. | Telefonos cortos o con letras son rechazados. |
| 7 | El flujo guardaba registros cuando existian errores. | Logica | `manejarEnvio` | Revise el `if` principal y estaba invertido. | El registro solo se guarda cuando `errores.length === 0`. | Los datos invalidos no aparecen en la tabla. |
| 8 | Se intentaba guardar una variable inexistente en `localStorage`. | Referencia | `guardarRegistro` | Revise el guardado y encontre `inscripcion` en singular. | Guarde correctamente el arreglo `inscripciones`. | Los registros permanecen despues de recargar. |
| 9 | El ciclo de la tabla recorria una posicion de mas. | Ciclo | `renderizarTabla` | El ciclo usaba `<=` y generaba un elemento indefinido. | Cambie el recorrido a `i < inscripciones.length`. | La tabla renderiza todas las filas sin errores. |
| 10 | La descripcion del taller web no coincidia con el valor del select. | Logica | `obtenerDescripcionTaller` | `tests.html` esperaba que `web` tuviera descripcion valida. | Corregi el valor y deje las cuatro opciones soportadas. | Las pruebas automaticas reconocen el taller web. |

## Reflexion final

El error mas dificil de detectar fue el flujo invertido del formulario, porque el codigo parecia tener una estructura correcta, pero hacia lo contrario: guardaba cuando existian errores y mostraba errores cuando el registro era valido. La herramienta que mas me ayudo fue la combinacion de consola, revision manual y `tests.html`, porque cada una permitio comprobar una parte diferente del problema. Con la consola identifique referencias rotas; con la revision manual compare los ids del HTML con el JavaScript; y con las pruebas confirme que las validaciones funcionaran con casos concretos.

Aprendi que el control de flujos es fundamental para que una aplicacion web tome decisiones correctas. Un `if` mal ubicado puede permitir datos incorrectos, borrar informacion o mostrar mensajes equivocados. En un proyecto real aplicaria como buena practica probar cada cambio pequeno, validar los datos antes de guardarlos y documentar los errores corregidos para que el mantenimiento sea mas claro.
