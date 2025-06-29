require('dotenv').config();
const fastify = require('fastify')({ logger: true });
const { DateTime } = require('luxon');
const mail_servicio = require('./servicios/emailserv');
const whats_servicio = require('./servicios/whatsapserv');

fastify.post('/notificar', async (req, reply) => {
  const datos = req.body;
  const notificaciones = Array.isArray(datos) ? datos : [datos];

  for (const { tipo, destino, mensaje, fecha, hora } of notificaciones) {
    // Validaciones básicas
    if (!tipo || !destino || !mensaje || !fecha || !hora) {
      return reply.code(400).send({ error: "Faltan campos requeridos: tipo, destino, mensaje, fecha, hora" });
    }

    if (typeof mensaje !== 'string' || mensaje.trim() === '') {
      return reply.code(400).send({ error: "El mensaje no puede estar vacío" });
    }

    const fechaLimpia = fecha.trim();
    const horaLimpia = hora.trim();

    const ahora = DateTime.now().setZone('America/Guayaquil');
    const fechaHora = DateTime.fromFormat(`${fechaLimpia} ${horaLimpia}`, 'yyyy-MM-dd HH:mm', {
      zone: 'America/Guayaquil'
    });

    if (!fechaHora.isValid) {
      return reply.code(400).send({ error: `Fecha u hora inválida: ${fechaLimpia} ${horaLimpia}` });
    }

    const esperaMs = fechaHora.diff(ahora).as('milliseconds');

    console.log("📤 Programando:", tipo, "para:", destino);
    console.log("🕒 Ahora:", ahora.toFormat('yyyy-MM-dd HH:mm:ss'));
    console.log("📅 Programado:", fechaHora.toFormat('yyyy-MM-dd HH:mm:ss'));

    const enviar = async () => {
      try {
        if (tipo === 'email') {
          await mail_servicio.enviarCorreo(destino, 'Notificación', mensaje);
        } else if (tipo === 'whatsapp') {
          await whats_servicio.enviarMensaje(destino, mensaje);
        } else {
          console.warn(`⚠️ Tipo de notificación no reconocido: ${tipo}`);
        }
      } catch (error) {
        console.error('❌ Error al enviar notificación:', error);
      }
    };

    if (esperaMs > 0) {
      setTimeout(enviar, esperaMs);
    } else {
      // Si ya pasó la hora, se envía inmediatamente
      await enviar();
    }
  }

  reply.send({ status: 'Notificaciones programadas o enviadas' });
});

fastify.get('/notificar', async (req, reply) => {
  const { tipo, destino, mensaje, fecha, hora } = req.query;

  if (!tipo || !destino || !mensaje || !fecha || !hora) {
    return reply.code(400).send({
      error: "Faltan parámetros. Requiere: tipo, destino, mensaje, fecha, hora"
    });
  }

  try {
    const res = await fastify.inject({
      method: 'POST',
      url: '/notificar',
      payload: { tipo, destino, mensaje, fecha, hora }
    });

    reply.code(res.statusCode).send(JSON.parse(res.payload));
  } catch (err) {
    console.error('❌ Error interno al redirigir GET -> POST:', err);
    reply.code(500).send({ error: 'Error interno del servidor' });
  }
});

fastify.listen({ port: process.env.PORT || 3000 }, err => {
  if (err) throw err;
  console.log(`🚀 Servidor corriendo en http://localhost:${process.env.PORT || 3000}`);
});
//http://localhost:3000/notificar
// entrada de email
//{
  //"tipo": "email",
  //"destino": "correo@ejemplo.com",
  //"mensaje": "Hola desde el microservicio!"
//}
//entrada para mensaje de whats
//{
  //"tipo": "whatsapp", 
  //"destino": "whatsapp:+593xxxxxxxxx",
  //"mensaje": "Hola por WhatsApp!"
//}
