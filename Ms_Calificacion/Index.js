 require('dotenv').config();
const fastify = require('fastify')({ logger: true });
const swagger = require('@fastify/swagger');
const cors = require('@fastify/cors');

// Plugins
fastify.register(cors);
fastify.register(swagger, {
  routePrefix: '/docs',
  swagger: {
    info: {
      title: 'API de Calificación',
      description: 'Microservicio de evaluación de preguntas para trivia',
      version: '1.0.0'
    },
    host: 'localhost:3000',
    schemes: ['http'],
    consumes: ['application/json'],
    produces: ['application/json']
  },
  exposeRoute: true
});

// Rutas
fastify.register(require('./routes/evaluacion'));

// Inicializar servidor
const start = async () => {
  try {
    await fastify.listen({ port: process.env.PORT || 3000 });
    fastify.log.info(`Servidor corriendo en http://localhost:${process.env.PORT || 3000}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
