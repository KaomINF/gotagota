
const { test, expect } = require("@playwright/test");

// PRUEBA 1: VERIFICAR LA APROBACION DEL PRESTAMO
test("Debe aprobar un prestamo cuando el promedio supera los 3 millones", async ({ page }) => {

    // ABRIR LA PAGINA DE LOGIN
    await page.goto("/HTML/index.html");

    // INGRESAR CREDENCIALES
    await page.fill("#usuario", "Admin1");
    await page.fill("#clave", "Empresa1");

    // INGRESAR AL SISTEMA
    await page.click("#btnIngresar");

    // ABRIR LA PESTAÑA DE REGISTRO
    await page.click('button[data-tab="registroClientes"]');

    // INGRESAR LOS DATOS DEL CLIENTE
    await page.fill("#nombre", "Juan");
    await page.fill("#fechaNacimiento", "1995-05-10");
    await page.fill("#profesion", "Ingeniero");

    // INGRESAR LOS TRES SALARIOS
    await page.fill("#salario1", "3500000");
    await page.fill("#salario2", "3200000");
    await page.fill("#salario3", "3800000");

    // GUARDAR EL CLIENTE
    await page.click("#btnGuardar");

    // VERIFICAR EL RESULTADO
    await expect(page.locator("#estadoPrestamo"))
        .toHaveText("PRESTAMO APROBADO");

    await expect(page.locator("#promedio"))
        .toContainText("3.500.000");

});

// PRUEBA 2: VERIFICAR EL RECHAZO DEL PRESTAMO
test("Debe rechazar un prestamo cuando el promedio es inferior a 3 millones", async ({ page }) => {

    // ABRIR LA PAGINA DE LOGIN
    await page.goto("/HTML/index.html");

    // INGRESAR CREDENCIALES
    await page.fill("#usuario", "Admin1");
    await page.fill("#clave", "Empresa1");

    // INGRESAR AL SISTEMA
    await page.click("#btnIngresar");

    // ABRIR LA PESTAÑA DE REGISTRO
    await page.click('button[data-tab="registroClientes"]');

    // INGRESAR LOS DATOS DEL CLIENTE
    await page.fill("#nombre", "Maria");
    await page.fill("#fechaNacimiento", "1998-08-15");
    await page.fill("#profesion", "Contadora");

    // INGRESAR LOS TRES SALARIOS
    await page.fill("#salario1", "2500000");
    await page.fill("#salario2", "2800000");
    await page.fill("#salario3", "2700000");

    // GUARDAR EL CLIENTE
    await page.click("#btnGuardar");

    // VERIFICAR EL RESULTADO
    await expect(page.locator("#estadoPrestamo"))
        .toHaveText("PRESTAMO RECHAZADO");

    await expect(page.locator("#promedio"))
        .toContainText("2.666.667");

});

// PRUEBA 3: VERIFICAR CAMPOS VACIOS

test("No debe permitir registrar un cliente con un salario vacío", async ({ page }) => {

    await page.goto("/HTML/index.html");

    await page.fill("#usuario", "Admin1");
    await page.fill("#clave", "Empresa1");
    await page.click("#btnIngresar");

    await page.click('button[data-tab="registroClientes"]');

    await page.fill("#nombre", "Carlos");
    await page.fill("#fechaNacimiento", "1990-05-10");
    await page.fill("#profesion", "Contador");

    await page.fill("#salario1", "");
    await page.fill("#salario2", "3200000");
    await page.fill("#salario3", "3500000");

    await page.click("#btnGuardar");

    // VERIFICAR QUE EL CAMPO SEA INVALIDO
    const salarioInvalido = await page.locator("#salario1").evaluate(element => element.checkValidity());

    expect(salarioInvalido).toBe(false);

    // COMPROBAR QUE NO SE MUESTRE UN RESULTADO
    await expect(page.locator("#resultado")).toBeHidden();

});

//PRUEBA 4: NUMEROS EN NEGATIVO

test("No debe permitir registrar salarios negativos", async ({ page }) => {

    await page.goto("/HTML/index.html");

    await page.fill("#usuario", "Admin1");
    await page.fill("#clave", "Empresa1");
    await page.click("#btnIngresar");

    await page.click('button[data-tab="registroClientes"]');

    await page.fill("#nombre", "Pedro");
    await page.fill("#fechaNacimiento", "1992-03-15");
    await page.fill("#profesion", "Tecnico");

    await page.fill("#salario1", "-1000000");
    await page.fill("#salario2", "3200000");
    await page.fill("#salario3", "3500000");

    await page.click("#btnGuardar");

    // VERIFICAR QUE EL SALARIO NEGATIVO SEA INVALIDO
    const salarioInvalido = await page.locator("#salario1").evaluate(element => element.checkValidity());
    expect(salarioInvalido).toBe(false);

    // COMPROBAR QUE NO SE MUESTRE UN RESULTADO
    await expect(page.locator("#resultado")).toBeHidden();

});

