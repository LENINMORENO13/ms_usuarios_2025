 
async function publicarEvento(payload) {
  console.log("Evento publicado: respuesta.evaluada", JSON.stringify(payload, null, 2));
  // Aquí podrías publicar en Kafka, RabbitMQ, Redis, etc.
}

module.exports = { publicarEvento };
