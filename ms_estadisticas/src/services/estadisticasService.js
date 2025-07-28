import { getDatabase } from '../config/database.js';

// Servicio para operaciones de estadísticas con MongoDB
export class EstadisticasService {
  
  // Obtener estadísticas de un usuario específico
  static async obtenerEstadisticasUsuario(usuarioId) {
    try {
      const db = getDatabase();
      const collection = db.collection('estadistica');
      
      const estadisticas = await collection
        .find({ usuarioId: parseInt(usuarioId) })
        .sort({ fecha: -1 })
        .limit(1)
        .toArray();
      
      if (estadisticas.length === 0) {
        return null;
      }
      
      return estadisticas[0];
    } catch (error) {
      console.error('Error al obtener estadísticas del usuario:', error);
      throw error;
    }
  }
  
  // Obtener estadísticas globales
  static async obtenerEstadisticasGlobales() {
    try {
      const db = getDatabase();
      const collection = db.collection('estadistica');
      
      // Pipeline de agregación para estadísticas globales
      const pipeline = [
        {
          $group: {
            _id: null,
            totalUsuarios: { $addToSet: '$usuarioId' },
            totalPreguntas: { $sum: '$preguntasRespondidas' },
            promedioCalificacion: { $avg: '$calificacion' },
            promedioTiempo: { $avg: '$tiempoPromedio' }
          }
        },
        {
          $project: {
            _id: 0,
            totalUsuarios: { $size: '$totalUsuarios' },
            totalPreguntas: 1,
            promedioCalificacion: { $round: ['$promedioCalificacion', 2] },
            promedioTiempo: { $round: ['$promedioTiempo', 2] }
          }
        }
      ];
      
      const resultado = await collection.aggregate(pipeline).toArray();
      
      if (resultado.length === 0) {
        return {
          totalUsuarios: 0,
          totalPreguntas: 0,
          promedioCalificacion: 0,
          promedioTiempo: 0
        };
      }
      
      return resultado[0];
    } catch (error) {
      console.error('Error al obtener estadísticas globales:', error);
      throw error;
    }
  }
  
  // Guardar estadísticas de un usuario
  static async guardarEstadisticas(estadisticas) {
    try {
      const db = getDatabase();
      const collection = db.collection('estadistica');
      
      // Agregar fecha de creación
      const estadisticasConFecha = {
        ...estadisticas,
        fecha: new Date(),
        createdAt: new Date()
      };
      
      const resultado = await collection.insertOne(estadisticasConFecha);
      
      console.log(`Estadísticas guardadas para usuario ${estadisticas.usuarioId}`);
      return resultado.insertedId;
    } catch (error) {
      console.error('Error al guardar estadísticas:', error);
      throw error;
    }
  }
  
  // Obtener historial de estadísticas de un usuario
  static async obtenerHistorialUsuario(usuarioId, limite = 10) {
    try {
      const db = getDatabase();
      const collection = db.collection('estadistica');
      
      const historial = await collection
        .find({ usuarioId: parseInt(usuarioId) })
        .sort({ fecha: -1 })
        .limit(limite)
        .toArray();
      
      return historial;
    } catch (error) {
      console.error('Error al obtener historial del usuario:', error);
      throw error;
    }
  }
  
  // Obtener estadísticas por categoría
  static async obtenerEstadisticasPorCategoria() {
    try {
      const db = getDatabase();
      const collection = db.collection('estadistica');
      
      const pipeline = [
        {
          $group: {
            _id: '$categoria',
            totalUsuarios: { $addToSet: '$usuarioId' },
            promedioCalificacion: { $avg: '$calificacion' },
            totalPreguntas: { $sum: '$preguntasRespondidas' }
          }
        },
        {
          $project: {
            categoria: '$_id',
            totalUsuarios: { $size: '$totalUsuarios' },
            promedioCalificacion: { $round: ['$promedioCalificacion', 2] },
            totalPreguntas: 1,
            _id: 0
          }
        },
        {
          $sort: { totalUsuarios: -1 }
        }
      ];
      
      const resultado = await collection.aggregate(pipeline).toArray();
      return resultado;
    } catch (error) {
      console.error('Error al obtener estadísticas por categoría:', error);
      throw error;
    }
  }
  
  // Obtener estadísticas por dificultad
  static async obtenerEstadisticasPorDificultad() {
    try {
      const db = getDatabase();
      const collection = db.collection('estadistica');
      
      const pipeline = [
        {
          $group: {
            _id: '$dificultad',
            totalUsuarios: { $addToSet: '$usuarioId' },
            promedioCalificacion: { $avg: '$calificacion' },
            promedioTiempo: { $avg: '$tiempoPromedio' }
          }
        },
        {
          $project: {
            dificultad: '$_id',
            totalUsuarios: { $size: '$totalUsuarios' },
            promedioCalificacion: { $round: ['$promedioCalificacion', 2] },
            promedioTiempo: { $round: ['$promedioTiempo', 2] },
            _id: 0
          }
        },
        {
          $sort: { totalUsuarios: -1 }
        }
      ];
      
      const resultado = await collection.aggregate(pipeline).toArray();
      return resultado;
    } catch (error) {
      console.error('Error al obtener estadísticas por dificultad:', error);
      throw error;
    }
  }
} 