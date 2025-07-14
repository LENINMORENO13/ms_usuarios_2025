 const axios = require('axios');

async function obtenerPregunta(id) {
  const url = `http://ms-preguntas:3001/preguntas/${id}`;
  const response = await axios.get(url);
  return response.data;
}

module.exports = { obtenerPregunta };

