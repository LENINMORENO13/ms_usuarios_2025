// 1. Cargar variables de entorno desde el archivo .env.enc (debe estar antes de usar process.env)
require('./decryptEnv');

// 2. Módulos necesarios
const fs = require('fs');
const path = require('path');
const fastify = require('fastify')({
  logger: true,
  https: {
    key: fs.readFileSync(path.join(__dirname, 'key.pem')),
    cert: fs.readFileSync(path.join(__dirname, 'cert.pem')),
  }
});

// 3. Puerto desde .env o por defecto
const port = process.env.PORT || 3000;

// 4. Registrar rutas del microservicio
const recordatoriosRoutes = require('./routes/recordatoriosroutes');

// Usamos un prefijo para evitar conflictos con la ruta raíz.
fastify.register(recordatoriosRoutes, { prefix: '/recordatorios' }); // Registra las rutas con el prefijo /recordatorios

// 5. Iniciar el servidor
const start = async () => {
  try {
    await fastify.listen({ port, host: '0.0.0.0' });
    fastify.log.info(`🚀 Servidor HTTPS iniciado en https://localhost:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
