// services/categoria.service.js
const Categoria = require('../models/categoria.model');

// Crear nueva categoría
const crearCategoria = async (nombre) => {
  const categoria = new Categoria({ nombre });
  return await categoria.save();
};

// Listar todas las categorías
const listarCategorias = async () => {
  return await Categoria.find();
};

// Eliminar categoría por ID
const eliminarCategoria = async (id) => {
  return await Categoria.findByIdAndDelete(id);
};

module.exports = {
  crearCategoria,
  listarCategorias,
  eliminarCategoria
};
