const connectDB = require('./db');

const fs = require('fs');
const path = require('path');
const fastify = require('fastify')({
  logger: true,
  https: {
    key: fs.readFileSync(path.join(__dirname, 'cert', 'key.pem')),
    cert: fs.readFileSync(path.join(__dirname, 'cert', 'cert.pem'))
  }
});


// Swagger
// 👇 REGISTRAR PLUGINS DE SWAGGER ANTES DE start()
fastify.register(require('@fastify/swagger'), {
  swagger: {
    info: {
      title: 'Microservicio Categorías - Solfeapp',
      description: 'API para gestionar categorías musicales',
      version: '1.0.0'
    },
    host: 'localhost:3000',
    schemes: ['http'],
    consumes: ['application/json'],
    produces: ['application/json']
  }
});

fastify.register(require('@fastify/swagger-ui'), {
  routePrefix: '/docs',
  uiConfig: {
    docExpansion: 'full',
    deepLinking: false
  },
  staticCSP: true,
  transformStaticCSP: (header) => header,
  exposeRoute: true
});

fastify.register(require('./src/routes/categoria.routes'), { prefix: '/api' });

fastify.get('/', async (request, reply) => {
  return { mensaje: '¡Hola desde el microservicio de Categorías de Solfeapp!' };
});

const start = async () => {
  try {
    await connectDB();
    await fastify.listen({ port: 3000, host: '0.0.0.0' });

    // Inicializar Swagger
    await fastify.ready();
    fastify.swagger();

    console.log('Servidor corriendo en http://localhost:3000');
    console.log('Documentación en http://localhost:3000/docs');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
