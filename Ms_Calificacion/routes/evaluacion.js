 const preguntasService = require('../services/preguntasService');

module.exports = async function (fastify, opts) {
  fastify.post('/evaluar', async (request, reply) => {
    const { userId, questionId, respuesta } = request.body;

    // Aquí puedes pedir la pregunta al otro microservicio si es necesario
    const correcta = await preguntasService.verificarRespuesta(questionId, respuesta);

    const puntos = correcta ? 10 : 0;

    return {
      correcta,
      puntos
    };
  });

  fastify.get('/resultado/:userId', async (request, reply) => {
    const { userId } = request.params;

    // Aquí puedes simular o pedir los datos a otro microservicio (usuarios)
    return {
      userId,
      totalPreguntasRespondidas: 25,
      puntajeTotal: 180,
      ranking: 9
    };
  });

  fastify.patch('/usuarios/:userId/puntaje', async (request, reply) => {
    const { userId } = request.params;
    const { puntaje, preguntasRespondidas } = request.body;

    // Simulación de actualización (normalmente iría a otro servicio)
    return {
      mensaje: `Puntaje actualizado para usuario ${userId}`,
      nuevoPuntaje: puntaje,
      preguntasRespondidas
    };
  });
};
