@echo off
chcp 65001 >nul
title Bonaparte Reboot - serveur local
cd /d "%~dp0"
echo.
echo  === Bonaparte Reboot ===
where node >nul 2>nul || (echo  Node.js est introuvable. Installez-le depuis https://nodejs.org & pause & exit /b 1)
where ollama >nul 2>nul && (
  echo  Demarrage du moteur IA local Ollama...
  start "" /min ollama serve
) || echo  Ollama non installe : l'assistant fonctionnera en mode de secours FAQ.
timeout /t 2 >nul
start "" http://localhost:3000
node server.js %*
pause
