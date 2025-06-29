#!/bin/bash

# Crear estructura
mkdir -p ms-notificaciones/src
mkdir -p ms-notificaciones/servicios
mkdir -p ms-notificaciones/documentacion

# Mover archivos de codificación
mv index.js package*.json file.txt .gitignore ms-notificaciones/src/ 2>/dev/null

# Mover carpeta servicios
mv servicios/* ms-notificaciones/servicios/ 2>/dev/null
rmdir servicios 2>/dev/null

# Mover carpeta documentacion
mv documentacion/* ms-notificaciones/documentacion/ 2>/dev/null
rmdir documentacion 2>/dev/null

# Git add y commit
git add ms-notificaciones
git commit -m "Estructura reorganizada en carpeta ms-notificaciones con src, servicios y documentacion"
echo "✅ Todo organizado y listo para pushear"

