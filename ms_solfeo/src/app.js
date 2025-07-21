const express = require('express');
const bodyParser = require('body-parser');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

const ritmicoRoutes = require('./routes/ritmico');
const melodicoRoutes = require('./routes/melodico');

const swaggerDocument = YAML.load('./config/swagger.yaml');

const app = express();
app.use(bodyParser.json());

// Documentación Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Rutas de ejercicios
app.use('/ejercicios/ritmico', ritmicoRoutes);
app.use('/ejercicios/melodico', melodicoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Microservicio escuchando en puerto ${PORT}`));
