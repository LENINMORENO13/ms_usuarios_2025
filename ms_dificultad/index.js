const fastify = require('fastify')({ logger: true });
const fs = require('fs');
const path = require('path');

// Ruta al archivo de niveles
const filePath = path.join(__dirname, 'dificultades.json');

// Función para leer los niveles desde el JSON
function leerNiveles() {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data).niveles;
}

// Ruta GET: Obtener todos los niveles
fastify.get('/niveles', async (request, reply) => {
  const niveles = leerNiveles();
  return { niveles };
});

// Ruta GET: Obtener un nivel por ID
fastify.get('/niveles/:id', async (request, reply) => {
  const niveles = leerNiveles();
  const nivel = niveles.find(n => n.id === parseInt(request.params.id));

  if (!nivel) {
    return reply.code(404).send({ error: 'Nivel no encontrado' });
  }

  return { nivel };
});

// Ruta POST: Seleccionar nivel
fastify.post('/seleccionar', async (request, reply) => {
  const { usuario, nivelId } = request.body;

  if (!usuario || !nivelId) {
    return reply.code(400).send({ error: 'Faltan campos requeridos: usuario o nivelId' });
  }

  const niveles = leerNiveles();
  const nivel = niveles.find(n => n.id === parseInt(nivelId));

  if (!nivel) {
    return reply.code(404).send({ error: 'Nivel no válido' });
  }

  return {
    mensaje: 'Selección exitosa',
    configuracion: {
      usuario,
      nivel: nivel.nombre,
      descripcion: nivel.descripcion
    }
  };
});

// Inicialización del servidor
const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
    console.log('Servidor corriendo en http://localhost:3000');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
