// controllers/categoria.controller.js
const {
  crearCategoria,
  listarCategorias,
  eliminarCategoria
} = require('../services/categoria.service');

// Obtener todas las categorías
const getCategorias = async (request, reply) => {
  const categorias = await listarCategorias();
  reply.send(categorias);
};

// Crear una nueva categoría
const postCategoria = async (request, reply) => {
  const { nombre } = request.body;

  if (!nombre || nombre.trim() === '') {
    return reply.code(400).send({ error: 'El nombre es obligatorio.' });
  }

  try {
    const nuevaCategoria = await crearCategoria(nombre.trim());
    reply.code(201).send(nuevaCategoria);
  } catch (error) {
    reply.code(400).send({ error: error.message });
  }
};


// Eliminar categoría por ID
const deleteCategoria = async (request, reply) => {
  const { id } = request.params;
  try {
    const resultado = await eliminarCategoria(id);
    if (!resultado) {
      return reply.code(404).send({ mensaje: 'Categoría no encontrada' });
    }
    reply.send({ mensaje: 'Categoría eliminada' });
  } catch (error) {
    reply.code(500).send({ error: error.message });
  }
};

module.exports = {
  getCategorias,
  postCategoria,
  deleteCategoria
};
