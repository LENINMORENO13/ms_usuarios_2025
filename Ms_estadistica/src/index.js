import Fastify from 'fastify';
import fetch from 'node-fetch';

const fastify = Fastify({ logger: true })

// Variable para almacenar registros (faltaba esta definición)
const registros = [];

// GET /usuarios — desde WireMock
fastify.get('/usuarios', async (request, reply) => {
  try {
    console.log('Solicitando usuarios desde WireMock...');
    const response = await fetch('https://5534z.wiremockapi.cloud/usuarios');
    
    if (!response.ok) {
      console.error(`Error en WireMock: ${response.status} ${response.statusText}`);
      return reply.code(502).send({ 
        error: 'No se pudo obtener usuarios desde WireMock',
        status: response.status,
        statusText: response.statusText
      });
    }

    const responseText = await response.text();
    console.log('Respuesta raw de WireMock:', responseText);
    
    // Limpiar la respuesta - remover comas extra al final de arrays
    let cleanedResponse = responseText.trim()
      .replace(/\n/g, '')
      .replace(/\r/g, '')
      .replace(/,\s*]/g, ']')  // Remueve comas antes de ]
      .replace(/,\s*}/g, '}'); // Remueve comas antes de }
    
    let usuarios;
    try {
      usuarios = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error('Error al parsear JSON:', parseError.message);
      console.error('Respuesta limpia:', cleanedResponse);
      return reply.code(502).send({ 
        error: 'Respuesta de WireMock no es JSON válido',
        detalles: parseError.message,
        respuesta_raw: responseText.substring(0, 200) + '...',
        respuesta_limpia: cleanedResponse.substring(0, 200) + '...'
      });
    }

    console.log(`Usuarios obtenidos exitosamente: ${usuarios.length} usuarios`);
    return reply.send({
      mensaje: 'Usuarios obtenidos correctamente',
      total: usuarios.length,
      usuarios: usuarios
    });

  } catch (error) {
    console.error('Error al conectar con WireMock:', error.message);
    return reply.code(500).send({ 
      error: 'Error al conectar con WireMock',
      detalles: error.message
    });
  }
});


// GET /estadistica/usuario
fastify.get('/estadistica/usuario', async (request, reply) => {
  const { usuarioId } = request.query;
  const userData = registros.find(r => r.usuarioId === usuarioId);

  if (!userData) {
    return reply.code(404).send({ mensaje: 'Usuario no encontrado' });
  }

  return {
    usuario_id: usuarioId,
    tipo_actualizacion: "calificacion",
    detalle: {
      calificacion: userData.puntaje,
      preguntas_respondidas: userData.preguntasRespondidas,
      categoria: userData.categoria,
      dificultad: userData.dificultad
    },
    timestamp: new Date().toISOString()
  };
});

// GET /estadistica/global
fastify.get('/estadistica/global', async (request, reply) => {
  if (registros.length === 0) {
    return reply.send({
      tipo_estadistica: "global",
      datos: {
        total_usuarios: 0,
        promedio_calificacion: 0,
        total_preguntas_respondidas: 0
      },
      timestamp: new Date().toISOString()
    });
  }

  const totalUsuarios = new Set(registros.map(r => r.usuarioId)).size;
  const totalPreguntas = registros.reduce((sum, r) => sum + r.preguntasRespondidas, 0);
  const promedio = registros.reduce((sum, r) => sum + r.puntaje, 0) / registros.length;

  return {
    tipo_estadistica: "global",
    datos: {
      total_usuarios: totalUsuarios,
      promedio_calificacion: Number(promedio.toFixed(2)),
      total_preguntas_respondidas: totalPreguntas
    },
    timestamp: new Date().toISOString()
  };
});

// Iniciar servidor
const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
    console.log('Microservicio  corriendo en http://localhost:3000');
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
