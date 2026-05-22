/*
  Semana 11 - Entrega incremental JS
  Version final corregida: validaciones, persistencia, tabla, resumenes y pruebas.
*/

const STORAGE_KEY = "semana11_inscripciones_incremento";

const TALLERES = {
  web: "Programacion web: HTML, CSS, JavaScript y depuracion.",
  huerta: "Huerta digital: registros, formularios y seguimiento.",
  finanzas: "Finanzas para emprendimientos: control basico, costos e ingresos.",
  datos: "Datos para la finca: tablas, filtros, reportes e integridad de informacion."
};

const JORNADAS = {
  manana: "Manana",
  tarde: "Tarde",
  sabado: "Sabado"
};

let inscripciones = [];

function $(id) {
  return document.getElementById(id);
}

function obtenerDom() {
  return {
    form: $("form-inscripcion"),
    btnLimpiar: $("btn-limpiar"),
    btnBorrarTodo: $("btn-borrar-todo"),
    btnExportarCsv: $("btn-exportar-csv"),
    btnCargarEjemplo: $("btn-cargar-ejemplo"),
    mensaje: $("mensaje"),
    tabla: $("tabla-inscripciones"),
    totalInscritos: $("total-inscritos"),
    totalValidos: $("total-validos"),
    totalPendientes: $("total-pendientes"),
    tallerPopular: $("taller-popular")
  };
}

function iniciarAplicacion() {
  const dom = obtenerDom();

  if (!dom.form || !dom.tabla) {
    return;
  }

  inscripciones = cargarInscripciones();
  guardarInscripciones(inscripciones);
  renderizarTabla();
  actualizarResumen();

  dom.form.addEventListener("submit", manejarEnvio);
  dom.btnLimpiar?.addEventListener("click", limpiarFormulario);
  dom.btnBorrarTodo?.addEventListener("click", borrarTodo);
  dom.btnExportarCsv?.addEventListener("click", exportarCsv);
  dom.btnCargarEjemplo?.addEventListener("click", cargarDatosEjemplo);
  dom.tabla.addEventListener("click", manejarAccionTabla);
}

function manejarEnvio(evento) {
  evento.preventDefault();

  const dom = obtenerDom();
  const registro = leerFormulario();
  const errores = validarInscripcion(registro, { verificarDuplicado: true });

  if (errores.length > 0) {
    mostrarMensaje(errores.join(" "), "error");
    marcarCampos(registro, errores);
    return;
  }

  guardarRegistro(registro);
  dom.form.reset();
  limpiarMarcasCampos();
  mostrarMensaje("Inscripcion guardada correctamente. El resumen y la tabla fueron actualizados.", "exito");
}

function leerFormulario() {
  return {
    nombre: ($("nombre")?.value || "").trim(),
    edad: Number(($("edad")?.value || "").trim()),
    telefono: ($("telefono")?.value || "").trim(),
    correo: ($("correo")?.value || "").trim().toLowerCase(),
    taller: $("taller")?.value || "",
    jornada: $("jornada")?.value || "",
    acepta: Boolean($("acepta")?.checked)
  };
}

function validarInscripcion(registro, opciones = {}) {
  const errores = [];
  const nombre = String(registro?.nombre || "").trim();
  const edad = Number(registro?.edad);
  const telefono = String(registro?.telefono || "").trim();
  const correo = String(registro?.correo || "").trim();
  const taller = String(registro?.taller || "").trim();
  const jornada = String(registro?.jornada || "").trim();

  if (nombre.length < 3) {
    errores.push("El nombre debe tener al menos 3 caracteres.");
  }

  if (!Number.isInteger(edad) || edad < 12 || edad > 100) {
    errores.push("La edad debe ser un numero entero entre 12 y 100 anos.");
  }

  if (!/^\d{10}$/.test(telefono)) {
    errores.push("El telefono debe tener exactamente 10 digitos numericos.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) {
    errores.push("El correo electronico debe tener un formato valido.");
  }

  if (!Object.prototype.hasOwnProperty.call(TALLERES, taller)) {
    errores.push("Debe seleccionar un taller valido.");
  }

  if (!Object.prototype.hasOwnProperty.call(JORNADAS, jornada)) {
    errores.push("Debe seleccionar una jornada valida.");
  }

  if (registro?.acepta !== true) {
    errores.push("Debe confirmar que los datos son correctos.");
  }

  if (opciones.verificarDuplicado && existeDuplicado(telefono, correo, taller)) {
    errores.push("Ya existe una inscripcion con el mismo telefono o correo para este taller.");
  }

  return errores;
}

function existeDuplicado(telefono, correo, taller) {
  return inscripciones.some((item) => {
    const mismoTaller = item.taller === taller;
    const mismoTelefono = item.telefono === telefono;
    const mismoCorreo = item.correo === correo;
    return mismoTaller && (mismoTelefono || mismoCorreo);
  });
}

function obtenerDescripcionTaller(taller) {
  return TALLERES[taller] || "Taller no identificado.";
}

function obtenerNombreTaller(taller) {
  const nombres = {
    web: "Programacion web",
    huerta: "Huerta digital",
    finanzas: "Finanzas para emprendimientos",
    datos: "Datos para la finca"
  };
  if (taller === "Sin datos") return "Sin datos";
  return nombres[taller] || "Sin identificar";
}

function obtenerNombreJornada(jornada) {
  return JORNADAS[jornada] || "Sin jornada";
}

function normalizarRegistro(registro) {
  return {
    id: registro.id || generarId(),
    nombre: String(registro.nombre || "").trim(),
    edad: Number(registro.edad),
    telefono: String(registro.telefono || "").trim(),
    correo: String(registro.correo || "").trim().toLowerCase(),
    taller: String(registro.taller || "").trim(),
    jornada: String(registro.jornada || "").trim(),
    acepta: true,
    descripcion: obtenerDescripcionTaller(registro.taller),
    fecha: registro.fecha || new Date().toLocaleString("es-CO")
  };
}

function generarId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function guardarRegistro(registro) {
  const nuevoRegistro = normalizarRegistro(registro);
  inscripciones.push(nuevoRegistro);
  guardarInscripciones(inscripciones);
  renderizarTabla();
  actualizarResumen();
}

function guardarInscripciones(lista) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
  } catch (error) {
    console.warn("No se pudo guardar en localStorage:", error);
  }
}

