/*
Realizado por: A.Barnes 
*/

//guarda los datos del usuario
let usuarioActual = null;

//alertas personalizadas para omitir las de chrome
function mostrarAlerta(mensaje){
    document.getElementById("texto-alerta").innerText = mensaje;
    document.getElementById("caja-alerta").style.display = "flex";
}

document.getElementById("btn-cerrar-alerta").addEventListener("click", () =>{
    document.getElementById("caja-alerta").style.display = "none";
})

//oculta el login
function abrirSeleccion(){
    document.getElementById("pantalla-login").style.display ="none";
    document.getElementById("contenedor").style.display = "flex";
    document.getElementById("info-usuario").innerText = "Entrenador: " + usuarioActual.usuario + " Partidas: " + usuarioActual.partidas_jugadas;
    cargarPokemons();
}

//busca la tabla de usuarios
async function iniciarSesion() {
    const usuario = document.getElementById("input-usuario").value;
    const contrasena = document.getElementById("input-contrasena").value;

    if (usuario === "" || contrasena === "") {
        mostrarAlerta("Rellena usuario y contraseña");
        return;
    }

    const { data } = await db
        .from("usuarios")
        .select("*")
        .eq("usuario", usuario)
        .eq("contrasena", contrasena);

    if (data.length === 0) {
        mostrarAlerta("Usuario o Contraseña Incorrectos");
    
    } else {
        usuarioActual = data[0];
        abrirSeleccion();
    }
}

document.getElementById("btn-entrar").addEventListener("click", iniciarSesion);

async function registrarUsuario(){
    const usuario = document.getElementById("input-usuario").value;
    const contrasena = document.getElementById("input-contrasena").value;

  if (usuario === "" || contrasena === "") {
    mostrarAlerta("Rellena usuario y contraseña");
    return;
  }

    const { data } = await db
        .from("usuarios")
        .select("*")
        .eq("usuario", usuario);
    
    if (data.length > 0) {
        mostrarAlerta ("Ese usuario ya existe, elige otro");
        return;
    }

    await db.from("usuarios").insert({
        usuario: usuario,
        contrasena: contrasena,
        partidas_jugadas: 0
    });

    mostrarAlerta("Usuario creado...");
}

async function sumarPartida(){
    usuarioActual.partidas_jugadas = usuarioActual.partidas_jugadas + 1;

    await db
        .from("usuarios")
        .update({ partidas_jugadas: usuarioActual.partidas_jugadas})
        .eq ("usuario", usuarioActual.usuario);
}

document.getElementById("btn-registrar").addEventListener("click", registrarUsuario);