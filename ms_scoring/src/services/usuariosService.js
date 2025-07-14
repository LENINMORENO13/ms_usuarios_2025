 const axios = require('axios');

async function actualizarPuntaje(userId, datos) {
  const url = `http://ms-usuarios:3002/usuarios/${userId}/puntaje`;
  await axios.patch(url, datos);
}

module.exports = { actualizarPuntaje };

