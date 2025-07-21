const {
  getCategorias,
  postCategoria,
  deleteCategoria,
} = require("../controllers/categoria.controller");

async function categoriaRoutes(fastify, options) {
  // Listar categorías
  fastify.get(
    "/categorias",
    {
      schema: {
        description: "Obtiene todas las categorías disponibles",
        tags: ["Categorías"],
        response: {
          200: {
            type: "array",
            items: {
              type: "object",
              properties: {
                _id: { type: "string" },
                nombre: { type: "string" },
                createdAt: { type: "string" },
                updatedAt: { type: "string" },
              },
            },
          },
        },
      },
    },
    getCategorias
  );

  // Crear categoría
  fastify.post(
    "/categorias",
    {
      schema: {
        description: "Crea una nueva categoría musical",
        tags: ["Categorías"],
        body: {
          type: "object",
          required: ["nombre"],
          properties: {
            nombre: {
              type: "string",
              minLength: 3,
              maxLength: 50,
            },
          },
        },

        response: {
          201: {
            type: "object",
            properties: {
              _id: { type: "string" },
              nombre: { type: "string" },
              createdAt: { type: "string" },
              updatedAt: { type: "string" },
            },
          },
        },
      },
    },
    postCategoria
  );

  // Eliminar categoría
  fastify.delete(
    "/categorias/:id",
    {
      schema: {
        description: "Elimina una categoría por su ID",
        tags: ["Categorías"],
        params: {
          type: "object",
          properties: {
            id: { type: "string" },
          },
          required: ["id"],
        },
        response: {
          200: {
            type: "object",
            properties: {
              mensaje: { type: "string" },
            },
          },
        },
      },
    },
    deleteCategoria
  );
}

module.exports = categoriaRoutes;
