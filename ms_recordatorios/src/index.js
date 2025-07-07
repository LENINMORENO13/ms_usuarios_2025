const fastify = require('fastify')({ logger: true })

// Array temporal para almacenar recordatorios en memoria
let recordatorios = []

// Ruta de prueba
fastify.get('/', async (request, reply) => {
  return { mensaje: '¡Hola desde Fastify!' }
})

// Crear un nuevo recordatorio
fastify.post('/recordatorios', async (request, reply) => {
  const { usuarioId, tipo, mensaje, fechaHora } = request.body

  const nuevo = {
    id: recordatorios.length + 1,
    usuarioId,
    tipo,
    mensaje,
    fechaHora
  }

  recordatorios.push(nuevo)

  return reply.code(201).send({ mensaje: 'Recordatorio creado correctamente', data: nuevo })
})

// Obtener todos los recordatorios
fastify.get('/recordatorios', async (request, reply) => {
  return recordatorios
})

// Actualizar un recordatorio por ID
fastify.put('/recordatorios/:id', async (request, reply) => {
  const { id } = request.params
  const { tipo, mensaje, fechaHora } = request.body

  const index = recordatorios.findIndex(r => r.id === parseInt(id))

  if (index === -1) {
    return reply.code(404).send({ mensaje: 'Recordatorio no encontrado' })
  }

  recordatorios[index] = {
    ...recordatorios[index],
    tipo: tipo || recordatorios[index].tipo,
    mensaje: mensaje || recordatorios[index].mensaje,
    fechaHora: fechaHora || recordatorios[index].fechaHora
  }

  return {
    mensaje: `Recordatorio ${id} actualizado correctamente`,
    data: recordatorios[index]
  }
})

// Eliminar un recordatorio por ID
fastify.delete('/recordatorios/:id', async (request, reply) => {
  const { id } = request.params

  const index = recordatorios.findIndex(r => r.id === parseInt(id))

  if (index === -1) {
    return reply.code(404).send({ mensaje: 'Recordatorio no encontrado' })
  }

  const eliminado = recordatorios.splice(index, 1)

  return {
    mensaje: `Recordatorio ${id} eliminado correctamente`,
    eliminado: eliminado[0],
    timestamp: new Date().toISOString()
  }
})

// Iniciar servidor
const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' })
    fastify.log.info(`Servidor iniciado en http://localhost:3000`)
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}
start()
