# Matriz de pruebas

Diligencie la matriz despues de ejecutar el sitio y las pruebas automaticas.

| ID | Escenario | Datos de entrada | Resultado esperado | Resultado obtenido | Estado | Evidencia |
|---|---|---|---|---|---|---|
| P01 | Cargar pagina | Abrir `index.html` | El sitio carga sin errores visibles | La pagina cargo correctamente, con estilos, formulario y resumen inicial | Aprobado | `evidencias/01_sitio_inicial.png` |
| P02 | Consola inicial | Abrir consola | No hay errores despues de corregir | No se detectaron errores de sintaxis en `js/app.js`; la pagina carga estable | Aprobado | `evidencias/03_tests_aprobados.png` |
| P03 | Formulario vacio | Clic en guardar | Muestra errores y no guarda | El sistema mostro mensajes de validacion y no agrego filas | Aprobado | Prueba manual documentada |
| P04 | Nombre corto | Nombre: Lu | Rechaza por nombre menor a 3 caracteres | El sistema rechazo el nombre corto | Aprobado | Prueba manual documentada |
| P05 | Edad menor | Edad: 10 | Rechaza por edad menor a 12 | El sistema rechazo la edad menor a 12 | Aprobado | `tests.html` |
| P06 | Telefono corto | 300123456 | Rechaza por longitud incorrecta | El sistema rechazo el telefono corto | Aprobado | `tests.html` |
| P07 | Telefono con letras | 30012abc67 | Rechaza por caracteres no numericos | El sistema rechazo el telefono con letras | Aprobado | `tests.html` |
| P08 | Correo invalido | laura_correo | Rechaza por formato de correo | El sistema rechazo el correo invalido | Aprobado | `tests.html` |
| P09 | Sin taller | Taller vacio | Rechaza por no seleccionar taller | El sistema rechazo el registro sin taller | Aprobado | `tests.html` |
| P10 | Sin confirmacion | Acepta sin marcar | Rechaza por falta de confirmacion | El sistema rechazo el registro sin confirmacion | Aprobado | `tests.html` |
| P11 | Registro valido | Datos completos correctos | Guarda y muestra en tabla | El registro valido se guardo y aparecio en la tabla | Aprobado | `evidencias/02_registro_valido.png` |
| P12 | Resumen | Dos o mas registros | Actualiza indicadores superiores | Los indicadores cambiaron segun los registros cargados | Aprobado | `evidencias/02_registro_valido.png` |
| P13 | Taller popular | Dos registros del mismo taller | Muestra taller con mayor demanda | El sistema mostro Programacion web como taller con mayor demanda | Aprobado | `tests.html` |
| P14 | Limpiar | Clic en limpiar | Limpia formulario sin borrar tabla | El formulario se limpio y los registros se conservaron | Aprobado | Prueba manual documentada |
| P15 | Borrar todo | Clic en borrar registros | Elimina registros y actualiza resumen | Los registros se eliminaron y el resumen volvio a cero | Aprobado | Prueba manual documentada |
| P16 | Pruebas automaticas | Abrir `tests.html` | Pruebas en verde | Las pruebas automaticas quedaron aprobadas | Aprobado | `evidencias/03_tests_aprobados.png` |
| P17 | Vista movil | Reducir ancho o usar celular | Interfaz legible y usable | La interfaz se adapto a una columna y la tabla quedo desplazable | Aprobado | `evidencias/04_vista_movil.png` |
