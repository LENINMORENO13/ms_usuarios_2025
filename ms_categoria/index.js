import fastify from 'fastify';
import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUI from '@fastify/swagger-ui';
import yaml from 'yamljs';
import path from 'path';


const fastify = require('fastify')({ logger: true });
const connectDB = require('./db');

fastify.register(require('fastify-sensible'))


// Cargar archivo YAML
const swaggerDocument = yaml.load(path.join(__dirname, '../swagger/swagger.yml'));

await app.register(fastifySwagger, {
  mode: 'static',
  specification: {
    document: swaggerDocument,
  }
});

await app.register(fastifySwaggerUI, {
  routePrefix: '/docs'
});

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


fastify.register(require('./routes/categoria.routes'), { prefix: '/api' });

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
