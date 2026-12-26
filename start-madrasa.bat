@echo off
cd /d "%~dp0"
echo Starting Al-Noor Madrasa ERP on http://localhost:3001 ...
start "" http://localhost:3001
npm run dev
pause
