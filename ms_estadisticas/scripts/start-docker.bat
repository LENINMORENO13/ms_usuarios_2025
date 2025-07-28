@echo off
echo ========================================
echo    Microservicio de Estadisticas
echo    Iniciando con Docker Compose
echo ========================================
echo.

echo Verificando Docker...
docker --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Docker no esta instalado o no esta en el PATH
    pause
    exit /b 1
)

echo Verificando Docker Compose...
docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Docker Compose no esta instalado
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
echo Construyendo e iniciando servicios...
docker-compose up --build -d

echo.
echo Esperando que los servicios esten listos...
timeout /t 10 /nobreak >nul

echo.
echo ========================================
echo    Servicios Iniciados
echo ========================================
echo.
echo API de Estadisticas: http://localhost:3000
echo MongoDB Express:     http://localhost:8081
echo MongoDB Directo:     mongodb://localhost:27017
echo.
echo Para ver logs: docker-compose logs -f
echo Para detener:  docker-compose down
echo.
echo Presiona cualquier tecla para ver los logs...
pause >nul

echo.
echo Mostrando logs en tiempo real...
echo (Presiona Ctrl+C para salir)
echo.
docker-compose logs -f 