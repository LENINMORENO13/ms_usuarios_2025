import Fastify from 'fastify';
import fetch from 'node-fetch';
import dotenv from 'dotenv';
import helmet from 'helmet';
import httpsRedirect from 'fastify-https-redirect';
import fs from 'fs';
import path from 'path';
import { encrypt, decrypt, securityConfig } from './config/security.js';
import { connectToDatabase } from './config/database.js';
import { EstadisticasService } from './services/estadisticasService.js';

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

// Variable para almacenar usuarios de WireMock
let usuariosWireMock = [];

// Función para cargar usuarios desde WireMock
async function cargarUsuariosWireMock() {
  try {
    console.log('Cargando usuarios desde WireMock...');
    const response = await fetch(process.env.WIREMOCK_URL || 'https://5534z.wiremockapi.cloud/usuarios');
    
    if (!response.ok) {
      console.error(`Error en WireMock: ${response.status} ${response.statusText}`);
      return [];
    }

    const responseText = await response.text();
    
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
      return [];
    }

    console.log(`Usuarios cargados exitosamente: ${usuarios.length} usuarios`);
    return usuarios;
  } catch (error) {
    console.error('Error al cargar usuarios desde WireMock:', error.message);
    return [];
  }
}



// GET /usuarios — desde WireMock (público)
fastify.get('/usuarios', async (request, reply) => {
  try {
    // Cargar usuarios si no están cargados
    if (usuariosWireMock.length === 0) {
      usuariosWireMock = await cargarUsuariosWireMock();
    }
    
    return reply.send({
      mensaje: 'Usuarios obtenidos correctamente',
      total: usuariosWireMock.length,
      usuarios: usuariosWireMock
    });

  } catch (error) {
    console.error('Error al conectar con WireMock:', error.message);
    return reply.code(500).send({ 
      error: 'Error al conectar con WireMock',
      detalles: error.message
    });
  }
});

// GET /estadistica/usuario (público)
fastify.get('/estadistica/usuario', async (request, reply) => {
  const { usuarioId } = request.query;
  
  // Cargar usuarios si no están cargados
  if (usuariosWireMock.length === 0) {
    usuariosWireMock = await cargarUsuariosWireMock();
  }
  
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
    // Si no hay datos encriptados, buscar en usuarios de WireMock
    const usuarioWireMock = usuariosWireMock.find(u => u.id.toString() === usuarioId);
    
    if (!usuarioWireMock) {
      return reply.code(404).send({ 
        mensaje: 'Usuario no encontrado',
        usuarioId: usuarioId
      });
    }

    // Devolver información básica del usuario de WireMock
    return {
      usuario_id: usuarioWireMock.id,
      tipo_actualizacion: "informacion_usuario",
      detalle: {
        nombre: usuarioWireMock.nombre,
        apellido: usuarioWireMock.apellido,
        correo: usuarioWireMock.correo,
        genero: usuarioWireMock.genero,
        pais: usuarioWireMock.pais,
        fecha_creacion: usuarioWireMock.fecha_creacion,
        calificacion: 0,
        preguntas_respondidas: 0,
        categoria: "sin_categoria",
        dificultad: "sin_dificultad"
      },
      timestamp: new Date().toISOString()
    };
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

// GET /estadistica/global (público)
fastify.get('/estadistica/global', async (request, reply) => {
  try {
    // Intentar obtener estadísticas desde MongoDB primero
    const estadisticasMongo = await EstadisticasService.obtenerEstadisticasGlobales();
    
    // Cargar usuarios si no están cargados
    if (usuariosWireMock.length === 0) {
      usuariosWireMock = await cargarUsuariosWireMock();
    }
    
    // Combinar datos de MongoDB con WireMock
    return {
      tipo_estadistica: "global",
      datos: {
        total_usuarios: usuariosWireMock.length,
        promedio_calificacion: estadisticasMongo.promedioCalificacion || 0,
        total_preguntas_respondidas: estadisticasMongo.totalPreguntas || 0,
        promedio_tiempo: estadisticasMongo.promedioTiempo || 0
      },
      fuente: "MongoDB + WireMock",
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error al obtener estadísticas globales:', error);
    return reply.code(500).send({ 
      error: 'Error al obtener estadísticas globales',
      detalles: error.message
    });
  }
});

// GET /estadistica/historial - Nuevo endpoint para historial
fastify.get('/estadistica/historial', async (request, reply) => {
  try {
    const { usuarioId, limite = 10 } = request.query;
    
    if (!usuarioId) {
      return reply.code(400).send({ 
        error: 'usuarioId es requerido' 
      });
    }
    
    const historial = await EstadisticasService.obtenerHistorialUsuario(usuarioId, parseInt(limite));
    
    return {
      tipo_estadistica: "historial",
      usuarioId: parseInt(usuarioId),
      datos: historial,
      total_registros: historial.length,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error al obtener historial:', error);
    return reply.code(500).send({ 
      error: 'Error al obtener historial',
      detalles: error.message
    });
  }
});

// GET /estadistica/categoria - Nuevo endpoint para estadísticas por categoría
fastify.get('/estadistica/categoria', async (request, reply) => {
  try {
    const estadisticas = await EstadisticasService.obtenerEstadisticasPorCategoria();
    
    return {
      tipo_estadistica: "por_categoria",
      datos: estadisticas,
      total_categorias: estadisticas.length,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error al obtener estadísticas por categoría:', error);
    return reply.code(500).send({ 
      error: 'Error al obtener estadísticas por categoría',
      detalles: error.message
    });
  }
});

// GET /estadistica/dificultad - Nuevo endpoint para estadísticas por dificultad
fastify.get('/estadistica/dificultad', async (request, reply) => {
  try {
    const estadisticas = await EstadisticasService.obtenerEstadisticasPorDificultad();
    
    return {
      tipo_estadistica: "por_dificultad",
      datos: estadisticas,
      total_dificultades: estadisticas.length,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error al obtener estadísticas por dificultad:', error);
    return reply.code(500).send({ 
      error: 'Error al obtener estadísticas por dificultad',
      detalles: error.message
    });
  }
});

// POST /estadistica/guardar - Nuevo endpoint para guardar estadísticas
fastify.post('/estadistica/guardar', async (request, reply) => {
  try {
    const estadisticas = request.body;
    
    // Validar datos requeridos
    if (!estadisticas.usuarioId || !estadisticas.calificacion) {
      return reply.code(400).send({ 
        error: 'usuarioId y calificacion son requeridos' 
      });
    }
    
    const resultado = await EstadisticasService.guardarEstadisticas(estadisticas);
    
    return {
      mensaje: 'Estadísticas guardadas exitosamente',
      id: resultado,
      usuarioId: estadisticas.usuarioId,
      timestamp: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error al guardar estadísticas:', error);
    return reply.code(500).send({ 
      error: 'Error al guardar estadísticas',
      detalles: error.message
    });
  }
});



// Iniciar servidor
const start = async () => {
  try {
    const port = process.env.PORT || 3000;
    const httpsPort = process.env.HTTPS_PORT || 3443;
    
    // Conectar a MongoDB
    console.log('Conectando a MongoDB...');
    await connectToDatabase();
    console.log('✅ Conectado a MongoDB exitosamente');
    
    // Cargar usuarios de WireMock al iniciar
    console.log('Cargando usuarios desde WireMock...');
    usuariosWireMock = await cargarUsuariosWireMock();
    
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
