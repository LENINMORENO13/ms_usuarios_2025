const preguntasData = require('../models/preguntasData');

// Listar todas las preguntas
exports.obtenerTodas = (req, res) => {
    res.json(preguntasData.preguntas);
};

// Buscar pregunta por ID
exports.obtenerPorId = (req, res) => {
    const id = parseInt(req.params.id);
    const pregunta = preguntasData.preguntas.find(p => p.id === id);

    if (pregunta) {
        res.json(pregunta);
    } else {
        res.status(404).json({ mensaje: 'Pregunta no encontrada' });
    }
};

// Crear una nueva pregunta
exports.crearPregunta = (req, res) => {
    const nueva = {
        id: preguntasData.preguntas.length + 1,
        texto: req.body.texto
    };

    preguntasData.preguntas.push(nueva);
    res.status(201).json(nueva);
};

// Actualizar pregunta existente
exports.actualizarPregunta = (req, res) => {
    const id = parseInt(req.params.id);
    const pregunta = preguntasData.preguntas.find(p => p.id === id);

    if (pregunta) {
        pregunta.texto = req.body.texto || pregunta.texto;
        res.json(pregunta);
    } else {
        res.status(404).json({ mensaje: 'Pregunta no encontrada' });
    }
};

// Eliminar pregunta por ID
exports.eliminarPregunta = (req, res) => {
    const id = parseInt(req.params.id);
    const index = preguntasData.preguntas.findIndex(p => p.id === id);

    if (index !== -1) {
        preguntasData.preguntas.splice(index, 1);
        res.json({ mensaje: 'Pregunta eliminada' });
    } else {
        res.status(404).json({ mensaje: 'Pregunta no encontrada' });
    }
};
