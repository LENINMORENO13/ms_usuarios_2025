const express = require('express');
const bodyParser = require('body-parser');
const preguntasRoutes = require('./routes/preguntas');

const app = express();
const PUERTO = 3000;

// Middleware para leer JSON
app.use(bodyParser.json());

// Ruta raíz con mensaje simple
app.get('/', (req, res) => {
    res.send('Microservicio de Preguntas funcionando correctamente.');
});

// Rutas de preguntas
app.use('/preguntas', preguntasRoutes);

// Iniciar el servidor
app.listen(PUERTO, () => {
    console.log(`Microservicio corriendo en puerto ${PUERTO}`);
});
