# 🧪 Ejemplos de Prueba - Microservicio de Estadísticas

## 📡 Endpoints Disponibles

### 1. **Obtener Usuarios desde WireMock**
```bash
curl http://localhost:3000/usuarios
```

### 2. **Estadísticas Globales**
```bash
curl http://localhost:3000/estadistica/global
```

### 3. **Estadísticas de Usuario Específico**
```bash
curl http://localhost:3000/estadistica/usuario?usuarioId=1
```

### 4. **Guardar Estadísticas (NUEVO)**
```bash
curl -X POST http://localhost:3000/estadistica/guardar \
  -H "Content-Type: application/json" \
  -d '{
    "usuarioId": 1,
    "calificacion": 85,
    "preguntasRespondidas": 25,
    "categoria": "Intermedio",
    "dificultad": "Media",
    "tiempoPromedio": 120
  }'
```

### 5. **Historial de Usuario (NUEVO)**
```bash
curl http://localhost:3000/estadistica/historial?usuarioId=1&limite=5
```

### 6. **Estadísticas por Categoría (NUEVO)**
```bash
curl http://localhost:3000/estadistica/categoria
```

### 7. **Estadísticas por Dificultad (NUEVO)**
```bash
curl http://localhost:3000/estadistica/dificultad
```

## 🗄️ Verificar en MongoDB Compass

### Conectar a la base de datos:
- **Conexión:** `mongodb://localhost:27017/`
- **Base de datos:** `ms_estadistica`
- **Colección:** `estadistica`

### Consultas útiles en Compass:

#### Ver todos los registros:
```javascript
{}
```

#### Ver registros de un usuario específico:
```javascript
{ "usuarioId": 1 }
```

#### Ver registros por categoría:
```javascript
{ "categoria": "Intermedio" }
```

#### Ver registros recientes:
```javascript
{ "fecha": { "$gte": new Date("2024-01-01") } }
```

## 📊 Datos de Ejemplo para Probar

### Usuario 1:
```json
{
  "usuarioId": 1,
  "calificacion": 85,
  "preguntasRespondidas": 25,
  "categoria": "Intermedio",
  "dificultad": "Media",
  "tiempoPromedio": 120
}
```

### Usuario 2:
```json
{
  "usuarioId": 2,
  "calificacion": 92,
  "preguntasRespondidas": 30,
  "categoria": "Avanzado",
  "dificultad": "Alta",
  "tiempoPromedio": 95
}
```

### Usuario 3:
```json
{
  "usuarioId": 3,
  "calificacion": 78,
  "preguntasRespondidas": 15,
  "categoria": "Principiante",
  "dificultad": "Baja",
  "tiempoPromedio": 180
}
```

## 🔍 Verificar Logs

### En la consola del microservicio deberías ver:
```
✅ Conectado a MongoDB exitosamente
Cargando usuarios desde WireMock...
Usuarios cargados exitosamente: X usuarios
Microservicio HTTP corriendo en http://localhost:3000
```

### Si hay errores de conexión:
```
❌ Error al conectar a MongoDB: connect ECONNREFUSED 127.0.0.1:27017
```

## 🚀 Pasos para Probar

1. **Asegúrate de que MongoDB esté corriendo**
2. **Ejecuta el microservicio:** `scripts/test-mongo.bat`
3. **Prueba los endpoints** con los ejemplos de arriba
4. **Verifica en MongoDB Compass** que los datos se guarden
5. **Revisa los logs** para confirmar que todo funciona

## ✅ Checklist de Verificación

- [ ] MongoDB corriendo en puerto 27017
- [ ] Microservicio iniciado sin errores
- [ ] Endpoint `/usuarios` responde
- [ ] Endpoint `/estadistica/global` responde
- [ ] Endpoint `/estadistica/guardar` guarda datos
- [ ] Datos visibles en MongoDB Compass
- [ ] Endpoints de historial funcionan
- [ ] Endpoints de categoría y dificultad funcionan 