# Microservicio de Estadísticas - SolfeApp

Microservicio con **HTTPS** y **encriptación de datos** para gestionar estadísticas de usuarios.

## 🚀 Características

- ✅ **HTTPS/SSL** con certificados autofirmados
- ✅ **Encriptación AES-256** para datos sensibles
- ✅ **Variables de entorno** con dotenv
- ✅ **Headers de seguridad** con Helmet
- ✅ **Redirección HTTPS** en producción
- ✅ **Validación de datos** de entrada

## 📁 Estructura del Proyecto

```
Ms_estadistica/
├── src/
│   ├── index.js                 # Servidor principal
│   ├── config/
│   │   └── security.js          # Configuración de seguridad
│   ├── .env                     # Variables de entorno
│   ├── .env.example             # Plantilla de variables
│   ├── .gitignore               # Archivos ignorados
│   ├── key.pem                  # Certificado SSL privado
│   ├── cert.pem                 # Certificado SSL público
│   └── package.json             # Dependencias y scripts
```

## ⚙️ Instalación

### 1. Navegar al directorio
```powershell
cd Ms_estadistica/src
```

### 2. Instalar dependencias
```powershell
npm install dotenv crypto-js helmet fastify-https-redirect
```

### 3. Generar certificados SSL
```powershell
openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes
```
**Respuestas para el certificado:**
- Country: `MX`
- State: `Tu Estado`
- City: `Tu Ciudad`
- Organization: `SolfeApp`
- Common Name: `localhost`

### 4. Crear archivo .env
```powershell
notepad .env
```
**Contenido:**
```env
PORT=3000
HTTPS_PORT=3443
NODE_ENV=development
WIREMOCK_URL=https://5534z.wiremockapi.cloud/usuarios
ENCRYPTION_KEY=SolfeApp2024SecretKey32CharactersLong
CORS_ORIGIN=http://localhost:3000
```

## 🚀 Ejecución

### Modo desarrollo (HTTP)
```powershell
npm run dev
```
**URL:** `http://localhost:3000`

### Modo producción (HTTPS)
```powershell
npm run start:https
```
**URL:** `https://localhost:3443`

## 📡 Endpoints

### 1. Obtener usuarios desde WireMock
```http
GET /usuarios
```
**Ejemplo:** `https://localhost:3443/usuarios`

### 2. Registrar estadística de usuario
```http
POST /estadistica/registrar
Content-Type: application/json

{
  "usuarioId": "123",
  "puntaje": 85,
  "preguntasRespondidas": 10,
  "categoria": "melodia",
  "dificultad": "intermedio"
}
```

### 3. Obtener estadísticas de usuario
```http
GET /estadistica/usuario?usuarioId=123
```

### 4. Obtener estadísticas globales
```http
GET /estadistica/global
```

## 🔧 Configuración de Postman

### 1. Desactivar verificación SSL
- Settings → General → **SSL certificate verification** → OFF

### 2. Headers recomendados
```
Content-Type: application/json
```

### 3. URLs de prueba
- **HTTP:** `http://localhost:3000`
- **HTTPS:** `https://localhost:3443`

## 🔒 Seguridad Implementada

### Encriptación de Datos
- **Algoritmo:** AES-256-CBC
- **Datos encriptados:** usuarioId, puntaje, preguntasRespondidas, categoria, dificultad
- **Clave:** Configurada en variable de entorno `ENCRYPTION_KEY`

### Headers de Seguridad (Helmet)
- Content Security Policy
- HTTP Strict Transport Security
- X-Frame-Options
- X-Content-Type-Options

### Variables de Entorno
- Configuración de puertos
- URLs de servicios externos
- Claves de encriptación
- Configuración de CORS

## 🛠️ Scripts Disponibles

```json
{
  "dev": "node --watch index.js",
  "start": "node index.js",
  "start:https": "set NODE_ENV=production && node index.js",
  "generate-certs": "openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes"
}
```

## 🔍 Solución de Problemas

### Puerto ocupado
```powershell
netstat -ano | findstr :3000
taskkill /PID [PID] /F
```

### Error de certificado SSL
- Desactivar verificación SSL en Postman
- Usar `-k` en curl: `curl -k https://localhost:3443/usuarios`

### Servidor no inicia
- Verificar que existan los archivos `key.pem` y `cert.pem`
- Verificar que el archivo `.env` esté configurado correctamente

## 📝 Notas Importantes

- Los datos sensibles se almacenan **encriptados** en memoria
- En producción, cambiar `NODE_ENV=production` en `.env`
- Los certificados SSL son autofirmados (solo para desarrollo)
- Para producción, usar certificados de una autoridad certificadora

## 🎯 Próximos Pasos

- [ ] Implementar base de datos persistente
- [ ] Agregar autenticación JWT
- [ ] Implementar rate limiting
- [ ] Agregar logs estructurados
- [ ] Configurar monitoreo y métricas 