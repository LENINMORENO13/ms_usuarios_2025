const amqp = require('amqplib');

const RABBIT_URL = process.env.RABBIT_URL || 'amqp://localhost';
const QUEUE = 'estadisticas';

class Mensajeria {
  static async enviarEvento(routingKey, payload) {
    try {
      const conn = await amqp.connect(RABBIT_URL);
      const channel = await conn.createChannel();
      await channel.assertQueue(QUEUE, { durable: true });
      channel.sendToQueue(QUEUE, Buffer.from(JSON.stringify(payload)), { persistent: true });
      setTimeout(() => { channel.close(); conn.close(); }, 500);
    } catch (err) {
      console.error('Error enviando evento:', err);
    }
  }
}

module.exports = Mensajeria;