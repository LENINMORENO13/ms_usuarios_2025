# 📊 Microservicio de Estadísticas - SolfeApp

Microservicio para consultar y almacenar estadísticas de usuarios con persistencia en MongoDB.

## 📁 Estructura del Proyecto

```
ms_estadisticas/
├── 📁 docker/                    # Configuración de Docker
│   ├── Dockerfile               # Imagen del microservicio
│   ├── docker-compose.yml       # Orquestación de servicios
│   ├── .dockerignore           # Archivos ignorados
│   └── mongo-init/
│       └── init.js             # Script de inicialización MongoDB
├── 📁 scripts/                   # Scripts de automatización
│   ├── start-docker.bat        # Iniciar con Docker
│   ├── start-atlas.bat         # Conectar a MongoDB Atlas
│   └── test-mongo.bat          # Probar localmente
├── 📁 docs/                      # Documentación
│   ├── README-Docker.md        # Guía de Docker
│   └── ejemplos-prueba.md      # Ejemplos de uso
├── 📁 src/                       # Código fuente
│   ├── config/
│   │   ├── database.js         # Configuración MongoDB
│   │   └── security.js         # Configuración seguridad
│   ├── services/
│   │   └── estadisticasService.js  # Servicios de BD
│   ├── index.js                # Servidor principal
│   └── package.json            # Dependencias
└── README.md                   # Este archivo
```

## 🚀 Inicio Rápido

### Opción 1: MongoDB Local (Recomendado)
```bash
# 1. Asegúrate de que MongoDB esté corriendo
# 2. Ejecuta el script de prueba
scripts/test-mongo.bat
```

### Opción 2: Docker Completo
```bash
# Ejecuta con Docker (incluye MongoDB)
scripts/start-docker.bat
```

### Opción 3: Solo Microservicio con MongoDB Local
```bash
# Navega a la carpeta docker
cd docker

# Inicia solo el microservicio
docker-compose up --build estadisticas
```

## 📡 Endpoints Disponibles

### Básicos
- `GET /usuarios` - Obtener usuarios desde WireMock
- `GET /estadistica/usuario?usuarioId=1` - Estadísticas de usuario
- `GET /estadistica/global` - Estadísticas globales

### Nuevos con MongoDB
- `POST /estadistica/guardar` - Guardar estadísticas
- `GET /estadistica/historial?usuarioId=1` - Historial de usuario
- `GET /estadistica/categoria` - Estadísticas por categoría
- `GET /estadistica/dificultad` - Estadísticas por dificultad

## 🗄️ Base de Datos

### Configuración Local
- **Conexión:** `mongodb://localhost:27017/`
- **Base de datos:** `ms_estadistica`
- **Colección:** `estadistica`

### Estructura de Datos
```json
{
  "usuarioId": 1,
  "calificacion": 85,
  "preguntasRespondidas": 25,
  "categoria": "Intermedio",
  "dificultad": "Media",
  "tiempoPromedio": 120,
  "fecha": "2024-01-01T00:00:00.000Z",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

## 🛠️ Comandos Útiles

### Desarrollo Local
```bash
cd src
npm install
npm run dev
```

### Docker
```bash
# Navegar a docker
cd docker

# Iniciar todos los servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down
```

### MongoDB Compass
- **URL:** `mongodb://localhost:27017/`
- **Base de datos:** `ms_estadistica`
- **Colección:** `estadistica`

## 📚 Documentación

- **[Guía de Docker](docs/README-Docker.md)** - Configuración completa con Docker
- **[Ejemplos de Prueba](docs/ejemplos-prueba.md)** - Cómo probar los endpoints

## 🔧 Variables de Entorno

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/ms_estadistica
MONGODB_DB_NAME=ms_estadistica
WIREMOCK_URL=https://5534z.wiremockapi.cloud/usuarios
ENCRYPTION_KEY=SolfeApp2024SecretKey32CharactersLong
CORS_ORIGIN=http://localhost:3000
```

## 🚨 Solución de Problemas

### MongoDB no conecta
```bash
# Verificar que MongoDB esté corriendo
netstat -ano | findstr :27017

# Si no está corriendo, inicia MongoDB
```

### Puerto ocupado
```bash
# Verificar puerto 3000
netstat -ano | findstr :3000

# Detener proceso
taskkill /PID [PID] /F
```

### Docker no inicia
```bash
# Verificar logs
docker-compose logs estadisticas

# Reconstruir imagen
docker-compose build --no-cache estadisticas
```

## ✅ Checklist de Verificación

- [ ] MongoDB corriendo en puerto 27017
- [ ] Microservicio iniciado sin errores
- [ ] Endpoint `/usuarios` responde
- [ ] Endpoint `/estadistica/global` responde
- [ ] Endpoint `/estadistica/guardar` guarda datos
- [ ] Datos visibles en MongoDB Compass
- [ ] Endpoints de historial funcionan
- [ ] Endpoints de categoría y dificultad funcionan

## 🎯 Características

- ✅ **Persistencia de datos** con MongoDB
- ✅ **Containerización** con Docker
- ✅ **Endpoints REST** para estadísticas
- ✅ **Integración con WireMock** para usuarios
- ✅ **Scripts de automatización**
- ✅ **Documentación completa**
- ✅ **Manejo de errores**
- ✅ **Validación de datos**

## 🔗 URLs de Acceso

- **API:** http://localhost:3000
- **MongoDB Compass:** `mongodb://localhost:27017/`
- **MongoDB Express (Docker):** http://localhost:8081 