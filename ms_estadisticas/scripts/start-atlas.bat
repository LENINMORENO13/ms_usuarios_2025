@echo off
echo ========================================
echo    Microservicio de Estadisticas
echo    Conectando a MongoDB Atlas
echo ========================================
echo.

echo IMPORTANTE: Asegurate de configurar las variables de entorno
echo para MongoDB Atlas en el archivo .env
echo.

echo Verificando Docker...
docker --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Docker no esta instalado
    pause
    exit /b 1
)

echo.
echo Navegando a la carpeta docker...
cd ..\docker

echo.
echo Deteniendo servicios existentes...
docker-compose down

echo.
echo Iniciando solo el microservicio (sin MongoDB local)...
docker-compose up --build estadisticas

echo.
echo ========================================
echo    Servicio Iniciado
echo ========================================
echo.
echo API de Estadisticas: http://localhost:3000
echo.
echo Para ver logs: docker-compose logs -f estadisticas
echo Para detener:  docker-compose down 