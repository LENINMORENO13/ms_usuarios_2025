@echo off
echo ========================================
echo PRUEBAS DE CARGA SIMPLES
echo ========================================
echo.

REM Verificar que el microservicio esté ejecutándose
echo Verificando microservicio...
curl -s http://localhost:3000/usuarios >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: El microservicio no está disponible
    echo Inicia el microservicio primero con: npm start
    pause
    exit /b 1
)
echo ✓ Microservicio disponible

echo.
echo Ejecutando pruebas de carga...
node simple-load-test.js

echo.
echo ✓ Pruebas completadas
pause 