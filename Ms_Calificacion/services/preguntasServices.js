module.exports = {
  verificarRespuesta: async (questionId, respuesta) => {
    // Simulación: responder true si la respuesta es "A"
    return respuesta === 'A' || respuesta === true;
  }
};
