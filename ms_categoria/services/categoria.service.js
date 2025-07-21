// services/categoria.service.js
const Categoria = require("../models/categoria.model");

// Crear nueva categoría
const crearCategoria = async (nombre) => {
  // Validar si ya existe una categoría con ese nombre (insensible a mayúsculas)
  const existe = await Categoria.findOne({nombre: new RegExp(`^${nombre}$`, "i"),
  });

  if (existe) {
    throw new Error(`La categoría "${nombre}" ya existe.`);
  }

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
  eliminarCategoria,
};
