@echo off
echo ========================================
echo    Probando Microservicio con MongoDB
echo ========================================
echo.

echo 1. Verificando que MongoDB esté corriendo...
netstat -ano | findstr :27017 >nul
if errorlevel 1 (
    echo ERROR: MongoDB no está corriendo en el puerto 27017
    echo Por favor inicia MongoDB primero
    pause
    exit /b 1
)
echo ✅ MongoDB está corriendo

echo.
echo 2. Instalando dependencias...
cd ..\src
npm install
cd ..

echo.
echo 3. Iniciando microservicio...
cd src
npm run dev 