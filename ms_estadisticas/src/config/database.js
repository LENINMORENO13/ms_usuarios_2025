import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ms_estadistica';
const DB_NAME = process.env.MONGODB_DB_NAME || 'ms_estadistica';

let client = null;
let db = null;

// Función para conectar a MongoDB
export async function connectToDatabase() {
  try {
    if (client && db) {
      return { client, db };
    }

    console.log('Conectando a MongoDB...');
    client = new MongoClient(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    await client.connect();
    db = client.db(DB_NAME);
    
    console.log('✅ Conectado a MongoDB exitosamente');
    
    // Verificar conexión
    await db.admin().ping();
    console.log('✅ Ping a MongoDB exitoso');
    
    return { client, db };
  } catch (error) {
    console.error('❌ Error al conectar a MongoDB:', error);
    throw error;
  }
}

// Función para cerrar conexión
export async function closeDatabase() {
  if (client) {
    await client.close();
    client = null;
    db = null;
    console.log('🔌 Conexión a MongoDB cerrada');
  }
}

// Función para obtener la base de datos
export function getDatabase() {
  if (!db) {
    throw new Error('Base de datos no conectada. Ejecuta connectToDatabase() primero.');
  }
  return db;
}

// Función para obtener el cliente
export function getClient() {
  if (!client) {
    throw new Error('Cliente MongoDB no conectado. Ejecuta connectToDatabase() primero.');
  }
  return client;
}

// Manejo de señales para cerrar conexión
process.on('SIGINT', async () => {
  console.log('\n🛑 Cerrando aplicación...');
  await closeDatabase();
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n🛑 Cerrando aplicación...');
  await closeDatabase();
  process.exit(0);
}); 