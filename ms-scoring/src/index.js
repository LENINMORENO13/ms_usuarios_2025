const Fastify = require('fastify')
const axios = require('axios')

const fastify = Fastify({ logger: true })

const MS_PREGUNTAS_URL = 'http://localhost:4000' // Cambia al URL real
const MS_USUARIOS_URL = 'http://localhost:5000' // Cambia al URL real

const puntosPorDificultad = {
  fácil: 5,
  media: 10,
  difícil: 15,
}

function evaluarRespuesta(tipo, respuestaUsuario, respuestaCorrecta) {
  if (tipo === 'opcion_multiple' || tipo === 'verdadero_falso') {
    return respuestaUsuario === respuestaCorrecta
  }
  return false
}

fastify.post('/evaluar', async (request, reply) => {
  try {
    const { userId, questionId, respuesta, dificultad, tipo } = request.body

    if (!userId || !questionId || respuesta === undefined || !dificultad || !tipo) {
      return reply.status(400).send({ error: 'Faltan datos obligatorios' })
    }

    if (!['opcion_multiple', 'verdadero_falso'].includes(tipo)) {
      return reply.status(400).send({ error: `Tipo de pregunta no soportado: ${tipo}` })
    }

    const preguntaRes = await axios.get(`${MS_PREGUNTAS_URL}/preguntas/${questionId}`)
    const preguntaData = preguntaRes.data

    if (!preguntaData || !preguntaData.respuestaCorrecta) {
      return reply.status(404).send({ error: 'Pregunta no encontrada o sin respuesta correcta' })
    }

    const correcta = evaluarRespuesta(tipo, respuesta, preguntaData.respuestaCorrecta)
    const puntos = correcta ? puntosPorDificultad[dificultad] || 0 : 0

    try {
      await axios.patch(`${MS_USUARIOS_URL}/usuarios/${userId}/puntaje`, {
        puntos,
        progreso: null,
      })
    } catch (err) {
      fastify.log.error(`Error actualizando puntaje usuario: ${err.message}`)
    }

    fastify.log.info({
      evento: 'respuesta.evaluada',
      userId,
      questionId,
      correcta,
      puntos,
      tipo,
      dificultad,
    })

    return reply.send({ correcta, puntos })
  } catch (error) {
    fastify.log.error(error)
    return reply.status(500).send({ error: 'Error interno del servidor' })
  }
})

const start = async () => {
  try {
    await fastify.listen({ port: 3000 })
    fastify.log.info('Microservicio de Calificación corriendo en puerto 3000')
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}
start()