function cargarInscripciones() {
  try {
    const datos = localStorage.getItem(STORAGE_KEY);
    if (!datos) return [];

    const lista = JSON.parse(datos);
    if (!Array.isArray(lista)) return [];

    return lista
      .map(normalizarRegistro)
      .filter((item) => validarInscripcion(item).length === 0);
  } catch (error) {
    console.warn("No se pudieron cargar los datos guardados:", error);
    return [];
  }
}

function renderizarTabla() {
  const { tabla } = obtenerDom();
  if (!tabla) return;

  tabla.replaceChildren();

  if (inscripciones.length === 0) {
    const fila = document.createElement("tr");
    const celda = document.createElement("td");
    celda.colSpan = 7;
    celda.className = "empty";
    celda.textContent = "Aun no hay registros. Ingresa una inscripcion valida para iniciar.";
    fila.appendChild(celda);
    tabla.appendChild(fila);
    return;
  }

  for (let i = 0; i < inscripciones.length; i += 1) {
    const item = inscripciones[i];
    const fila = document.createElement("tr");

    agregarCelda(fila, item.nombre);
    agregarCelda(fila, String(item.edad));

    const contacto = document.createElement("td");
    contacto.append(document.createTextNode(item.telefono));
    contacto.appendChild(document.createElement("br"));
    const correo = document.createElement("small");
    correo.textContent = item.correo;
    contacto.appendChild(correo);
    fila.appendChild(contacto);

    const taller = document.createElement("td");
    const fuerte = document.createElement("strong");
    fuerte.textContent = obtenerNombreTaller(item.taller);
    const descripcion = document.createElement("small");
    descripcion.textContent = item.descripcion;
    taller.appendChild(fuerte);
    taller.appendChild(document.createElement("br"));
    taller.appendChild(descripcion);
    fila.appendChild(taller);

    agregarCelda(fila, obtenerNombreJornada(item.jornada));
    agregarCelda(fila, item.fecha);

    const acciones = document.createElement("td");
    const boton = document.createElement("button");
    boton.className = "button secondary compact";
    boton.type = "button";
    boton.dataset.action = "eliminar";
    boton.dataset.id = item.id;
    boton.textContent = "Eliminar";
    acciones.appendChild(boton);
    fila.appendChild(acciones);

    tabla.appendChild(fila);
  }
}

function agregarCelda(fila, texto) {
  const celda = document.createElement("td");
  celda.textContent = texto;
  fila.appendChild(celda);
}

function actualizarResumen() {
  const dom = obtenerDom();
  if (!dom.totalInscritos) return;

  const validos = inscripciones.filter((item) => validarInscripcion(item).length === 0).length;
  const pendientes = inscripciones.length - validos;

  dom.totalInscritos.textContent = String(inscripciones.length);
  dom.totalValidos.textContent = String(validos);
  dom.totalPendientes.textContent = String(pendientes);
  dom.tallerPopular.textContent = obtenerNombreTaller(obtenerTallerPopular(inscripciones));
}

function obtenerTallerPopular(lista = inscripciones) {
  if (!Array.isArray(lista) || lista.length === 0) return "Sin datos";

  const conteo = {};
  for (let i = 0; i < lista.length; i += 1) {
    const taller = lista[i]?.taller;
    if (!taller) continue;
    conteo[taller] = (conteo[taller] || 0) + 1;
  }

  let ganador = "Sin datos";
  let maximo = 0;
  for (const taller in conteo) {
    if (conteo[taller] > maximo) {
      ganador = taller;
      maximo = conteo[taller];
    }
  }

  return ganador;
}

