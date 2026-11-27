@echo off
title Sudamerica Frente al Mundo - Servidor Local Offline
echo Iniciando Sudamerica Frente al Mundo en http://localhost:8080 ...
where python >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:8080
  python -m http.server 8080 --directory dist
  exit /b 0
)
where py >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:8080
  py -3 -m http.server 8080 --directory dist
  exit /b 0
)
where npx >nul 2>nul
if %errorlevel%==0 (
  start "" http://localhost:8080
  npx serve dist -l 8080
  exit /b 0
)
echo No se encontro Python ni Node.js. Abra la carpeta "dist" con un servidor HTTP local.
pause
