const axios = require('axios');

async function enviarMensaje(destino, mensaje) {
  const token = process.env.WHATSAPP_TOKEN;
  const telefonoID = process.env.WHATSAPP_PHONE_ID;

  try {
    const res = await axios.post(
      `https://graph.facebook.com/v19.0/${telefonoID}/messages`,
      {
        messaging_product: 'whatsapp',
        to: destino, // sin el "+" ej: "593987654321"
        type: 'text',
        text: { body: mensaje }
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      }
    );
    console.log('✅ Mensaje enviado:', res.data);
  } catch (error) {
    console.error('❌ Error enviando mensaje:', error.response?.data || error.message);
  }
}

module.exports = { enviarMensaje };
