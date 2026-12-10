/*
Realizado por: A.Barnes 
*/

let activoJ1 = 0;
let activoJ2 = 0;
let turnoCombate = 1;
let combateTerminado = false;

function iniciarCombate (){
    activoJ1= 0;
    activoJ2 = 0;
    turnoCombate = 1;
    combateTerminado = false;

    document.getElementById("mensaje-combate").innerText = "Empieza el combate!!!";
    actualizarPantallaCombate();
}

function actualizarPantallaCombate(){
    const p1 = jugador1[activoJ1];
    const p2 = jugador2[activoJ2];

    document.getElementById("combate-nombre-j1").innerText = p1.nombre;
    document.getElementById("combate-nombre-j2").innerText = p2.nombre;

    document.getElementById("combate-sprite-j1").src = p1.imagen;
    document.getElementById("combate-sprite-j2").src = p2.imagen;

    const porcentajeJ1 = (p1.vida / p1.vidaMax) * 100;
    const porcentajeJ2 = (p2.vida / p2.vidaMax) * 100;


    document.getElementById("barra-vida-j1").style.width = porcentajeJ1 + "%";
    document.getElementById("barra-vida-j2").style.width = porcentajeJ2 + "%";

    document.getElementById("vida-texto-j1").innerText = p1.vida + " / " + p1.vidaMax + " HP";
    document.getElementById("vida-texto-j2").innerText = p2.vida + " / " + p2.vidaMax + " HP";

    const nombreJ1 = document.getElementById("nombreJ1").value;
    const nombreJ2 = document.getElementById("nombreJ2").value;

    if (turnoCombate === 1) {
        document.getElementById("indicador-turno").innerText = "Turno de " + nombreJ1;
    } else {
        document.getElementById("indicador-turno").innerText = "Turno de " + nombreJ2;
    }

    actualizarBolas();
    actualizarBotonesCambio();

}

function actualizarBolas () {
    const bolasJ1 = document.querySelectorAll("#bolas-j1 .bola");
    const bolasJ2 = document.querySelectorAll("#bolas-j2 .bola");

    jugador1.forEach((pokemon, i) => {
        if (pokemon.vida <= 0){
            bolasJ1[i].classList.add("muerta");
        } else {
            bolasJ1[i].classList.remove("muerta");
        }
    });

    jugador2.forEach((pokemon, i) => {
        if (pokemon.vida <= 0){
            bolasJ2[i].classList.add("muerta");
        } else {
            bolasJ2[i].classList.remove("muerta");
        }
    });

}

let indicesCambio = [];

function actualizarBotonesCambio(){
    const equipo = turnoCombate === 1 ? jugador1 : jugador2;
    const activo = turnoCombate === 1 ? activoJ1 : activoJ2;
    indicesCambio = [];

    equipo.forEach((pokemon, i) => {
        if (i !== activo) {
            indicesCambio.push(i);
        }
    });

    const pCambio1 = equipo[indicesCambio[0]];
    const pCambio2 = equipo[indicesCambio[1]];

    document.getElementById("btn-cambio-1").innerText = pCambio1.vida > 0 ? pCambio1.nombre : "KO";
    document.getElementById("btn-cambio-2").innerText = pCambio2.vida > 0 ? pCambio2.nombre : "KO";
}

    function cambiarPokemon(posicion) {
        if (combateTerminado) return;

        const equipo = turnoCombate === 1 ? jugador1 : jugador2;
        const indiceElegido = indicesCambio[posicion];

        if (equipo[indiceElegido].vida <= 0){
            mostrarAlerta("Ese pokemon está debilitado");
            return;
        }

        if (turnoCombate === 1){
            activoJ1 = indiceElegido;
        } else {
            activoJ2 = indiceElegido;
        }

        document.getElementById("mensaje-combate").innerText = "Cambio a " + equipo[indiceElegido].nombre + "!!!";
        cambiarTurno();
    }

function atacar(tipo) {
    if (combateTerminado) return;

    const atacante = turnoCombate === 1 ? jugador1[activoJ1] : jugador2[activoJ2];
    const defensor = turnoCombate === 1 ? jugador2[activoJ2] : jugador1[activoJ1];
    let dano = 0;

    if (tipo === "normal") {
        dano = atacante.ataque + Math.floor(Math.random() * 6);
    
    } else if (tipo === "fuerte") {
        if (Math.random() < 0.5) {
            document.getElementById ("mensaje-combate").innerText = atacante.nombre + " falló el ataque fuerte.";
            cambiarTurno();
            return;
        }
        dano = Math.floor(atacante.ataque * 1.8);
    }

    if (defensor.escudo === true) {
        dano = Math.floor(dano / 2);
        defensor.escudo = false;
    }

    defensor.vida = defensor.vida - dano;
    if (defensor.vida < 0) defensor.vida = 0;

    document.getElementById("mensaje-combate").innerText = atacante.nombre + " hizo " + dano + " de daño";

    if (defensor.vida === 0){
        comprobarMuerte();
    }else{
        cambiarTurno();
    }
}

function usarEscudo(){
    if (combateTerminado) return;

    const atacante = turnoCombate === 1 ? jugador1[activoJ1] : jugador2[activoJ2];
    atacante.escudo = true;
    document.getElementById("mensaje-combate").innerText = atacante.nombre + "activó el escudo";
    cambiarTurno();
}

function cambiarTurno(){
    turnoCombate = turnoCombate === 1 ? 2 : 1;
    actualizarPantallaCombate();
}

async function comprobarMuerte(){
    const equipoDefensor = turnoCombate === 1 ? jugador2 : jugador1;
    const siguiente = equipoDefensor.findIndex((p) => p.vida > 0);

    if (siguiente === -1) {
        combateTerminado = true;
        const ganador = turnoCombate === 1
            ? document.getElementById("nombreJ1").value
            : document.getElementById("nombreJ2").value;

        actualizarPantallaCombate();
        await sumarPartida();
        mostrarAlerta("Ha ganado " + ganador + "!!! Se ha suamdo 1 partida a tu usuario")
    } else {
        if (turnoCombate === 1) {
            activoJ2 = siguiente;
        }else{
            activoJ1 = siguiente;
        }
        document.getElementById("mensaje-combate").innerText = "Sale " + equipoDefensor[siguiente].nombre + " al combate...";
        cambiarTurno();
    }
}

document.getElementById("btn-ataque-normal").addEventListener("click", () => atacar("normal"));
document.getElementById("btn-ataque-fuerte").addEventListener("click", () => atacar("fuerte"));
document.getElementById("btn-escudo").addEventListener("click", usarEscudo);
document.getElementById("btn-cambio-1").addEventListener("click", () => cambiarPokemon(0));
document.getElementById("btn-cambio-2").addEventListener("click", () => cambiarPokemon(1));

