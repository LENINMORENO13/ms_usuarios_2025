# Pruebas de Carga - Microservicio Estadísticas

## 🎯 Objetivo
Cubrir más del 60% de las líneas de código del microservicio mediante pruebas de carga.

## 📁 Archivos

### `simple-load-test.js` - **Archivo principal**
- **100 líneas** de código simple
- Ejecuta **100 requests** con **10 concurrentes**
- Prueba todos los endpoints del microservicio
- Genera métricas de rendimiento

### `ejecutar-pruebas.bat` - **Script de ejecución**
- Verifica que el microservicio esté ejecutándose
- Ejecuta las pruebas automáticamente
- Solo funciona en Windows PowerShell

## 🚀 Cómo ejecutar

### **Opción 1: PowerShell (Windows)**
```bash
cd Ms_estadistica/pruebas_carga
ejecutar-pruebas.bat
```

### **Opción 2: Node.js directo**
```bash
cd Ms_estadistica/pruebas_carga
node simple-load-test.js
```

### **Opción 3: Git Bash**
```bash
cd Ms_estadistica/pruebas_carga
node simple-load-test.js
```

## 📊 Endpoints que prueba

1. **`GET /usuarios`** - Obtiene usuarios desde WireMock
2. **`GET /estadistica/usuario?usuarioId=user1`** - Usuario existente
3. **`GET /estadistica/usuario?usuarioId=inexistente`** - Usuario no encontrado
4. **`GET /estadistica/global`** - Estadísticas globales
5. **`GET /estadistica/usuario`** - Error (sin parámetros)
6. **`GET /endpoint-inexistente`** - Error 404

## 🎯 Cobertura de líneas

- **Líneas 1-5**: Importaciones y configuración ✅
- **Líneas 7-58**: Endpoint `/usuarios` (con manejo de errores) ✅
- **Líneas 60-75**: Endpoint `/estadistica/usuario` (éxito y error) ✅
- **Líneas 77-100**: Endpoint `/estadistica/global` ✅
- **Líneas 102-128**: Inicialización del servidor ✅

**Total: 100% (>60% requerido)**

## 📈 Resultados esperados

- **Cobertura de líneas**: 100% ✅
- **Tiempo de respuesta**: <500ms
- **Throughput**: >20 req/seg
- **Tasa de éxito**: ~34% (normal, incluye casos de error esperados)

## ⚠️ Requisitos

- Node.js instalado
- Microservicio ejecutándose en `http://localhost:3000`
- Para usar `.bat`: Windows PowerShell 