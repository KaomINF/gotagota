// CAPTURAR LOS BOTONES DE NAVEGACION
const botones = document.querySelectorAll(".btn-tab");

// CAPTURAR LAS SECCIONES
const secciones = document.querySelectorAll(".seccion-tab");

// RECORRER LOS BOTONES
botones.forEach(boton => {

    boton.addEventListener("click", function() {

        // VERIFICAR SI ES EL BOTON DE CERRAR SESION
        if (this.id === "btnCerrarSesion") {

            window.location.href = "index.html";

        } else {

            // QUITAR LA CLASE ACTIVA DE LOS BOTONES
            botones.forEach(btn => {
                btn.classList.remove("activo");
            });

            // ACTIVAR EL BOTON SELECCIONADO
            this.classList.add("activo");

            // OCULTAR TODAS LAS SECCIONES
            secciones.forEach(seccion => {
                seccion.classList.remove("activa");
            });

            // MOSTRAR LA SECCION SELECCIONADA
            const seccionMostrar = document.getElementById(this.dataset.tab);

            seccionMostrar.classList.add("activa");

        }

    });

});

// VECTORES PARA ALMACENAR LOS CLIENTES

let nombres = [];
let fechasNacimiento = [];
let profesiones = [];
let salarios = [];

// CAPTURAR EL FORMULARIO

const formularioCliente = document.getElementById("formCliente");

const resultado = document.getElementById("resultado");
const promedioTexto = document.getElementById("promedio");
const estadoPrestamo = document.getElementById("estadoPrestamo");



formularioCliente.addEventListener("submit", function(event) {

    event.preventDefault();

    // CAPTURAR LOS DATOS DEL CLIENTE
    const nombre = document.getElementById("nombre").value.trim();
    const fecha = document.getElementById("fechaNacimiento").value;
    const profesion = document.getElementById("profesion").value.trim();

    // CAPTURAR LOS TRES SALARIOS
    const salario1 = Number(document.getElementById("salario1").value);
    const salario2 = Number(document.getElementById("salario2").value);
    const salario3 = Number(document.getElementById("salario3").value);

    // VALIDAR NOMBRE Y PROFESION
    if (nombre === "" || profesion === "") {
        alert("El nombre y la profesión son obligatorios.");
        return;
    }

    // VALIDAR FECHA
    if (fecha === "") {
        alert("Debes ingresar la fecha de nacimiento.");
        return;
    }

    // VALIDAR SALARIOS
    if ( !Number.isFinite(salario1) || !Number.isFinite(salario2) || !Number.isFinite(salario3) || salario1 < 0 || salario2 < 0 || salario3 < 0) {
        alert("Debes ingresar salarios válidos y no negativos.");
        return;
    }

    // ALMACENAR LOS SALARIOS EN UN ARREGLO
    const salariosCliente = [salario1, salario2, salario3];

    // CALCULAR EL PROMEDIO
    const promedio = (salario1 + salario2 + salario3) / 3;

    // DETERMINAR EL ESTADO DEL PRESTAMO
    let estado;

    if (promedio > 3000000) {

        estado = "PRESTAMO APROBADO";

    } else if (promedio < 3000000) {

        estado = "PRESTAMO RECHAZADO";

    } else {

        estado = "PROMEDIO EXACTO DE $3.000.000: CRITERIO NO ESPECIFICADO";

    }

    // ALMACENAR LOS DATOS EN LOS CUATRO VECTORES
    nombres.push(nombre);
    fechasNacimiento.push(fecha);
    profesiones.push(profesion);
    salarios.push(salariosCliente);

    // MOSTRAR EL RESULTADO
    resultado.style.display = "block";

    // LIMPIAR LOS ESTILOS ANTERIORES
    resultado.classList.remove("aprobado", "rechazado");

    // ASIGNAR EL COLOR SEGUN EL ESTADO DEL PRESTAMO
    if (promedio > 3000000) {

        resultado.classList.add("aprobado");

    } else if (promedio < 3000000) {

        resultado.classList.add("rechazado");

    }

    promedioTexto.innerText =
        "Promedio salarial: " +
        promedio.toLocaleString("es-CO", {
            style: "currency",
            currency: "COP",
            maximumFractionDigits: 0
        });

    estadoPrestamo.innerText = estado;

    // LIMPIAR EL FORMULARIO
    formularioCliente.reset();

    // MOSTRAR LOS VECTORES EN CONSOLA
    console.log("Nombres:", nombres);
    console.log("Fechas de nacimiento:", fechasNacimiento);
    console.log("Profesiones:", profesiones);
    console.log("Salarios:", salarios);

});

