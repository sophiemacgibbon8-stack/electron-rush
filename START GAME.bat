@echo off
echo.
echo  ⚡ Starting Electron Rush...
echo.
cd /d "%~dp0"
start http://localhost:3001
node server.js
pause
