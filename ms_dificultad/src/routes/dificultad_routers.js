const dificultadController = require("../Controller/dificultad.controller");

module.exports = async function (fastify, opts) {
  const crearDificultadSchema = {
    body: {
      type: "object",
      required: ["nivel", "categoria"],
      properties: {
        nivel: { type: "string", minLength: 3 },
        descripcion: { type: "string" },
        categoria: { type: "string", enum: ["música", "alimentación"] },
      },
    },
  };

  const actualizarDificultadSchema = {
    body: {
      type: "object",
      properties: {
        nivel: { type: "string", minLength: 3 },
        descripcion: { type: "string" },
        categoria: { type: "string", enum: ["música", "alimentación"] },
      },
      additionalProperties: false,
    },
  };

  fastify.get("/", dificultadController.listarDificultades);
  fastify.post("/", { schema: crearDificultadSchema, handler: dificultadController.crearDificultad });
  fastify.put("/:id", { schema: actualizarDificultadSchema, handler: dificultadController.actualizarDificultad });
  fastify.delete("/:id", dificultadController.eliminarDificultad);
};
