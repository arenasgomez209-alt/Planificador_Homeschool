// =============================================================================
//  🏠  CASAESTUDIO — PLANEADOR DE EDUCACIÓN EN CASA
//  Estilo Visual : Claymorfismo
//  Conceptos JS  : Variables · Tipos de Datos · Estructuras de Datos
//
//  🐛 ESTE ARCHIVO CONTIENE 5 ERRORES INTENCIONALES.
//     Usa F12 → Console y F12 → Sources para detectarlos.
//     Cada error tiene un comentario 🐛 con la lección de referencia.
// =============================================================================


// ─────────────────────────────────────────────────────────────────────────────
//  📚  DATOS: MATERIAS Y ACTIVIDADES
// ─────────────────────────────────────────────────────────────────────────────

const materias = [
    {
        id: 1,
        nombre: "Matemáticas",
        icono: "🔢",
        color: "#3b82f6",
        actividades: [
            { id: 101, titulo: "Fracciones y decimales",    minutos: 45, descripcion: "Ejercicios del libro pág. 34–37",  completada: false },
            { id: 102, titulo: "Geometría: perímetros",     minutos: 30, descripcion: "Medir objetos del hogar",           completada: true  },
            { id: 103, titulo: "Tabla de multiplicar × 7",  minutos: 20, descripcion: "Repetición oral y escrita",         completada: false }
        ]
    },
    {
        id: 2,
        nombre: "Ciencias",
        icono: "🔬",
        color: "#22c55e",
        actividades: [
            { id: 201, titulo: "El ciclo del agua",         minutos: 40, descripcion: "Video + dibujo explicativo",        completada: false },
            { id: 202, titulo: "Experimento: volcán",       minutos: 60, descripcion: "Bicarbonato y vinagre",             completada: false }
        ]
    },
    {
        id: 3,
        nombre: "Lenguaje",
        icono: "📖",
        color: "#8b5cf6",
        actividades: [
            { id: 301, titulo: "Lectura: El Principito",    minutos: 30, descripcion: "Capítulos 8 al 12",                 completada: true  },
            { id: 302, titulo: "Redacción: mi día",         minutos: 25, descripcion: "Mínimo 10 oraciones",               completada: false },
            { id: 303, titulo: "Ortografía: tilde diacr.",  minutos: 20, descripcion: "Ejercicios del cuaderno",           completada: false }
        ]
    },
    {
        id: 4,
        nombre: "Arte",
        icono: "🎨",
        color: "#ec4899",
        actividades: [
            { id: 401, titulo: "Acuarela libre",            minutos: 50, descripcion: "Paisaje libre con acuarelas",       completada: false }
        ]
    }
];

let materiaActual = null;


// ─────────────────────────────────────────────────────────────────────────────
//  🖼️  FUNCIÓN: renderizarMaterias()
//  Dibuja las tarjetas de materia en el panel izquierdo.
// ─────────────────────────────────────────────────────────────────────────────

function renderizarMaterias() {
    var grid = document.getElementById("materiasGrid");
    grid.innerHTML = "";
    document.getElementById("totalMaterias").textContent = materias.length;

    // SOLUCIÓN AL ERROR 5:
    // Se cambia el uso de 'var i' por 'let i' en la declaración del bucle for.
    // Al usar 'var', la variable 'i' tiene un alcance de función (function scope). Esto provoca que al terminar el bucle,
    // todas las clausuras (closures) creadas en el evento 'onclick' apunten a la misma referencia final de 'i' (que es materias.length),
    // haciendo que cualquier clic intente seleccionar un elemento fuera de rango o incorrecto.
    // Al usar 'let', 'i' tiene alcance de bloque (block scope), por lo que se crea una nueva variable 'i' única para cada
    // iteración del bucle, manteniendo la referencia al elemento correcto de manera independiente.
    for (let i = 0; i < materias.length; i++) {
        var card = document.createElement("div");
        card.className = "materia-card";
        card.style.borderColor = materias[i].color;
        card.innerHTML =
            '<span class="materia-icon">' + materias[i].icono + '</span>' +
            '<div class="materia-info">' +
                '<div class="materia-nombre">' + materias[i].nombre + '</div>' +
                '<div class="materia-count">' + materias[i].actividades.length + ' actividades</div>' +
            '</div>';
        card.onclick = function () { seleccionarMateria(materias[i]); };
        grid.appendChild(card);
    }
}


// ─────────────────────────────────────────────────────────────────────────────
//  📋  FUNCIÓN: seleccionarMateria(materia)
// ─────────────────────────────────────────────────────────────────────────────

function seleccionarMateria(materia) {
    materiaActual = materia;
    document.querySelectorAll(".materia-card").forEach(function (c) { c.classList.remove("active"); });
    document.getElementById("actividadesLabel").textContent = materia.icono + " " + materia.nombre;
    renderizarActividades(materia.actividades);
    actualizarResumen();
}


// ─────────────────────────────────────────────────────────────────────────────
//  📝  FUNCIÓN: renderizarActividades(actividades)
//  Muestra las tarjetas de actividad del panel central.
// ─────────────────────────────────────────────────────────────────────────────

