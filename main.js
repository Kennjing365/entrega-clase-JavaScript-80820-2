// Array principal de los turnos
let turnos = JSON.parse(localStorage.getItem("turnos")) || [];

//elementos del DOM
const formTurno = document.querySelector("#formTurno");
const listaTurnos = document.querySelector("#listaTurnos");

// Evento submit del formulario 
formTurno.addEventListener("submit", (e) => {
    e.preventDefault()

    const nombre = document.querySelector("#nombre").value
    const fecha = document.querySelector("#fecha").value
    const hora_entrada = document.querySelector("#hora_entrada").value
    const hora_salida = document.querySelector("#hora_salida").value

    if (nombre === "" || fecha === "" || hora_entrada === "" || hora_salida == "") {
        mostrarMensaje("Todos los campos son obligatorios")
        return
    };

    const turno = {
        id: Date.now(),
        nombre,
        fecha,
        hora_entrada,
        hora_salida
    };

    turnos.push(turno)
    guardarTurnos()
    renderTurnos()
    formTurno.reset()
});

// Guardar localStorage
function guardarTurnos() {
    localStorage.setItem("turnos", JSON.stringify(turnos))
};

// Muestra los turnos en el Dom
function renderTurnos() {
    listaTurnos.innerHTML = ""

    turnos.forEach (turno => {
        const div = document.createElement("div")
        div.className = "turno"

        div.innerHTML = `
        <p><strong>${turno.nombre}</strong></p>
        <p>${turno.fecha} - ${turno.hora_entrada} - ${turno.hora_salida}</p>
        <button onclick="eliminarTurno(${turno.id})">Eliminar</button> `

        listaTurnos.appendChild(div)

    })
};

// ELiminar turno
function eliminarTurno(id) {
    turnos = turnos.filter(turno => turno.id !== id)
    guardarTurnos()
    renderTurnos()
};

// Mensaje en el DOM
function mostrarMensaje(texto) {
    const mensaje = document("p")
    mensaje.textcontene = texto
    mensaje.style.color = "red"
    formTurno.appendChild(mensaje)

    setTimeout(() => {
        mensaje.remove()
    }, 2000)
};

// Render inicial
renderTurnos();