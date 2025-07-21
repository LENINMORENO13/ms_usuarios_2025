// models/categoria.model.js
const mongoose = require('mongoose');

const CategoriaSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, 'El nombre es obligatorio'],
    unique: true,
    trim: true,
    minlength: [3, 'El nombre debe tener al menos 3 caracteres'],
    maxlength: [50, 'El nombre debe tener como máximo 50 caracteres']
  }
}, {
  timestamps: true
});


module.exports = mongoose.model('Categoria', CategoriaSchema);
