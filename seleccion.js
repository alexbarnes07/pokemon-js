/*
Realizado por: A.Barnes 
*/

const escenarios = [
    "img/escenarios/Egipto.jpeg",
    "img/escenarios/Espana.jpeg",
    "img/escenarios/Francia.jpeg",
    "img/escenarios/Groenlandia.jpeg",
    "img/escenarios/Japon.jpeg",
    "img/escenarios/Mexico.jpeg"
];

let todosLosPokemons = [];
let jugador1 = [];
let jugador2 = [];
let turno = 1;

async function cargarPokemons() {
    const { data, error } = await db
        .from("pokemones")
        .select("*")
        .order("desbloqueo");

    console.log("POKEMONES:", data, "ERROR:", error);
    if (error || !data) return;

    todosLosPokemons = data;
    mostrarCatalogo();
}

function mostrarCatalogo() {
    const contenedor = document.getElementById("lista-pokemons");
    contenedor.innerHTML = "";

    todosLosPokemons.forEach((pokemon) => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("pokemon");

        if (usuarioActual.partidas_jugadas >= pokemon.desbloqueo){
            tarjeta.innerHTML = `<img src="${pokemon.imagen}" alt="${pokemon.nombre}"><p>${pokemon.nombre}</p>`;
            tarjeta.addEventListener("click", () => {
                elegirPokemon(pokemon, tarjeta);

            });
        } else {
            tarjeta.classList.add("bloqueado");
            tarjeta.innerHTML = `<img src="${pokemon.imagen}" alt="${pokemon.nombre}"><p> ${pokemon.desbloqueo} partidas</p>`;
            tarjeta.addEventListener("click", () => {
                mostrarAlerta("Necesitas: " + pokemon.desbloqueo + " partidas para usar a " + pokemon.nombre);

            });
        }

        contenedor.appendChild(tarjeta);
    });
}

function yaEstaElegido(nombre) {
    const enJ1 = jugador1.some((p) => p.nombre === nombre);
    const enJ2 = jugador2.some((p) => p.nombre === nombre);
    return enJ1 || enJ2;
}

function elegirPokemon(pokemon, tarjeta) {
    if (yaEstaElegido(pokemon.nombre)){
        mostrarAlerta("Ese Pokémon ya está elegido, elige otro");
        return;
    }

    const nuevoPokemon = {
        nombre: pokemon.nombre,
        imagen: pokemon.imagen,
        vida: pokemon.vida,
        vidaMax: pokemon.vida,
        ataque: pokemon.ataque,
        escudo: false
    };

    if (turno === 1 && jugador1.length < 3) {
        jugador1.push(nuevoPokemon);
        const hueco = document.getElementById("slot-j1-" + jugador1.length);
        hueco.innerHTML = `<img src="${pokemon.imagen}"><p>${pokemon.nombre}</p>`;
        hueco.classList.add("lleno");
        tarjeta.classList.add("elegido-j1");

        if (jugador1.length === 3) {
            turno = 2;
            const nombreJ2 = document.getElementById("nombreJ2").value;
            mostrarAlerta("Turno de: " + nombreJ2);
        }
    
    } else if (turno === 2 && jugador2.length < 3) {
        jugador2.push(nuevoPokemon);
        const hueco = document.getElementById("slot-j2-" + jugador2.length);
        hueco.innerHTML = `<img src="${pokemon.imagen}"><p>${pokemon.nombre}</p>`;
        hueco.classList.add("lleno");
        tarjeta.classList.add("elegido-j2");

        if (jugador2.length === 3){
            mostrarAlerta("Todo Listo!!!");
        }
    }
}

document.getElementById("boton-luchar").addEventListener("click", () =>  {
    if (jugador1.length !== 3 || jugador2.length !== 3){
        mostrarAlerta("Los dos jugadores deben elegir 3 pokemons");
        return;
    }

    document.getElementById("contenedor").style.display = "none";
    document.getElementById("pantalla-combate").style.display = "flex";

    const indiceAleatorio = Math.floor(Math.random() * escenarios.length);
    const cajaEscenario = document.getElementById("escenario-combate");
    cajaEscenario.style.backgroundImage = `url('${escenarios[indiceAleatorio]}')`;

    iniciarCombate();
});
