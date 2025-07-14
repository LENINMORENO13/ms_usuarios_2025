import Fastify from 'fastify';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import helmet from 'helmet';
import httpsRedirect from 'fastify-https-redirect';
import fs from 'fs';
import path from 'path';
import { encrypt, decrypt, securityConfig } from './config/security.js';

// Cargar variables de entorno
dotenv.config();

const fastify = Fastify({ 
  logger: true,
  https: process.env.NODE_ENV === 'production' ? {
    key: fs.readFileSync('./key.pem'),
    cert: fs.readFileSync('./cert.pem')
  } : undefined
});

// Configurar seguridad
fastify.register(helmet, securityConfig.helmet);

// Redirigir HTTP a HTTPS en producción
if (process.env.NODE_ENV === 'production') {
  fastify.register(httpsRedirect);
}

// Variable para almacenar registros (encriptados)
const registros = [];

// GET /usuarios — desde WireMock
fastify.get('/usuarios', async (request, reply) => {
  try {
    console.log('Solicitando usuarios desde WireMock...');
    const response = await fetch(process.env.WIREMOCK_URL || 'https://5534z.wiremockapi.cloud/usuarios');
    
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
      .replace(/,\s*]/g, ']')
      .replace(/,\s*}/g, '}');
    
    let usuarios;
    try {
      usuarios = JSON.parse(cleanedResponse);
    } catch (parseError) {
      console.error('Error al parsear JSON:', parseError.message);
      return reply.code(502).send({ 
        error: 'Respuesta de WireMock no es JSON válido',
        detalles: parseError.message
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
  
  // Buscar usuario en registros encriptados
  const userData = registros.find(r => {
    try {
      const decryptedId = decrypt(r.encryptedUsuarioId);
      return decryptedId === usuarioId;
    } catch (error) {
      return false;
    }
  });

  if (!userData) {
    return reply.code(404).send({ mensaje: 'Usuario no encontrado' });
  }

  // Desencriptar datos sensibles
  const decryptedData = {
    usuarioId: decrypt(userData.encryptedUsuarioId),
    puntaje: decrypt(userData.encryptedPuntaje),
    preguntasRespondidas: decrypt(userData.encryptedPreguntasRespondidas),
    categoria: decrypt(userData.encryptedCategoria),
    dificultad: decrypt(userData.encryptedDificultad)
  };

  return {
    usuario_id: decryptedData.usuarioId,
    tipo_actualizacion: "calificacion",
    detalle: {
      calificacion: decryptedData.puntaje,
      preguntas_respondidas: decryptedData.preguntasRespondidas,
      categoria: decryptedData.categoria,
      dificultad: decryptedData.dificultad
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

  // Desencriptar todos los registros para cálculos
  const decryptedRegistros = registros.map(r => ({
    usuarioId: decrypt(r.encryptedUsuarioId),
    puntaje: parseFloat(decrypt(r.encryptedPuntaje)),
    preguntasRespondidas: parseInt(decrypt(r.encryptedPreguntasRespondidas))
  }));

  const totalUsuarios = new Set(decryptedRegistros.map(r => r.usuarioId)).size;
  const totalPreguntas = decryptedRegistros.reduce((sum, r) => sum + r.preguntasRespondidas, 0);
  const promedio = decryptedRegistros.reduce((sum, r) => sum + r.puntaje, 0) / decryptedRegistros.length;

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

// POST /estadistica/registrar (nuevo endpoint para registrar datos encriptados)
fastify.post('/estadistica/registrar', async (request, reply) => {
  const { usuarioId, puntaje, preguntasRespondidas, categoria, dificultad } = request.body;

  // Encriptar datos sensibles antes de almacenar
  const encryptedData = {
    encryptedUsuarioId: encrypt(usuarioId.toString()),
    encryptedPuntaje: encrypt(puntaje.toString()),
    encryptedPreguntasRespondidas: encrypt(preguntasRespondidas.toString()),
    encryptedCategoria: encrypt(categoria),
    encryptedDificultad: encrypt(dificultad),
    timestamp: new Date().toISOString()
  };

  registros.push(encryptedData);

  return reply.code(201).send({
    mensaje: 'Estadística registrada exitosamente',
    usuarioId: usuarioId,
    timestamp: encryptedData.timestamp
  });
});

// Iniciar servidor
const start = async () => {
  try {
    const port = process.env.PORT || 3000;
    const httpsPort = process.env.HTTPS_PORT || 3443;
    
    if (process.env.NODE_ENV === 'production') {
      await fastify.listen({ port: httpsPort, host: '0.0.0.0' });
      console.log(`Microservicio HTTPS corriendo en https://localhost:${httpsPort}`);
    } else {
      await fastify.listen({ port: port, host: '0.0.0.0' });
      console.log(`Microservicio HTTP corriendo en http://localhost:${port}`);
    }
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