function renderizarActividades(actividades) {
    var lista = document.getElementById("actividadesList");
    lista.innerHTML = "";

    // SOLUCIÓN AL ERROR 4:
    // En JavaScript, el operador 'typeof' para un Array siempre devuelve "object", por lo que la comparación
    // `typeof actividades === "array"` siempre resultaba en false.
    // Para verificar si la variable es un array de forma segura, se utiliza el método estandarizado `Array.isArray(actividades)`.
    if (Array.isArray(actividades) && actividades.length === 0) {
        lista.innerHTML = '<p class="empty-msg">No hay actividades en esta materia.</p>';
        return;
    }

    actividades.forEach(function (act) {
        var card = document.createElement("div");
        card.className = "actividad-card" + (act.completada ? " done" : "");
        card.innerHTML =
            '<div class="act-check ' + (act.completada ? "checked" : "") +
                '" onclick="toggleActividad(' + act.id + ')">' +
                (act.completada ? "✓" : "") +
            '</div>' +
            '<div class="act-body">' +
                '<div class="act-titulo">' + act.titulo + '</div>' +
                '<div class="act-desc">'   + act.descripcion + '</div>' +
            '</div>' +
            '<span class="act-min">' + act.minutos + ' min</span>';
        lista.appendChild(card);
    });
}


// ─────────────────────────────────────────────────────────────────────────────
//  ✅  FUNCIÓN: toggleActividad(id)
// ─────────────────────────────────────────────────────────────────────────────

function toggleActividad(id) {
    if (!materiaActual) return;
    var act = materiaActual.actividades.find(function (a) { return a.id === id; });
    if (act) {
        act.completada = !act.completada;
        renderizarActividades(materiaActual.actividades);
        actualizarResumen();
    }
}


// ─────────────────────────────────────────────────────────────────────────────
//  📊  FUNCIÓN: actualizarResumen()
//  Calcula y muestra el resumen global de progreso del día.
// ─────────────────────────────────────────────────────────────────────────────

function actualizarResumen() {
    var todasLasActividades = [];
    materias.forEach(function (m) {
        todasLasActividades = todasLasActividades.concat(m.actividades);
    });

    // SOLUCIÓN AL ERROR 3:
    // La variable 'totalMinutos' estaba declarada e inicializada como la cadena de texto "0".
    // Debido a las reglas de conversión implícita de JavaScript (Type Coercion), sumar un número a un String
    // concatena ambos valores en lugar de realizar una suma aritmética (por ejemplo: "0" + 45 = "045").
    // Para resolverlo, inicializamos 'totalMinutos' con el valor numérico 0.
    var totalMinutos = 0;
    todasLasActividades.forEach(function (act) {
        totalMinutos = totalMinutos + act.minutos;
    });

    var total       = todasLasActividades.length;
    var completadas = todasLasActividades.filter(function (a) { return a.completada; }).length;

    // SOLUCIÓN AL ERROR 2:
    // En JavaScript, la comparación de cualquier valor con 'NaN' usando operadores de igualdad (como == o ===)
    // siempre devuelve false (incluso `NaN == NaN` es false).
    // Para comprobar correctamente si el promedio es NaN (por ejemplo, al dividir 0 entre 0), se debe emplear
    // la función global `isNaN()` o `Number.isNaN()`.
    var promedio = totalMinutos / total;
    if (isNaN(promedio)) {
        promedio = 0;
    }

    // SOLUCIÓN AL ERROR 1:
    // La variable 'completadasHoy' estaba definida dentro del bloque if usando 'let', lo que limita su
    // alcance al interior de dicho bloque (block scope). Por tanto, al intentar acceder a ella fuera
    // del if (para asignarla al elemento HTML), se producía un error de referencia (ReferenceError: completadasHoy is not defined).
    // Se soluciona declarando 'completadasHoy' con alcance de función fuera del bloque if y modificando su valor dentro de este.
    let completadasHoy = 0;
    if (completadas > 0) {
        completadasHoy = completadas;
    }

    document.getElementById("totalMinDisplay").textContent = totalMinutos;
    document.getElementById("r-minutos").textContent       = totalMinutos;
    document.getElementById("r-promedio").textContent      = isNaN(promedio) ? "—" : Math.round(promedio) + " min";
    document.getElementById("r-completadas").textContent   = completadas + " / " + total;
    document.getElementById("actividadesHoy").textContent  = completadasHoy;

    var pct = total > 0 ? (completadas / total) * 100 : 0;
    document.getElementById("progressFill").style.width = pct + "%";
}


// ─────────────────────────────────────────────────────────────────────────────
//  ➕  FORMULARIO: NUEVA ACTIVIDAD
// ─────────────────────────────────────────────────────────────────────────────

function mostrarFormActividad() {
    if (!materiaActual) { alert("Selecciona una materia primero."); return; }
    document.getElementById("formActividad").style.display = "flex";
}

function cancelarForm() {
    document.getElementById("formActividad").style.display = "none";
    document.getElementById("inputTitulo").value  = "";
    document.getElementById("inputMinutos").value = "";
    document.getElementById("inputDesc").value    = "";
}

function guardarActividad() {
    var titulo  = document.getElementById("inputTitulo").value.trim();
    var minutos = parseInt(document.getElementById("inputMinutos").value);
    var desc    = document.getElementById("inputDesc").value.trim();

    if (!titulo || isNaN(minutos)) { alert("Completa los campos correctamente."); return; }

    materiaActual.actividades.push({
        id: Date.now(),
        titulo: titulo,
        minutos: minutos,
        descripcion: desc || "Sin descripción",
        completada: false
    });

    cancelarForm();
    renderizarActividades(materiaActual.actividades);
    renderizarMaterias();
    actualizarResumen();
}


// ─────────────────────────────────────────────────────────────────────────────
//  🚀  INICIALIZACIÓN
// ─────────────────────────────────────────────────────────────────────────────

renderizarMaterias();
actualizarResumen();
