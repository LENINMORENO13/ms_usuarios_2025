import Fastify from 'fastify';
import fetch from 'node-fetch';

const fastify = Fastify({ logger: true })

// GET /usuarios — desde WireMock
fastify.get('/usuarios', async (request, reply) => {
  try {
    const response = await fetch('https://5534z.wiremockapi.cloud/usuarios');
    if (!response.ok) {
      return reply.code(502).send({ error: 'No se pudo obtener usuarios desde WireMock' });
    }

    const usuarios = await response.json();
    return usuarios;

  } catch (error) {
    return reply.code(500).send({ error: 'Error al conectar con WireMock' });
  }
});

// POST /registro
fastify.post('/registro', async (request, reply) => {
  const data = request.body;
  registros.push(data);
  reply.code(201).send({ mensaje: 'Registro guardado' });
});

// GET /estadistica/usuario
fastify.get('/estadistica/usuario', async (request, reply) => {
  const { usuarioId } = request.query;
  const userData = registros.find(r => r.usuarioId === usuarioId);

  if (!userData) {
    return reply.code(404).send({ mensaje: 'Usuario no encontrado' });
  }

  return {
    usuario_id: usuarioId,
    tipo_actualizacion: "calificacion",
    detalle: {
      calificacion: userData.puntaje,
      preguntas_respondidas: userData.preguntasRespondidas,
      categoria: userData.categoria,
      dificultad: userData.dificultad
    },
    timestamp: new Date().toISOString()
  };
});

// GET /estadistica/global
fastify.get('/estadistica/global', async (request, reply) => {
  if (registros.length === 0) {
    return reply.send({
      tipo_estadistica: "global",
      datos: {
        total_usuarios: 0,
        promedio_calificacion: 0,
        total_preguntas_respondidas: 0
      },
      timestamp: new Date().toISOString()
    });
  }

  const totalUsuarios = new Set(registros.map(r => r.usuarioId)).size;
  const totalPreguntas = registros.reduce((sum, r) => sum + r.preguntasRespondidas, 0);
  const promedio = registros.reduce((sum, r) => sum + r.puntaje, 0) / registros.length;

  return {
    tipo_estadistica: "global",
    datos: {
      total_usuarios: totalUsuarios,
      promedio_calificacion: Number(promedio.toFixed(2)),
      total_preguntas_respondidas: totalPreguntas
    },
    timestamp: new Date().toISOString()
  };
});

// Iniciar servidor
const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
    console.log('Microservicio  corriendo en http://localhost:3000');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
