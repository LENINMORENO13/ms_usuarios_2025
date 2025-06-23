const dificultadController = require("../Controller/dificultadController");

module.exports = async function (fastify, opts) {
  // Esquema para crear dificultad (todos los campos requeridos)
  const crearDificultadSchema = {
    body: {
      type: "object",
      required: ["nombre", "descripcion"],
      properties: {
        nombre: { type: "string", minLength: 3 },
        descripcion: { type: "string", minLength: 5 },
      },
    },
  };

  // Esquema para actualizar dificultad (campos opcionales)
  const actualizarDificultadSchema = {
    body: {
      type: "object",
      properties: {
        nombre: { type: "string", minLength: 3 },
        descripcion: { type: "string", minLength: 5 },
      },
      additionalProperties: false,
    },
  };

  // Esquema para el parámetro ID
  const idParamSchema = {
    params: {
      type: "object",
      properties: {
        id: { type: "integer", minimum: 1 },
      },
      required: ["id"],
    },
  };

  // Rutas
  fastify.get("/", dificultadController.listar);

  fastify.post("/", {
    schema: crearDificultadSchema,
    handler: dificultadController.crear,
  });

  fastify.put("/:id", {
    schema: {
      ...actualizarDificultadSchema,
      ...idParamSchema,
    },
    handler: dificultadController.actualizar,
  });

  fastify.delete("/:id", {
    schema: idParamSchema,
    handler: dificultadController.eliminar,
  });
};
