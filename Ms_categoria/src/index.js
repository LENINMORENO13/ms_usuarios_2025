const fastify = require('fastify')({ logger: true });
const swagger = require('@fastify/swagger');
const swaggerUI = require('@fastify/swagger-ui');

// Swagger docs
fastify.register(swagger, {
  openapi: {
    info: {
      title: 'API de Categorías - Trivia Musical',
      description: 'Microservicio que gestiona las categorías de preguntas en la app de solfeo.',
      version: '1.0.0'
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Servidor local de desarrollo' }
    ]
  }
});
fastify.register(swaggerUI, {
  routePrefix: '/docs',
  uiConfig: { docExpansion: 'full' },
  staticCSP: true
});

// Rutas
fastify.register(require('./routes/categorias'));

// Start
fastify.listen({ port: 3000 }, err => {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
});
