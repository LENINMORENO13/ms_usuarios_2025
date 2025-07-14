 const Fastify = require('fastify');
const { obtenerPregunta } = require('./services/preguntasService');
const { actualizarPuntaje } = require('./services/usuariosService');
const { publicarEvento } = require('./services/eventoPublisher');
const { calcularPuntaje } = require('./utils/puntaje');

const fastify = Fastify({ logger: true });

fastify.post('/evaluar', async (request, reply) => {
  const { userId, questionId, respuesta, dificultad, tipo } = request.body;

  if (!userId || !questionId || respuesta === undefined || !dificultad || !tipo) {
    return reply.code(400).send({ error: "Faltan campos requeridos" });
  }

  try {
    const pregunta = await obtenerPregunta(questionId);
    const respuestaCorrecta = pregunta.respuesta_correcta;

    const esCorrecta = respuesta === respuestaCorrecta;
    const puntaje = esCorrecta ? calcularPuntaje(dificultad) : 0;

    await actualizarPuntaje(userId, {
      puntajeGanado: puntaje,
      preguntaId: questionId,
      resultado: esCorrecta ? "correcto" : "incorrecto"
    });

    await publicarEvento({
      userId,
      questionId,
      resultado: esCorrecta ? "correcto" : "incorrecto",
      puntaje,
      dificultad,
      tipo,
      fecha: new Date().toISOString()
    });

    return reply.send({
      resultado: esCorrecta ? "correcto" : "incorrecto",
      puntaje
    });

  } catch (err) {
    fastify.log.error(err);
    return reply.code(500).send({ error: "Error interno del servidor" });
  }
});

fastify.listen({ port: 3000, host: '0.0.0.0' }, (err, address) => {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
  fastify.log.info(`Servidor corriendo en ${address}`);
});

