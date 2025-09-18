const botonAdicionar = document.getElementById("adicionar");
const botonSortear = document.getElementById("sortear");
const inputNombre = document.getElementById("nombre");
const listaParticipantes = document.getElementById("listaAmigos");
const resultado = document.getElementById("resultado");

let participantes = [];

botonAdicionar.addEventListener("click", () => {
    const nombre = inputNombre.value.trim();
    if (nombre === "") {
        alert("Por favor, ingresa un nombre válido.");
        return;
    }

    participantes.push(nombre);
    actualizarLista(); // ✅ Usamos función modular
    inputNombre.value = "";
});

function actualizarLista() {
    listaParticipantes.innerHTML = ""; // 1. Limpiar la lista antes de actualizar

    for (let i = 0; i < participantes.length; i++) {
        const item = document.createElement("li");
        item.textContent = participantes[i];
        listaParticipantes.appendChild(item);
    }
}

botonSortear.addEventListener("click", () => {
    if (participantes.length < 2) {
        alert("Debes ingresar al menos 2 participantes para sortear.");
        return;
    }

    resultado.innerHTML = "";

    let asignaciones = asignarAmigosSecretos([...participantes]);

    asignaciones.forEach(par => {
        const item = document.createElement("li");
        item.textContent = `${par[0]} le regala a ${par[1]}`;
        resultado.appendChild(item);
    });
});

function asignarAmigosSecretos(lista) {
    let copia = [...lista];
    let resultado = [];

    for (let i = 0; i < lista.length; i++) {
        let opciones = copia.filter(n => n !== lista[i]);

        if (opciones.length === 0) {
            return asignarAmigosSecretos(lista); // 🔁 reintenta si no quedan opciones válidas
        }

        let elegido = opciones[Math.floor(Math.random() * opciones.length)];
        resultado.push([lista[i], elegido]);
        copia = copia.filter(n => n !== elegido);
    }

    return resultado;
}

