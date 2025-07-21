import fs from 'fs';
import { execSync } from 'child_process';
import path from 'path';

console.log('🔧 Configurando Microservicio de Estadísticas...\n');

// 1. Crear archivo .env si no existe
const envPath = './.env';
if (!fs.existsSync(envPath)) {
  console.log('📝 Creando archivo .env...');
  const envContent = `# Configuración del servidor
PORT=3000
HTTPS_PORT=3443
NODE_ENV=development

# URLs de servicios externos
WIREMOCK_URL=https://5534z.wiremockapi.cloud/usuarios

# Claves de seguridad
ENCRYPTION_KEY=SolfeApp2024SecretKey32CharactersLong

# Configuración de CORS
CORS_ORIGIN=http://localhost:3000
`;
  
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Archivo .env creado exitosamente');
} else {
  console.log('ℹ️  Archivo .env ya existe');
}

// 2. Verificar si existen los certificados SSL
const keyPath = './key.pem';
const certPath = './cert.pem';

if (!fs.existsSync(keyPath) || !fs.existsSync(certPath)) {
  console.log('🔐 Generando certificados SSL...');
  try {
    // Comando para generar certificados SSL autofirmados
    const opensslCommand = 'openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes -subj "/C=MX/ST=Estado/L=Ciudad/O=SolfeApp/CN=localhost"';
    execSync(opensslCommand, { stdio: 'inherit' });
    console.log('✅ Certificados SSL generados exitosamente');
  } catch (error) {
    console.error('❌ Error generando certificados SSL:', error.message);
    console.log('💡 Asegúrate de tener OpenSSL instalado en tu sistema');
  }
} else {
  console.log('ℹ️  Certificados SSL ya existen');
}

// 3. Instalar dependencias
console.log('📦 Instalando dependencias...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencias instaladas exitosamente');
} catch (error) {
  console.error('❌ Error instalando dependencias:', error.message);
}

console.log('\n🎉 Configuración completada!');
console.log('\n📋 Próximos pasos:');
console.log('1. Ejecutar: npm run dev (modo desarrollo)');
console.log('2. Ejecutar: npm run start:https (modo producción con HTTPS)');
console.log('3. Probar endpoints GET disponibles'); 