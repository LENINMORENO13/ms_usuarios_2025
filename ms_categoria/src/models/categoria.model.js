// models/categoria.model.js
const mongoose = require('mongoose');

const CategoriaSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    unique: true
  }
}, {
  timestamps: true // Esto agrega createdAt y updatedAt automáticamente
});

module.exports = mongoose.model('Categoria', CategoriaSchema);
