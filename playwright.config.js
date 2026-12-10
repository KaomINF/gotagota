const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({

    // CARPETA DONDE SE GUARDARAN LAS PRUEBAS
    testDir: "./tests",

    // MOSTRAR EL NAVEGADOR DURANTE LAS PRUEBAS
    use: {
        headless: false,
        baseURL: "http://127.0.0.1:3000",

        launchOptions: {
            slowMo: 1500
        }
    },

    // INICIAR EL SERVIDOR AUTOMATICAMENTE
    webServer: {
        command: "node server.js",
        url: "http://127.0.0.1:3000/HTML/index.html",
        reuseExistingServer: !process.env.CI
    }

});
