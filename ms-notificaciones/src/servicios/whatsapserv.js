const twilio = require('twilio');

const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_AUTH);

async function enviarMensaje(numero, mensaje) {
  await client.messages.create({
    body: mensaje,
    from: process.env.TWILIO_PHONE,
    to: `whatsapp:${numero}`
  });
}

module.exports = { enviarMensaje };
