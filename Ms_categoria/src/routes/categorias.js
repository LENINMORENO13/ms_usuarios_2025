let categorias = [
  { id: 1, nombre: "Intervalos", descripcion: "Preguntas sobre la distancia entre dos notas musicales." },
  { id: 2, nombre: "Teoría Musical", descripcion: "Conceptos básicos de teoría musical." }
];

module.exports = async function (fastify, opts) {
  fastify.get('/categorias', async (request, reply) => {
    return categorias;
  });

  fastify.post('/categorias', async (request, reply) => {
    const { nombre, descripcion } = request.body;
    if (!nombre || !descripcion) {
      return reply.code(400).send({ error: 'Datos inválidos' });
    }
    const nueva = { id: categorias.length + 1, nombre, descripcion };
    categorias.push(nueva);
    return reply.code(201).send(nueva);
  });

  fastify.get('/categorias/:id', async (request, reply) => {
    const categoria = categorias.find(c => c.id == request.params.id);
    if (!categoria) return reply.code(404).send({ error: 'No encontrada' });
    return categoria;
  });

  fastify.delete('/categorias/:id', async (request, reply) => {
    const index = categorias.findIndex(c => c.id == request.params.id);
    if (index === -1) return reply.code(404).send({ error: 'No encontrada' });
    categorias.splice(index, 1);
    return reply.code(204).send();
  });
};
