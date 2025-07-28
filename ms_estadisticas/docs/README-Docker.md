# 🐳 Microservicio de Estadísticas con Docker y MongoDB

Esta es la versión containerizada del microservicio de estadísticas con persistencia en MongoDB.

## 🚀 Inicio Rápido con Docker

### Prerrequisitos
- Docker Desktop instalado
- Docker Compose instalado
- Puertos 3000, 27017 y 8081 disponibles

### 1. Clonar y navegar al directorio
```bash
cd ms_estadisticas
```

### 2. Ejecutar con Docker Compose
```bash
# Navegar a la carpeta docker
cd docker

# Construir e iniciar todos los servicios
docker-compose up --build

# O ejecutar en segundo plano
docker-compose up -d --build
```

### 3. Verificar servicios
```bash
# Ver logs de todos los servicios
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f estadisticas
docker-compose logs -f mongodb
```

## 📊 Servicios Incluidos

| Servicio | Puerto | Descripción |
|----------|--------|-------------|
| **estadisticas** | 3000 | Microservicio de estadísticas |
| **mongodb** | 27017 | Base de datos MongoDB |
| **mongo-express** | 8081 | Interfaz web para MongoDB |

## 🔗 URLs de Acceso

- **API de Estadísticas:** http://localhost:3000
- **MongoDB Express:** http://localhost:8081
- **MongoDB Directo:** mongodb://localhost:27017

## 📡 Endpoints Disponibles

### Estadísticas de Usuario
```http
GET http://localhost:3000/estadistica/usuario?usuarioId=1
```

### Estadísticas Globales
```http
GET http://localhost:3000/estadistica/global
```

### Usuarios desde WireMock
```http
GET http://localhost:3000/usuarios
```

### Nuevos Endpoints con MongoDB

#### Historial de Usuario
```http
GET http://localhost:3000/estadistica/historial?usuarioId=1&limite=10
```

#### Estadísticas por Categoría
```http
GET http://localhost:3000/estadistica/categoria
```

#### Estadísticas por Dificultad
```http
GET http://localhost:3000/estadistica/dificultad
```

## 🗄️ Estructura de MongoDB

### Base de Datos: `estadisticas`

#### Colección: `usuarios`
```json
{
  "usuarioId": 1,
  "nombre": "Usuario Ejemplo",
  "email": "usuario@ejemplo.com",
  "fechaRegistro": "2024-01-01T00:00:00.000Z",
  "activo": true
}
```

#### Colección: `estadisticas`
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

### Docker Compose
```bash
# Navegar a la carpeta docker
cd docker

# Iniciar servicios
docker-compose up -d

# Detener servicios
docker-compose down

# Reconstruir e iniciar
docker-compose up --build

# Ver logs
docker-compose logs -f

# Ejecutar comando en contenedor
docker-compose exec estadisticas npm run dev
```

### MongoDB
```bash
# Conectar a MongoDB
docker-compose exec mongodb mongosh

# Ver base de datos
show dbs

# Usar base de datos
use estadisticas

# Ver colecciones
show collections

# Consultar datos
db.estadisticas.find()
db.usuarios.find()
```

### Limpieza
```bash
# Eliminar contenedores y volúmenes
docker-compose down -v

# Eliminar imágenes
docker-compose down --rmi all

# Limpiar todo
docker system prune -a
```

## 🔧 Variables de Entorno

Las variables se configuran en `docker-compose.yml`:

```yaml
environment:
  - NODE_ENV=production
  - PORT=3000
  - MONGODB_URI=mongodb://mongodb:27017/estadisticas
  - WIREMOCK_URL=https://5534z.wiremockapi.cloud/usuarios
  - ENCRYPTION_KEY=SolfeApp2024SecretKey32CharactersLong
  - CORS_ORIGIN=http://localhost:3000
```

## 📁 Estructura del Proyecto

```
ms_estadisticas/
├── docker/
│   ├── Dockerfile                 # Configuración de Docker
│   ├── docker-compose.yml         # Orquestación de servicios
│   ├── .dockerignore             # Archivos ignorados por Docker
│   └── mongo-init/
│       └── init.js               # Script de inicialización de MongoDB
├── scripts/
│   ├── start-docker.bat          # Script para iniciar Docker
│   ├── start-atlas.bat           # Script para Atlas
│   └── test-mongo.bat            # Script para pruebas locales
├── docs/
│   ├── README-Docker.md          # Esta documentación
│   └── ejemplos-prueba.md        # Ejemplos de uso
├── src/
│   ├── config/
│   │   ├── database.js           # Configuración de MongoDB
│   │   └── security.js           # Configuración de seguridad
│   ├── services/
│   │   └── estadisticasService.js  # Servicios de MongoDB
│   ├── index.js                  # Servidor principal
│   └── package.json              # Dependencias
└── README.md                     # Documentación principal
```

## 🚨 Solución de Problemas

### Puerto ocupado
```bash
# Verificar puertos en uso
netstat -ano | findstr :3000
netstat -ano | findstr :27017

# Detener proceso
taskkill /PID [PID] /F
```

### MongoDB no conecta
```bash
# Verificar logs de MongoDB
docker-compose logs mongodb

# Reiniciar solo MongoDB
docker-compose restart mongodb
```

### Contenedor no inicia
```bash
# Verificar logs
docker-compose logs estadisticas

# Reconstruir imagen
docker-compose build --no-cache estadisticas
```

## 🔒 Seguridad

- **MongoDB:** Usuario `admin` con contraseña `password123`
- **Mongo Express:** Usuario `admin` con contraseña `password123`
- **Certificados SSL:** Generados automáticamente en producción

## 📈 Monitoreo

### Logs en tiempo real
```bash
docker-compose logs -f --tail=100
```

### Métricas de contenedores
```bash
docker stats
```

### Estado de servicios
```bash
docker-compose ps
```

## 🎯 Próximos Pasos

- [ ] Implementar backup automático de MongoDB
- [ ] Configurar variables de entorno desde archivo `.env`
- [ ] Agregar health checks
- [ ] Implementar rate limiting
- [ ] Configurar logs estructurados
- [ ] Agregar métricas con Prometheus 