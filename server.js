const express = require("express");

const app = express();

const PORT = 3000;

// CONFIGURACION DE ARCHIVOS PUBLICOS
app.use(express.static("public"));

// INICIAR SERVIDOR
app.listen(PORT, () => {
    console.log(`Servidor GOTAGOTA ejecutandose en el puerto ${PORT}`);
});