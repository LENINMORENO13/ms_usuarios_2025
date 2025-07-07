// dificultadController.js

let dificultades = [
  {
    id: 1,
    nombre: "Fácil",
    descripcion: "Preguntas básicas para empezar."
  },
  {
    id: 2,
    nombre: "Medio",
    descripcion: "Preguntas de dificultad intermedia."
  },
  {
    id: 3,
    nombre: "Difícil",
    descripcion: "Preguntas avanzadas para usuarios expertos."
  },
  {
    id: 4,
    nombre: "Extremo",
    descripcion: "Las preguntas están en inglés y tienen la mayor dificultad."
  }
];

// Listar todos los niveles
exports.listar = async (req, reply) => {
  return reply.send(dificultades);
};

// Crear nuevo nivel
exports.crear = async (req, reply) => {
  const { nombre, descripcion } = req.body;

  if (!nombre || !descripcion) {
    return reply.status(400).send({ mensaje: "Faltan campos requeridos" });
  }

  const nuevaDificultad = {
    id: dificultades.length + 1,
    nombre,
    descripcion
  };

  dificultades.push(nuevaDificultad);

  return reply.code(201).send({
    mensaje: "Nivel de dificultad creado correctamente",
    data: nuevaDificultad
  });
};

// Actualizar nivel existente
exports.actualizar = async (req, reply) => {
  const { id } = req.params;
  const { nombre, descripcion } = req.body;

  const index = dificultades.findIndex(d => d.id === parseInt(id));
  if (index === -1) {
    return reply.status(404).send({ mensaje: "Nivel de dificultad no encontrado" });
  }

  dificultades[index] = {
    ...dificultades[index],
    nombre: nombre || dificultades[index].nombre,
    descripcion: descripcion || dificultades[index].descripcion
  };

  return reply.send({
    mensaje: `Nivel ${id} actualizado correctamente`,
    data: dificultades[index]
  });
};
  
// Eliminar nivel por ID
exports.eliminar = async (req, reply) => {
  const { id } = req.params;

  const index = dificultades.findIndex(d => d.id === parseInt(id));
  if (index === -1) {
    return reply.status(404).send({ mensaje: "Nivel no encontrado" });
  }

  const eliminado = dificultades.splice(index, 1);

  return reply.send({
    mensaje: `Nivel ${id} eliminado correctamente`,
    eliminado: eliminado[0],
    timestamp: new Date().toISOString()
  });
};
