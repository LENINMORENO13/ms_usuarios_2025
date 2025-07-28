// Script de inicialización para MongoDB
// Se ejecuta automáticamente al crear el contenedor

db = db.getSiblingDB('estadisticas');

// Crear colección de usuarios
db.createCollection('usuarios');

// Crear colección de estadisticas
db.createCollection('estadisticas');

// Crear índices para optimizar consultas
db.usuarios.createIndex({ "usuarioId": 1 }, { unique: true });
db.estadisticas.createIndex({ "usuarioId": 1 });
db.estadisticas.createIndex({ "fecha": 1 });

// Insertar datos de ejemplo (opcional)
db.usuarios.insertMany([
  {
    usuarioId: 1,
    nombre: "Usuario Ejemplo 1",
    email: "usuario1@ejemplo.com",
    fechaRegistro: new Date(),
    activo: true
  },
  {
    usuarioId: 2,
    nombre: "Usuario Ejemplo 2", 
    email: "usuario2@ejemplo.com",
    fechaRegistro: new Date(),
    activo: true
  }
]);

db.estadisticas.insertMany([
  {
    usuarioId: 1,
    calificacion: 85,
    preguntasRespondidas: 25,
    categoria: "Intermedio",
    dificultad: "Media",
    fecha: new Date(),
    tiempoPromedio: 120
  },
  {
    usuarioId: 2,
    calificacion: 92,
    preguntasRespondidas: 30,
    categoria: "Avanzado", 
    dificultad: "Alta",
    fecha: new Date(),
    tiempoPromedio: 95
  }
]);

print('Base de datos inicializada correctamente'); 