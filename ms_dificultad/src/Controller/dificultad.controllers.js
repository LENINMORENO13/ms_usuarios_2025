const { ObjectId } = require("mongodb");


exports.listarDificultades = async function (request, reply) {
  const niveles = await this.mongo.db.collection("dificultades").find().toArray();
  return reply.send(niveles);
};

exports.crearDificultad = async function (request, reply) {
  const { nivel, descripcion, categoria } = request.body;
  if (!nivel || !categoria) {
    return reply.status(400).send({ error: "Faltan campos obligatorios." });
  }
  const result = await this.mongo.db.collection("dificultades").insertOne({
    nivel,
    descripcion,
    categoria, 
    fechaCreacion: new Date(),
  });

  return reply.status(201).send({
    mensaje: `Dificultad ${nivel} creada correctamente.`,
    id: result.insertedId,
  });
};

exports.actualizarDificultad = async function (request, reply) {
  const { id } = request.params;
  const { nivel, descripcion, categoria } = request.body;

  if (!ObjectId.isValid(id)) {
    return reply.status(400).send({ error: "ID no válido." });
  }

  const campos = {};
  if (nivel) campos.nivel = nivel;
  if (descripcion) campos.descripcion = descripcion;
  if (categoria) campos.categoria = categoria;

  const result = await this.mongo.db.collection("dificultades").updateOne(
    { _id: new ObjectId(id) },
    { $set: campos }
  );

  if (result.matchedCount === 0) {
    return reply.status(404).send({ error: "Dificultad no encontrada." });
  }

  return reply.send({ mensaje: `Dificultad ${id} actualizada correctamente.` });
};

exports.eliminarDificultad = async function (request, reply) {
  const { id } = request.params;

  if (!ObjectId.isValid(id)) {
    return reply.status(400).send({ error: "ID no válido." });
  }

  const dificultad = await this.mongo.db.collection("dificultades").findOne({ _id: new ObjectId(id) });

  if (!dificultad) {
    return reply.status(404).send({ error: "Dificultad no encontrada." });
  }

  await this.mongo.db.collection("dificultades").deleteOne({ _id: new ObjectId(id) });

  return reply.send({ mensaje: `Dificultad ${dificultad.nivel} eliminada correctamente.` });
};
