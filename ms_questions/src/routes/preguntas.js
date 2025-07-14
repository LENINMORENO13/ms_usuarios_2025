const express = require('express');
const router = express.Router();
const preguntasController = require('../controllers/preguntasController');

// Obtener todas las preguntas
router.get('/', preguntasController.obtenerTodas);

// Obtener pregunta por ID
router.get('/:id', preguntasController.obtenerPorId);

// Crear nueva pregunta
router.post('/', preguntasController.crearPregunta);

// Actualizar pregunta por ID
router.put('/:id', preguntasController.actualizarPregunta);

// Eliminar pregunta por ID
router.delete('/:id', preguntasController.eliminarPregunta);

module.exports = router;
