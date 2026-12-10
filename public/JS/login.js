
// CAPTURAR ELEMENTOS DEL HTML
const formulario = document.getElementById("formLogin");
const usuario = document.getElementById("usuario");
const clave = document.getElementById("clave");
const mensaje = document.getElementById("mensaje");

// VALIDAR INICIO DE SESION
formulario.addEventListener("submit", function(event) {

    // EVITAR QUE EL FORMULARIO RECARGUE LA PAGINA
    event.preventDefault();

    // OBTENER LOS DATOS INGRESADOS
    const usuarioIngresado = usuario.value;
    const claveIngresada = clave.value;

    // COMPROBAR LAS CREDENCIALES
    if (usuarioIngresado === "Admin1" && claveIngresada === "Empresa1") {

        mensaje.style.color = "#49df91";
        mensaje.innerText = "Acceso correcto. Bienvenido.";

        // REDIRIGIR A LA VENTANA PRINCIPAL
        window.location.href = "principal.html";

    } else {

        mensaje.style.color = "#ff7777";
        mensaje.innerText = "Usuario o contraseña incorrectos.";

    }

});