function mostrarMensaje(texto, tipo = "info") {
  const { mensaje } = obtenerDom();
  if (!mensaje) return;
  mensaje.textContent = texto;
  mensaje.className = `message ${tipo}`;
}

function marcarCampos(registro, errores) {
  limpiarMarcasCampos();

  const reglas = [
    ["nombre", registro.nombre.length < 3],
    ["edad", !Number.isInteger(Number(registro.edad)) || Number(registro.edad) < 12 || Number(registro.edad) > 100],
    ["telefono", !/^\d{10}$/.test(registro.telefono)],
    ["correo", !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(registro.correo)],
    ["taller", !TALLERES[registro.taller]],
    ["jornada", !JORNADAS[registro.jornada]],
    ["acepta", registro.acepta !== true]
  ];

  for (let i = 0; i < reglas.length; i += 1) {
    const [id, invalido] = reglas[i];
    if (invalido) {
      $(id)?.classList.add("field-error");
    }
  }

  if (errores.some((error) => error.toLowerCase().includes("existe una inscripcion"))) {
    $("telefono")?.classList.add("field-warning");
    $("correo")?.classList.add("field-warning");
  }
}

function limpiarMarcasCampos() {
  document.querySelectorAll(".field-error, .field-warning").forEach((campo) => {
    campo.classList.remove("field-error", "field-warning");
  });
}

function limpiarFormulario() {
  const { form } = obtenerDom();
  form?.reset();
  limpiarMarcasCampos();
  mostrarMensaje("Formulario limpio. Los registros guardados se conservaron.", "info");
}

function manejarAccionTabla(evento) {
  const boton = evento.target.closest("button[data-action='eliminar']");
  if (!boton) return;
  eliminarRegistro(boton.dataset.id);
}

function eliminarRegistro(id) {
  inscripciones = inscripciones.filter((item) => String(item.id) !== String(id));
  guardarInscripciones(inscripciones);
  renderizarTabla();
  actualizarResumen();
  mostrarMensaje("Registro eliminado correctamente.", "info");
}

function borrarTodo() {
  if (inscripciones.length === 0) {
    mostrarMensaje("No hay registros para borrar.", "info");
    return;
  }

  if (!window.confirm("Desea borrar todas las inscripciones?")) return;

  inscripciones = [];
  localStorage.removeItem(STORAGE_KEY);
  renderizarTabla();
  actualizarResumen();
  mostrarMensaje("Todos los registros fueron eliminados.", "info");
}

function cargarDatosEjemplo() {
  const ejemplos = [
    {
      nombre: "Laura Perez",
      edad: 16,
      telefono: "3001234567",
      correo: "laura.perez@correo.com",
      taller: "web",
      jornada: "manana",
      acepta: true,
      fecha: "20/5/2026, 8:00:00 a. m."
    },
    {
      nombre: "Carlos Rios",
      edad: 22,
      telefono: "3015557788",
      correo: "carlos.rios@correo.com",
      taller: "datos",
      jornada: "sabado",
      acepta: true,
      fecha: "20/5/2026, 10:30:00 a. m."
    },
    {
      nombre: "Mariana Gomez",
      edad: 18,
      telefono: "3029876543",
      correo: "mariana.gomez@correo.com",
      taller: "web",
      jornada: "tarde",
      acepta: true,
      fecha: "20/5/2026, 2:15:00 p. m."
    }
  ];

  let agregados = 0;
  for (let i = 0; i < ejemplos.length; i += 1) {
    const ejemplo = ejemplos[i];
    if (!existeDuplicado(ejemplo.telefono, ejemplo.correo, ejemplo.taller)) {
      inscripciones.push(normalizarRegistro(ejemplo));
      agregados += 1;
    }
  }

  guardarInscripciones(inscripciones);
  renderizarTabla();
  actualizarResumen();
  mostrarMensaje(`${agregados} registro(s) de ejemplo cargado(s) sin duplicar informacion.`, agregados > 0 ? "exito" : "info");
}

function exportarCsv() {
  if (inscripciones.length === 0) {
    mostrarMensaje("No hay datos para exportar.", "info");
    return;
  }

  const encabezados = ["nombre", "edad", "telefono", "correo", "taller", "jornada", "fecha"];
  const filas = inscripciones.map((item) => encabezados.map((campo) => escaparCsv(item[campo])).join(","));
  const contenido = [encabezados.join(","), ...filas].join("\n");
  const blob = new Blob([contenido], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = "inscripciones_semana11.csv";
  enlace.click();
  URL.revokeObjectURL(url);
  mostrarMensaje("Archivo CSV generado correctamente.", "exito");
}

function escaparCsv(valor) {
  const texto = String(valor ?? "");
  if (/[",\n]/.test(texto)) {
    return `"${texto.replace(/"/g, '""')}"`;
  }
  return texto;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarAplicacion);
} else {
  iniciarAplicacion();
}

window.Semana11Feature = {
  validarInscripcion,
  obtenerDescripcionTaller,
  obtenerTallerPopular,
  cargarInscripciones,
  obtenerNombreTaller,
  normalizarRegistro
};
