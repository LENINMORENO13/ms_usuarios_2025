# Microservicio de Estadísticas - SolfeApp

Microservicio para consultar estadísticas de usuarios (solo endpoints GET).

## 📍 Ubicación del Proyecto
```
Ruta completa: C:\Users\JeanA\OneDrive\Desktop\appsolfe\solfeApp\Ms_estadistica\
Directorio de ejecución: Ms_estadistica\src\
```

## 🎯 Resumen Ejecutivo

### ¿Qué es este microservicio?
Un servidor Node.js que proporciona **consultas de estadísticas de usuarios** a través de endpoints GET.

### ¿Dónde se ejecuta?
- **Directorio:** `C:\Users\JeanA\OneDrive\Desktop\appsolfe\solfeApp\Ms_estadistica\src\`
- **Puerto:** 3000 (localhost)

### ¿Qué hace?
1. **Obtiene usuarios** desde WireMock (servicio externo)
2. **Consulta estadísticas** de usuarios específicos
3. **Calcula estadísticas globales** de todos los usuarios

### ¿Cómo iniciarlo?
```powershell
cd C:\Users\JeanA\OneDrive\Desktop\appsolfe\solfeApp\Ms_estadistica\src
npm run setup    # Primera vez
npm run dev      # Iniciar servidor
```

## 🚀 Características

- ✅ **Servidor HTTP** en localhost:3000
- ✅ **Variables de entorno** con dotenv
- ✅ **Headers de seguridad** con Helmet
- ✅ **Validación de datos** de entrada

## 📁 Estructura del Proyecto

```
ms_estadistica/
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

## ⚙️ Instalación y Ejecución

### 1. Navegar al directorio de ejecución
```powershell
# Navegar desde cualquier ubicación
cd C:\Users\JeanA\OneDrive\Desktop\appsolfe\solfeApp\Ms_estadistica\src

# O si ya estás en solfeApp
cd Ms_estadistica\src
```

### 2. Configuración automática (recomendado)
```powershell
npm run setup
```
Este comando automáticamente:
- Crea el archivo `.env` con las variables necesarias
- Genera los certificados SSL
- Instala todas las dependencias

### 3. Instalación manual (alternativa)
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

### 3. Ejecutar el microservicio
```powershell
npm run dev
```
**¿Qué hace?**
- Inicia el servidor en modo desarrollo
- Escucha en el puerto 3000
- Reinicia automáticamente cuando detecta cambios en el código
- **URL de acceso:** `http://localhost:3000`

## 📡 Endpoints Disponibles

### 1. Obtener usuarios desde WireMock
```http
GET /usuarios
```
**¿Qué hace?**
- Consulta usuarios desde el servicio externo WireMock
- URL configurada en variable de entorno: `WIREMOCK_URL=https://5534z.wiremockapi.cloud/usuarios`
- Devuelve lista de usuarios en formato JSON

**URL de acceso:**
- `http://localhost:3000/usuarios`

### 2. Obtener estadísticas de usuario específico
```http
GET /estadistica/usuario?usuarioId=123
```
**¿Qué hace?**
- Busca estadísticas del usuario con ID especificado
- Si no hay datos encriptados, devuelve información básica del usuario de WireMock
- Devuelve: calificación, preguntas respondidas, categoría, dificultad, información personal

**URL de acceso:**
- `http://localhost:3000/estadistica/usuario?usuarioId=1`

### 3. Obtener estadísticas globales
```http
GET /estadistica/global
```
**¿Qué hace?**
- Calcula estadísticas agregadas de todos los usuarios
- Cuenta usuarios de WireMock en `total_usuarios`
- Devuelve: total de usuarios, promedio de calificaciones, total de preguntas respondidas

**URL de acceso:**
- `http://localhost:3000/estadistica/global`

## 🔧 Probar con Postman

### URLs para probar:
- `http://localhost:3000/usuarios` - Obtener lista de usuarios
- `http://localhost:3000/estadistica/global` - Estadísticas globales (contará usuarios de WireMock)
- `http://localhost:3000/estadistica/usuario?usuarioId=1` - Información del usuario con ID 1

### Headers recomendados:
```
Content-Type: application/json
```

## 🛠️ Scripts Disponibles

| Comando | ¿Qué hace? | Cuándo usarlo |
|---------|------------|---------------|
| `npm run setup` | Configuración automática completa | Primera vez |
| `npm run dev` | Inicia servidor en localhost:3000 | Para usar con Postman |

**Detalles técnicos:**
- `dev`: Usa `node --watch` para reinicio automático
- `setup`: Ejecuta `setup.js` para configuración automática

## 🔍 Solución de Problemas

### Puerto ocupado
```powershell
netstat -ano | findstr :3000
taskkill /PID [PID] /F
```

### Servidor no inicia
- Verificar que el archivo `.env` esté configurado correctamente
- Ejecutar `npm run setup` si faltan dependencias

## 📝 Notas Importantes

### Almacenamiento de Datos
- Los datos se almacenan en memoria (no hay base de datos persistente)
- Los datos se pierden al reiniciar el servidor

### Funcionamiento del Microservicio
- Solo expone endpoints GET (consultas)
- No requiere autenticación
- Se conecta a WireMock para obtener datos de usuarios
- Servidor HTTP en localhost:3000

## 🎯 Próximos Pasos

- [ ] Implementar base de datos persistente
- [ ] Implementar rate limiting
- [ ] Agregar logs estructurados
- [ ] Configurar monitoreo y métricas 