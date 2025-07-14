const recordatoriosController = require('../controllers/recordatorios.controller')

module.exports = async function (fastify, opts) {
  // Ruta de prueba
  fastify.get('/', async (request, reply) => {
    return { mensaje: '¡Hola desde Fastify con HTTPS y .env cifrado!' }
  })

  // Listar todos los recordatorios
  fastify.get('/listar', recordatoriosController.listar)

  // Crear un nuevo recordatorio
  fastify.post('/', recordatoriosController.crear)

  // Actualizar un recordatorio por ID
  fastify.put('/:id', recordatoriosController.actualizar)

  // Eliminar un recordatorio por ID
  fastify.delete('/:id', recordatoriosController.eliminar)
}









